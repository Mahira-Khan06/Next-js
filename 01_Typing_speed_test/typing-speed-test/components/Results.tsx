"use client";

import { useTypingStore, getStats } from "@/store/useTypingStore";

export default function Results() {
  const state = useTypingStore();
  const { wpm, accuracy, correct } = getStats(state);

  return (
    <div className="flex h-44 flex-col items-center justify-center rounded-xl bg-ink text-lite">
      <p className="text-6xl font-semibold tabular-nums">
        {wpm} <span className="text-2xl font-normal text-dozen">wpm</span>
      </p>
      <p className="mt-3 text-dozen">
        {accuracy}% accuracy, {correct} correct characters
      </p>
    </div>
  );
}