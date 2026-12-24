"use client";

import { useEffect, useRef } from "react";
import { startSnowfall } from "./snow";

export default function Snowfall() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const layer = canvas.current;
    if (!layer) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    const sync = () => {
      stop?.();
      stop = reduced.matches ? undefined : startSnowfall(layer);
    };
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      stop?.();
      reduced.removeEventListener("change", sync);
    };
  }, []);

  return <canvas ref={canvas} className="snowfall" aria-hidden="true" />;
}
