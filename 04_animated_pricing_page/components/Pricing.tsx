"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { PLANS } from "@/lib/data";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="mx-auto max-w-5xl scroll-mt-20 px-5 py-20">
      <Reveal className="text-center">
        <h2 className="font-display text-4xl">Simple, honest pricing</h2>
        <p className="mt-2 text-cocoa">Start free. Upgrade when your team grows.</p>
      </Reveal>

      {/* Billing toggle: the highlighted pill slides between the two buttons */}
      <div
        role="group"
        aria-label="Billing period"
        className="mx-auto mt-8 flex w-fit rounded-full bg-sand p-1"
      >
        {[
          { label: "Monthly", value: false },
          { label: "Yearly (save 20%)", value: true },
        ].map((opt) => (
          <button
            key={opt.label}
            onClick={() => setYearly(opt.value)}
            aria-pressed={yearly === opt.value}
            className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              yearly === opt.value ? "text-cream" : "text-cocoa"
            }`}
          >
            {yearly === opt.value && (
              <motion.span
                layoutId="billing-pill"
                className="absolute inset-0 rounded-full bg-terracotta"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{opt.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {PLANS.map((plan, i) => {
          const price = yearly ? plan.yearly : plan.monthly;
          return (
            <Reveal key={plan.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                className={`relative flex h-full flex-col rounded-2xl border p-7 ${
                  plan.popular
                    ? "border-espresso bg-espresso text-cream"
                    : "border-sand bg-white/70"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-7 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-cream">
                    Most popular
                  </span>
                )}
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                <p className={plan.popular ? "text-blush" : "text-cocoa"}>{plan.blurb}</p>

                {/* The number slides out and the new one slides in when the period changes */}
                <div className="relative mt-5 h-14 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={price}
                      initial={{ y: 28, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -28, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="block font-display text-5xl"
                    >
                      ${price}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <p className={`text-sm ${plan.popular ? "text-blush" : "text-cocoa"}`}>
                  {plan.monthly === 0
                    ? "Free forever"
                    : yearly
                      ? `per month, billed $${plan.yearly * 12} yearly`
                      : "per month, billed monthly"}
                </p>

                <ul className="mt-6 flex-1 space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className={plan.popular ? "text-blush" : "text-terracotta"}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <motion.a
                  href="#"
                  whileTap={{ scale: 0.97 }}
                  className={`mt-8 block rounded-full px-5 py-3 text-center font-semibold transition-colors ${
                    plan.popular
                      ? "bg-terracotta text-cream hover:bg-rust"
                      : "border border-cocoa/30 text-cocoa hover:bg-sand"
                  }`}
                >
                  {plan.cta}
                </motion.a>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}