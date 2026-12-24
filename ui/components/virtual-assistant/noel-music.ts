// The final dance begins on frame 190. Both arms are up for frames 206–343.
const cueStart = 206 / 30;

export class DanceMusic {
  private context?: AudioContext;
  private clip?: AudioBuffer;
  private playing?: AudioBufferSourceNode;
  private enabled = false;
  private readonly abort = new AbortController();

  async enable() {
    const context = this.context ??= new AudioContext();
    await context.resume();
    if (!this.clip) {
      const response = await fetch("/virtual-assistant/firestarter.wav", { signal: this.abort.signal });
      if (!response.ok) throw new Error("Dance audio unavailable");
      this.clip = await context.decodeAudioData(await response.arrayBuffer());
    }
    this.enabled = true;
  }

  sync(scene: number, time: number) {
    const offset = time - cueStart;
    if (!this.enabled || !this.context || !this.clip || scene !== 4 || offset < 0 || offset >= this.clip.duration) {
      this.stop();
      return;
    }
    if (this.playing) return;
    const source = this.context.createBufferSource();
    source.buffer = this.clip;
    const volume = this.context.createGain();
    volume.gain.value = .45;
    source.connect(volume).connect(this.context.destination);
    source.start(0, offset);
    this.playing = source;
  }

  stop() {
    this.playing?.stop();
    this.playing = undefined;
  }

  mute() {
    this.enabled = false;
    this.stop();
  }

  dispose() {
    this.mute();
    this.abort.abort();
    void this.context?.close();
  }
}
