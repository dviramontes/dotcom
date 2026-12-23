const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const ts = require('typescript')

function loadHeadings() {
  const exports = {}
  const source = fs.readFileSync(
    path.join(__dirname, '../lib/headings.ts'),
    'utf8',
  )
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
    },
  })
  vm.runInNewContext(outputText, { exports })
  return exports
}

test('headings get unique ids from their text', () => {
  const { addHeadingIds } = loadHeadings()
  const heading = (...children) => ({ type: 'heading', depth: 2, children })
  const text = (value) => ({ type: 'text', value })
  const tree = {
    type: 'root',
    children: [
      heading(text('Bonus: use '), { type: 'inlineCode', value: 'ps' }),
      { type: 'paragraph', children: [text('Body')] },
      heading(text('Setup')),
      heading(text('Setup')),
      heading(text('Setup 1')),
      heading(text('🕸💍')),
    ],
  }

  const headings = addHeadingIds(tree)
  const ids = Array.from(headings, ({ id }) => id)

  assert.deepEqual(ids, [
    'bonus-use-ps',
    'setup',
    'setup-1',
    'setup-1-1',
    'section',
  ])
  assert.equal(headings[0].text, 'Bonus: use ps')
  assert.equal(tree.children[0].data.hProperties.id, 'bonus-use-ps')
})

test('heading anchors wrap the heading text', () => {
  const { addHeadingAnchors, addHeadingIds } = loadHeadings()
  const text = { type: 'text', value: 'Free up a port' }
  const existingLink = {
    type: 'link',
    url: 'https://example.com',
    children: [{ type: 'text', value: 'Example' }],
  }
  const tree = {
    type: 'root',
    children: [
      { type: 'heading', depth: 2, children: [text] },
      { type: 'heading', depth: 2, children: [existingLink] },
    ],
  }

  addHeadingAnchors(tree, addHeadingIds(tree))
  const [link] = tree.children[0].children

  assert.equal(link.url, '#free-up-a-port')
  assert.equal(link.children[0], text)
  assert.equal(tree.children[1].children[0], existingLink)
})
