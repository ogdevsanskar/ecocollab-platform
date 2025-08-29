import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import MainLayout from "@/components/main-layout"

export const metadata: Metadata = {
  title: "EcoChain - Climate Action Platform",
  description: "Comprehensive platform for climate action, marine conservation, and biodiversity protection with Web3 integration",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark antialiased">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
        <script 
          id="omnidimension-web-widget" 
          async 
          src="https://backend.omnidim.io/web_widget.js?secret_key=0bc3805f5c5d92ceb59fb19b3d0aa95c"
        ></script>
      </head>
      <body className="bg-black text-white">
        <MainLayout>
          {children}
        </MainLayout>
      </body>
    </html>
  )
}
