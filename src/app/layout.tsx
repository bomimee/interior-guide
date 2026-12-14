import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { TooltipProvider } from "@/components/ui/tooltip"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import AdStickyBar from "@/components/AdStickyBar"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "SpaceTone — Global Interior Inspiration",
  description:
    "Discover global interior design styles from Bali to Stockholm. Explore curated concepts, color palettes, and shoppable product pins from top affiliate stores.",
  keywords: [
    "interior design",
    "global interior",
    "home decor",
    "affiliate shopping",
    "bali tropical interior",
    "scandinavian hygge",
    "moroccan boho decor",
    "parisian elegance",
    "japanese wabi sabi",
    "american vintage",
    "mid century modern",
    "hawaiian coastal",
    "california minimal",
    "mexican terracotta",
    "greek aegean white",
    "tuscan countryside",
    "spanish colonial",
    "english cottage",
    "korean hanok modern",
    "chinese zen minimal",
    "industrial loft",
    "brutalist interior",
    "biophilic design",
    "brazilian tropical",
  ],
  openGraph: {
    title: "SpaceTone — Global Interior Inspiration",
    description:
      "Explore curated interior concepts from around the world with shoppable product pins.",
    type: "website",
    locale: "en_US",
    siteName: "SpaceTone",
  },
  twitter: {
    card: "summary_large_image",
    title: "SpaceTone — Global Interior Inspiration",
    description:
      "Explore curated interior concepts from around the world with shoppable product pins.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {process.env.NODE_ENV === "production" && (
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"
          />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-zinc-50 font-sans">
        <TooltipProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <AdStickyBar />
        </TooltipProvider>
      </body>
    </html>
  )
}
