'use client';

import { motion } from "framer-motion";
import { experiences } from "@/data/content";

export function Experiences() {
  return (
    <section id="experiences" className="relative py-24">
      <div className="section-container">
        <span className="section-title">Immersive Journey</span>
        <div className="mt-4 flex flex-col gap-6">
          <h2 className="section-heading">Devotional Experiences</h2>
          <p className="section-subheading max-w-3xl">
            Beyond rituals, immerse yourself in curated experiences that guide you through the sacred groves, oracle chambers, and tantric meditations guarded by the spirit of Vishnumaya.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="temple-card flex items-start gap-5 rounded-3xl border border-temple-gold/15 p-7"
            >
              <div className="text-3xl">{experience.icon}</div>
              <div>
                <h3 className="font-display text-xl uppercase tracking-[0.25em] text-temple-gold">
                  {experience.title}
                </h3>
                <p className="mt-3 text-sm text-temple-amber/80">{experience.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
