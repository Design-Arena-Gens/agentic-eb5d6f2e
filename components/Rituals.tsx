'use client';

import { motion } from "framer-motion";
import { rituals } from "@/data/content";

export function Rituals() {
  return (
    <section id="rituals" className="relative py-24">
      <div className="section-container">
        <span className="section-title">Curated Ritual Sanctum</span>
        <div className="mt-4 flex flex-col gap-6">
          <h2 className="section-heading">Signature Poojas</h2>
          <p className="section-subheading max-w-3xl">
            Experience bespoke rites invoking the fierce guardianship of Vishnumaya and Kuttichathan. Each ritual is crafted with tantra-guided offerings, protecting devotees from obstacles, malefic energies, and ancestral imbalances.
          </p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {rituals.map((ritual, index) => (
            <motion.div
              key={ritual.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
              className="temple-card rounded-3xl border border-temple-gold/15 p-8"
            >
              <div className="flex flex-col gap-3">
                <p className="text-xs uppercase tracking-[0.45em] text-temple-gold/80">
                  {ritual.name}
                </p>
                <h3 className="malayalam-heading text-temple-gold">{ritual.malayalamName}</h3>
                <p className="text-sm text-temple-amber/80 md:text-base">{ritual.description}</p>
                <div className="mt-4 grid gap-4 text-sm text-temple-amber/70 md:grid-cols-2">
                  <div>
                    <p className="uppercase tracking-[0.35em] text-temple-gold/70">Offerings</p>
                    <ul className="mt-2 space-y-1">
                      {ritual.offerings.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="text-temple-crimson">✥</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="uppercase tracking-[0.35em] text-temple-gold/70">Duration</p>
                    <p className="mt-2 text-temple-amber/85">{ritual.duration}</p>
                    <div className="mt-3 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-temple-gold">
                      <span className="rounded-full border border-temple-gold/40 px-3 py-1 text-temple-amber/90">Remote</span>
                      <span className="rounded-full border border-temple-gold/40 px-3 py-1 text-temple-amber/90">In-Person</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
