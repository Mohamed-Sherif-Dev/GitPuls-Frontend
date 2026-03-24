import { getUser, getRepos } from "@/lib/github"
import { notFound } from "next/navigation"
import ProfileClient from "./ProfileClient"

export default async function UserPage({
  params,
}: {
  params: Promise<{ username: string }>
}) {
  const { username } = await params

  try {
    const [user, repos] = await Promise.all([
      getUser(username),
      getRepos(username),
    ])

    // Calculate language stats
    const langMap: Record<string, number> = {}
    repos.forEach((repo: any) => {
      if (repo.language && !repo.fork) {
        langMap[repo.language] = (langMap[repo.language] || 0) + 1
      }
    })

    const totalLangRepos = Object.values(langMap).reduce((a: any, b: any) => a + b, 0)
    const languages = Object.entries(langMap)
      .map(([name, count]) => ({
        name,
        count,
        percentage: Math.round((count / totalLangRepos) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)

    // Top repos
    const topRepos = repos
      .filter((r: any) => !r.fork)
      .sort((a: any, b: any) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6)

    // Developer Score
    const score = Math.min(
      Math.round(
        (user.public_repos * 2) +
        (user.followers * 0.5) +
        (repos.reduce((acc: number, r: any) => acc + r.stargazers_count, 0) * 0.3) +
        (repos.reduce((acc: number, r: any) => acc + r.forks_count, 0) * 0.5)
      ),
      100
    )

    // Stars + Forks
    const totalStars = repos.reduce((acc: number, r: any) => acc + r.stargazers_count, 0)
    const totalForks = repos.reduce((acc: number, r: any) => acc + r.forks_count, 0)

    return (
      <ProfileClient
        user={user}
        repos={repos}
        topRepos={topRepos}
        languages={languages}
        score={score}
        totalStars={totalStars}
        totalForks={totalForks}
      />
    )
  } catch {
    notFound()
  }
}