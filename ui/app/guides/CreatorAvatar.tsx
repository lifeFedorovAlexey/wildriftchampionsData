"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./creator-avatar.module.css";

const channelAvatars: Readonly<Record<string, string>> = {
  inq: "/creator-avatars/inq.webp",
  kp4: "/creator-avatars/kp4.webp",
  kazur: "/creator-avatars/kazur.webp",
};

type Props = {
  id: string;
  name: string;
  size?: number;
  className?: string;
};

export default function CreatorAvatar({ id, name, size = 32, className }: Props) {
  const [imageFailed, setImageFailed] = useState(false);
  const src = channelAvatars[id];
  const classNames = [styles.avatar, className].filter(Boolean).join(" ");
  const avatarStyle = { width: size, height: size, flex: "0 0 auto" as const };
  const initials = Array.from(name)
    .filter((character) => /[\p{L}\p{N}]/u.test(character))
    .slice(0, 2)
    .join("")
    .toLocaleUpperCase();

  if (!src || imageFailed) {
    return (
      <span className={classNames} style={avatarStyle} aria-hidden="true">
        {initials || "?"}
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt=""
      width={size}
      height={size}
      className={classNames}
      style={avatarStyle}
      unoptimized
      onError={() => setImageFailed(true)}
    />
  );
}
