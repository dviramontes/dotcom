export type Tool = {
  name: string
  description: string
  slug: string
  url: string
}

const TOOLS_JSON_URL = 'https://dviramontes.github.io/tools/tools.json'

export async function fetchTools(): Promise<Tool[]> {
  const res = await fetch(TOOLS_JSON_URL)
  if (!res.ok) throw new Error('Failed to fetch tools')

  const data = await res.json()
  const tools: Tool[] = data.tools || data
  // The external directory still lists the retired analytics host.
  return tools.filter((tool) => tool.slug !== 'dotcom-analytics')
}
