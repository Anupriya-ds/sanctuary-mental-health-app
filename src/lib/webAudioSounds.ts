/**
 * Sanctuary Web Audio Ambient Sound Generator
 * Synthesizes organic soundscapes (Rain, Wind, Ocean, Fire, Chimes) locally
 * using Web Audio API nodes — zero external assets required.
 */

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private activeNodes: Map<string, { gainNode: GainNode; stop: () => void }> = new Map();
  private isInitialized = false;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isInitialized = true;
  }

  public toggleSound(soundId: string, volume: number = 0.5): boolean {
    this.initCtx();
    if (!this.ctx) return false;

    if (this.activeNodes.has(soundId)) {
      this.stopSound(soundId);
      return false;
    } else {
      this.playSound(soundId, volume);
      return true;
    }
  }

  public setVolume(soundId: string, volume: number) {
    const node = this.activeNodes.get(soundId);
    if (node && this.ctx) {
      node.gainNode.gain.setTargetAtTime(volume, this.ctx.currentTime, 0.1);
    }
  }

  public stopSound(soundId: string) {
    const node = this.activeNodes.get(soundId);
    if (node) {
      node.stop();
      this.activeNodes.delete(soundId);
    }
  }

  public stopAll() {
    this.activeNodes.forEach(node => node.stop());
    this.activeNodes.clear();
  }

  public isPlaying(soundId: string): boolean {
    return this.activeNodes.has(soundId);
  }

  private playSound(soundId: string, volume: number) {
    if (!this.ctx) return;

    const masterGain = this.ctx.createGain();
    masterGain.gain.setValueAtTime(volume, this.ctx.currentTime);
    masterGain.connect(this.ctx.destination);

    switch (soundId) {
      case 'rain':
        this.createRainSound(masterGain);
        break;
      case 'wind':
        this.createWindSound(masterGain);
        break;
      case 'ocean':
        this.createOceanSound(masterGain);
        break;
      case 'fire':
        this.createFireplaceSound(masterGain);
        break;
      case 'bell':
        this.createBinauralBell(masterGain);
        break;
    }
  }

  private createRainSound(output: GainNode) {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const outputData = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      outputData[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Pink/Brown filtering for gentle rain
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(output);
    whiteNoise.start();

    this.activeNodes.set('rain', {
      gainNode: output,
      stop: () => {
        try { whiteNoise.stop(); } catch {}
      }
    });
  }

  private createWindSound(output: GainNode) {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(300, this.ctx.currentTime);
    filter.Q.setValueAtTime(3.0, this.ctx.currentTime);

    // LFO for gentle wind gusts
    const lfo = this.ctx.createOscillator();
    lfo.frequency.setValueAtTime(0.15, this.ctx.currentTime);
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(150, this.ctx.currentTime);

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    noise.connect(filter);
    filter.connect(output);

    lfo.start();
    noise.start();

    this.activeNodes.set('wind', {
      gainNode: output,
      stop: () => {
        try { noise.stop(); lfo.stop(); } catch {}
      }
    });
  }

  private createOceanSound(output: GainNode) {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 4;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, this.ctx.currentTime);

    // Wave swell volume automation
    const waveLfo = this.ctx.createOscillator();
    waveLfo.frequency.setValueAtTime(0.1, this.ctx.currentTime); // ~10 sec wave swell cycle
    const waveGain = this.ctx.createGain();
    waveGain.gain.setValueAtTime(0.3, this.ctx.currentTime);

    waveLfo.connect(waveGain.gain);
    noise.connect(filter);
    filter.connect(waveGain);
    waveGain.connect(output);

    waveLfo.start();
    noise.start();

    this.activeNodes.set('ocean', {
      gainNode: output,
      stop: () => {
        try { noise.stop(); waveLfo.stop(); } catch {}
      }
    });
  }

  private createFireplaceSound(output: GainNode) {
    if (!this.ctx) return;
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.2;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(250, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(output);
    noise.start();

    this.activeNodes.set('fire', {
      gainNode: output,
      stop: () => {
        try { noise.stop(); } catch {}
      }
    });
  }

  private createBinauralBell(output: GainNode) {
    if (!this.ctx) return;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    
    // 432 Hz Healing Solfeggio frequency with a 4Hz theta binaural beat
    osc1.frequency.setValueAtTime(432, this.ctx.currentTime);
    osc2.frequency.setValueAtTime(436, this.ctx.currentTime);

    const pan1 = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    const pan2 = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;

    if (pan1 && pan2) {
      pan1.pan.setValueAtTime(-0.8, this.ctx.currentTime);
      pan2.pan.setValueAtTime(0.8, this.ctx.currentTime);

      osc1.connect(pan1);
      pan1.connect(output);
      osc2.connect(pan2);
      pan2.connect(output);
    } else {
      osc1.connect(output);
      osc2.connect(output);
    }

    osc1.start();
    osc2.start();

    this.activeNodes.set('bell', {
      gainNode: output,
      stop: () => {
        try { osc1.stop(); osc2.stop(); } catch {}
      }
    });
  }
}

export const ambientEngine = new AmbientSoundEngine();
