import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react"
import { assets, type AssetId } from "../content/assets"
import type { Asset, Block, Section as SectionMeta, Who as WhoType } from "../content/types"
import { useLayout } from "../design/DesignProvider"
import { PersonalContributionLabel } from "./PersonalContributionLabel"

const PLACEHOLDER = /^\[.*\]$/s
export const isPlaceholder = (s: string | undefined) => !!s && PLACEHOLDER.test(s.trim())
export const DEV = import.meta.env.DEV

/** Copy; [bracketed] placeholders render gray. */
export function Text({
  value,
  as: Tag = "p",
  className = "",
}: {
  value: string | undefined
  as?: "p" | "span" | "h1" | "h2" | "h3" | "li" | "blockquote" | "div" | "dd"
  className?: string
}) {
  if (!value) return null
  const cls = [className, isPlaceholder(value) ? "is-placeholder" : ""].filter(Boolean).join(" ")
  return <Tag className={cls || undefined}>{value}</Tag>
}

export function Label({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "span" | "h3" | "dt" }) {
  return <Tag className={`label ${className}`}>{children}</Tag>
}

/**
 * Legacy inline attribution tag. Since 2026-12-17 (Esther) attribution is shown
 * only as <PersonalContributionLabel> beside subsection headings; inline tags in
 * paragraphs, captions, stats, diagrams and notes render nothing. The `who`
 * metadata stays in the content files.
 */
export function Who(_props: { who: WhoType }) {
  return null
}

export function LabelRow({ label, who, as }: { label: ReactNode; who: WhoType; as?: "div" | "h3" }) {
  return (
    <div className="label-row">
      <Label as={as}>{label}</Label>
      <PersonalContributionLabel who={who} />
    </div>
  )
}

/** A labeled block of copy from the content files. */
export function CopyBlock({ block, className = "", leadClass = "lead" }: { block: Block; className?: string; leadClass?: string }) {
  return (
    <div className={`copy ${className}`}>
      <LabelRow label={block.label} who={block.who} as="h3" />
      {block.lead && <Text value={block.lead} className={leadClass} />}
      {block.paragraphs?.map((p, i) => <Text key={i} value={p} />)}
    </div>
  )
}

type ColProps = { span?: number; className?: string; style?: CSSProperties; children?: ReactNode; start?: number; id?: string }

export function Col({ span, start, className = "", style, children, id }: ColProps) {
  const { cols } = useLayout()
  return (
    <div
      id={id}
      className={`col ${className}`}
      style={{ ...style, ["--span" as string]: Math.min(span ?? cols, cols), ...(start ? { gridColumnStart: start } : {}) }}
    >
      {children}
    </div>
  )
}

export function Grid({ className = "", style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className={`grid ${className}`} style={style}>
      {children}
    </div>
  )
}

const PROVENANCE_LABEL: Record<Asset["provenance"], string> = {
  original: "Original artifact",
  diagram: "Retrospective diagram",
  reconstruction: "Interactive reconstruction",
  missing: import.meta.env.DEV ? "Missing asset" : "",
}

/**
 * A visual from the asset manifest, with provenance, attribution and caption.
 * Missing assets show a labeled placeholder in development and nothing in production.
 * `zoom` lets dense images open full size in a dialog.
 */
export function Figure({
  id,
  className = "",
  zoom = false,
  children,
  hideCaption = false,
  style,
}: {
  id: AssetId
  className?: string
  zoom?: boolean
  children?: ReactNode
  hideCaption?: boolean
  style?: CSSProperties
}) {
  const asset: Asset = assets[id]
  const dialog = useRef<HTMLDialogElement>(null)
  if (asset.provenance === "missing" && !DEV) return null

  const frame = (
    <div className="figure__frame" style={{ aspectRatio: String(asset.aspect ?? 1.5) }}>
      {asset.src ? (
        <img src={asset.src} alt={asset.alt} loading="lazy" decoding="async" />
      ) : import.meta.env.DEV ? (
        <div className="figure__missing" role="img" aria-label={`Missing asset: ${asset.alt}`}>
          <span className="label">Missing asset · dev only</span>
          <span>{asset.alt}</span>
          <span className="caption">{asset.source}</span>
          {asset.note && <span className="caption">{asset.note}</span>}
        </div>
      ) : null}
      {children}
    </div>
  )

  return (
    <figure className={`figure figure--${asset.provenance} ${className}`} style={style}>
      {/* figure__visual: the asset plus its divider, so the divider matches the
          asset's rendered width (display: contents except on fit-content devices). */}
      <div className="figure__visual">
      {zoom && asset.src ? (
        <>
          <button type="button" className="figure__zoom" onClick={() => dialog.current?.showModal()} aria-label={`Expand image: ${asset.alt}`}>
            {frame}
          </button>
          <dialog ref={dialog} className="lightbox" onClick={(e) => e.target === dialog.current && dialog.current?.close()}>
            <img src={asset.src} alt={asset.alt} />
            <button type="button" className="lightbox__close" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </dialog>
        </>
      ) : (
        frame
      )}
      {!hideCaption && <FigureDivider />}
      </div>
      {!hideCaption && <FigureCaption kind={PROVENANCE_LABEL[asset.provenance]}>{asset.caption}</FigureCaption>}
    </figure>
  )
}

/**
 * EditorialColumns · the one layout for side-by-side editorial TEXT (Esther, 2026-12-17).
 * Two equal, top-aligned columns, each capped to a reading measure (~8–10 words a
 * line at 1440), with a wide central gutter. Controlled from Global Layout in
 * DialKit (text max width, gutter, ratio, breakpoint); stacks below the breakpoint.
 * Not for galleries, diagrams, sticky-note grids or text beside a visual: use Grid/Col.
 */
export function EditorialColumns({
  children,
  className = "",
  ratio,
}: {
  children: [ReactNode, ReactNode]
  className?: string
  /** Left column's share for this instance only (e.g. 0.6 for 60:40); default from DialKit. */
  ratio?: number
}) {
  const { twoColumnBreakpoint } = useLayout()
  const query = `(max-width: ${twoColumnBreakpoint - 0.02}px)`
  const [stacked, setStacked] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setStacked(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [query])
  return (
    <div
      className={`editorial-cols ${stacked ? "is-stacked" : ""} ${className}`}
      style={ratio ? ({ "--ed-left": `${ratio}fr`, "--ed-right": `${1 - ratio}fr` } as CSSProperties) : undefined}
    >
      <div className="editorial-cols__col">{children[0]}</div>
      <div className="editorial-cols__col">{children[1]}</div>
    </div>
  )
}

/**
 * FigureCaption · one concise caption line per visual (Esther, 2026-12-17):
 * "<kind> · <text>", small, gray, regular, left-aligned. `kind` keeps the
 * distinction between original artifacts, retrospective diagrams and
 * reconstructions; the text is the asset's own caption or note, unchanged.
 */
export function FigureCaption({ kind, children }: { kind: string; children?: ReactNode }) {
  return (
    <figcaption className="figure-caption">
      <span className="figure-caption__kind">{kind}</span>
      {children ? <> · {children}</> : null}
    </figcaption>
  )
}

/**
 * FigureDivider · the hairline between a visual (image, SVG diagram, prototype
 * screen, interactive reconstruction) and its caption. Place it directly after
 * the visual, inside the same box, so its width equals the visual's rendered
 * width. Styled only by the "Figure Divider" DialKit tokens; no per-use overrides.
 */
export function FigureDivider() {
  return <div className="figure-divider" aria-hidden="true" />
}

/** Section wrapper: divider, number, title. Draft sections render in development only. */
export function Section({ meta, children, className = "" }: { meta: SectionMeta; children: ReactNode; className?: string }) {
  if (meta.status === "draft" && !DEV) return null
  return (
    <section className={`section ${className}`} id={meta.id} aria-labelledby={`${meta.id}-title`}>
      <div className="container">
        {meta.status === "draft" && (
          <div className="draft-banner" role="note">
            Draft · awaiting Esther's confirmation. Shown on the local preview only; left out of production builds.
          </div>
        )}
        <header className="section__head">
          <h2 id={`${meta.id}-title`} className="section__title">
            <span className="section__number">{meta.number}</span>
            <span>{meta.title}</span>
          </h2>
        </header>
        {children}
      </div>
    </section>
  )
}

/** Development-only verification flag. */
export function Verify({ children }: { children: ReactNode }) {
  if (!DEV) return null
  return (
    <p className="verify" role="note">
      <span className="label">Verify before publishing</span> {children}
    </p>
  )
}

/** Toggleable overlay that shows the live column grid. */
export function GridOverlay() {
  const { cols, showGrid } = useLayout()
  if (!showGrid) return null
  return (
    <div className="grid-overlay" aria-hidden>
      <div className="container">
        <div className="grid">
          {Array.from({ length: cols }, (_, i) => (
            <div key={i} className="grid-overlay__col" />
          ))}
        </div>
      </div>
    </div>
  )
}
