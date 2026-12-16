import { useCatalog } from "@/catalog/CatalogProvider";
import { useDocumentTitle } from "@/lib/hooks";
import { CustomizeGrid } from "@/sections/CustomizeGrid";
import { Faq } from "@/sections/Faq";
import { HowItWorks } from "@/sections/HowItWorks";
import { PrintCta } from "@/sections/PrintCta";
import { PrintHero } from "@/sections/PrintHero";
import { ReadyMade } from "@/sections/ReadyMade";
import { ShowcaseMarquee } from "@/sections/ShowcaseMarquee";

export default function HomePage() {
  const { settings } = useCatalog();
  useDocumentTitle(`${settings.name} — Custom printing & ready-made apparel`);
  return (
    <>
      <PrintHero />
      <ShowcaseMarquee />
      <HowItWorks />
      <CustomizeGrid />
      <ReadyMade />
      <Faq />
      <PrintCta />
    </>
  );
}
