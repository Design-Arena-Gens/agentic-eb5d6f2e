export function Footer() {
  return (
    <footer className="relative border-t border-temple-gold/20 bg-black/40 py-10 text-temple-amber/70">
      <div className="section-container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-sm uppercase tracking-[0.38em] text-temple-gold/80">
            Vadakkumpuram Vishnumaya Temple
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.32em] text-temple-gold/60">
            Divine Protection • Miracles • Oracle Guidance
          </p>
        </div>
        <div className="text-xs uppercase tracking-[0.3em]">
          <p>Daily Sevas • Premium Ritual Concierge • Global Prasadam</p>
        </div>
      </div>
      <div className="section-container mt-6 text-[0.6rem] uppercase tracking-[0.4em] text-temple-gold/50">
        © {new Date().getFullYear()} Vadakkumpuram Vishnumaya Kuttichathan Temple. All Rights Reserved.
      </div>
    </footer>
  );
}
