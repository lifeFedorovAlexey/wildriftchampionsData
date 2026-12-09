export const FAERIE_ASSET_PATH = "/virtual-assistant/faerie-lux";
export const ASSISTANT_MINIMIZED = "wr-assistant-minimized-v1";

export const DANCE_CLIPS = [
  { file: "arm-circle-shuffle.webp", label: "Arm Circle Shuffle", durationMs: 10200 },
  { file: "funny-dancing-01.webp", label: "Funny Dancing", durationMs: 8267 },
  { file: "hip-hop-dance-1.webp", label: "Hip-Hop Dance 1", durationMs: 3867 },
  { file: "hip-hop-dance-2.webp", label: "Hip-Hop Dance 2", durationMs: 6667 },
  { file: "hip-hop-dance-3.webp", label: "Hip-Hop Dance 3", durationMs: 5267 },
  { file: "step-hip-hop-dance.webp", label: "Step Hip-Hop Dance", durationMs: 3133 },
  { file: "you-groove.webp", label: "You Groove", durationMs: 14067 },
] as const;

export const CLOSE_CLIP = { file: "close.webp", durationMs: 1600 } as const;

export const IDLE_CLIP = { file: "idle.webp", durationMs: 2400, repeat: true } as const;
