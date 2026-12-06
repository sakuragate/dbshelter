"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, type PointerEvent } from "react";
import { hero } from "@/lib/content";

function useFinePointer() {
  const fine = useRef(false);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => {
      fine.current = media.matches;
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return fine;
}

export function Hero() {
  const reduce = useReducedMotion();
  const finePointer = useFinePointer();
  const artRef = useRef<HTMLElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 70, damping: 18, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 70, damping: 18, mass: 0.4 });

  const imageX = useTransform(x, (value) => value * 8);
  const imageY = useTransform(y, (value) => value * 6);
  const lightX = useTransform(x, (value) => value * 18);
  const lightY = useTransform(y, (value) => value * 14);
  const rotateY = useTransform(x, (value) => value * 3.2);
  const rotateX = useTransform(y, (value) => value * -2.4);
  const artTransform = useMotionTemplate`perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (reduce || !finePointer.current || !artRef.current) return;
    const rect = artRef.current.getBoundingClientRect();
    const nextX = (event.clientX - rect.left) / rect.width - 0.5;
    const nextY = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(Math.max(-0.5, Math.min(0.5, nextX)));
    rawY.set(Math.max(-0.5, Math.min(0.5, nextY)));
  }

  function handlePointerLeave() {
    rawX.set(0);
    rawY.set(0);
  }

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
        ref={artRef}
        className="hero-art"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        style={reduce ? undefined : { transform: artTransform }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <motion.div
          className="hero-image-wrap"
          initial={reduce ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={reduce ? undefined : { x: imageX, y: imageY }}
        >
          <Image
            src="/hero.webp"
            alt={hero.imageAlt}
            width={1254}
            height={1254}
            priority
            className="hero-image"
          />
        </motion.div>
        {!reduce && (
          <motion.div
            className="hero-light"
            aria-hidden="true"
            style={{ x: lightX, y: lightY }}
          >
            <span className="hero-glow hero-glow--ambient" />
            <span className="hero-glow hero-glow--core" />
          </motion.div>
        )}
      </motion.figure>
    </section>
  );
}
