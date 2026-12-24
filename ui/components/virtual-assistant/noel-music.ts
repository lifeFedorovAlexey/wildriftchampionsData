const background = .09;
const accent = .38;

export class DanceMusic {
  private context?: AudioContext;
  private audio?: HTMLAudioElement;
  private volume?: GainNode;
  private analyser?: AnalyserNode;
  private bins = new Uint8Array(8);
  private enabled = false;
  private raised = false;

  get active() { return this.enabled; }

  bass() {
    if (!this.enabled || !this.analyser) return 0;
    this.analyser.getByteFrequencyData(this.bins);
    return (Math.max(...this.bins.subarray(1, 5)) / 255) ** 4;
  }

  async enable() {
    const context = this.context ??= new AudioContext();
    if (!this.audio) {
      const audio = new Audio("/virtual-assistant/firestarter.m4a");
      audio.loop = true;
      this.volume = context.createGain();
      this.volume.gain.value = background;
      this.analyser = context.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = .32;
      context.createMediaElementSource(audio).connect(this.analyser).connect(this.volume).connect(context.destination);
      this.audio = audio;
    }
    await Promise.all([context.resume(), this.audio.play()]);
    this.enabled = true;
  }

  // Only change the gain. The recording has its own loop independent of the five clips.
  sync(scene: number, time: number) {
    const raised = this.enabled && scene === 4 && time >= 206 / 30 && time < 344 / 30;
    if (raised === this.raised || !this.context || !this.volume) return;
    this.raised = raised;
    this.volume.gain.setTargetAtTime(raised ? accent : background, this.context.currentTime, raised ? .14 : .24);
  }

  mute() {
    this.enabled = false;
    this.audio?.pause();
    this.sync(0, 0);
  }

  dispose() {
    this.mute();
    this.audio?.removeAttribute("src");
    this.audio?.load();
    void this.context?.close();
  }
}
