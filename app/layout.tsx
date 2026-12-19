import type { Metadata, Viewport } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { langBootScript } from "@/components/site/t"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://ozarsstudio.com"),
  title: "Ozars Studio · Oyunlar ve uygulamalar",
  description:
    "Ozars Studio, mobil için özenli oyunlar ve gündelik hayatı kolaylaştıran uygulamalar yapan bağımsız bir stüdyo. Independent studio making mobile games and everyday apps.",
  openGraph: {
    title: "Ozars Studio",
    description: "Cebine sığan, gününe değen oyunlar ve uygulamalar. Games and apps that earn their place on your phone.",
    url: "https://ozarsstudio.com",
    siteName: "Ozars Studio",
    images: ["/img/og-card.jpg"],
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/img/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/img/apple-touch-icon.png",
  },
}

export const viewport: Viewport = { themeColor: "#08080a" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" data-lang="tr" className={`dark ${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
