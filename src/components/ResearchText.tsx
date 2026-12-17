import { Fragment, type ReactNode } from "react"

/** Renders **bold** spans: emphasis carried over from the original note. */
export function ResearchText({ text }: { text: string }): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
  )
}
