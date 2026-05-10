type AmbientEngine = {
  resume: () => void;
  setMelodySpeed: (speed: number) => void;
  setVolume: (volume: number) => void;
  stop: () => void;
};

type WebAudioContext = AudioContext & {
  createGain(): GainNode;
};

const BPM = 72;
const BEAT = 60 / BPM;
const BAR = BEAT * 4;
const LOOP_BARS = 16;

function volumeToGain(volume: number) {
  const normalized = Math.min(100, Math.max(0, volume)) / 100;
  return 0.01 + normalized ** 1.6 * 0.58;
}

function speedToRate(speed: number) {
  return Math.min(180, Math.max(55, speed)) / 100;
}

const padChords = [
  ["A3", "C4", "E4", "B4"],
  ["F3", "A3", "C4", "E4"],
  ["C3", "E3", "G3", "B3"],
  ["G3", "B3", "D4", "E4"],
  ["A3", "C4", "E4", "B4"],
  ["F3", "A3", "C4", "E4"],
  ["D3", "F3", "A3", "C4", "E4"],
  ["E3", "A3", "B3", "D4"],
  ["A3", "C4", "E4", "B4"],
  ["F3", "A3", "C4", "E4"],
  ["C3", "E3", "G3", "B3"],
  ["G3", "B3", "D4", "E4"],
  ["D3", "F3", "A3", "C4", "E4"],
  ["F3", "A3", "C4", "E4"],
  ["E3", "A3", "B3", "D4"],
  ["A3", "C4", "E4", "B4"],
] as const;

const melody = [
  "A4", "C5", "B4", "E4",
  "A4", "G4", "E4", "C4",
  "E4", "G4", "B4", "G4",
  "D4", "E4", "G4", "B4",
  "A4", "C5", "B4", "E4",
  "A4", "G4", "E4", "C4",
  "F4", "A4", "E4", "D4",
  "B3", "E4", "G#4", "E4",
  "A4", "C5", "E5", "B4",
  "A4", "G4", "E4", "C4",
  "E4", "G4", "B4", "C5",
  "D4", "E4", "G4", "B4",
  "F4", "A4", "E4", "D4",
  "C4", "E4", "A4", "G4",
  "B3", "E4", "G#4", "B4",
  "A4", "E4", "C4", "A3",
] as const;

const bassline = [
  "A2", "F2", "C2", "G2",
  "A2", "F2", "D2", "E2",
  "A2", "F2", "C2", "G2",
  "D2", "F2", "E2", "A2",
] as const;

const noteOffsets: Record<string, number> = {
  C: -9,
  "C#": -8,
  D: -7,
  "D#": -6,
  E: -5,
  F: -4,
  "F#": -3,
  G: -2,
  "G#": -1,
  A: 0,
  "A#": 1,
  B: 2,
};

function noteFrequency(note: string) {
  const match = /^([A-G]#?)(\d)$/.exec(note);
  if (!match) return 440;
  const [, pitch, octave] = match;
  const semitoneFromA4 = noteOffsets[pitch] + (Number(octave) - 4) * 12;
  return 440 * 2 ** (semitoneFromA4 / 12);
}

function scheduleEnvelope(gain: AudioParam, start: number, peak: number, attack: number, decay: number, sustain = 0) {
  gain.cancelScheduledValues(start);
  gain.setValueAtTime(0.0001, start);
  gain.exponentialRampToValueAtTime(Math.max(peak, 0.0001), start + attack);
  gain.exponentialRampToValueAtTime(Math.max(sustain || peak * 0.35, 0.0001), start + attack + decay);
}

function createNoiseBuffer(context: AudioContext, seconds: number) {
  const buffer = context.createBuffer(1, Math.floor(context.sampleRate * seconds), context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let index = 0; index < data.length; index += 1) {
    data[index] = Math.random() * 2 - 1;
  }
  return buffer;
}

function schedulePad(context: WebAudioContext, destination: AudioNode, start: number, notes: readonly string[], duration: number) {
  notes.forEach((note, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const filter = context.createBiquadFilter();

    oscillator.type = "sine";
    oscillator.frequency.value = noteFrequency(note) * (index % 2 ? 1.002 : 0.998);
    filter.type = "lowpass";
    filter.frequency.value = 720;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.012, start + 1.2);
    gain.gain.setValueAtTime(0.012, start + duration - 1.2);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    oscillator.connect(filter);
    filter.connect(gain);
    gain.connect(destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.2);
  });
}

function schedulePiano(context: WebAudioContext, destination: AudioNode, start: number, note: string) {
  const fundamental = context.createOscillator();
  const color = context.createOscillator();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();

  fundamental.type = "sine";
  color.type = "triangle";
  fundamental.frequency.value = noteFrequency(note);
  color.frequency.value = noteFrequency(note) * 2;
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1800, start);
  filter.frequency.exponentialRampToValueAtTime(720, start + 0.9);
  scheduleEnvelope(gain.gain, start, 0.045, 0.015, 0.8, 0.0001);

  fundamental.connect(filter);
  color.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  fundamental.start(start);
  color.start(start);
  fundamental.stop(start + 1.15);
  color.stop(start + 1.15);
}

function scheduleBass(context: WebAudioContext, destination: AudioNode, start: number, note: string) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = noteFrequency(note);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.022, start + 0.08);
  gain.gain.setValueAtTime(0.022, start + BAR - 0.5);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + BAR - 0.05);

  oscillator.connect(gain);
  gain.connect(destination);
  oscillator.start(start);
  oscillator.stop(start + BAR);
}

function scheduleKick(context: WebAudioContext, destination: AudioNode, start: number) {
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(80, start);
  oscillator.frequency.exponentialRampToValueAtTime(45, start + 0.18);
  scheduleEnvelope(gain.gain, start, 0.035, 0.01, 0.2, 0.0001);
  oscillator.connect(gain);
  gain.connect(destination);
  oscillator.start(start);
  oscillator.stop(start + 0.28);
}

function scheduleNoiseHit(
  context: WebAudioContext,
  destination: AudioNode,
  noiseBuffer: AudioBuffer,
  start: number,
  options: { frequency: number; q: number; gain: number; duration: number },
) {
  const noise = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();

  noise.buffer = noiseBuffer;
  filter.type = "bandpass";
  filter.frequency.value = options.frequency;
  filter.Q.value = options.q;
  scheduleEnvelope(gain.gain, start, options.gain, 0.01, options.duration, 0.0001);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(destination);
  noise.start(start);
  noise.stop(start + options.duration + 0.06);
}

export function createAmbientEngine(volume = 78, melodySpeed = 100): AmbientEngine | null {
  const AudioContextCtor = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContextCtor) return null;

  const context = new AudioContextCtor();
  const master = context.createGain();
  const music = context.createGain();
  const melodyGain = context.createGain();
  const texture = context.createGain();
  const noiseBuffer = createNoiseBuffer(context, 2);
  let loopScheduler: number | undefined;
  let melodyScheduler: number | undefined;
  let melodyNoteIndex = 0;
  let nextMelodyNoteTime = context.currentTime + 0.12;
  let melodyRate = speedToRate(melodySpeed);

  master.gain.value = volumeToGain(volume);
  music.gain.value = 0.85;
  melodyGain.gain.value = 0.95;
  texture.gain.value = 0.055;
  music.connect(master);
  melodyGain.connect(master);
  texture.connect(master);
  master.connect(context.destination);

  const hum = context.createOscillator();
  const rain = context.createBufferSource();
  const rainFilter = context.createBiquadFilter();
  hum.type = "sine";
  hum.frequency.value = 46;
  rain.buffer = noiseBuffer;
  rain.loop = true;
  rainFilter.type = "lowpass";
  rainFilter.frequency.value = 900;
  hum.connect(texture);
  rain.connect(rainFilter);
  rainFilter.connect(texture);
  hum.start();
  rain.start();

  function scheduleLoop(start: number) {
    padChords.forEach((chord, barIndex) => {
      const barStart = start + barIndex * BAR;
      if (barIndex === 7) {
        schedulePad(context, music, barStart, chord, BAR / 2);
        schedulePad(context, music, barStart + BAR / 2, ["E3", "G#3", "B3", "D4"], BAR / 2);
      } else {
        schedulePad(context, music, barStart, chord, BAR);
      }

      scheduleBass(context, music, barStart, bassline[barIndex]);
      scheduleNoiseHit(context, music, noiseBuffer, barStart + 2 * BEAT, {
        frequency: 1500,
        q: 0.7,
        gain: 0.012,
        duration: 0.36,
      });
      scheduleNoiseHit(context, music, noiseBuffer, barStart, {
        frequency: 6200,
        q: 1.5,
        gain: 0.006,
        duration: 0.08,
      });
      scheduleNoiseHit(context, music, noiseBuffer, barStart + 2 * BEAT, {
        frequency: 6200,
        q: 1.5,
        gain: 0.005,
        duration: 0.08,
      });
      if (barIndex % 2 === 0) {
        scheduleKick(context, music, barStart);
      }
    });

  }

  function queueNextLoop(start: number) {
    scheduleLoop(start);
    loopScheduler = window.setTimeout(() => queueNextLoop(start + LOOP_BARS * BAR), (LOOP_BARS * BAR - 1) * 1000);
  }

  function scheduleMelodyLookahead() {
    const lookaheadEnd = context.currentTime + 0.36;
    while (nextMelodyNoteTime < lookaheadEnd) {
      schedulePiano(context, melodyGain, nextMelodyNoteTime, melody[melodyNoteIndex % melody.length]);
      melodyNoteIndex += 1;
      nextMelodyNoteTime += BEAT / melodyRate;
    }
    melodyScheduler = window.setTimeout(scheduleMelodyLookahead, 100);
  }

  queueNextLoop(context.currentTime + 0.08);
  scheduleMelodyLookahead();

  return {
    resume: () => {
      if (context.state === "suspended") {
        void context.resume();
      }
    },
    setMelodySpeed: (nextSpeed: number) => {
      melodyRate = speedToRate(nextSpeed);
    },
    setVolume: (nextVolume: number) => {
      master.gain.cancelScheduledValues(context.currentTime);
      master.gain.setTargetAtTime(volumeToGain(nextVolume), context.currentTime, 0.08);
    },
    stop: () => {
      if (loopScheduler !== undefined) {
        window.clearTimeout(loopScheduler);
      }
      if (melodyScheduler !== undefined) {
        window.clearTimeout(melodyScheduler);
      }
      hum.stop();
      rain.stop();
      void context.close();
    },
  };
}

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}
