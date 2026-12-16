import { Link } from "react-router";
import { useCatalog } from "@/catalog/CatalogProvider";
import { BrandMark } from "./BrandMark";
import { WordmarkBanner } from "./Wordmark";

export function SiteFooter() {
  const catalog = useCatalog();
  const { settings, collections } = catalog;
  const collection = collections.find((candidate) => candidate.id === settings.home.featuredCollectionId);
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1600px] px-4 pt-16 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 border-b border-border pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label text-accent">Ready to print?</p>
            <p className="font-display mt-3 max-w-[24ch] text-[clamp(1.7rem,3vw,2.6rem)] font-semibold leading-[1.05]">
              Bring your idea. We will put it on the cloth.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/studio"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-[#1a0f0a]"
            >
              Start your design <span aria-hidden="true">→</span>
            </Link>
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium"
            >
              Shop ready-made
            </Link>
          </div>
        </div>
        <div className="grid gap-12 pt-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display max-w-[24ch] text-xl font-normal leading-snug">{settings.rail.heading}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="label mb-4 text-muted-foreground">Store</p>
            <ul className="flex flex-col gap-2.5 text-[14px]">
              {settings.footer.links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="link-draw">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="label mb-4 text-muted-foreground">Now showing</p>
            {collection && (
              <p className="text-[14px] leading-relaxed">
                {collection.title}
                <br />
                <span className="text-muted-foreground">{collection.season}</span>
              </p>
            )}
          </div>
        </div>
        <BrandMark className="mx-auto mt-20 h-16 w-auto text-accent" />
        <WordmarkBanner name={settings.name} className="mt-8 text-foreground" />
        <div className="flex flex-col gap-2 border-t border-border py-6 text-[12px] text-muted-foreground sm:flex-row sm:justify-between">
          <p>{settings.footer.note}</p>
          <p className="tabular">© {new Date().getFullYear()} {settings.name}</p>
        </div>
      </div>
    </footer>
  );
}
