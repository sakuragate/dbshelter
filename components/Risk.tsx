"use client";

import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { risk } from "@/lib/content";

export function Risk() {
  return (
    <section className="risk section" id="risk" aria-labelledby="risk-title">
      <div className="wrap">
        <Reveal>
          <p className="kicker">{risk.kicker}</p>
          <h2 id="risk-title">
            {risk.titleLines[0]}
            <br />
            <strong>{risk.titleLines[1]}</strong>
          </h2>
          <p className="section-intro">{risk.intro}</p>
        </Reveal>
        <div className="risk-data">
          {risk.stats.map((stat, index) => (
            <Reveal key={stat.title} delay={0.1 * index} y={36}>
              <article className="risk-card">
                <div className="risk-number">
                  {stat.prefix ? <small>{stat.prefix}</small> : null}
                  <CountUp value={stat.value} duration={1.15 + index * 0.08} />
                  <small>{stat.suffix}</small>
                </div>
                <h3>{stat.title}</h3>
                <p>{stat.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.18}>
          <div className="risk-source">
            <span>{risk.sourceLabel}</span>
            {risk.sources.map((source) => (
              <a
                key={source.href}
                href={source.href}
                target="_blank"
                rel="noreferrer"
              >
                {source.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
