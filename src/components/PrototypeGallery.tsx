import type { CSSProperties, ReactNode } from "react"
import type { AssetId } from "../content/assets"
import { usePrototypeGalleryControls } from "../design/controls"
import { PrototypeFrame } from "./PrototypeFrame"

type PrototypeRow = {
  label: string
  screens: readonly AssetId[]
}

export function PrototypeGallery({ heading, label, rows, className }: {
  heading?: ReactNode
  label: string
  rows: readonly PrototypeRow[]
  className?: string
}) {
  const controls = usePrototypeGalleryControls()
  const style = {
    "--prototype-gallery-columns": Math.max(1, ...rows.map(row => row.screens.length)),
    "--prototype-gallery-heading-gap": `${controls.headingToGalleryGap}px`,
    "--prototype-gallery-row-gap": `${controls.galleryRowGap}px`,
    "--prototype-frame-color": controls.screenBorderColor,
    "--prototype-frame-border": `${controls.borderWidth}px`,
    "--prototype-frame-radius": `${controls.cornerRadius}px`,
  } as CSSProperties

  return (
    <div className={className} style={style}>
      {heading && <div className="prototype-gallery__heading">{heading}</div>}
      <div className="prototype-gallery__scroll" role="region" aria-label={label} tabIndex={0}>
        <div className="prototype-gallery__grid">
          {rows.map(row => (
            <ul className="prototype-gallery__row" key={row.label} aria-label={row.label}>
              {row.screens.map(id => (
                <li key={id}><PrototypeFrame id={id} /></li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
