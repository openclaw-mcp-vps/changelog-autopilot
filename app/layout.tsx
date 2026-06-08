import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Changelog Autopilot — Auto-generate changelogs from git commits",
  description: "Analyzes git commits and pull requests to automatically generate customer-facing changelogs with proper categorization. Built for product managers and engineering leads."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="155bb652-ff1b-4887-b910-339214f1a5f6"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
