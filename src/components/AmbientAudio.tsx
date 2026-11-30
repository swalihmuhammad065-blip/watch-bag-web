"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type AmbientAudioContextValue = { playing: boolean; toggle: () => Promise<void> };
type AmbientNodes = { context: AudioContext; gain: GainNode };

const AmbientAudioContext = createContext<AmbientAudioContextValue | null>(null);
const chordNotes = [
  [53, 60, 64, 69, 72], // Fmaj7
  [52, 59, 64, 67, 71], // Em7
  [50, 57, 60, 65, 69], // Dm7
  [48, 55, 59, 62, 64, 67], // Cmaj9
];
const chordSeconds = 6.5;
const phraseSeconds = 7.8;

function noteFrequency(midi: number) {
  return 440 * 2 ** ((midi - 69) / 12);
}

function addEnvelope(
  context: AudioContext,
  destination: AudioNode,
  frequency: number,
  waveform: OscillatorType,
  volume: number,
  start: number,
  attack: number,
  release: number,
) {
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  const end = start + phraseSeconds;
  const releaseAt = end - release;
  oscillator.type = waveform;
  oscillator.frequency.value = frequency;
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(volume, start + attack);
  envelope.gain.setValueAtTime(volume, releaseAt);
  envelope.gain.linearRampToValueAtTime(0, end);
  oscillator.connect(envelope);
  envelope.connect(destination);
  oscillator.start(start);
  oscillator.stop(end + 0.05);
}

function scheduleChord(context: AudioContext, master: GainNode, chordIndex: number, start: number) {
  const keysFilter = context.createBiquadFilter();
  keysFilter.type = "lowpass";
  keysFilter.frequency.value = 780;
  keysFilter.Q.value = 0.45;
  keysFilter.connect(master);

  const padFilter = context.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 360;
  padFilter.Q.value = 0.35;
  padFilter.connect(master);

  for (const midi of chordNotes[chordIndex]) {
    const frequency = noteFrequency(midi);
    // Sine fundamentals with a quiet triangle edge give a soft Rhodes-like color.
    addEnvelope(context, keysFilter, frequency, "sine", 0.032, start, 1.1, 2.2);
    addEnvelope(context, keysFilter, frequency * 2, "triangle", 0.0035, start, 1.25, 2.2);
  }

  const root = chordNotes[chordIndex][0];
  addEnvelope(context, padFilter, noteFrequency(root - 12), "sine", 0.055, start, 2.1, 2.8);
  addEnvelope(context, padFilter, noteFrequency(root - 5), "sine", 0.024, start, 2.4, 2.8);
  window.setTimeout(() => {
    keysFilter.disconnect();
    padFilter.disconnect();
  }, (phraseSeconds + 1) * 1000);
}

export function AmbientAudioProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const nodes = useRef<AmbientNodes | null>(null);
  // Browser timer handles are numbers; using that type avoids Node's Timeout
  // declaration leaking into this client component's refs during production builds.
  const suspendTimer = useRef<number | null>(null);
  const scheduleTimer = useRef<number | null>(null);
  const chordIndex = useRef(0);
  const nextChordAt = useRef(0);

  const toggle = useCallback(async () => {
    try {
      let audio = nodes.current;
      if (!audio) {
        const context = new window.AudioContext();
        const gain = context.createGain();
        gain.gain.value = 0;
        gain.connect(context.destination);
        audio = { context, gain };
        nodes.current = audio;
      }

      if (playing) {
        audio.gain.gain.cancelScheduledValues(audio.context.currentTime);
        audio.gain.gain.setValueAtTime(audio.gain.gain.value, audio.context.currentTime);
        audio.gain.gain.linearRampToValueAtTime(0, audio.context.currentTime + 0.8);
        if (scheduleTimer.current !== null) window.clearInterval(scheduleTimer.current);
        scheduleTimer.current = null;
        if (suspendTimer.current !== null) window.clearTimeout(suspendTimer.current);
        suspendTimer.current = window.setTimeout(() => {
          if (nodes.current === audio && audio.context.state === "running") {
            void audio.context.suspend().catch(() => {});
          }
          suspendTimer.current = null;
        }, 900);
        setPlaying(false);
        return;
      }

      if (suspendTimer.current !== null) {
        window.clearTimeout(suspendTimer.current);
        suspendTimer.current = null;
      }
      await audio.context.resume();
      const now = audio.context.currentTime;
      audio.gain.gain.cancelScheduledValues(now);
      audio.gain.gain.setValueAtTime(audio.gain.gain.value, now);
      audio.gain.gain.linearRampToValueAtTime(0.15, now + 1.5);

      chordIndex.current = 0;
      nextChordAt.current = now + 0.08;
      const scheduleNext = () => {
        if (!nodes.current || nodes.current.context.state !== "running") return;
        while (nextChordAt.current < audio!.context.currentTime + 0.15) {
          scheduleChord(audio!.context, audio!.gain, chordIndex.current, nextChordAt.current);
          chordIndex.current = (chordIndex.current + 1) % chordNotes.length;
          nextChordAt.current += chordSeconds;
        }
      };
      scheduleNext();
      scheduleTimer.current = window.setInterval(scheduleNext, 500);
      setPlaying(true);
    } catch {
      // Audio can be unavailable or blocked by browser settings. Keep the UI usable.
      setPlaying(false);
    }
  }, [playing]);

  const value = useMemo(() => ({ playing, toggle }), [playing, toggle]);
  return <AmbientAudioContext.Provider value={value}>{children}</AmbientAudioContext.Provider>;
}

export function useAmbientAudio() {
  const value = useContext(AmbientAudioContext);
  if (!value) throw new Error("useAmbientAudio must be used inside AmbientAudioProvider");
  return value;
}
