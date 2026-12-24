"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimationMixer, DirectionalLight, HemisphereLight, LoopOnce, Mesh, MeshStandardMaterial,
  OrthographicCamera, Scene, SkinnedMesh, Texture, TextureLoader, WebGLRenderer,
  type Object3D,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DanceMusic } from "./noel-music";
import { noelAsset } from "./noel-assets";
import { mountSpeaker } from "./noel-speaker";
import styles from "./VirtualAssistant.module.css";

const titles = ["Танец с подарком", "Падающая звезда", "Снова в танец", "Не смей", "Звезда возвращается"];

function dispose(scene: Object3D) {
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
  const speaker = useRef<HTMLButtonElement>(null);
  const next = useRef<(() => void) | null>(null);
  const music = useRef<DanceMusic | null>(null);
  const [sound, setSound] = useState<"off" | "loading" | "on" | "error">("off");
  const [current, setCurrent] = useState(0);
  const [hasSpeaker, setHasSpeaker] = useState(false);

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
    const button = speaker.current;
    if (!element || !button || reduceMotion || !element.getContext("webgl2", { alpha: true, antialias: true })) return;

    const renderer = new WebGLRenderer({ canvas: element, alpha: true, antialias: true });
    const scene = new Scene();
    const song = music.current = new DanceMusic();
    const camera = new OrthographicCamera(-1.55, 1.55, 1.2, -1.2, .1, 20);
    camera.position.set(0, 1.82, 9);
    camera.lookAt(0, 1.035, 0);
    scene.add(camera);
    let prop: ReturnType<typeof mountSpeaker> | undefined;
    const key = new DirectionalLight(0xffebd7, 2.05);
    key.position.set(-3, 4.8, 4);
    const rim = new DirectionalLight(0xffe8c6, 2.1);
    rim.position.set(1, 3.8, -2.6);
    scene.add(new HemisphereLight(0xfff5f1, 0xbfd5ff, 1.9), key, rim);

    let disposed = false;
    let frame = 0;
    let mixer: AnimationMixer | undefined;
    let index = initial - 1;
    let previous = 0;
    const resize = () => {
      if (!element.clientWidth || !element.clientHeight) return;
      // A single fixed shot fits the full kick, airborne star and raised hands.
      const aspect = element.clientWidth / element.clientHeight;
      const half = Math.max(1.18, 1.43 / aspect);
      camera.right = .135 + half * aspect;
      camera.left = .135 - half * aspect;
      camera.top = half;
      camera.bottom = -half;
      camera.updateProjectionMatrix();
      prop?.place(button, element);
      renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 1.5), 2));
      renderer.setSize(element.clientWidth, element.clientHeight, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    observer.observe(button);
    resize();

    const animate = (time: number) => {
      const seconds = Math.min(.1, (time - previous) / 1000);
      if (seconds < 1 / 60 - .001) {
        frame = requestAnimationFrame(animate);
        return;
      }
      previous = time;
      mixer?.update(seconds);
      prop?.animate(seconds, song.active, song.bass());
      renderer.render(scene, camera);
      frame = requestAnimationFrame(animate);
    };
    const visibility = () => {
      cancelAnimationFrame(frame);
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
    const load = async (file: "noel-speaker.glb" | "noel.glb") => {
      const data = await noelAsset(file);
      if (!disposed) return loader.parseAsync(data, "/virtual-assistant/");
    };
    load("noel-speaker.glb").then((gltf) => {
      if (!gltf) return;
      if (disposed) {
        dispose(gltf.scene);
        return;
      }
      prop = mountSpeaker(gltf.scene, camera);
      prop.place(button, element);
      setHasSpeaker(true);
    }).catch(error => console.error("Could not load the Noel speaker", error));
    load("noel.glb").then((gltf) => {
      if (!gltf) return;
      scene.add(gltf.scene);
      if (disposed) {
        dispose(scene);
        return;
      }
      const player = new AnimationMixer(gltf.scene);
      mixer = player;
      const play = () => {
        player.stopAllAction();
        const action = player.clipAction(gltf.animations[index]);
        action.clampWhenFinished = true;
        action.reset().setLoop(LoopOnce, 1).play();
        player.update(0);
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
    }).catch(error => console.error("Could not load the Noel animation", error));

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
    {!reduceMotion && (
      <button type="button" ref={speaker} className={styles.speaker} onClick={toggleSound}
        style={{ visibility: hasSpeaker && current ? "visible" : "hidden" }}
        aria-label="Музыка танца Люкс" aria-pressed={sound === "on"} disabled={sound === "loading"}
        title={sound === "on" ? "Выключить музыку" : sound === "error" ? "Не удалось загрузить музыку. Повторить" :
          "Включить Firestarter по кругу"}>
        {sound === "error" && <span role="status">Ошибка загрузки музыки</span>}
      </button>
    )}
    </>
  );
}
