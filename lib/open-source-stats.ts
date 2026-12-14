const REVALIDATE_SECONDS = 6 * 60 * 60

export type RepoStats = {
  stars: number | null
  monthlyDownloads: number | null
}

async function fetchJson<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, {
      headers: { Accept: 'application/json' },
      next: { revalidate: REVALIDATE_SECONDS },
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  }
}

/** Live GitHub stars and npm downloads. Any failure falls back to null so the page still renders. */
export async function getRepoStats(repo: string, npmPackage?: string): Promise<RepoStats> {
  const [gh, npm] = await Promise.all([
    fetchJson<{ stargazers_count?: number }>(`https://api.github.com/repos/${repo}`),
    npmPackage
      ? fetchJson<{ downloads?: number }>(`https://api.npmjs.org/downloads/point/last-month/${npmPackage}`)
      : Promise.resolve(null),
  ])

  return {
    stars: gh?.stargazers_count ?? null,
    monthlyDownloads: npm?.downloads ?? null,
  }
}
