import { useEffect, useState } from 'react'
import Link from 'next/link'
import styles from './tools-periodic-table.module.css'

type Tool = {
  name: string
  slug: string
  description: string
  url: string
}

type Props = {
  size?: 'default' | 'small'
  showTitle?: boolean
}

const TOOLS_JSON_URL = 'https://dviramontes.github.io/tools/tools.json'

const elements: Record<string, { label: string; group: string }> = {
  'dark-pdf-reader': { label: 'PDF Reader', group: 'text' },
  'file-diff': { label: 'File Diff', group: 'text' },
  'citizenship-quiz-2025': { label: 'Civics', group: 'learning' },
  textarea: { label: 'Textarea', group: 'text' },
  'morse-card': { label: 'Morse Card', group: 'learning' },
  dash: { label: 'Dash', group: 'data' },
  'astoria-tech-news': { label: 'Tech News', group: 'data' },
  'dotcom-analytics': { label: 'Analytics', group: 'data' },
  invoice: { label: 'Invoice', group: 'utility' },
  mallorca: { label: 'Mallorca', group: 'utility' },
  zzz: { label: 'zZz', group: 'learning' },
  polly: { label: 'Polly', group: 'utility' },
}

function getElementSymbol(name: string): string {
  const words = name.split(' ').filter((w) => w.length > 0)
  const first = words[0]?.[0]?.toUpperCase() || '?'
  const second = words[1]?.[0]?.toLowerCase() || ''
  return first + second
}

const ToolsPeriodicTable = ({ size = 'default', showTitle = true }: Props) => {
  const [tools, setTools] = useState<Tool[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(TOOLS_JSON_URL)
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => {
        setTools(data.tools || data)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  if (loading) {
    return null
  }

  if (tools.length === 0) {
    return null
  }

  const isSmall = size === 'small'

  return (
    <div className={isSmall ? 'mb-6' : 'mt-8 mb-12'}>
      {showTitle && (
        <h2 className={isSmall ? 'mb-3 text-lg font-bold' : 'section-label'}>
          <Link href="/tools">Tools</Link>
        </h2>
      )}
      <div className={styles.table}>
        {tools.map((tool, index) => {
          const element = elements[tool.slug]
          return (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className={styles.tile}
              data-group={element?.group}
              title={tool.name}
              aria-label={tool.name}
            >
              <span className="self-start text-xs">{index + 1}</span>
              <span
                className={`font-bold leading-none ${
                  isSmall ? 'text-2xl' : 'text-2xl md:text-4xl'
                }`}
              >
                {getElementSymbol(tool.name)}
              </span>
              <span className="w-full truncate text-center text-xs">
                {element?.label ?? tool.name}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default ToolsPeriodicTable
