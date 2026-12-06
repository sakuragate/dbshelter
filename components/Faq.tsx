"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { faq } from "@/lib/content";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section className="section light" id="faq">
      <div className="wrap faq-grid">
        <Reveal>
          <h2>{faq.title}</h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="faq-list">
            {faq.items.map((item, index) => {
              const open = openIndex === index;
              return (
                <div
                  key={item.q}
                  className={`faq-item${open ? " is-open" : ""}`}
                >
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">
                      {open ? "−" : "＋"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div
                        key="content"
                        initial={
                          reduce ? false : { height: 0, opacity: 0 }
                        }
                        animate={{ height: "auto", opacity: 1 }}
                        exit={
                          reduce
                            ? undefined
                            : { height: 0, opacity: 0 }
                        }
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="faq-panel"
                      >
                        <p>{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
