/**
 * Figure frame for a native SVG diagram: same caption, provenance label and
 * the image-based diagrams (attribution is shown only beside headings), taken from the asset manifest, so
 * nothing is duplicated inside the SVG.
 */
import type { ReactNode } from "react"
import { assets, type AssetId } from "../../content/assets"
import { FigureCaption, FigureDivider } from "../primitives"

export function DiagramFigure({ id, note, children }: { id: AssetId; note?: string; children: ReactNode }) {
  const asset = assets[id]
  return (
    <figure className="figure diagram diagram--native">
      {children}
      <FigureDivider />
      {/* One caption: the diagram's own footnote when it has one (it carries the
          same caveat as the manifest caption, more specifically), else the caption.
          The manifest caption stays in content/assets.ts unchanged. */}
      <FigureCaption kind="Retrospective diagram">{(note || asset.caption)?.replace(/^Retrospective diagram\.\s*/i, "")}</FigureCaption>
    </figure>
  )
}
