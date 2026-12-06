"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { hero } from "@/lib/content";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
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
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {index === hero.highlightIndex ? <strong>{line}</strong> : line}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          重要なデータベースを、本番環境とは管理権限を分けた環境で
          <span className="keep">バックアップ。</span>
          サイバー攻撃後の復旧に備えます。
        </motion.p>
        <motion.a
          className="button fill"
          href="#contact"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduce ? undefined : { scale: 1.03 }}
          whileTap={reduce ? undefined : { scale: 0.98 }}
        >
          {hero.cta}
        </motion.a>
      </div>
      <motion.figure
        className="hero-art"
        initial={reduce ? false : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src="/hero.webp"
          alt={hero.imageAlt}
          width={1254}
          height={1254}
          priority
          className="hero-image"
        />
        <div className="hero-glow" aria-hidden="true" />
      </motion.figure>
    </section>
  );
}
