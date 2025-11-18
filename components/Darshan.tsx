'use client';

import { motion } from "framer-motion";

const darshanOptions = [
  {
    title: "Royal Darshan",
    description:
      "Personal escort through the sanctum with guided mantra, lotus archana, and priority velichappadu interaction.",
    highlights: [
      "Dedicated temple concierge",
      "Sandalwood & kumkum blessing",
      "Personalised prasadam hamper"
    ],
    timing: "Daily • 6:30 AM & 7:00 PM"
  },
  {
    title: "Night Guruthi Witness",
    description:
      "Immerse in the crimson-lit guruthi, accompanied by live commentary explaining each tantric mudra and yantra.",
    highlights: [
      "Reserved sanctum gallery seating",
      "Protective kumkum wrist band",
      "Post-ritual meditation in kavu"
    ],
    timing: "Daily • 9:30 PM"
  },
  {
    title: "Digital Darshan",
    description:
      "High-definition live streaming of rituals with bilingual guidance, remote sankalpam submission, and couriered prasadam.",
    highlights: [
      "Private streaming link",
      "Velichappadu message transcript",
      "Couriered yantra kit"
    ],
    timing: "Tue • Fri • Sun"
  }
];

export function Darshan() {
  return (
    <section id="darshan" className="relative py-24">
      <div className="section-container">
        <span className="section-title">Divine Encounter</span>
        <div className="mt-4 flex flex-col gap-6">
          <h2 className="section-heading">Darshan & Blessings</h2>
          <p className="section-subheading max-w-3xl">
            Choose bespoke darshan experiences crafted to align with your intentions. Every visit begins with a sacred sankalpam under the torchlight of Vishnumaya, enveloped in incense, conch resonance, and protective mantras.
          </p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          {darshanOptions.map((option, index) => (
            <motion.div
              key={option.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="temple-card flex flex-col gap-5 rounded-3xl border border-temple-gold/15 p-7"
            >
              <div>
                <p className="text-xs uppercase tracking-[0.4em] text-temple-gold/80">{option.title}</p>
                <p className="mt-3 text-sm text-temple-amber/80">{option.description}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-temple-gold/70">Highlights</p>
                <ul className="mt-3 space-y-2 text-sm text-temple-amber/75">
                  {option.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="text-temple-crimson">⨁</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto">
                <p className="text-xs uppercase tracking-[0.35em] text-temple-gold/70">Timings</p>
                <p className="mt-2 font-display text-lg tracking-[0.2em] text-temple-gold">{option.timing}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
