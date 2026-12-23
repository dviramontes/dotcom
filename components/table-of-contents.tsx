import type HeadingType from '../interfaces/heading'

type Props = {
  headings: HeadingType[]
}

const TableOfContents = ({ headings }: Props) => {
  if (headings.length === 0) {
    return null
  }

  const topDepth = Math.min(...headings.map(({ depth }) => depth))

  return (
    <nav
      aria-labelledby="table-of-contents"
      className="reading-column mb-8 md:mb-12"
    >
      <p id="table-of-contents" className="section-label">
        On this page
      </p>
      <ul className="space-y-2 border-l border-stone-400/60 pl-4 dark:border-stone-600">
        {headings.map(({ id, text, depth }) => (
          <li key={id} style={{ paddingLeft: `${depth - topDepth}rem` }}>
            <a
              href={`#${id}`}
              className="text-stone-700 underline-offset-4 hover:underline focus-visible:underline dark:text-stone-300"
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default TableOfContents
