"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { mechanism } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Mechanism() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".mechanism-card");
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: index * 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      className="section light"
      aria-labelledby="mechanism-title"
    >
      <div className="wrap">
        <Reveal>
          <h2 id="mechanism-title">{mechanism.title}</h2>
        </Reveal>
        <div className="mechanism">
          {mechanism.items.map((item) => (
            <article
              key={item.title}
              className={`card mechanism-card${reduce ? " is-visible" : ""}`}
            >
              <span className={`mark ${item.mark}`} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
