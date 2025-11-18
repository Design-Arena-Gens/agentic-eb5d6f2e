export function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="section-container">
        <span className="section-title">Temple Coordinates</span>
        <div className="mt-4 flex flex-col gap-6">
          <h2 className="section-heading">Reach Vadakkumpuram</h2>
          <p className="section-subheading max-w-3xl">
            Our temple is located amidst serene mangrove-lined backwaters of Vadakkumpuram. Devotees may schedule visits daily, with concierge pickup arranged from Kochi International Airport or Aluva railway station on request.
          </p>
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div className="temple-card rounded-3xl border border-temple-gold/15 p-8 text-sm text-temple-amber/80">
            <div>
              <p className="uppercase tracking-[0.35em] text-temple-gold/80">Temple Address</p>
              <p className="mt-3 text-base text-temple-amber">
                Vadakkumpuram Vishnumaya Kuttichathan Temple
              </p>
              <p>Desom Road, Vadakkumpuram, Ernakulam</p>
              <p>Kerala, India • 683514</p>
            </div>
            <div className="mt-6 grid gap-4 text-xs uppercase tracking-[0.3em] text-temple-gold/70">
              <p>Temple Office: +91 484 248 8869</p>
              <p>Concierge Desk: +91 9745 000 786</p>
              <p>WhatsApp Updates: +91 9555 400 221</p>
              <p>Email: blessings@vadakkumpuram.in</p>
            </div>
            <div className="mt-6 rounded-2xl border border-temple-gold/15 bg-black/30 p-6 text-xs uppercase tracking-[0.3em] text-temple-gold/70">
              <p>Temple stays, oracle sessions, and global pooja livestreams are coordinated 7 days a week.</p>
            </div>
          </div>
          <div className="temple-card rounded-3xl border border-temple-gold/15 p-0">
            <iframe
              title="Vadakkumpuram Vishnumaya Temple"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.824919208174!2d76.18591137474587!3d10.262328189855996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080f872763a655%3A0x9671bbc582f5ea1a!2sVadakkumpuram%20Vishnumaya%20Temple!5e0!3m2!1sen!2sin!4v1706461431624!5m2!1sen!2sin"
              className="h-full min-h-[320px] w-full rounded-3xl"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
