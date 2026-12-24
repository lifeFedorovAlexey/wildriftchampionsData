// The final dance begins on frame 190. Both arms are up for frames 206–343.
const cueStart = 206 / 30;

export class DanceMusic {
  private context?: AudioContext;
  private clip?: AudioBuffer;
  private playing?: AudioBufferSourceNode;
  private analyser?: AnalyserNode;
  private bins = new Uint8Array(8);
  private enabled = false;
  private readonly abort = new AbortController();

  get active() { return this.enabled; }

  bass() {
    if (!this.playing || !this.analyser) return 0;
    this.analyser.getByteFrequencyData(this.bins);
    return (Math.max(...this.bins.subarray(1, 5)) / 255) ** 4;
  }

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
    if (!this.analyser) {
      this.analyser = this.context.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = .32;
      this.analyser.connect(this.context.destination);
    }
    source.connect(volume).connect(this.analyser);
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
