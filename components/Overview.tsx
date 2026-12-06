"use client";

import { Reveal } from "@/components/Reveal";
import { overview } from "@/lib/content";

export function Overview() {
  return (
    <section id="overview" className="section">
      <div className="wrap overview">
        <Reveal>
          <p className="kicker">{overview.kicker}</p>
          <h2>
            {overview.titleLines[0]}
            <br />
            {overview.titleLines[1]}
          </h2>
        </Reveal>
        <Reveal className="copy" delay={0.12}>
          {overview.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 16)}>{paragraph}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
