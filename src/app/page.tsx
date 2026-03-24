"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { Search,  Zap, BarChart3, Brain, Star, GitFork, Users } from "lucide-react"
import { GitBranch } from "lucide-react"

const DEMO_USERS = [
  "torvalds",
  "gaearon",
  "sindresorhus",
  "tj",
  "yyx990803",
]

export default function HomePage() {
  const [username, setUsername] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    if (!username.trim()) return
    setLoading(true)
    router.push(`/u/${username.trim()}`)
  }

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] overflow-hidden">

      {/* Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#238636]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#58a6ff]/5 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#e6edf3 1px, transparent 1px), linear-gradient(90deg, #e6edf3 1px, transparent 1px)`,
            backgroundSize: "50px 50px"
          }}
        />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitBranch className="w-6 h-6 text-white" />
          <span className="font-bold text-lg">
            Git<span className="text-[#58a6ff]">Pulse</span>
          </span>
        </div>
        <a
          href="https://github.com"
          target="_blank"
          className="flex items-center gap-2 text-sm text-[#8b949e] hover:text-white transition-colors border border-[#30363d] px-4 py-1.5 rounded-lg hover:border-[#58a6ff]/50"
        >
          <GitBranch className="w-4 h-4" />
          GitHub
        </a>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-[#238636]/10 border border-[#238636]/20 text-[#3fb950] text-sm px-4 py-1.5 rounded-full mb-8"
        >
          <Zap className="w-3.5 h-3.5" />
          AI-Powered GitHub Analytics
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight"
        >
          Understand any
          <span className="block gradient-text">GitHub Profile</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[#8b949e] text-xl mb-10 max-w-2xl mx-auto"
        >
          Deep analytics, AI insights, language breakdown, contribution patterns
          and developer score — all in one beautiful dashboard.
        </motion.p>

        {/* Search */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          onSubmit={handleSearch}
          className="flex gap-3 max-w-xl mx-auto mb-6"
        >
          <div className="relative flex-1">
            <GitBranch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8b949e]" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter GitHub username..."
              className="w-full bg-[#161b22] border border-[#30363d] rounded-xl pl-12 pr-4 py-4 text-[#e6edf3] placeholder-[#8b949e] focus:outline-none focus:border-[#58a6ff]/50 text-lg"
            />
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            disabled={!username.trim() || loading}
            className="bg-[#238636] hover:bg-[#2ea043] disabled:opacity-40 text-white font-bold px-8 py-4 rounded-xl transition-colors flex items-center gap-2 text-lg"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Search className="w-5 h-5" />
            )}
            Analyze
          </motion.button>
        </motion.form>

        {/* Demo Users */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 flex-wrap"
        >
          <span className="text-[#8b949e] text-sm">Try:</span>
          {DEMO_USERS.map((user) => (
            <button
              key={user}
              onClick={() => router.push(`/u/${user}`)}
              className="text-sm text-[#58a6ff] hover:text-[#79c0ff] border border-[#30363d] hover:border-[#58a6ff]/50 px-3 py-1 rounded-lg transition-all"
            >
              @{user}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: BarChart3,
              title: "Deep Analytics",
              desc: "Language breakdown, repo stats, star history, commit patterns and contribution heatmap",
              color: "text-[#58a6ff]",
              bg: "bg-[#58a6ff]/10",
              border: "border-[#58a6ff]/20",
            },
            {
              icon: Brain,
              title: "AI Insights",
              desc: "AI analyzes your GitHub and generates a developer profile, strengths, and CV summary",
              color: "text-[#a371f7]",
              bg: "bg-[#a371f7]/10",
              border: "border-[#a371f7]/20",
            },
            {
              icon: Zap,
              title: "Developer Score",
              desc: "Get a score based on activity, repos, stars, and contributions with achievement badges",
              color: "text-[#3fb950]",
              bg: "bg-[#3fb950]/10",
              border: "border-[#3fb950]/20",
            },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`glass rounded-2xl p-6 border ${f.border}`}
            >
              <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <h3 className="font-bold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats Banner */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 border border-[#30363d]"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: GitBranch, value: "100M+", label: "GitHub Users", color: "text-white" },
              { icon: Star, value: "Free", label: "No signup needed", color: "text-yellow-400" },
              { icon: Brain, value: "AI", label: "Powered insights", color: "text-[#a371f7]" },
              { icon: Zap, value: "Fast", label: "Real-time data", color: "text-[#3fb950]" },
            ].map((stat) => (
              <div key={stat.label}>
                <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-[#8b949e] text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#21262d] py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-[#8b949e]" />
            <span className="font-bold text-sm">GitPulse</span>
          </div>
          <p className="text-[#8b949e] text-sm">Built by Mohammed Sherif</p>
        </div>
      </footer>
    </div>
  )
}