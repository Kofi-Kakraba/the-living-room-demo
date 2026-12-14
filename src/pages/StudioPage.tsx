import { Link, useSearchParams } from "react-router";
import { BrandMark } from "@/components/BrandMark";
import { useDocumentTitle } from "@/lib/hooks";
import DesignStudio, { type Garment } from "@/studio/design-studio";
import "@/studio/studio.css";

/** Maps a catalogue product slug to the studio's garment model. */
const PRODUCT_GARMENT: Record<string, Garment> = {
  "heavyweight-tee": "crewneck",
  "mariner-long-sleeve": "long-sleeve",
  "oxford-shirt": "long-sleeve",
  "lambswool-cardigan": "sweatshirt",
  henley: "long-sleeve",
  "fleece-hoodie": "hoodie",
  "fleece-crew": "sweatshirt",
  "pique-polo": "polo",
};

export default function StudioPage() {
  useDocumentTitle("Design Studio — The Living Room");
  const [params] = useSearchParams();
  const product = params.get("product");
  const initialGarment = product ? PRODUCT_GARMENT[product] : undefined;
  return (
    <main className="tlr-editor-page">
      <header className="editor-sitebar">
        <Link className="editor-brand" to="/" aria-label="The Living Room home">
          <BrandMark className="editor-brand-logo" />
          <span>
            <strong>THE LIVING ROOM</strong>
            <small>WEAR YOUR IDEA</small>
          </span>
        </Link>
        <div className="editor-sitebar-note">
          <span className="editor-live-dot" /> DESIGN STUDIO{" "}
          <span className="editor-sitebar-separator">/</span> CREATE YOUR MOCKUP
        </div>
        <Link className="editor-help-link" to="/shop">
          Back to store
        </Link>
      </header>
      <section className="editor-workspace" id="studio">
        <div className="editor-workspace-heading">
          <div>
            <span>YOUR CREATIVE SPACE</span>
            <h1>
              Make it <em>yours.</em>
            </h1>
          </div>
          <p>Choose a garment, add your artwork and create a mockup worth sharing.</p>
        </div>
        <DesignStudio initialGarment={initialGarment} />
        <p className="editor-workspace-footnote" id="studio-help">
          Your design stays in this session until you download it. Mockup previews are for
          visualisation; final print colours may vary.
        </p>
      </section>
    </main>
  );
}
