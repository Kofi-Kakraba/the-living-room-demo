import { Link } from "react-router";
import { useCatalog } from "@/catalog/CatalogProvider";
import { activeProducts } from "@/catalog/selectors";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

export function ReadyMade() {
  const catalog = useCatalog();
  const featured = catalog.settings.home.featuredProductIds
    .map((id) => catalog.products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const products = (featured.length > 0 ? featured : activeProducts(catalog)).slice(0, 4);

  return (
    <section id="shop" aria-labelledby="ready-title" className="scroll-mt-20 border-b border-border py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-accent">Ready to wear</p>
            <h2
              id="ready-title"
              className="font-display mt-4 max-w-[20ch] text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[0.98] tracking-[-0.03em]"
            >
              Already printed. <em className="italic text-accent">Ready to wear.</em>
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">
              Pieces from the studio floor — buy them as they are, or use one as a starting point for your own.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium transition hover:border-accent/50 hover:bg-accent/10"
          >
            Shop all <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <Reveal as="li" key={product.id} delay={index * 100}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
