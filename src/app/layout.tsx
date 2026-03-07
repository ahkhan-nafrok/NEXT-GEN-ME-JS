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

export const metadata: Metadata = {
  // ─── Base URL ────────────────────────────────────────────────────────────
  // CRITICAL: Without this, Next.js cannot resolve relative image paths for
  // OG tags, Twitter cards, or canonical URLs. All social previews were broken
  // without this on the previous build.
  metadataBase: new URL("https://www.ahkhan.online"),

  // ─── Title ───────────────────────────────────────────────────────────────
  title: {
    default: "A H Khan — AI & Robotics Researcher | Founder of NAFROK & AIxRobo",
    template: "%s | A H Khan",
  },

  // ─── Description ─────────────────────────────────────────────────────────
  // Under 160 characters. Written to answer "who is this person and why click".
  description:
    "A H Khan (Ahmed Hussain Khan) — AI & Robotics Researcher in Bangalore, India. Founder of AIxRobo (autonomous drones & humanoid robots) and NAFROK (professional web design agency). 3+ years in ML, computer vision, and UAV systems.",

  // ─── Keywords ────────────────────────────────────────────────────────────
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

  // ─── Authorship ──────────────────────────────────────────────────────────
  authors: [{ name: "A H Khan", url: "https://www.ahkhan.online" }],
  creator: "A H Khan",
  publisher: "A H Khan",

  // ─── Robots ──────────────────────────────────────────────────────────────
  // googleBot key generates a separate googlebot meta tag in addition to robots.
  // max-image-preview:large unlocks full-size images in Google Discover.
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

  // ─── Canonical ───────────────────────────────────────────────────────────
  alternates: {
    canonical: "https://www.ahkhan.online",
  },

  // ─── Favicons ────────────────────────────────────────────────────────────
  // favicon.ico, icon0.svg, icon1.png, apple-icon.png are all placed in app/.
  // Next.js detects these filenames automatically and generates the correct
  // <link rel="icon"> and <link rel="apple-touch-icon"> tags — no manual
  // icons block needed here. Do not add one or you'll get duplicate tags.

  // ─── Open Graph ──────────────────────────────────────────────────────────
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
        alt: "A H Khan — AI & Robotics Researcher, Founder of NAFROK and AIxRobo, Bangalore India",
        type: "image/webp",
      },
    ],
    // profile:* fields — specific to og:type="profile"
    firstName: "Ahmed Hussain",
    lastName: "Khan",
    username: "ahkhan",
  },

  // ─── Twitter / X ─────────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: "A H Khan — AI & Robotics Researcher | NAFROK & AIxRobo Founder",
    description:
      "AI & Robotics Researcher from Bangalore. Building autonomous drones, humanoid robots, and ML systems. Founder of NAFROK and AIxRobo.",
    images: ["/a-h-khan.webp"],
    creator: "@AHMEDAlp15",
    site: "@AHMEDAlp15",
  },

  // ─── Verification ────────────────────────────────────────────────────────
  // Uncomment and paste your token from Google Search Console when ready.
  // Go to Search Console → Settings → Ownership verification → HTML tag method.
 
  // },

  
  // ─── Category ────────────────────────────────────────────────────────────
category: "technology",

verification: {
  google: "EHzku5Kk2ZrSXyxakDlc9VUE2a4trhmf0kWzJlpp8QE",
},

  // ─── Other / Custom Meta Tags ────────────────────────────────────────────
  // These render as <meta name="..." content="..."> tags.
  // Covers everything from the old HTML site not expressible via typed fields above.
  other: {
    // Geographic — helps local search and Google Maps entity matching
    "geo.region":    "IN-KA",
    "geo.placename": "Bangalore, Karnataka, India",
    "geo.position":  "12.9716;77.5946",
    ICBM:            "12.9716, 77.5946",

    // Authorship & legal
    author:    "A H Khan (Ahmed Hussain Khan)",
    copyright: "© 2026 A H Khan — AIxRobo & NAFROK",

    // Crawl hints
    "revisit-after": "7 days",

    // Content classification — minor signals but consistent with old site
    classification: "AI Research, Robotics Engineering, Web Design, Technology",
    category:       "Artificial Intelligence, Robotics, Machine Learning, Web Development",
    subject:        "AI Researcher, Robotics Researcher & Web Design Agency Founder Portfolio",
    rating:         "General",
    distribution:   "Global",
    language:       "English",

    // Language declaration
    "content-language": "en-US",

    // Bing crawler directive — separate from the robots meta tag
    bingbot: "index, follow",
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
          Preload the above-fold hero image.
          The browser preload scanner picks this up before React hydrates,
          which is the single biggest LCP improvement for this site type.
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
          Sitemap discovery links.
          Next.js sitemap.ts auto-generates /sitemap.xml but does NOT add a
          <link rel="sitemap"> tag to <head> automatically. Adding it manually
          here ensures crawlers find both sitemaps without relying on Search
          Console submission alone.
        */}
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="sitemap" type="application/xml" href="/image-sitemap.xml" />

        {/*
          JSON-LD structured data — server-rendered so Google reads it
          immediately without executing any JavaScript.
        */}
        <JsonLd />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <main className="flex-grow pt-16">{children}</main>
      </body>
    </html>
  );
}