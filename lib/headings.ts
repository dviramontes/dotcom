import type HeadingType from '../interfaces/heading'

type MarkdownNode = {
  type: string
  depth?: number
  value?: string
  url?: string
  children?: MarkdownNode[]
  data?: { hProperties?: Record<string, unknown> }
}

function getText(node: MarkdownNode): string {
  return node.value ?? (node.children ?? []).map(getText).join('')
}

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .trim()
      .replace(/\s+/g, '-') || 'section'
  )
}

function containsLink(node: MarkdownNode): boolean {
  return (node.children ?? []).some(
    (child) =>
      ['link', 'linkReference'].includes(child.type) || containsLink(child),
  )
}

export function addHeadingAnchors(tree: MarkdownNode, headings: HeadingType[]) {
  const nodes = (tree.children ?? []).filter((node) => node.type === 'heading')

  nodes.forEach((node, index) => {
    if (containsLink(node)) {
      return
    }
    node.children = [
      {
        type: 'link',
        url: `#${headings[index].id}`,
        data: { hProperties: { className: ['heading-anchor'] } },
        children: node.children,
      },
    ]
  })
}

export function addHeadingIds(tree: MarkdownNode): HeadingType[] {
  const usedIds = new Set<string>()

  return (tree.children ?? [])
    .filter((node) => node.type === 'heading')
    .map((node) => {
      const text = getText(node)
      const slug = slugify(text)
      let id = slug
      for (let suffix = 1; usedIds.has(id); suffix++) {
        id = `${slug}-${suffix}`
      }
      usedIds.add(id)
      node.data = {
        ...node.data,
        hProperties: { ...node.data?.hProperties, id },
      }
      return { id, text, depth: node.depth }
    })
}
