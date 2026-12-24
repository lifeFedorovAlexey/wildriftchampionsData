import { noelAsset } from "./noel-assets";

const background = .09;
const fadeSeconds = 1.5;

export class DanceMusic {
  private context?: AudioContext;
  private audio?: HTMLAudioElement;
  private volume?: GainNode;
  private analyser?: AnalyserNode;
  private bins = new Uint8Array(8);
  private enabled = false;

  get active() { return this.enabled; }

  bass() {
    if (!this.enabled || !this.analyser) return 0;
    this.analyser.getByteFrequencyData(this.bins);
    return (Math.max(...this.bins.subarray(1, 5)) / 255) ** 4;
  }

  async enable() {
    const context = this.context ??= new AudioContext();
    const [, data] = await Promise.all([context.resume(), noelAsset("firestarter.m4a")]);
    if (context.state === "closed") return;
    if (!this.audio) {
      const audio = new Audio(URL.createObjectURL(new Blob([data], { type: "audio/mp4" })));
      audio.loop = true;
      this.volume = context.createGain();
      this.volume.gain.value = 0;
      audio.onplaying = audio.onseeked = () => this.scheduleFades();
      this.analyser = context.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = .32;
      context.createMediaElementSource(audio).connect(this.analyser).connect(this.volume).connect(context.destination);
      this.audio = audio;
    }
    await this.audio.play();
    this.enabled = true;
  }

  // A native media loop seeks back to zero. Schedule the envelope on the audio clock.
  private scheduleFades() {
    if (!this.audio || this.audio.paused || !this.context || !this.volume) return;
    const remaining = this.audio.duration - this.audio.currentTime;
    if (!Number.isFinite(remaining) || remaining <= 0) return;
    const now = this.context.currentTime;
    const gain = this.volume.gain;
    const fadeIn = Math.max(0, fadeSeconds - this.audio.currentTime);
    const fadeOut = Math.max(0, remaining - fadeSeconds);
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(background * Math.min(1 - fadeIn / fadeSeconds, remaining / fadeSeconds), now);
    if (fadeIn > 0) gain.linearRampToValueAtTime(background, now + fadeIn);
    if (fadeOut > 0) gain.setValueAtTime(background, now + fadeOut);
    gain.linearRampToValueAtTime(0, now + remaining);
  }

  mute() {
    this.enabled = false;
    this.audio?.pause();
  }

  dispose() {
    this.mute();
    if (this.audio) URL.revokeObjectURL(this.audio.src);
    this.audio?.removeAttribute("src");
    this.audio?.load();
    void this.context?.close();
  }
}
