"use client";

import { Reveal } from "@/components/Reveal";
import { environment } from "@/lib/content";

export function Environment() {
  return (
    <section className="section" id="environment">
      <div className="wrap environment">
        <Reveal>
          <h2>{environment.title}</h2>
          <p className="section-intro">{environment.intro}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="specs">
            {environment.specs.map((spec) => (
              <div key={spec.term}>
                <dt>{spec.term}</dt>
                <dd>{spec.description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
