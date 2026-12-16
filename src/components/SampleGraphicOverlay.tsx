import { useCatalog } from "@/catalog/CatalogProvider";
import { printAreaFor, sampleGraphicForProduct } from "@/catalog/sample-designs";
import type { Product } from "@/catalog/types";

/** A sample graphic printed on the chest of a product cut-out. */
export function SampleGraphicOverlay({ product, className = "" }: { product: Product; className?: string }) {
  const catalog = useCatalog();
  const graphic = sampleGraphicForProduct(catalog, product);
  if (!graphic) return null;
  const area = printAreaFor(product);
  return (
    <img
      src={graphic.src}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`pointer-events-none absolute select-none ${className}`}
      style={{
        left: `${area.x}%`,
        top: `${area.y}%`,
        width: `${area.width}%`,
        transform: `translate(-50%, -50%) rotate(${area.rotation ?? 0}deg)`,
      }}
    />
  );
}
