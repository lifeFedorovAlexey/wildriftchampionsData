"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  AnimationMixer, DirectionalLight, HemisphereLight, LoopOnce, Mesh, MeshStandardMaterial,
  OrthographicCamera, Scene, SkinnedMesh, Texture, TextureLoader, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import styles from "./NoelPreview.module.css";

const titles = ["Танец с подарком", "Падающая звезда", "Снова в танец", "Не смей", "Звезда возвращается"];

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

const motion = "(prefers-reduced-motion: reduce)";
function subscribe(listener: () => void) {
  const query = window.matchMedia(motion);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

export default function NoelPreview({ initial }: { initial: number }) {
  const [closed, setClosed] = useState(false);
  const reduceMotion = useSyncExternalStore(subscribe, () => window.matchMedia(motion).matches, () => true);
  const canvas = useRef<HTMLCanvasElement>(null);
  const next = useRef<(() => void) | null>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const element = canvas.current;
    if (closed || !element || reduceMotion || !element.getContext("webgl2", { alpha: true, antialias: true })) return;

    const renderer = new WebGLRenderer({ canvas: element, alpha: true, antialias: true });
    const scene = new Scene();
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
    let previous = 0;
    const resize = () => {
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
    loader.load("/virtual-assistant/noel.glb", (gltf) => {
      scene.add(gltf.scene);
      if (disposed) {
        dispose(scene);
        return;
      }
      const player = new AnimationMixer(gltf.scene);
      mixer = player;
      let index = initial - 1;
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
    }, undefined, (error) => console.error("Could not load the Noel animation", error));

    return () => {
      disposed = true;
      next.current = null;
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
      observer.disconnect();
      mixer?.stopAllAction();
      dispose(scene);
      renderer.dispose();
    };
  }, [initial, reduceMotion, closed]);

  if (closed) return null;
  return (
    <aside className={styles.preview} aria-label="Новогодняя Люкс">
      <button type="button" className={styles.stage} onClick={() => next.current?.()}
        disabled={!current || reduceMotion} data-noel={current}
        aria-label={current && !reduceMotion ? titles[current - 1] + ". Следующая сценка" : "Новогодняя Люкс"}>
        <canvas ref={canvas} aria-hidden="true" />
        {(!current || reduceMotion) && <Image unoptimized className={styles.poster}
          src="/virtual-assistant/noel.png" fill alt="" />}
      </button>
      <button type="button" className={styles.close} aria-label="Скрыть новогоднюю Люкс" onClick={() => setClosed(true)}>×</button>
    </aside>
  );
}
