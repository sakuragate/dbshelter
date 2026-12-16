"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { contact } from "@/lib/content";

export function Contact() {
  const [status, setStatus] = useState("");
  const reduce = useReducedMotion();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(contact.previewMessage);
  }

  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-grid">
        <Reveal>
          <p className="kicker">{contact.kicker}</p>
          <h2>
            {contact.titleLines[0]}
            <br />
            {contact.titleLines[1]}
          </h2>
          <p className="section-intro">{contact.intro}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <motion.form
            id="inquiry"
            aria-describedby="form-note"
            onSubmit={handleSubmit}
            onInput={() => setStatus("")}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="form-row">
              <label>
                会社名
                <input
                  name="company"
                  autoComplete="organization"
                  required
                />
              </label>
              <label>
                お名前
                <input name="name" autoComplete="name" required />
              </label>
            </div>
            <label>
              メールアドレス
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
              />
            </label>
            <label>
              ご相談内容
              <textarea name="message" rows={3} required />
            </label>
            <button className="button fill" type="submit">
              {contact.submit}
            </button>
            <p className="form-note" id="form-note">
              {contact.note}
            </p>
            <p id="form-status" role="status">
              {status}
            </p>
          </motion.form>
        </Reveal>
      </div>
    </section>
  );
}
