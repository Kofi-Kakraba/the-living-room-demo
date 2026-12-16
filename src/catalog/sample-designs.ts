import type { Catalog, Product, SampleGraphic } from "./types";

export interface PrintArea {
  x: number;
  y: number;
  width: number;
  rotation?: number;
}

const AREAS: Record<string, PrintArea> = {
  tops: { x: 50, y: 37, width: 30 },
  shirts: { x: 50, y: 35, width: 26 },
  knitwear: { x: 50, y: 38, width: 28 },
  sweats: { x: 50, y: 39, width: 28 },
};

export function printAreaFor(product: Product): PrintArea {
  return AREAS[product.category] ?? { x: 50, y: 37, width: 30 };
}

/** A stable sample design per product, so the shop reads as a printed collection. */
export function sampleGraphicForProduct(catalog: Catalog, product: Product): SampleGraphic | undefined {
  const graphics = catalog.settings.home.sampleGraphics ?? [];
  if (graphics.length === 0) return undefined;
  let hash = 0;
  for (let index = 0; index < product.id.length; index++) hash = (hash * 31 + product.id.charCodeAt(index)) >>> 0;
  return graphics[hash % graphics.length];
}
