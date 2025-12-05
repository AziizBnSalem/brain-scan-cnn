import type React from "react"
import type { Metadata } from "next"
import { Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geistMono = Geist_Mono({ subsets: ["latin"] })

// <CHANGE> Updated metadata for Brain-O-Matic app
export const metadata: Metadata = {
  title: "Brain-O-Matic 5000 — CNN Diagnostic Visualization",
  description: "A pixel-art physiology diagram showing how a CNN analyzes brain scans",
  generator: "v0.app",
  // ... existing code ...
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-mono antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
