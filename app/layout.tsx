import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SITE_NAME, SITE_URL, sharedOpenGraph } from "@/lib/site"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Our Pot: Shared Expense Tracker for Couples",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Keep your shared money in one pot: who put in, who paid, what's left. The AI drafts entries you approve. No bank link, no sign-up. Android.",
  openGraph: sharedOpenGraph,
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/our-pot-icon-32x32.png",
    apple: "/our-pot-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
