import { ResearchText } from "./ResearchText"

export function EditorialBlockquote({ title, paragraphs, caption }: {
  title?: string
  paragraphs: readonly string[]
  caption: string
}) {
  const mark = (text: string) => <span className="editorial-quote__mark" aria-hidden="true">{text}</span>
  return (
    <figure className="editorial-quote">
      <blockquote className="editorial-quote__text">
        {title && <p>{mark("“")}<strong>{title}</strong>{!paragraphs.length && mark("”")}</p>}
        {paragraphs.map((text, index) => (
          <p key={index}>
            {!title && index === 0 && mark("“")}
            <ResearchText text={text} />
            {index === paragraphs.length - 1 && mark("”")}
          </p>
        ))}
      </blockquote>
      <figcaption className="figure-caption">{caption}</figcaption>
    </figure>
  )
}
