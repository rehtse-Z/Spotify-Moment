import type { AssetId } from "../content/assets"
import { Figure } from "./primitives"
import "../styles/prototype-gallery.css"

/** Uses the shared original asset, divider, and attribution caption. */
export function PrototypeFrame({ id }: { id: AssetId }) {
  return <Figure id={id} className="prototype-frame" />
}
