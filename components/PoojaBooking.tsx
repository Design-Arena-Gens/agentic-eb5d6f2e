'use client';

import { motion } from "framer-motion";

export function PoojaBooking() {
  return (
    <section id="pooja" className="relative py-24">
      <div className="section-container">
        <span className="section-title">Personalised Invocation</span>
        <div className="mt-4 flex flex-col gap-6">
          <h2 className="section-heading">Reserve Sacred Pooja</h2>
          <p className="section-subheading max-w-3xl">
            Submit your sankalpam to arrange temple rituals, remote participation, and bespoke prasadam delivery. A temple coordinator will reach out within 12 hours.
          </p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="temple-card rounded-3xl border border-temple-gold/15 p-8 text-temple-amber/85"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <label className="flex flex-col gap-2 text-sm">
                <span className="uppercase tracking-[0.35em] text-temple-gold/75">Full Name</span>
                <input
                  type="text"
                  className="rounded-xl border border-temple-gold/20 bg-black/40 px-4 py-3 text-temple-amber focus:border-temple-gold focus:outline-none"
                  placeholder="Devotee Name"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="uppercase tracking-[0.35em] text-temple-gold/75">Email</span>
                <input
                  type="email"
                  className="rounded-xl border border-temple-gold/20 bg-black/40 px-4 py-3 text-temple-amber focus:border-temple-gold focus:outline-none"
                  placeholder="name@email.com"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="uppercase tracking-[0.35em] text-temple-gold/75">Phone / WhatsApp</span>
                <input
                  type="tel"
                  className="rounded-xl border border-temple-gold/20 bg-black/40 px-4 py-3 text-temple-amber focus:border-temple-gold focus:outline-none"
                  placeholder="Include country code"
                  required
                />
              </label>
              <label className="flex flex-col gap-2 text-sm">
                <span className="uppercase tracking-[0.35em] text-temple-gold/75">Birth Star (Nakshatra)</span>
                <input
                  type="text"
                  className="rounded-xl border border-temple-gold/20 bg-black/40 px-4 py-3 text-temple-amber focus:border-temple-gold focus:outline-none"
                  placeholder="e.g., Rohini"
                />
              </label>
            </div>
            <label className="mt-6 flex flex-col gap-2 text-sm">
              <span className="uppercase tracking-[0.35em] text-temple-gold/75">Preferred Ritual</span>
              <select className="rounded-xl border border-temple-gold/20 bg-black/40 px-4 py-3 text-temple-amber focus:border-temple-gold focus:outline-none">
                <option>Mahachathan Guruthi</option>
                <option>Vishnumaya Velichappadu Seva</option>
                <option>Kuttichathan Valiya Guruthi</option>
                <option>Bhagavathi Amma Pooja</option>
                <option>Custom Ritual Guidance</option>
              </select>
            </label>
            <label className="mt-6 flex flex-col gap-2 text-sm">
              <span className="uppercase tracking-[0.35em] text-temple-gold/75">Intentions & Details</span>
              <textarea
                className="min-h-[140px] rounded-xl border border-temple-gold/20 bg-black/40 px-4 py-3 text-temple-amber focus:border-temple-gold focus:outline-none"
                placeholder="Share concerns, family members, milestones, or ancestral vows."
              ></textarea>
            </label>
            <div className="mt-8 flex items-center justify-between gap-6">
              <label className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-temple-gold/70">
                <input type="checkbox" className="h-4 w-4 rounded border-temple-gold/30 bg-black/40" />
                Remote Participation Required
              </label>
              <button type="submit" className="cta">
                Submit Sankalpam
              </button>
            </div>
          </motion.form>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="temple-card flex flex-col gap-6 rounded-3xl border border-temple-gold/15 p-8"
          >
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-temple-gold/75">
                Temple Concierge
              </p>
              <h3 className="mt-3 font-display text-2xl uppercase tracking-[0.22em] text-temple-gold">
                Curated Ritual Journey
              </h3>
              <p className="mt-3 text-sm text-temple-amber/75">
                Receive a tailored ritual itinerary, oracle reading slots, and arrangements for accommodation near the kavu. International devotees can attend via live-stream with guided mantra recitation.
              </p>
            </div>
            <div className="grid gap-4 text-sm text-temple-amber/75">
              <div>
                <p className="uppercase tracking-[0.35em] text-temple-gold/70">Direct Line</p>
                <p className="mt-1">+91 9745 000 786</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.35em] text-temple-gold/70">Email</p>
                <p className="mt-1">blessings@vadakkumpuram.in</p>
              </div>
              <div>
                <p className="uppercase tracking-[0.35em] text-temple-gold/70">Temple Location</p>
                <p className="mt-1">Vadakkumpuram, Ernakulam, Kerala • 683514</p>
              </div>
            </div>
            <div className="rounded-2xl border border-temple-gold/15 bg-black/30 p-6 text-sm text-temple-amber/75">
              <p className="uppercase tracking-[0.35em] text-temple-gold/70">Premium Services</p>
              <ul className="mt-3 space-y-2">
                <li>• Family legacy rituals & ancestral vows</li>
                <li>• Business prosperity consecrations</li>
                <li>• Protective yantra installation at homes</li>
                <li>• Spiritual retreats & stay curation</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
