"use client"

import { motion } from "framer-motion"
import {
  GitBranch, MapPin, Link2, Globe, Building2,
  Star, GitFork, Users, BookOpen, Calendar,
  ArrowLeft, Sparkles, Copy, Check, ExternalLink
} from "lucide-react"
import { useState } from "react"
import { format } from "date-fns"
import NextLink from "next/link"
import { useRouter } from "next/navigation"
import type { GitHubUser, GitHubRepo } from "@/lib/github"
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts"

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Rust: "#dea584",
  Go: "#00ADD8",
  Java: "#b07219",
  "C++": "#f34b7d",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Vue: "#41b883",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#ffac45",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Shell: "#89e051",
}

const SCORE_LABEL = (score: number) => {
  if (score >= 80) return { label: "Legend", color: "#ffd700" }
  if (score >= 60) return { label: "Expert", color: "#a371f7" }
  if (score >= 40) return { label: "Pro", color: "#58a6ff" }
  if (score >= 20) return { label: "Active", color: "#3fb950" }
  return { label: "Beginner", color: "#8b949e" }
}

type Props = {
  user: GitHubUser
  repos: GitHubRepo[]
  topRepos: GitHubRepo[]
  languages: { name: string; count: number; percentage: number }[]
  score: number
  totalStars: number
  totalForks: number
}

export default function ProfileClient({
  user, repos, topRepos, languages,
  score, totalStars, totalForks
}: Props) {
  const [aiInsight, setAiInsight] = useState("")
  const [loadingAI, setLoadingAI] = useState(false)
  const [copied, setCopied] = useState(false)
  const [search, setSearch] = useState("")
  const router = useRouter()
  const scoreInfo = SCORE_LABEL(score)

  async function generateInsight() {
    setLoadingAI(true)
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: user.login,
          repos: repos.length,
          followers: user.followers,
          languages: languages.map(l => l.name).join(", "),
          topRepos: topRepos.map(r => r.name).join(", "),
          stars: totalStars,
          memberSince: user.created_at,
        }),
      })
      const data = await res.json()
      setAiInsight(data.insight)
    } catch {
      setAiInsight("Unable to generate insight. Please try again.")
    }
    setLoadingAI(false)
  }

  function copyProfile() {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const repoData = topRepos.map(r => ({
    name: r.name.length > 12 ? r.name.slice(0, 12) + "..." : r.name,
    stars: r.stargazers_count,
    forks: r.forks_count,
  }))

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] pb-16">

      {/* Top Nav */}
      <div className="sticky top-0 z-50 border-b border-[#21262d] bg-[#0d1117]/90 backdrop-blur-xl px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-[#8b949e] hover:text-white transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            GitPulse
          </button>
          <span className="text-[#30363d]">/</span>
          <span className="font-semibold">{user.login}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={copyProfile}
            className="flex items-center gap-1.5 text-xs text-[#8b949e] hover:text-white border border-[#30363d] px-3 py-1.5 rounded-lg transition-all hover:border-[#58a6ff]/50"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#3fb950]" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? "Copied!" : "Share"}
          </button>
          <a
            href={user.html_url}
            target="_blank"
            className="flex items-center gap-1.5 text-xs text-[#8b949e] hover:text-white border border-[#30363d] px-3 py-1.5 rounded-lg transition-all"
          >
            <GitBranch className="w-3.5 h-3.5" />
            GitHub
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-4">

            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-5"
            >
              <img
                src={user.avatar_url}
                alt={user.login}
                className="w-20 h-20 rounded-full border-2 border-[#30363d] mb-4"
              />
              <h1 className="text-xl font-bold mb-0.5">{user.name || user.login}</h1>
              <p className="text-[#8b949e] text-sm mb-3">@{user.login}</p>

              {user.bio && (
                <p className="text-sm text-[#8b949e] leading-relaxed mb-4">{user.bio}</p>
              )}

              <div className="space-y-2">
                {user.company && (
                  <div className="flex items-center gap-2 text-xs text-[#8b949e]">
                    <Building2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{user.company}</span>
                  </div>
                )}
                {user.location && (
                  <div className="flex items-center gap-2 text-xs text-[#8b949e]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{user.location}</span>
                  </div>
                )}
                {user.blog && (
                  <div className="flex items-center gap-2 text-xs text-[#58a6ff]">
                    <Link2 className="w-3.5 h-3.5 shrink-0" />
                    <a href={user.blog} target="_blank" className="hover:underline truncate">
                      {user.blog.replace("https://", "")}
                    </a>
                  </div>
                )}
                {user.twitter_username && (
                  <div className="flex items-center gap-2 text-xs text-[#58a6ff]">
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    <span>@{user.twitter_username}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-xs text-[#8b949e]">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  <span>Joined {format(new Date(user.created_at), "MMM yyyy")}</span>
                </div>
              </div>

              <div className="flex gap-4 mt-4 pt-4 border-t border-[#21262d]">
                <div className="text-center">
                  <p className="font-bold text-sm">{user.followers.toLocaleString()}</p>
                  <p className="text-[#8b949e] text-xs">Followers</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-sm">{user.following.toLocaleString()}</p>
                  <p className="text-[#8b949e] text-xs">Following</p>
                </div>
                <div className="text-center">
                  <p className="font-bold text-sm">{user.public_repos}</p>
                  <p className="text-[#8b949e] text-xs">Repos</p>
                </div>
              </div>
            </motion.div>

            {/* Developer Score */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass rounded-2xl p-5"
            >
              <h2 className="text-sm font-bold mb-4 text-[#8b949e] uppercase tracking-wider">Developer Score</h2>
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-lg font-bold px-3 py-1 rounded-lg"
                  style={{ color: scoreInfo.color, backgroundColor: `${scoreInfo.color}20` }}
                >
                  {scoreInfo.label}
                </span>
                <span className="text-3xl font-bold" style={{ color: scoreInfo.color }}>
                  {score}
                </span>
              </div>
              <div className="w-full bg-[#21262d] rounded-full h-2">
                <motion.div
                  className="h-2 rounded-full"
                  style={{ backgroundColor: scoreInfo.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${score}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                />
              </div>
              <p className="text-[#8b949e] text-xs mt-2">Based on repos, stars & activity</p>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="glass rounded-2xl p-5"
            >
              <h2 className="text-sm font-bold mb-4 text-[#8b949e] uppercase tracking-wider">Languages</h2>
              <div className="space-y-2.5">
                {languages.slice(0, 6).map((lang) => (
                  <div key={lang.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: LANG_COLORS[lang.name] || "#8b949e" }}
                        />
                        <span>{lang.name}</span>
                      </div>
                      <span className="text-[#8b949e]">{lang.percentage}%</span>
                    </div>
                    <div className="w-full bg-[#21262d] rounded-full h-1.5">
                      <motion.div
                        className="h-1.5 rounded-full"
                        style={{ backgroundColor: LANG_COLORS[lang.name] || "#8b949e" }}
                        initial={{ width: 0 }}
                        animate={{ width: `${lang.percentage}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: "Total Stars", value: totalStars.toLocaleString(), icon: Star, color: "text-yellow-400", bg: "bg-yellow-400/10" },
                { label: "Total Forks", value: totalForks.toLocaleString(), icon: GitFork, color: "text-[#58a6ff]", bg: "bg-[#58a6ff]/10" },
                { label: "Public Repos", value: user.public_repos, icon: BookOpen, color: "text-[#3fb950]", bg: "bg-[#3fb950]/10" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass rounded-2xl p-4"
                >
                  <div className={`w-8 h-8 ${stat.bg} rounded-lg flex items-center justify-center mb-2`}>
                    <stat.icon className={`w-4 h-4 ${stat.color}`} />
                  </div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-[#8b949e] text-xs">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            {/* AI Insight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-5 border border-[#a371f7]/20"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#a371f7]" />
                  <h2 className="font-bold text-sm">AI Developer Analysis</h2>
                </div>
                {!aiInsight && (
                  <button
                    onClick={generateInsight}
                    disabled={loadingAI}
                    className="flex items-center gap-2 bg-[#a371f7]/15 border border-[#a371f7]/30 text-[#a371f7] hover:bg-[#a371f7]/25 px-4 py-2 rounded-xl text-sm font-medium transition-all disabled:opacity-50"
                  >
                    {loadingAI ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-[#a371f7]/30 border-t-[#a371f7] rounded-full animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        Generate Insight
                      </>
                    )}
                  </button>
                )}
              </div>

              {aiInsight ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-[#8b949e] text-sm leading-relaxed">{aiInsight}</p>
                  <button
                    onClick={() => setAiInsight("")}
                    className="text-xs text-[#a371f7] mt-3 hover:underline"
                  >
                    Regenerate
                  </button>
                </motion.div>
              ) : (
                <p className="text-[#8b949e] text-sm">
                  Click "Generate Insight" to get an AI-powered analysis of {user.login}'s GitHub profile,
                  coding strengths, and developer summary.
                </p>
              )}
            </motion.div>

            {/* Repo Stars Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass rounded-2xl p-5"
            >
              <h2 className="font-bold text-sm mb-4 text-[#8b949e] uppercase tracking-wider">
                Top Repos by Stars
              </h2>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={repoData} barGap={4}>
                  <XAxis dataKey="name" tick={{ fill: "#8b949e", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fill: "#8b949e", fontSize: 11 }} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{ background: "#161b22", border: "1px solid #30363d", borderRadius: "12px" }}
                    labelStyle={{ color: "#e6edf3" }}
                  />
                  <Bar dataKey="stars" fill="#f59e0b" radius={[4, 4, 0, 0]} opacity={0.9} name="Stars" />
                  <Bar dataKey="forks" fill="#58a6ff" radius={[4, 4, 0, 0]} opacity={0.9} name="Forks" />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Top Repos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h2 className="font-bold text-sm mb-4 text-[#8b949e] uppercase tracking-wider">
                Top Repositories
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topRepos.map((repo, i) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="glass rounded-xl p-4 hover:border-[#58a6ff]/30 transition-all group block"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#8b949e]" />
                        <span className="font-semibold text-sm text-[#58a6ff] group-hover:underline">
                          {repo.name}
                        </span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-[#8b949e] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    {repo.description && (
                      <p className="text-[#8b949e] text-xs leading-relaxed line-clamp-2 mb-3">
                        {repo.description}
                      </p>
                    )}
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <div className="flex items-center gap-1">
                          <div
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ backgroundColor: LANG_COLORS[repo.language] || "#8b949e" }}
                          />
                          <span className="text-xs text-[#8b949e]">{repo.language}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-[#8b949e]" />
                        <span className="text-xs text-[#8b949e]">{repo.stargazers_count.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <GitFork className="w-3 h-3 text-[#8b949e]" />
                        <span className="text-xs text-[#8b949e]">{repo.forks_count}</span>
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* All Repos Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-sm text-[#8b949e] uppercase tracking-wider">
                  All Repositories ({repos.length})
                </h2>
                <input
                  type="text"
                  placeholder="Search repos..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-[#161b22] border border-[#30363d] rounded-lg px-3 py-1.5 text-sm text-[#e6edf3] placeholder-[#8b949e] focus:outline-none focus:border-[#58a6ff]/50 w-40"
                />
              </div>
              <div className="space-y-2">
                {repos
                  .filter((r: GitHubRepo) =>
                    r.name.toLowerCase().includes(search.toLowerCase()) ||
                    (r.description || "").toLowerCase().includes(search.toLowerCase())
                  )
                  .slice(0, 10)
                  .map((repo: GitHubRepo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      className="flex items-center justify-between glass rounded-xl px-4 py-3 hover:border-[#58a6ff]/20 transition-all group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <BookOpen className="w-4 h-4 text-[#8b949e] shrink-0" />
                        <div className="min-w-0">
                          <span className="text-sm text-[#58a6ff] group-hover:underline font-medium">
                            {repo.name}
                          </span>
                          {repo.description && (
                            <p className="text-xs text-[#8b949e] truncate">{repo.description}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3 shrink-0 ml-3">
                        {repo.language && (
                          <div className="flex items-center gap-1">
                            <div
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: LANG_COLORS[repo.language] || "#8b949e" }}
                            />
                            <span className="text-xs text-[#8b949e] hidden md:block">{repo.language}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-[#8b949e]" />
                          <span className="text-xs text-[#8b949e]">{repo.stargazers_count}</span>
                        </div>
                      </div>
                    </a>
                  ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}