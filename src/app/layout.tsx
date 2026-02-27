import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["200", "300", "400"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

// ─── SEO Metadata ─────────────────────────────────────────────────────────────
//
// metadataBase is CRITICAL — without it, Next.js cannot resolve relative URLs
// for opengraph-image, twitter:image, and canonical. All OG images were broken
// in the previous build because this was missing.
//
export const metadata: Metadata = {
  metadataBase: new URL("https://www.ahkhan.online"),

  title: {
    // Default title shown on the homepage
    default: "A H Khan — AI & Robotics Researcher | Founder of NAFROK & AIxRobo",
    // Template used for any sub-pages added later
    template: "%s | A H Khan",
  },

  description:
    "A H Khan (Ahmed Hussain Khan) is an AI & Robotics Researcher based in Bangalore, India. Founder of NAFROK web design agency and AIxRobo — researching autonomous drones, humanoid robots, and machine learning systems.",

  // Keywords are a minor signal but help establish topical relevance.
  // Written in natural order — primary brand first, then role-based, then location.
  keywords: [
    "A H Khan",
    "Ahmed Hussain Khan",
    "AH Khan",
    "A H Khan AI researcher",
    "A H Khan robotics researcher",
    "A H Khan AIxRobo founder",
    "A H Khan NAFROK founder",
    "AIxRobo",
    "NAFROK",
    "AI researcher Bangalore",
    "robotics researcher India",
    "autonomous drone developer India",
    "humanoid robot researcher Bangalore",
    "machine learning engineer Bangalore",
    "web design agency Bangalore",
  ],

  authors: [{ name: "A H Khan", url: "https://www.ahkhan.online" }],
  creator: "A H Khan",
  publisher: "A H Khan",

  // Robots: allow everything, request rich snippets
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // Canonical — single-page site, one canonical URL
  alternates: {
    canonical: "https://www.ahkhan.online",
  },

  // Open Graph — controls how the link looks when shared on LinkedIn, WhatsApp, etc.
  // profile type is correct here since this is a personal portfolio
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://www.ahkhan.online",
    siteName: "A H Khan Portfolio",
    title: "A H Khan — AI & Robotics Researcher | NAFROK & AIxRobo Founder",
    description:
      "AI & Robotics Researcher from Bangalore building autonomous drones, humanoid robots, and machine learning systems. Founder of NAFROK web design agency and AIxRobo.",
    images: [
      {
        url: "/a-h-khan.webp",
        width: 1200,
        height: 630,
        alt: "A H Khan — AI & Robotics Researcher, Founder of NAFROK and AIxRobo, Bangalore",
        type: "image/webp",
      },
    ],
    firstName: "Ahmed Hussain",
    lastName: "Khan",
    username: "ahkhan",
  },

  // Twitter / X card
  twitter: {
    card: "summary_large_image",
    title: "A H Khan — AI & Robotics Researcher | NAFROK & AIxRobo Founder",
    description:
      "AI & Robotics Researcher from Bangalore. Building autonomous drones, humanoid robots, and ML systems. Founder of NAFROK and AIxRobo.",
    images: ["/a-h-khan.webp"],
    creator: "@AHMEDAlp15",
    site: "@AHMEDAlp15",
  },

  // Verification — add your Google Search Console verification token here when ready.
  // Replace the placeholder value with the actual token from Search Console.
  // verification: {
  //   google: "your-google-verification-token-here",
  // },

  category: "technology",

  // Geographic and authorship signals
  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bangalore, Karnataka, India",
    "geo.position": "12.9716;77.5946",
    ICBM: "12.9716, 77.5946",
    author: "A H Khan",
    copyright: "© 2026 A H Khan",
    "revisit-after": "7 days",
    rating: "General",
    distribution: "Global",
    language: "English",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/*
          Preload the hero background image so the browser's preload scanner
          starts fetching it before React hydrates. This is the single biggest
          LCP improvement for a portfolio site — typically 0.5–1.5s on mobile.
          fetchpriority="high" gives it the same network priority as the document.
        */}
        <link
          rel="preload"
          as="image"
          href="/ra99.webp"
          // @ts-ignore — fetchPriority is valid HTML but TS types lag behind spec
          fetchpriority="high"
        />

        {/*
          JSON-LD structured data — rendered server-side so Google sees it
          immediately without executing JavaScript. Must be in <head>.
        */}
        <JsonLd />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <main className="flex-grow pt-16">{children}</main>
      </body>
    </html>
  );
}