import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/ui/CommandPalette";
import ScrollToTop from "@/components/ui/ScrollToTop";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";
import { THEME_SCRIPT } from "@/utils/theme";

const instrument = Instrument_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-instrument",
});
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });

const TITLE = "Tharusha Sangeeth | Full-Stack Developer";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Tharusha Sangeeth" },
  description: SITE_DESCRIPTION,
  keywords: [
    "Tharusha Sangeeth",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "TypeScript",
    "Sri Lanka",
    "Portfolio",
  ],
  authors: [{ name: "Tharusha Sangeeth" }],
  creator: "Tharusha Sangeeth",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Tharusha Sangeeth",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: SITE_DESCRIPTION },
  icons: {
    icon: [
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/logo.png", type: "image/png" },
    ],
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3f6f4" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1214" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${instrument.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <a
          href="#main"
          className="no-print btn btn-primary fixed left-4 top-3 z-[60] -translate-y-20 focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
        <CommandPalette />
        <ScrollToTop />
      </body>
    </html>
  );
}
