"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function Header() {
  // Progress bar that fills as you scroll down the page
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <header className="sticky top-0 z-20 border-b border-sand bg-cream/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
        <a href="#" className="font-display text-2xl">
          Kiln
        </a>
        <div className="flex items-center gap-6 text-sm font-medium text-cocoa">
          <a href="#features" className="hidden hover:text-terracotta sm:inline">
            Features
          </a>
          <a href="#pricing" className="hidden hover:text-terracotta sm:inline">
            Pricing
          </a>
          <a href="#faq" className="hidden hover:text-terracotta sm:inline">
            FAQ
          </a>
          <a
            href="#pricing"
            className="rounded-full bg-espresso px-4 py-2 text-cream transition-colors hover:bg-terracotta"
          >
            Get started
          </a>
        </div>
      </nav>
      <motion.div
        style={{ scaleX }}
        className="absolute bottom-0 left-0 h-0.5 w-full origin-left bg-terracotta"
      />
    </header>
  );
}