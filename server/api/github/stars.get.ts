interface GithubRepoResponse {
  stargazers_count: number
}

const FALLBACK_STARS = 1300

export default defineCachedEventHandler(
  async () => {
    const { githubRepo } = useRuntimeConfig().public

    try {
      const repo = await $fetch<GithubRepoResponse>(`https://api.github.com/repos/${githubRepo}`, {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'b10cks-website',
        },
      })
      return { stars: repo.stargazers_count }
    } catch {
      return { stars: FALLBACK_STARS }
    }
  },
  {
    name: 'github-stars',
    getKey: () => 'stars',
    maxAge: 60 * 60,
  }
)
