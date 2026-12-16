import { useCatalog } from "@/catalog/CatalogProvider";
import { mediaById, productById } from "@/catalog/selectors";
import { SampleGraphicOverlay } from "@/components/SampleGraphicOverlay";

const FRAME_IDS = [
  "editorial/look-black-tee",
  "heavyweight-tee/black/front",
  "editorial/look-oxford-hoodie",
  "fleece-hoodie/grey-marl/front",
  "editorial/look-stripe-oat",
  "fleece-crew/oat/front",
  "editorial/look-moss-rust",
  "lambswool-cardigan/moss/front",
  "mariner-long-sleeve/ink-stripe/front",
  "oxford-shirt/pale-blue/front",
  "henley/rust/front",
  "pique-polo/bottle/front",
  "editorial/detail-fleece",
  "editorial/detail-bone-tee",
  "editorial/detail-mariner",
  "editorial/detail-lambswool",
];

export function ShowcaseMarquee() {
  const catalog = useCatalog();
  const frames = FRAME_IDS.map((id) => mediaById(catalog, id)).filter(
    (media): media is NonNullable<typeof media> => Boolean(media),
  );
  if (frames.length === 0) return null;
  const half = Math.ceil(frames.length / 2);
  const rows = [frames.slice(0, half), frames.slice(half)];

  return (
    <section aria-labelledby="showcase-title" className="border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-6">
        <p className="label text-accent">The work</p>
        <h2
          id="showcase-title"
          className="font-display mx-auto mt-4 max-w-[20ch] text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
        >
          Printed in Accra. <em className="italic text-accent">Worn everywhere.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
          Tees, hoodies, caps and one-offs for teams, churches, brands and events — printed, finished and packed in
          Accra.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[12px] text-muted-foreground">
          <span className="size-1.5 rounded-full bg-[#8fae7a]" />
          Live
          <span className="text-white/30">·</span>
          <span className="tabular text-foreground">1,200+</span> pieces printed
        </div>
      </div>

      <div className="marquee mt-12 space-y-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
        {rows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`flex w-max gap-4 ${rowIndex === 0 ? "animate-marquee-left" : "animate-marquee-right"}`}
          >
            {[...row, ...row].map((media, index) => {
              const cutout = media.id.includes("/front") || media.id.includes("/back") || media.id.includes("/side");
              const [productId] = media.id.split("/");
              const product = cutout && productId ? productById(catalog, productId) : undefined;
              return (
                <figure
                  key={`${media.id}-${index}`}
                  className={`relative h-[210px] w-[170px] shrink-0 overflow-hidden rounded-2xl border border-white/10 sm:h-[260px] sm:w-[210px] ${
                    cutout ? "bg-[linear-gradient(160deg,#f4ead9,#e2d2ba)]" : "bg-white/5"
                  }`}
                >
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    decoding="async"
                    className={`size-full ${cutout ? "object-contain p-4" : "object-cover"}`}
                    style={cutout ? undefined : { objectPosition: media.focus }}
                  />
                  {product && <SampleGraphicOverlay product={product} />}
                </figure>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
