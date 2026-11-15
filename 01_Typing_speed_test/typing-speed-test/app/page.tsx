"use client";

import { useEffect } from "react";
import Stats from "@/components/Stats";
import TypingArea from "@/components/TypingArea";
import Results from "@/components/Results";
import { DURATIONS, useTypingStore } from "@/store/useTypingStore";

export default function Home() {
  const { status, duration, setDuration, reset, tick } = useTypingStore();

  // Generate the text on the client only (avoids hydration mismatch)
  useEffect(() => {
    reset();
  }, [reset]);

  // Timer
  useEffect(() => {
    if (status !== "running") return;
    const id = setInterval(tick, 200);
    return () => clearInterval(id);
  }, [status, tick]);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-5 py-10">
      <header className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold text-ink">Typing speed test</h1>
          <p className="mt-1 text-wood">
            {status === "idle" ? "Start typing to begin the timer." : "Keep going."}
          </p>
        </div>

        <div className="flex gap-1 rounded-lg bg-dozen p-1" role="group" aria-label="Test length">
          {DURATIONS.map((d) => (
            <button
              key={d}
              onClick={() => setDuration(d)}
              disabled={status === "running"}
              aria-pressed={duration === d}
              className={`rounded-md px-3 py-1 text-sm transition-colors disabled:opacity-50 ${
                duration === d ? "bg-wood text-lite" : "text-ink hover:bg-finale"
              }`}
            >
              {d}s
            </button>
          ))}
        </div>
      </header>

      <Stats />

      {status === "finished" ? <Results /> : <TypingArea />}

      <button
        onClick={reset}
        className="self-center rounded-lg bg-wood px-6 py-2 text-lite transition-colors hover:bg-ink"
      >
        {status === "finished" ? "Try again" : "Restart"}
      </button>
    </main>
  );
}