import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "GitPulse — GitHub Analytics Dashboard",
  description: "Analyze any GitHub profile with AI-powered insights",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#0d1117] text-[#e6edf3] antialiased`}>
        {children}
      </body>
    </html>
  )
}