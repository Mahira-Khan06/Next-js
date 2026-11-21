"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { btnGhost, btnPrimary } from "@/components/ui";

const TASKS = [
  { label: "Draft launch plan", done: true },
  { label: "Review designs", done: true },
  { label: "Ship version 1.2", done: false },
];

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-5xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28">
      <div>
        <Reveal>
          <h1 className="font-display text-5xl leading-tight md:text-6xl">
            Plan the work. Ship it calmly.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-md text-lg text-cocoa">
            Kiln brings tasks, docs and deadlines into one warm, simple workspace your whole team
            will actually use.
          </p>
        </Reveal>
        <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-3">
          <motion.a href="#pricing" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className={btnPrimary}>
            Start free
          </motion.a>
          <motion.a href="#features" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className={btnGhost}>
            See features
          </motion.a>
        </Reveal>
      </div>

      <div className="relative">
        <motion.div
          className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-blush"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-6 -right-4 h-16 w-16 rounded-full bg-terracotta/80"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative rounded-2xl border border-sand bg-white/80 p-6 shadow-lg shadow-blush/30">
          <p className="text-sm font-semibold text-cocoa">This week</p>
          <ul className="mt-4 space-y-3">
            {TASKS.map((task, i) => (
              <motion.li
                key={task.label}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.15, duration: 0.4 }}
                className="flex items-center gap-3 rounded-lg bg-cream px-4 py-3"
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border text-xs ${
                    task.done
                      ? "border-terracotta bg-terracotta text-cream"
                      : "border-cocoa/40"
                  }`}
                >
                  {task.done ? "✓" : ""}
                </span>
                <span className={task.done ? "text-cocoa line-through" : "font-medium"}>
                  {task.label}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}