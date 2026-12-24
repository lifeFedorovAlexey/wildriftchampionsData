"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimationMixer, DirectionalLight, HemisphereLight, LoopOnce, Mesh, MeshStandardMaterial,
  MathUtils, OrthographicCamera, Scene, SkinnedMesh, Texture, TextureLoader, WebGLRenderer,
  type AnimationAction,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DanceMusic } from "./noel-music";
import styles from "./VirtualAssistant.module.css";

const titles = ["Танец с подарком", "Падающая звезда", "Снова в танец", "Не смей", "Звезда возвращается"];
// Horizontal and vertical half extents in model units. Allow room for the flying star.
const framing = [[.8, 1.05], [1.57, 1.24], [1.27, 1.16], [.86, 1.15], [1.43, 1.27]];

function dispose(scene: Scene) {
  const textures = new Set<Texture>();
  scene.traverse((obj) => {
    if (!(obj instanceof Mesh)) return;
    obj.geometry.dispose();
    if (obj instanceof SkinnedMesh) obj.skeleton.dispose();
    for (const material of [obj.material].flat()) {
      if (material instanceof MeshStandardMaterial) {
        for (const prop of Object.values(material)) {
          if (prop instanceof Texture) textures.add(prop);
        }
      }
      material.dispose();
    }
  });
  for (const texture of textures) {
    texture.dispose();
  }
}

export default function NoelCharacter({ initial, reduceMotion, onInteract }: {
  initial: number;
  reduceMotion: boolean;
  onInteract: () => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const next = useRef<(() => void) | null>(null);
  const music = useRef<DanceMusic | null>(null);
  const [sound, setSound] = useState<"off" | "loading" | "on" | "error">("off");
  const [current, setCurrent] = useState(0);

  async function toggleSound() {
    onInteract();
    const player = music.current;
    if (!player) return;
    if (sound === "on") {
      player.mute();
      setSound("off");
      return;
    }
    setSound("loading");
    try {
      await player.enable();
      if (player === music.current) setSound("on");
    } catch {
      if (player === music.current) setSound("error");
    }
  }

  useEffect(() => {
    const element = canvas.current;
    if (!element || reduceMotion || !element.getContext("webgl2", { alpha: true, antialias: true })) return;

    const renderer = new WebGLRenderer({ canvas: element, alpha: true, antialias: true });
    const scene = new Scene();
    const song = music.current = new DanceMusic();
    const camera = new OrthographicCamera(-1.55, 1.55, 1.2, -1.2, .1, 20);
    camera.position.set(0, 1.82, 9);
    camera.lookAt(0, 1.035, 0);
    const key = new DirectionalLight(0xffebd7, 2.05);
    key.position.set(-3, 4.8, 4);
    const rim = new DirectionalLight(0xffe8c6, 2.1);
    rim.position.set(1, 3.8, -2.6);
    scene.add(new HemisphereLight(0xfff5f1, 0xbfd5ff, 1.9), key, rim);

    let disposed = false;
    let frame = 0;
    let mixer: AnimationMixer | undefined;
    let action: AnimationAction | undefined;
    let index = initial - 1;
    let aspect = 1;
    let previous = 0;
    const frameShot = () => {
      if (!action) return;
      const extent = ([x, y]: number[]) => Math.max(x / aspect, y);
      const from = extent(framing[index]);
      const to = extent(framing[(index + 1) % framing.length]);
      const remaining = action.getClip().duration - action.time;
      // Widen before the props appear, tighten after they shrink away.
      const t = from < to ? MathUtils.smoothstep(remaining, .65, 1.65) : MathUtils.smoothstep(remaining, 0, .75);
      const half = MathUtils.lerp(to, from, t);
      const center = Math.min(0, half - 1.14);
      if (camera.right === half * aspect && camera.top === center + half) return;
      camera.right = half * aspect;
      camera.left = -camera.right;
      camera.top = center + half;
      camera.bottom = center - half;
      camera.updateProjectionMatrix();
    };
    const resize = () => {
      if (!element.clientWidth || !element.clientHeight) return;
      aspect = element.clientWidth / element.clientHeight;
      frameShot();
      renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 1.5), 2));
      renderer.setSize(element.clientWidth, element.clientHeight, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();

    const animate = (time: number) => {
      const seconds = Math.min(.1, (time - previous) / 1000);
      if (seconds < 1 / 60 - .001) {
        frame = requestAnimationFrame(animate);
        return;
      }
      previous = time;
      mixer?.update(seconds);
      if (action) song.sync(index + 1, action.time);
      frameShot();
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
      if (document.hidden) song.stop();
      previous = performance.now();
      if (!document.hidden && mixer) frame = requestAnimationFrame(animate);
    };
    document.addEventListener("visibilitychange", visibility);

    const loader = new GLTFLoader();
    // The site's CSP allows embedded blob images via img-src only.
    loader.register((parser) => {
      parser.textureLoader = new TextureLoader(parser.options.manager);
      return { name: "NoelTextures" };
    });
    loader.load("/virtual-assistant/noel.glb", (gltf) => {
      scene.add(gltf.scene);
      if (disposed) {
        dispose(scene);
        return;
      }
      const player = new AnimationMixer(gltf.scene);
      mixer = player;
      const play = () => {
        song.stop();
        player.stopAllAction();
        action = player.clipAction(gltf.animations[index]);
        action.clampWhenFinished = true;
        action.reset().setLoop(LoopOnce, 1).play();
        player.update(0);
        frameShot();
        renderer.render(scene, camera);
        setCurrent(index + 1);
      };
      next.current = () => {
        index = (index + 1) % gltf.animations.length;
        play();
      };
      player.addEventListener("finished", () => queueMicrotask(() => next.current?.()));
      play();
      visibility();
    }, undefined, (error) => console.error("Could not load the Noel animation", error));

    return () => {
      disposed = true;
      next.current = null;
      music.current = null;
      song.dispose();
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
      observer.disconnect();
      mixer?.stopAllAction();
      dispose(scene);
      renderer.dispose();
    };
  }, [initial, reduceMotion]);

  return (
    <>
    <button type="button" className={styles.characterButton}
      onClick={() => { onInteract(); next.current?.(); }}
      disabled={!current || reduceMotion} data-noel={current}
      aria-label={current && !reduceMotion ? titles[current - 1] + ". Следующая сценка" : "Новогодняя Люкс"}>
      <canvas ref={canvas} aria-hidden="true" />
      {(!current || reduceMotion) && <Image unoptimized className={styles.poster}
        src="/virtual-assistant/noel.png" fill alt="" />}
    </button>
    {current > 0 && !reduceMotion && (
      <button type="button" className={styles.speaker} onClick={toggleSound}
        aria-label="Музыка танца Люкс" aria-pressed={sound === "on"} disabled={sound === "loading"}
        title={sound === "on" ? "Выключить музыку" : sound === "error" ? "Не удалось загрузить музыку. Повторить" :
          "Включить Firestarter в танце с поднятыми руками"}>
        <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
          strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
          <path d={sound === "on" ? "M16 8q3 4 0 8M19 5q5 7 0 14" : "M16 10l5 5m0-5-5 5"} />
        </svg>
        {sound === "error" && <span role="status">Ошибка загрузки музыки</span>}
      </button>
    )}
    </>
  );
}
