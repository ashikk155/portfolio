import type { SceneId } from "@/content/site";

/** Every sound is synthesised here, so there are no audio files to download. */
export class Sound {
  on = false;
  private ctx?: AudioContext;
  private out!: GainNode;
  private echo!: DelayNode;
  private windGain!: GainNode;
  private windTone!: BiquadFilterNode;
  private pad: OscillatorNode[] = [];
  private noise!: AudioBuffer;
  private beats = new Map<string, number>();

  async toggle() {
    if (!this.ctx) this.build();
    this.on = !this.on;
    const c = this.ctx!;
    if (this.on) await c.resume();
    this.out.gain.setTargetAtTime(this.on ? 0.55 : 0, c.currentTime, 0.12);
    if (this.on) this.chime(0);
    return this.on;
  }

  private build() {
    const c = (this.ctx = new AudioContext());
    const limit = c.createDynamicsCompressor();
    limit.connect(c.destination);
    this.out = c.createGain(); this.out.gain.value = 0; this.out.connect(limit);
    this.echo = c.createDelay(1); this.echo.delayTime.value = 0.31;
    const feedback = c.createGain(); feedback.gain.value = 0.38;
    this.echo.connect(feedback).connect(this.echo); this.echo.connect(this.out);

    this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const wind = c.createBufferSource(); wind.buffer = this.noise; wind.loop = true;
    this.windTone = c.createBiquadFilter(); this.windTone.type = "bandpass"; this.windTone.Q.value = 0.8; this.windTone.frequency.value = 300;
    this.windGain = c.createGain(); this.windGain.gain.value = 0;
    wind.connect(this.windTone).connect(this.windGain).connect(this.out); wind.start();

    const padGain = c.createGain(); padGain.gain.value = 0.035; padGain.connect(this.out);
    this.pad = [110, 164.8].map((f) => { const o = c.createOscillator(); o.type = "sine"; o.frequency.value = f; o.connect(padGain); o.start(); return o; });
  }

  private tone(freq: number, to: number, length: number, volume: number, type: OscillatorType = "sine", delay = 0, wet = false) {
    if (!this.on || !this.ctx) return;
    const c = this.ctx, t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + length);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(volume, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    o.connect(g).connect(this.out); if (wet) g.connect(this.echo);
    o.start(t); o.stop(t + length + 0.05);
  }
  private burst(from: number, to: number, length: number, volume: number) {
    if (!this.on || !this.ctx) return;
    const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; f.type = "bandpass"; f.Q.value = 1.4;
    f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + length);
    g.gain.setValueAtTime(volume, t); g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    s.connect(f).connect(g).connect(this.out); g.connect(this.echo); s.start(t, Math.random()); s.stop(t + length);
  }

  /** A soft two-note bell when a chapter arrives. */
  chime(chapter: number) {
    const scale = [0, 3, 5, 7, 10], n = (k: number) => 220 * 2 ** ((scale[k % 5] + 12 * Math.floor((k % 10) / 5)) / 12);
    const root = n(chapter);
    this.tone(root * 2, root * 2, 1.3, 0.13, "triangle", 0, true);
    this.tone(root * 3, root * 3, 1.5, 0.06, "sine", 0.09, true);
    if (this.on && this.ctx) this.pad.forEach((o, i) => o.frequency.setTargetAtTime((root / 2) * (i ? 1.5 : 1), this.ctx!.currentTime, 0.5));
  }
  /** Air moving, louder the faster the page scrolls. */
  wind(speed: number) {
    if (!this.ctx) return;
    const s = Math.min(1, Math.abs(speed) / 60), t = this.ctx.currentTime;
    this.windGain.gain.setTargetAtTime(s * 0.32, t, 0.08);
    this.windTone.frequency.setTargetAtTime(260 + s * 1500, t, 0.1);
  }
  shock() { this.tone(170, 34, 0.6, 0.6); this.burst(2600, 160, 0.7, 0.35); }

  /** Sounds locked to what the particles are doing. */
  follow(scene: SceneId, t: number) {
    if (!this.on) return;
    const hit = (key: string, v: number) => { const k = Math.floor(v), old = this.beats.get(key); this.beats.set(key, k); return old !== undefined && k === old + 1; };
    if (scene === "house" && hit("heart", (t * 1.7) / Math.PI + 0.5)) { this.tone(72, 42, 0.2, 0.6); this.tone(62, 38, 0.24, 0.42, "sine", 0.19); }
    if (scene === "gate" && hit("gate", t * 3.2)) this.tone(520 + Math.random() * 700, 190, 0.09, 0.07, "square", 0, true);
    if (scene === "person" && hit("fall", t * 0.15 + 0.05 - 0.45)) { this.tone(120, 32, 0.4, 0.7); [0.35, 0.6].forEach((d) => this.tone(880, 880, 0.14, 0.1, "square", d)); }
  }
  close() { void this.ctx?.close(); }
}
