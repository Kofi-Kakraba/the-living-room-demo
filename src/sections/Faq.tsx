const QUESTIONS = [
  {
    q: "What is the minimum order?",
    a: "One piece for a sample; bulk pricing starts at 10. Tell us the run size and we will quote.",
  },
  {
    q: "How long does printing take?",
    a: "Most small runs are ready in 2–5 working days after artwork approval. Rush jobs are possible — ask us first.",
  },
  {
    q: "What file should I send?",
    a: "A PNG with a transparent background at 300 dpi is ideal. JPG and WebP also work; we check the artwork before printing.",
  },
  {
    q: "Can I print on both sides?",
    a: "Yes. The studio has separate front and back canvases. Send both and we will price them together.",
  },
  {
    q: "Do you deliver outside Accra?",
    a: "Yes. We deliver across Ghana; courier cost depends on the destination and the size of the run.",
  },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-20 border-b border-border py-24 md:py-32">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <p className="label text-accent">FAQ</p>
          <h2
            id="faq-title"
            className="font-display mt-4 max-w-[14ch] text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
          >
            Good to <em className="italic text-accent">know.</em>
          </h2>
          <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-muted-foreground">
            Still unsure? Send us the artwork and the quantity — we will answer with a quote.
          </p>
        </div>
        <div className="border-t border-border">
          {QUESTIONS.map((item) => (
            <details key={item.q} className="group border-b border-border py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="text-xl leading-none text-accent transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-[70ch] text-[14px] leading-relaxed text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
