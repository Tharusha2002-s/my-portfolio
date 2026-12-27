import type { Metadata, Viewport } from "next";
import { Geist_Mono, Urbanist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/ui/CommandPalette";
import ScrollToTop from "@/components/ui/ScrollToTop";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

const urbanist = Urbanist({ subsets: ["latin"], variable: "--font-urbanist" });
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

export const viewport: Viewport = { themeColor: "#d3d3d0" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${urbanist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        <a
          href="#main"
          className="no-print fixed left-4 top-3 z-[60] -translate-y-20 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white focus-visible:translate-y-0"
        >
          Skip to content
        </a>
        <Navbar />
        <div className="frame">
          {children}
          <Footer />
        </div>
        <CommandPalette />
        <ScrollToTop />
        <SmoothScroll />
      </body>
    </html>
  );
}
