"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { assistantAssetUrl, prepareAssistantClip } from "./assistant-media";
import styles from "./VirtualAssistant.module.css";

export type ClipRequest = {
  file: string;
  durationMs: number;
  repeat?: boolean;
};

type Frame = { playbackId: number; url: string };

export default function SpriteAnimator({
  clip,
  playbackId,
  onBoundary,
}: {
  clip: ClipRequest;
  playbackId: number;
  onBoundary: (playbackId: number) => void;
}) {
  const [decodedFrame, setDecodedFrame] = useState<Frame | null>(null);
  const [incomingFrame, setIncomingFrame] = useState<Frame | null>(null);
  const [playableId, setPlayableId] = useState<number | null>(null);
  const objectUrls = useRef(new Set<string>());
  const onPlaybackFailure = useCallback(() => {
    if (clip.repeat) setPlayableId(playbackId);
    else onBoundary(playbackId);
  }, [clip.repeat, onBoundary, playbackId]);

  useEffect(() => {
    let disposed = false;
    prepareAssistantClip(clip.file).then((blob) => {
      if (disposed) return;
      const url = URL.createObjectURL(blob);
      objectUrls.current.add(url);
      setIncomingFrame({ playbackId, url });
    }, () => {
      if (!disposed) onPlaybackFailure();
    });
    return () => { disposed = true; };
  }, [clip.file, onPlaybackFailure, playbackId]);

  // Start animation time after the image loads, not when the network request starts.
  useEffect(() => {
    if (playableId !== playbackId) {
      const watchdog = window.setTimeout(onPlaybackFailure, 6500);
      return () => window.clearTimeout(watchdog);
    }
    if (clip.repeat) {
      const interval = window.setInterval(() => onBoundary(playbackId), clip.durationMs);
      return () => window.clearInterval(interval);
    }
    const timer = window.setTimeout(() => onBoundary(playbackId), clip.durationMs);
    return () => window.clearTimeout(timer);
  }, [clip.durationMs, clip.repeat, onBoundary, onPlaybackFailure, playableId, playbackId]);

  const arriving = incomingFrame?.playbackId === playbackId ? incomingFrame : null;
  const displayed = [decodedFrame, arriving].filter((frame, index, list): frame is Frame =>
    frame !== null && list.findIndex((entry) => entry?.url === frame.url) === index,
  );

  useEffect(() => {
    for (const url of objectUrls.current) {
      if (url === decodedFrame?.url || url === incomingFrame?.url) continue;
      URL.revokeObjectURL(url);
      objectUrls.current.delete(url);
    }
  }, [decodedFrame, incomingFrame]);

  useEffect(() => {
    const urls = objectUrls.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  return (
    <>
      {!decodedFrame ? (
        <Image unoptimized fill src={assistantAssetUrl("poster.webp")} alt="" sizes="(max-width: 640px) 144px, 192px" className={styles.poster} />
      ) : null}
      {displayed.map((frame) => (
        <Image
          key={frame.url}
          unoptimized
          loading="eager"
          fill
          src={frame.url}
          alt=""
          sizes="(max-width: 640px) 144px, 192px"
          className={frame.url === decodedFrame?.url ? styles.clip : styles.preparingClip}
          onLoad={() => {
            if (frame.playbackId !== playbackId) return;
            setDecodedFrame(frame);
            setPlayableId(playbackId);
          }}
          onError={() => {
            if (frame.playbackId === playbackId) onPlaybackFailure();
          }}
        />
      ))}
    </>
  );
}
