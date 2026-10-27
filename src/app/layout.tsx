import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, SITE, absoluteUrl } from "@/lib/site";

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
  // Resolves all relative image/canonical paths. Driven by SITE_URL.
  metadataBase: new URL(SITE_URL),

  title: {
    default: "A H Khan — AI & Robotics Researcher | Founder of NAFROK & AIxRobo",
    template: "%s | A H Khan",
  },

  description:
    "A H Khan (Ahmed Hussain Khan) — AI & Robotics Researcher in Bangalore, India. Founder of AIxRobo (autonomous drones & humanoid robots) and NAFROK (professional web design agency). 3+ years in ML, computer vision, and UAV systems.",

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

  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,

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

  alternates: {
    canonical: SITE_URL,
  },

  // Favicons: favicon.ico, icon0.svg, icon1.png, apple-icon.png in app/ are
  // auto-detected by Next.js. Do not add an `icons` block here.

  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: "A H Khan Portfolio",
    title: "A H Khan — AI & Robotics Researcher | NAFROK & AIxRobo Founder",
    description:
      "AI & Robotics Researcher from Bangalore building autonomous drones, humanoid robots, and machine learning systems. Founder of NAFROK web design agency and AIxRobo.",
    images: [
      {
        url: absoluteUrl("/ahkhan-undercover.webp"),
        width: 1200,
        height: 630,
        alt: "A H Khan — AI & Robotics Researcher, Founder of NAFROK and AIxRobo, Bangalore India",
        type: "image/webp",
      },
    ],
    firstName: "Ahmed Hussain",
    lastName: "Khan",
    username: "ahkhan",
  },

  twitter: {
    card: "summary_large_image",
    title: "A H Khan — AI & Robotics Researcher | NAFROK & AIxRobo Founder",
    description:
      "AI & Robotics Researcher from Bangalore. Building autonomous drones, humanoid robots, and ML systems. Founder of NAFROK and AIxRobo.",
    images: [absoluteUrl("/ahkhan-undercover.webp")],
    creator: SITE.twitterHandle,
    site: SITE.twitterHandle,
  },

  category: "technology",

  // TODO: replace with the token from Search Console for ahmedhussainkhan.me.
  // The old token belongs to the ahkhan.online property and will not verify the new domain.
  verification: {
    google: "EHzku5Kk2ZrSXyxakDlc9VUE2a4trhmf0kWzJlpp8QE",
  },

  other: {
    "geo.region": "IN-KA",
    "geo.placename": "Bangalore, Karnataka, India",
    "geo.position": "12.9716;77.5946",
    ICBM: "12.9716, 77.5946",

    author: "A H Khan (Ahmed Hussain Khan)",
    copyright: "© 2026 A H Khan — AIxRobo & NAFROK",

    "revisit-after": "7 days",

    classification: "AI Research, Robotics Engineering, Web Design, Technology",
    category: "Artificial Intelligence, Robotics, Machine Learning, Web Development",
    subject: "AI Researcher, Robotics Researcher & Web Design Agency Founder Portfolio",
    rating: "General",
    distribution: "Global",
    language: "English",
    "content-language": "en-US",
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
        {/* Preload the above-fold hero image for LCP. */}
        <link
          rel="preload"
          as="image"
          href="/ahkhan-undercover.webp"
          fetchPriority="high"
        />

        {/* Sitemap discovery. */}
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <link rel="sitemap" type="application/xml" href="/image-sitemap.xml" />

        {/* JSON-LD: server-rendered, single @graph. */}
        <JsonLd />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <main className="flex-grow pt-16">{children}</main>
      </body>
    </html>
  );
}