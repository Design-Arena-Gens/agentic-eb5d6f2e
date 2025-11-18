'use client';

import { motion } from "framer-motion";
import { testimonials } from "@/data/content";

export function Testimonials() {
  return (
    <section className="relative py-24">
      <div className="section-container">
        <span className="section-title">Sacred Voices</span>
        <div className="mt-4 flex flex-col gap-6">
          <h2 className="section-heading">Devotee Chronicles</h2>
          <p className="section-subheading max-w-3xl">
            Miracles and blessings continue through the living grace of Vishnumaya. Hear the journeys of devotees who entrusted their prayers to the Vadakkumpuram sanctum.
          </p>
        </div>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              className="temple-card flex flex-col gap-4 rounded-3xl border border-temple-gold/15 p-8"
            >
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-temple-gold/85">{item.ritual}</p>
              </div>
              <p className="text-sm text-temple-amber/80">“{item.story}”</p>
              <div className="mt-auto text-xs uppercase tracking-[0.35em] text-temple-gold/70">
                {item.name} • {item.location}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
