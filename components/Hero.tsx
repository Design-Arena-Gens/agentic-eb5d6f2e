'use client';

import { motion } from "framer-motion";

const particlePositions = [
  { id: 0, top: "12%", left: "18%", size: "68px" },
  { id: 1, top: "28%", left: "72%", size: "44px" },
  { id: 2, top: "65%", left: "15%", size: "52px" },
  { id: 3, top: "42%", left: "35%", size: "38px" },
  { id: 4, top: "78%", left: "60%", size: "60px" },
  { id: 5, top: "18%", left: "55%", size: "48px" },
  { id: 6, top: "52%", left: "80%", size: "36px" },
  { id: 7, top: "68%", left: "40%", size: "42px" },
  { id: 8, top: "35%", left: "88%", size: "58px" },
  { id: 9, top: "58%", left: "25%", size: "32px" },
  { id: 10, top: "22%", left: "85%", size: "40px" },
  { id: 11, top: "74%", left: "32%", size: "46px" },
  { id: 12, top: "48%", left: "12%", size: "34px" },
  { id: 13, top: "30%", left: "47%", size: "64px" },
  { id: 14, top: "82%", left: "78%", size: "52px" },
  { id: 15, top: "40%", left: "64%", size: "36px" },
  { id: 16, top: "55%", left: "52%", size: "30px" },
  { id: 17, top: "20%", left: "30%", size: "56px" }
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-24">
      <div className="section-container relative">
        <div className="absolute inset-0 -z-10 flex items-center justify-center">
          <div className="h-[420px] w-[420px] rounded-full bg-temple-crimson/35 blur-[140px]"></div>
        </div>
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative flex flex-col gap-8">
            <span className="section-title">Sanctum Of Mystic Power</span>
            <h1 className="font-display text-[2.8rem] uppercase leading-[1.2] tracking-[0.22em] text-temple-amber md:text-[3.8rem]">
              Vadakkumpuram Vishnumaya Kuttichathan Temple
            </h1>
            <p className="malayalam-heading">വടക്കുംപുരം വിഷ്ണുമയ കുട്ടിച്ചാത്തൻ ക്ഷേത്രം</p>
            <p className="max-w-xl text-base text-temple-amber/80 md:text-lg">
              In the sacred hamlet of Vadakkumpuram, the primordial force of Vishnumaya lives on. Enter a royal devotional realm where age-old tantric rituals, oracle prophecies, and protective yantras converge to transform destinies.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#pooja">
                <button className="cta">Reserve Pooja</button>
              </a>
              <a
                href="#legacy"
                className="flex items-center gap-3 rounded-full border border-temple-gold/30 px-6 py-3 text-xs uppercase tracking-[0.4em] text-temple-gold/80 transition hover:border-temple-gold hover:text-temple-gold"
              >
                Sacred Legacy
              </a>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  label: "Consecrated Since",
                  value: "12th Century"
                },
                {
                  label: "Nightly Guruthi",
                  value: "9:30 PM"
                },
                {
                  label: "Oracle Days",
                  value: "Tue • Fri • Sun"
                }
              ].map((item) => (
                <div key={item.label} className="temple-card border-temple-gold/10 p-4 text-temple-amber/85">
                  <p className="text-[0.65rem] uppercase tracking-[0.4em] text-temple-gold/70">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-xl tracking-[0.2em] text-temple-gold">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative flex h-full items-center justify-center">
            <div className="pulse-ring"></div>
            <div className="hex-frame hero-mask">
              <div className="relative flex h-[420px] w-[360px] flex-col items-center justify-center overflow-hidden p-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="relative flex flex-col items-center gap-5"
                >
                  <img
                    alt="Divine Vishnumaya Mask"
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Kuttichathan_Theyyam.jpg/512px-Kuttichathan_Theyyam.jpg"
                    className="h-64 w-48 rounded-full object-cover object-center torchlight"
                  />
                  <div className="soft-light"></div>
                  <p className="text-center text-sm text-temple-amber/85">
                    The living energy of Kuttichathan Theyyam, consecrated through tantric lineage and nightly guruthi.
                  </p>
                </motion.div>
              </div>
            </div>
            <div className="absolute inset-0 grid place-items-center">
              {particlePositions.map((particle) => (
                <motion.span
                  key={particle.id}
                  className="particle"
                  style={{
                    top: particle.top,
                    left: particle.left,
                    width: particle.size,
                    height: particle.size
                  }}
                  animate={{
                    y: [0, -12, 0],
                    scale: [1, 1.15, 1]
                  }}
                  transition={{
                    duration: 6 + particle.id * 0.15,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
