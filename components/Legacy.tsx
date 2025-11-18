'use client';

import { motion } from "framer-motion";

const timeline = [
  {
    year: "1168 CE",
    title: "Consecration of the Sanctum",
    description:
      "Tantric seers of the Vadakkumpuram lineage consecrate the Vishnumaya yantra deep within the mangrove groves, invoking the guardian spirits."
  },
  {
    year: "1524 CE",
    title: "Kavu Expansion",
    description:
      "Chathan Seva madappura established, welcoming Velichappadu oracles and the nightly kathakali drummers who keep vigil for devotees."
  },
  {
    year: "1921 CE",
    title: "Royal Renovation",
    description:
      "Travancore artisans adorn the sanctum with teak carvings, golden bells, and the iconic tri-fire lamps that burn uninterrupted to this day."
  },
  {
    year: "Present",
    title: "Divine Digital Sanctum",
    description:
      "The temple opens its mystical aura to seekers worldwide with curated pooja experiences, live guruthi streaming, and global prasadam offerings."
  }
];

export function Legacy() {
  return (
    <section id="legacy" className="relative py-24">
      <div className="section-container relative">
        <span className="section-title">Ancestral Lineage</span>
        <div className="mt-4 flex flex-col gap-6">
          <h2 className="section-heading">Sacred Legacy</h2>
          <p className="section-subheading max-w-3xl">
            Rooted in tantric traditions and guided by velichappadu oracles, the Vadakkumpuram Vishnumaya Temple has protected devotees for over eight centuries. Each ritual echoes the primal promise of Kuttichathan—to guard, uplift, and transform destinies.
          </p>
        </div>
        <div className="relative mt-12 grid gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            {timeline.map((item) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="temple-card rounded-2xl border border-temple-gold/20 p-6"
              >
                <p className="text-xs uppercase tracking-[0.5em] text-temple-gold/80">{item.year}</p>
                <h3 className="mt-2 font-display text-2xl tracking-[0.18em] text-temple-gold">
                  {item.title}
                </h3>
                <p className="mt-3 text-temple-amber/75">{item.description}</p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="temple-card flex flex-col gap-8 rounded-2xl border border-temple-gold/20 p-8"
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1603461561381-e2193b87b0d6?auto=format&fit=crop&w=900&q=80"
                alt="Temple ceremonial lamp"
                className="h-72 w-full rounded-2xl object-cover object-center torchlight"
              />
              <div className="soft-light"></div>
            </div>
            <div className="space-y-3">
              <h3 className="font-display text-xl uppercase tracking-[0.28em] text-temple-gold">
                Living Energy Of The Sanctum
              </h3>
              <p className="text-temple-amber/80">
                The temple houses sacred swords, ancestral drums, and the famed 28-oil lamps that blaze each dusk. Priests continue the unbroken tantric lineage that empowers devotees with miraculous interventions.
              </p>
              <div className="grid gap-4 text-sm text-temple-amber/70 md:grid-cols-2">
                <div>
                  <p className="uppercase tracking-[0.35em] text-temple-gold/80">Temple Hours</p>
                  <p className="mt-1">5:30 AM – 12:00 PM</p>
                  <p>5:00 PM – 10:30 PM</p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.35em] text-temple-gold/80">Highlights</p>
                  <p className="mt-1">Golden kodimaram consecration</p>
                  <p>Royal velichappadu procession</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
