"use client";

import { useEffect, useRef } from "react";
import { useTypingStore } from "@/store/useTypingStore";

export default function TypingArea() {
  const { text, typed, handleInput } = useTypingStore();
  const inputRef = useRef<HTMLInputElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const currentRef = useRef<HTMLSpanElement>(null);

  // Keep focus on the hidden input
  useEffect(() => {
    inputRef.current?.focus();
  }, [text]);

  // Keep the current character in view
  useEffect(() => {
    if (boxRef.current && currentRef.current) {
      boxRef.current.scrollTop = Math.max(currentRef.current.offsetTop - 56, 0);
    }
  }, [typed]);

  let index = 0;
  const words = text.split(" ");

  return (
    <div className="relative">
      <div
        ref={boxRef}
        className="relative h-44 overflow-hidden rounded-xl bg-lite p-6 font-mono text-2xl leading-[2.75rem]"
      >
        {words.map((word, w) => {
          const chars = (w < words.length - 1 ? word + " " : word).split("");
          const start = index;
          index += chars.length;
          return (
            <span key={w} className="inline-block whitespace-pre">
              {chars.map((ch, j) => {
                const i = start + j;
                let cls = "text-toad";
                if (i < typed.length) {
                  cls = typed[i] === ch ? "text-ink" : "rounded-sm bg-wood text-lite";
                }
                const isCurrent = i === typed.length;
                return (
                  <span
                    key={j}
                    ref={isCurrent ? currentRef : undefined}
                    className={`${cls} ${isCurrent ? "rounded-sm bg-dozen" : ""}`}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
          );
        })}
      </div>

      <input
        ref={inputRef}
        value={typed}
        onChange={(e) => handleInput(e.target.value)}
        onPaste={(e) => e.preventDefault()}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Type the text shown above"
        className="absolute inset-0 h-full w-full cursor-text opacity-0"
      />
    </div>
  );
}