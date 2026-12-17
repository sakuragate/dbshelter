"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/lib/content";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-photo">
        <motion.div
          className="hero-photo-frame"
          initial={reduce ? false : { scale: 1.04 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease }}
        >
          <Image
            src="/957155248_1507080024714151_7776255415080588080_n.jpg"
            alt={hero.imageAlt}
            fill
            preload
            sizes="100vw"
            className="hero-image"
          />
        </motion.div>
        <div className="hero-scrim" aria-hidden="true" />
      </div>
      <div className="hero-copy">
        <h1 id="hero-title">
          {hero.lines.map((line, index) => (
            <motion.span
              key={line}
              initial={reduce ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.15 + index * 0.12,
                ease,
              }}
            >
              {index === hero.highlightIndex ? <strong>{line}</strong> : line}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease }}
        >
          {hero.lead}
        </motion.p>
        <motion.a
          className="hero-cta"
          href="#contact"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.7, ease }}
          whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
          whileTap={reduce ? undefined : { scale: 0.98 }}
        >
          {hero.cta}
          <svg viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M3.5 9h11M10 4.5 14.5 9 10 13.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.a>
      </div>
    </section>
  );
}
