import { useState } from "react";
import { Link } from "react-router";
import { useCatalog } from "@/catalog/CatalogProvider";
import { Grain } from "@/components/Grain";

const TRUST = ["One piece or a hundred", "Bulk pricing", "Made in Accra"];

export function PrintHero() {
  const catalog = useCatalog();
  const [side, setSide] = useState<"front" | "back">("front");
  const sample = catalog.settings.home.sampleGraphics?.[0];
  const master = side === "front" ? "/garments/tshirt-white-front.png" : "/garments/tshirt-white-back.png";

  return (
    <section className="relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-[-22%] size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(224_138_91/0.26),transparent)] blur-2xl" />
        <div className="absolute right-[-12%] top-[8%] size-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(216_162_74/0.16),transparent)] blur-2xl" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgb(247_239_227/0.4)_1px,transparent_1px),linear-gradient(90deg,rgb(247_239_227/0.4)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>
      <Grain />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-4 pb-20 pt-28 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:gap-8 md:pb-28 md:pt-32 lg:px-10">
        <div className="max-w-[640px]">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-accent-soft">
            <span className="size-1.5 rounded-full bg-[#8fae7a]" /> Made in Accra · Free mockup
          </span>
          <h1 className="font-display mt-6 text-[clamp(3rem,6.8vw,5.9rem)] font-semibold leading-[0.9] tracking-[-0.03em]">
            Wear your <em className="italic text-accent">idea.</em>
            <span className="mt-3 block text-[0.52em] font-normal leading-[1.05] tracking-[-0.01em] text-foreground/85">
              Printed in Accra.
            </span>
          </h1>
          <p className="mt-6 max-w-[46ch] text-[17px] leading-relaxed text-muted-foreground">
            Custom tees, hoodies and caps, made in our Accra studio. Build a mockup in minutes, send it over, and we
            will handle the print, finish and delivery.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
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
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-muted-foreground">
            {TRUST.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-accent">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[520px]">
          <div aria-hidden="true" className="absolute -inset-8 rounded-[44px] bg-[radial-gradient(closest-side,rgb(224_138_91/0.26),transparent)] blur-2xl" />
          <div className="relative">
            <div className="relative rounded-[24px] border border-white/10 bg-[#241c16] p-3 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.85)]">
              <div className="flex items-center justify-between gap-3 px-2 pb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#b9a892]">
                <span>CREWNECK TEE</span>
                <span className="text-[#e08a5b]">{side.toUpperCase()} · #F5F3ED</span>
              </div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] border border-[#15110d]/20 bg-[radial-gradient(circle_at_50%_42%,#fbf5ea,#e8dcc8_70%)]">
                <img src={master} alt="The Living Room crewneck tee on the studio canvas" className="absolute inset-0 size-full object-contain p-6" />
                {side === "front" && sample && (
                  <img src={sample.src} alt="" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[44%] w-[26%] -translate-x-1/2 -translate-y-1/2" />
                )}
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#15110d]/80 px-2.5 py-1 text-[9px] font-medium text-[#f7efe3]">
                  <span className="size-1.5 rounded-full bg-[#8fae7a]" /> LIVE CANVAS
                </span>
                <span className="absolute bottom-3 right-3 rounded bg-[#f7efe3]/85 px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.14em] text-[#6b5a4a]">
                  PHOTOGRAPHIC GARMENT MASTER · {side.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-2 pt-2">
                <span className="text-[9px] text-[#b9a892]">Drag artwork · corner handles to resize</span>
                <div className="flex rounded-full border border-white/10 bg-[#1e1813] p-0.5 text-[9px]">
                  <button type="button" onClick={() => setSide("front")} className={`rounded-full px-2.5 py-1 ${side === "front" ? "bg-[#e08a5b] text-[#1a0f0a]" : "text-[#b9a892]"}`}>Front</button>
                  <button type="button" onClick={() => setSide("back")} className={`rounded-full px-2.5 py-1 ${side === "back" ? "bg-[#e08a5b] text-[#1a0f0a]" : "text-[#b9a892]"}`}>Back</button>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-4 rotate-[-7deg] rounded-full border border-[#15110d]/15 bg-[#f7efe3] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#15110d] shadow-[0_10px_30px_rgb(0_0_0/0.3)]">
              Made in Accra
            </div>
          </div>
          <div className="mt-8 flex items-center justify-between gap-3">
            <p className="text-[11px] leading-relaxed text-[#b9a892]">The same framed canvas you get in the studio.</p>
            <Link to="/studio" className="inline-flex items-center gap-2 rounded-full bg-[#e08a5b] px-4 py-2 text-[12px] font-semibold text-[#1a0f0a]">
              Open the studio <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
