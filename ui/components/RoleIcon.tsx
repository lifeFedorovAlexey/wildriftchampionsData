import type { CSSProperties } from "react";
import { LANE_OPTIONS } from "@/lib/workflow-options";
import styles from "./RoleIcon.module.css";

export function hasRoleIcon(key: string) {
  return LANE_OPTIONS.some((lane) => lane.key === key);
}

export function RoleIcon({
  laneKey,
  size = 32,
}: {
  laneKey: string;
  size?: number;
}) {
  if (!hasRoleIcon(laneKey)) return null;
  const style = {
    width: size,
    height: size,
    backgroundImage: `url("/roles/${laneKey}-base.webp")`,
    "--symbol": `url("/roles/${laneKey}-symbol.webp")`,
  } as CSSProperties;

  return (
    <span className={styles.medallion} style={style} aria-hidden="true">
      <span className={styles.symbol} />
    </span>
  );
}

export default RoleIcon;
