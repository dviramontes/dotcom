import { remark } from 'remark'
import html from 'remark-html'
import prism from 'remark-prism'
import type HeadingType from '../interfaces/heading'
import { addHeadingAnchors, addHeadingIds } from './headings'

type Options = {
  headingAnchors?: boolean
}

export default async function markdownToHtml(
  markdown: string,
  { headingAnchors = false }: Options = {},
) {
  let headings: HeadingType[] = []
  const result = await remark()
    .use(() => (tree) => {
      headings = addHeadingIds(tree)
      if (headingAnchors) {
        addHeadingAnchors(tree, headings)
      }
    })
    .use(prism, {
      plugins: ['line-numbers'],
    })
    .use(html, {
      sanitize: false,
    })
    .process(markdown)

  return { html: result.toString(), headings }
}
