import Link from "next/link"
import { GitBranch } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] flex items-center justify-center px-6">
      <div className="text-center">
        <GitBranch className="w-16 h-16 text-[#30363d] mx-auto mb-4" />
        <h1 className="text-4xl font-bold mb-2">User Not Found</h1>
        <p className="text-[#8b949e] mb-8">This GitHub user doesn't exist or is not accessible.</p>
        <Link
          href="/"
          className="bg-[#238636] hover:bg-[#2ea043] text-white font-bold px-6 py-3 rounded-xl transition-colors"
        >
          Try Another Username
        </Link>
      </div>
    </div>
  )
}