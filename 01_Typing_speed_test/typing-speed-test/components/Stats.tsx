"use client";

import { useTypingStore, getStats } from "@/store/useTypingStore";

function Item({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex-1 px-6 py-4 text-center">
      <div className="text-4xl font-semibold tabular-nums text-ink">{value}</div>
      <div className="mt-1 text-sm text-wood">{label}</div>
    </div>
  );
}

export default function Stats() {
  const state = useTypingStore();
  const { wpm, accuracy } = getStats(state);

  return (
    <div className="flex divide-x divide-finale rounded-xl border border-finale bg-dozen/40">
      <Item label="seconds left" value={Math.ceil(state.timeLeft)} />
      <Item label="words per minute" value={wpm} />
      <Item label="accuracy" value={`${accuracy}%`} />
    </div>
  );
}