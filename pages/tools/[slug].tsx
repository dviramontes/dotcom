import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Layout from '../../components/layout'
import Container from '../../components/container'
import PostTitle from '../../components/post-title'

type Tool = {
  name: string
  description: string
  slug: string
  url: string
}

const TOOLS_JSON_URL = 'https://dviramontes.github.io/tools/tools.json'

function renderDescriptionWithLinks(text: string): (string | JSX.Element)[] {
  const urlRegex = /(https?:\/\/[^\s]+)/g
  const parts = text.split(urlRegex)
  return parts.map((part, index) => {
    if (part.match(/^https?:\/\//)) {
      const cleanUrl = part.replace(/[.,;:!?]+$/, '')
      const trailing = part.slice(cleanUrl.length)
      return (
        <span key={index}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline hover:text-blue-800 transition duration-300 ease-in-out"
          >
            {cleanUrl}
          </a>
          {trailing}
        </span>
      )
    }
    return part
  })
}

function ToolPage(): JSX.Element {
  const router = useRouter()
  const { slug } = router.query
  const [tool, setTool] = useState<Tool | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) return

    fetch(TOOLS_JSON_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch tools')
        return res.json()
      })
      .then((data) => {
        const tools = data.tools || data
        const found = tools.find((t: Tool) => t.slug === slug)
        if (found) {
          setTool(found)
        } else {
          setError('Tool not found')
        }
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [slug])

  return (
    <Layout preview={false}>
      <Container>
        {loading && (
          <p className="text-stone-500 dark:text-stone-400">Loading...</p>
        )}
        {error && <p className="text-red-500">{error}</p>}
        {tool && (
          <>
            <div className="reading-column">
              <Link
                href="/tools"
                className="mb-4 inline-block text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-100"
              >
                ← Back to Tools
              </Link>
              <PostTitle>{tool.name}</PostTitle>
              <p className="mb-6 w-full break-words overflow-hidden text-lg leading-relaxed text-stone-600 dark:text-stone-300">
                {renderDescriptionWithLinks(tool.description)}
              </p>
            </div>
            <div className="flex justify-end">
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 border border-stone-300 bg-stone-200 px-5 py-2 text-sm font-medium uppercase tracking-wide text-black transition-all duration-200 hover:shadow-md dark:border-stone-200 dark:bg-stone-900 dark:text-white"
              >
                visit tool
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            </div>
            <div className="mb-16">
              <iframe
                src={tool.url}
                className="w-full rounded-lg border border-stone-300 dark:border-stone-700"
                style={{ height: '80vh' }}
                title={tool.name}
              />
            </div>
          </>
        )}
      </Container>
    </Layout>
  )
}

export default ToolPage
