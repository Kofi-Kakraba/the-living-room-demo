import { Link } from "react-router";
import { Grain } from "@/components/Grain";

export function PrintCta() {
  return (
    <section className="px-4 py-24 sm:px-6 md:py-32 lg:px-10">
      <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[32px] border border-accent/25 bg-[radial-gradient(120%_140%_at_50%_0%,#3a2117,#15110d_62%)] px-6 py-16 text-center shadow-[0_40px_120px_-40px_rgb(224_138_91/0.4)] sm:px-10 md:py-20">
        <Grain />
        <p className="label relative text-accent">The Living Room · Accra</p>
        <h2 className="font-display relative mx-auto mt-4 max-w-[18ch] text-[clamp(2.2rem,4.8vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
          Let's put it on <em className="italic text-accent">a shirt.</em>
        </h2>
        <p className="relative mx-auto mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted-foreground">
          Start with a blank, drop in your artwork and send the mockup. We will take it from there.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/studio"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-[#1a0f0a] shadow-[0_0_32px_rgb(224_138_91/0.45)] transition hover:brightness-110"
          >
            Start your design <span aria-hidden="true">→</span>
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium transition hover:border-white/30 hover:bg-white/10"
          >
            Shop ready-made
          </Link>
        </div>
      </div>
    </section>
  );
}
