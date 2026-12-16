import type { AudioAnalysisData } from '../store/usePortfolioStore';

/**
 * 100% procedural Web Audio API sound synthesizer (zero audio files).
 * Layers:
 *  1. Room tone: lowpass-filtered noise + deep harmonic drone (55 Hz / 82.4 Hz)
 *  2. Wind: bandpass noise modulated by an LFO, rising with scroll velocity & depth
 *  3. Ratchet clicks: short filtered noise bursts synchronized to audio-analysis.json onset intervals
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;
  private roomFilter: BiquadFilterNode | null = null;
  private droneOscA: OscillatorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private lastRatchetMs = 0;
  private enabled = false;
  private analysis: AudioAnalysisData | null = null;

  public setAnalysis(data: AudioAnalysisData) {
    this.analysis = data;
  }

  public start() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      this.setEnabled(true);
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    this.masterGain = master;

    // Shared 2-second white noise buffer
    const bufLen = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;

    // 1. ROOM TONE (filtered noise + deep harmonic drone)
    const roomNoise = ctx.createBufferSource();
    roomNoise.buffer = buffer;
    roomNoise.loop = true;

    const roomFilter = ctx.createBiquadFilter();
    roomFilter.type = 'lowpass';
    roomFilter.frequency.value = 160;
    this.roomFilter = roomFilter;

    const roomNoiseGain = ctx.createGain();
    roomNoiseGain.gain.value = 0.14;

    roomNoise.connect(roomFilter);
    roomFilter.connect(roomNoiseGain);
    roomNoiseGain.connect(master);
    roomNoise.start();

    const baseHz = this.analysis?.roomTone.fundamentalHz ?? 55;
    const droneA = ctx.createOscillator();
    droneA.type = 'sine';
    droneA.frequency.value = baseHz;
    this.droneOscA = droneA;

    const droneB = ctx.createOscillator();
    droneB.type = 'triangle';
    droneB.frequency.value = baseHz * 1.498; // fifth

    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.09;

    droneA.connect(droneGain);
    droneB.connect(droneGain);
    droneGain.connect(roomFilter);
    droneA.start();
    droneB.start();

    // 2. WIND (bandpass noise + LFO)
    const windNoise = ctx.createBufferSource();
    windNoise.buffer = buffer;
    windNoise.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = this.analysis?.wind.bandpassCenterHz ?? 480;
    windFilter.Q.value = 2.4;
    this.windFilter = windFilter;

    const windGain = ctx.createGain();
    windGain.gain.value = 0.025;
    this.windGain = windGain;

    // LFO subtly sweeping wind filter cutoff
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.28;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 110;
    lfo.connect(lfoGain);
    lfoGain.connect(windFilter.frequency);
    lfo.start();

    windNoise.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(master);
    windNoise.start();

    this.setEnabled(true);
  }

  public setEnabled(on: boolean) {
    this.enabled = on;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(on ? 0.65 : 0.0001, now, 0.14);
  }

  public update(scrollProgress: number, scrollVelocity: number) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    const speed = Math.min(Math.abs(scrollVelocity), 2.5);

    // Depth modulates room tone resonance & drone pitch
    if (this.roomFilter) {
      const targetCutoff = 140 + (1 - scrollProgress) * 90 + speed * 85;
      this.roomFilter.frequency.setTargetAtTime(targetCutoff, now, 0.12);
    }
    if (this.droneOscA) {
      const baseHz = this.analysis?.roomTone.fundamentalHz ?? 55;
      const depthShift = scrollProgress > 0.84 ? 1.15 : 1 - scrollProgress * 0.14;
      this.droneOscA.frequency.setTargetAtTime(baseHz * depthShift, now, 0.2);
    }

    // Wind rises with scroll speed and well depth
    if (this.windGain && this.windFilter) {
      const targetWindGain = 0.02 + speed * 0.14 + scrollProgress * 0.035;
      const targetWindFreq = (this.analysis?.wind.bandpassCenterHz ?? 480) + speed * 380;
      this.windGain.gain.setTargetAtTime(Math.min(targetWindGain, 0.34), now, 0.08);
      this.windFilter.frequency.setTargetAtTime(targetWindFreq, now, 0.1);
    }

    // 3. RATCHET CLICKS driven by scroll velocity & audio-analysis.json onset interval
    if (speed > 0.06) {
      const baseInterval = this.analysis?.ratchet.meanIntervalMs ?? 190;
      const dynamicInterval = Math.max(46, baseInterval / (0.65 + speed * 2.2));
      const perfNow = performance.now();
      if (perfNow - this.lastRatchetMs >= dynamicInterval) {
        this.lastRatchetMs = perfNow;
        this.triggerRatchetClick(speed);
      }
    }
  }

  public triggerRatchetClick(intensity = 0.5) {
    if (!this.enabled || !this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const centroid = this.analysis?.ratchet.spectralCentroidHz ?? 2600;
    filter.frequency.value = Math.min(4800, Math.max(1200, centroid * (0.85 + Math.random() * 0.3)));
    filter.Q.value = 4.2;

    const env = this.ctx.createGain();
    const peak = Math.min(0.22, 0.06 + intensity * 0.08);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(peak, now + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    src.start(now, Math.random() * 1.2, 0.024);
  }
}

export const soundEngine = new SoundEngine();
