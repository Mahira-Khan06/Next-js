"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { FEATURES } from "@/lib/data";

export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-sand/60 py-20">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <h2 className="font-display text-4xl">Everything in one place</h2>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="h-full rounded-2xl border border-sand bg-cream p-6"
              >
                <p className="font-display text-3xl text-terracotta">0{i + 1}</p>
                <h3 className="mt-3 text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-cocoa">{f.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}