import { Fragment } from "react";
import { Link } from "react-router";
import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    number: "01",
    title: "Choose your canvas",
    body: "Choose a tee, hoodie, cap or another blank. Front and back, in the colour you want.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-6">
        <path d="M8 4 4 6l2 4 2-1v11h8V9l2 1 2-4-4-2a4 4 0 0 1-8 0Z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Make your mark",
    body: "Upload a PNG or JPG, add text, and see it on the garment instantly.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-6">
        <path d="M12 16V4m0 0 4 4m-4-4L8 8" />
        <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "We print & deliver",
    body: "Send the mockup. We confirm the quote, print your run and deliver it across Ghana.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-6">
        <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17.5" cy="18" r="1.6" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-20 border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="text-center">
          <p className="label text-accent">How it works</p>
          <h2
            id="how-title"
            className="font-display mx-auto mt-4 max-w-[20ch] text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
          >
            From your idea to <em className="italic text-accent">your wardrobe.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
            No design software to learn. No photoshoot to book. Make the mockup in your browser, then hand it to us.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center">
          {STEPS.map((step, index) => (
            <Fragment key={step.number}>
              <Reveal className="flex-1" delay={index * 120}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-accent/40 hover:bg-white/[0.05]">
                  <div className="flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                      {step.icon}
                    </span>
                    <span className="rounded-full bg-accent/15 px-2.5 py-1 text-[11px] font-semibold tracking-[0.12em] text-accent-soft">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{step.body}</p>
                </div>
              </Reveal>
              {index < STEPS.length - 1 && (
                <div aria-hidden="true" className="hidden shrink-0 text-accent/70 md:block">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="size-5">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </div>
              )}
            </Fragment>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/studio"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium transition hover:border-accent/50 hover:bg-accent/10"
          >
            Start your design <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
