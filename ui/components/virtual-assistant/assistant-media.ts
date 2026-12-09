import { FAERIE_ASSET_PATH } from "./assistant-config";

const CLIP_REVISION = "raised-gaze-v3";
const clipCache = new Map<string, Promise<Blob>>();

export function assistantAssetUrl(file: string) {
  return `${FAERIE_ASSET_PATH}/${file}?v=${CLIP_REVISION}`;
}

export function prepareAssistantClip(file: string) {
  const cached = clipCache.get(file);
  if (cached) return cached;

  const requested = fetch(assistantAssetUrl(file), {
    cache: "force-cache",
    signal: AbortSignal.timeout(5000),
  }).then((response) => {
    if (!response.ok) throw new Error(`Assistant clip unavailable: ${file}`);
    return response.blob();
  }).catch((error: unknown) => {
    clipCache.delete(file);
    throw error;
  });
  clipCache.set(file, requested);
  return requested;
}
