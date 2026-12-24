type Asset = "noel.glb" | "noel-speaker.glb" | "firestarter.m4a";

// Share in-flight requests with the assistant, including when opened during warm-up.
const assets = new Map<Asset, Promise<ArrayBuffer>>();

export function noelAsset(file: Asset) {
  const cached = assets.get(file);
  if (cached) return cached;
  const request = fetch("/virtual-assistant/" + file, { priority: "low" }).then(response => {
    if (!response.ok) throw new Error(file + " returned " + response.status);
    return response.arrayBuffer();
  }).catch(error => {
    assets.delete(file);
    throw error;
  });
  assets.set(file, request);
  return request;
}

export function scheduleNoelAssets() {
  let idle: number | undefined;
  let timer: number | undefined;
  const warm = () => {
    const poster = new Image();
    poster.fetchPriority = "low";
    poster.src = "/virtual-assistant/noel.png";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    void Promise.allSettled([
      import("./NoelCharacter"),
      noelAsset("noel.glb"),
      noelAsset("noel-speaker.glb"),
      noelAsset("firestarter.m4a"),
    ]);
  };
  const schedule = () => {
    if (window.requestIdleCallback) idle = window.requestIdleCallback(warm, { timeout: 4000 });
    else timer = window.setTimeout(warm, 1500);
  };
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
  return () => {
    window.removeEventListener("load", schedule);
    if (idle !== undefined) window.cancelIdleCallback(idle);
    window.clearTimeout(timer);
  };
}
