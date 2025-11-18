import { faqs } from "@/data/content";

export function FAQ() {
  return (
    <section className="relative py-24">
      <div className="section-container">
        <span className="section-title">Temple Guidance</span>
        <div className="mt-4 flex flex-col gap-6">
          <h2 className="section-heading">Frequently Asked</h2>
          <p className="section-subheading max-w-3xl">
            Our temple coordinators ensure every devotee, in-person or online, receives a seamless experience. Explore answers curated from constant devotee inquiries.
          </p>
        </div>
        <div className="mt-12 grid gap-6">
          {faqs.map((item) => (
            <div
              key={item.question}
              className="temple-card rounded-3xl border border-temple-gold/15 p-7"
            >
              <p className="text-xs uppercase tracking-[0.4em] text-temple-gold/80">
                {item.question}
              </p>
              <p className="mt-3 text-sm text-temple-amber/80">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
