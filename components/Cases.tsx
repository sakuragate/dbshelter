"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { cases } from "@/lib/content";

function CaseCard({
  item,
  index,
}: {
  item: (typeof cases.items)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [22 - index * 8, -22 + index * 8],
  );

  return (
    <motion.div
      ref={ref}
      className="case-shift"
      initial={reduce ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.7,
        delay: 0.1 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={reduce ? undefined : { x }}
    >
      <article className="card case-card">
        <time dateTime={item.date}>{item.dateLabel}</time>
        <h3>
          {item.org}
          <span>{item.impact}</span>
        </h3>
        <p>{item.body}</p>
        <a href={item.href} target="_blank" rel="noreferrer">
          {item.linkLabel}
        </a>
      </article>
    </motion.div>
  );
}

export function Cases() {
  return (
    <section className="section" id="cases" aria-labelledby="cases-title">
      <div className="wrap">
        <Reveal>
          <p className="kicker">{cases.kicker}</p>
          <h2 id="cases-title">{cases.title}</h2>
        </Reveal>
        <div className="case-grid">
          {cases.items.map((item, index) => (
            <CaseCard key={item.org} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
