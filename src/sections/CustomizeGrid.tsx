import { Link } from "react-router";
import { useCatalog } from "@/catalog/CatalogProvider";
import { formatPrice, productBySlug } from "@/catalog/selectors";
import { GarmentImage } from "@/components/GarmentImage";
import { Reveal } from "@/components/Reveal";

const PICKS = [
  { slug: "heavyweight-tee", label: "T-shirts", note: "240 gsm cotton" },
  { slug: "fleece-hoodie", label: "Hoodies", note: "Brushed fleece" },
  { slug: "fleece-crew", label: "Sweatshirts", note: "Heavy fleece" },
  { slug: "oxford-shirt", label: "Shirts", note: "Button-down" },
];

const TINTS = [
  "linear-gradient(160deg,#f4ead9,#e2d2ba)",
  "linear-gradient(160deg,#f0e3d6,#dcc4b0)",
  "linear-gradient(160deg,#e9ead9,#cfd3ba)",
  "linear-gradient(160deg,#f3e5dd,#ddc4b8)",
];

export function CustomizeGrid() {
  const catalog = useCatalog();
  const items = PICKS.flatMap((pick, index) => {
    const product = productBySlug(catalog, pick.slug);
    if (!product) return [];
    return [{ ...pick, product, tint: TINTS[index % TINTS.length] }];
  });

  return (
    <section id="customize" aria-labelledby="customize-title" className="scroll-mt-20 border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-accent">The canvas</p>
            <h2
              id="customize-title"
              className="font-display mt-4 max-w-[18ch] text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
            >
              Pick your canvas. <em className="italic text-accent">Make it yours.</em>
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
              Start from a garment you like, then add your artwork in the studio. One piece or a hundred.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium transition hover:border-accent/50 hover:bg-accent/10"
          >
            See all pieces <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal as="li" key={item.slug} delay={index * 90}>
              <Link
                to={`/studio?product=${item.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-accent/50 hover:bg-white/[0.06]"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl" style={{ background: item.tint }}>
                  <GarmentImage
                    mediaId={item.product.colorways[0]?.media.front}
                    alt={item.product.name}
                    className="absolute inset-0 size-full object-contain p-4 transition-transform duration-700 ease-(--ease-settle) group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-[17px] font-semibold">{item.label}</h3>
                    <p className="tabular text-[13px] text-muted-foreground">{formatPrice(catalog, item.product.price)}</p>
                  </div>
                  <p className="mt-1 text-[13px] text-muted-foreground">{item.note}</p>
                  <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-[12px] font-semibold text-[#1a0f0a] transition group-hover:brightness-110">
                    Customize <span aria-hidden="true">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>

        <p className="mt-8 text-[14px] text-muted-foreground">
          Caps, totes, aprons and more?{" "}
          <Link to="/info" className="text-accent-soft underline decoration-accent/40 underline-offset-4 hover:text-accent">
            Ask us for a quote
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
