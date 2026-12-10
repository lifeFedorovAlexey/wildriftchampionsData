"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./creator-avatar.module.css";

const channelAvatars: Readonly<Record<string, string>> = {
  inq: "/creator-avatars/inq.webp",
  kp4: "/creator-avatars/kp4.webp",
  kazur: "/creator-avatars/kazur.webp",
  rebengga: "/creator-avatars/rebengga.jpg",
  personazh: "/creator-avatars/personazh.jpg",
  infirst: "/creator-avatars/infirst.jpg",
  valhalla: "/creator-avatars/valhalla.jpg",
  griif: "/creator-avatars/griif.jpg",
  lego: "/creator-avatars/lego.jpg",
  wood: "/creator-avatars/wood.jpg",
  pooh: "/creator-avatars/pooh.jpg",
  carrot: "/creator-avatars/carrot.jpg",
  gorynych: "/creator-avatars/gorynych.jpg",
  dowiero: "/creator-avatars/dowiero.jpg",
  unfr: "/creator-avatars/unfr.jpg",
  usaty: "/creator-avatars/usaty.jpg",
  hydro: "/creator-avatars/hydro.jpg",
  sosa: "/creator-avatars/sosa.jpg",
  trak: "/creator-avatars/trak.jpg",
  anlok: "/creator-avatars/anlok.jpg",
  sharp: "/creator-avatars/sharp.jpg",
  emerok: "/creator-avatars/emerok.jpg",
  kdu: "/creator-avatars/kdu.jpg",
  rgc: "/creator-avatars/rgc.jpg",
  godiksan: "/creator-avatars/godiksan.jpg",
  lingshuang: "/creator-avatars/lingshuang.jpg",
  naru: "/creator-avatars/naru.jpg",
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
