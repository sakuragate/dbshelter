"use client";

import { motion, useReducedMotion } from "framer-motion";
import { nav, site } from "@/lib/content";

export function Header() {
  const reduce = useReducedMotion();

  return (
    <motion.header
      className="site-header"
      initial={reduce ? false : { y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="header-inner">
        <a className="brand" href="#top">
          <span className="brand-icon" aria-hidden="true" />
          <span>
            <span className="brand-name">{site.name}</span>
            <span className="brand-sub">{site.tagline}</span>
          </span>
        </a>
        <nav aria-label="メインナビゲーション">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
          <a className="button outline" href="#contact">
            導入について相談する
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
