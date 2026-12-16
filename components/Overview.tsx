"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { overview } from "@/lib/content";

function ProtectionCard({
  card,
  isOffline,
}: {
  card: (typeof overview.cards)[number];
  isOffline: boolean;
}) {
  const reduce = useReducedMotion();
  const [inView, setInView] = useState(Boolean(reduce));

  return (
    <motion.div
      className={`protection-shift${inView ? " is-inview" : ""}`}
      initial={reduce ? false : { opacity: 0, y: isOffline ? 36 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.75,
        delay: isOffline ? 0.22 : 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onViewportEnter={() => setInView(true)}
    >
      <article className={`protection-card${isOffline ? " offline" : ""}`}>
        <p className="kicker">{card.kicker}</p>
        <h3>{card.title}</h3>
        {card.paragraphs.map((paragraph, paragraphIndex) => (
          <p key={`${card.title}-${paragraphIndex}`}>
            {paragraph.map((part) =>
              part.strong ? (
                <strong key={part.text}>{part.text}</strong>
              ) : (
                <span key={part.text}>{part.text}</span>
              ),
            )}
          </p>
        ))}
      </article>
    </motion.div>
  );
}

export function Overview() {
  return (
    <section
      className="section protection"
      id="overview"
      aria-labelledby="overview-title"
    >
      <div className="wrap">
        <Reveal>
          <p className="kicker">{overview.kicker}</p>
          <h2 id="overview-title">
            {overview.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
        </Reveal>
        <div className="protection-grid">
          {overview.cards.map((card) => (
            <ProtectionCard
              key={card.title}
              card={card}
              isOffline={card.variant === "offline"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
