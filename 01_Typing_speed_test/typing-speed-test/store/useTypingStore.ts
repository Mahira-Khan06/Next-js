import { create } from "zustand";
import { generateText } from "@/lib/words";

export type Status = "idle" | "running" | "finished";
export const DURATIONS = [15, 30, 60] as const;

export interface TypingState {
  text: string;
  typed: string;
  status: Status;
  duration: number;
  timeLeft: number;
  elapsed: number;
  startedAt: number | null;
  totalTyped: number;
  mistakes: number;
  setDuration: (d: number) => void;
  handleInput: (value: string) => void;
  tick: () => void;
  reset: () => void;
}

export const useTypingStore = create<TypingState>((set, get) => ({
  text: "",
  typed: "",
  status: "idle",
  duration: 30,
  timeLeft: 30,
  elapsed: 0,
  startedAt: null,
  totalTyped: 0,
  mistakes: 0,

  setDuration: (d) => {
    set({ duration: d });
    get().reset();
  },

  reset: () =>
    set({
      text: generateText(),
      typed: "",
      status: "idle",
      timeLeft: get().duration,
      elapsed: 0,
      startedAt: null,
      totalTyped: 0,
      mistakes: 0,
    }),

  handleInput: (raw) => {
    const s = get();
    if (s.status === "finished" || !s.text) return;

    const value = raw.slice(0, s.text.length);
    const startedAt = s.startedAt ?? Date.now();

    let { totalTyped, mistakes } = s;
    for (let i = s.typed.length; i < value.length; i++) {
      totalTyped++;
      if (value[i] !== s.text[i]) mistakes++;
    }

    const done = value.length === s.text.length;
    set({
      typed: value,
      startedAt,
      status: done ? "finished" : "running",
      elapsed: done ? (Date.now() - startedAt) / 1000 : s.elapsed,
      totalTyped,
      mistakes,
    });
  },

  tick: () => {
    const { startedAt, duration, status } = get();
    if (status !== "running" || startedAt === null) return;
    const elapsed = (Date.now() - startedAt) / 1000;
    if (elapsed >= duration) {
      set({ elapsed: duration, timeLeft: 0, status: "finished" });
    } else {
      set({ elapsed, timeLeft: duration - elapsed });
    }
  },
}));

export function getStats(s: TypingState) {
  let correct = 0;
  for (let i = 0; i < s.typed.length; i++) {
    if (s.typed[i] === s.text[i]) correct++;
  }
  const minutes = Math.max(s.elapsed, 1) / 60;
  const wpm = s.elapsed > 0 ? Math.round(correct / 5 / minutes) : 0;
  const accuracy =
    s.totalTyped > 0
      ? Math.round(((s.totalTyped - s.mistakes) / s.totalTyped) * 100)
      : 100;
  return { wpm, accuracy, correct };
}