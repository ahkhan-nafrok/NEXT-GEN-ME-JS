import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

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
  title: "A H Khan | AI & Robotics Researcher",
  description: "AI and Robotics Researcher. Founder of NAFROK and AIxRobo in Bangalore, India.",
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
          FIX: Explicit preload for the hero background image.

          Why this fixes NO_LCP on Lighthouse:
          - Next.js <Image priority> generates a preload tag, but only inside a
            <script> block that runs AFTER React hydrates. On Slow 4G (Lighthouse
            mobile emulation) hydration can take 1–3s after HTML arrives — meaning
            the image request doesn't start until then, far too late for LCP.
          - This <link> tag is in the raw HTML, so the browser's preload scanner
            discovers it the instant the first bytes of HTML arrive — before any
            JS runs at all. The image starts downloading in parallel with HTML parsing.
          - fetchPriority="high" puts this request at the same priority as the
            document itself, so it wins bandwidth on slow connections.
          - This alone is typically worth 0.5–1.5s LCP improvement on mobile.
        */}
        <link
          rel="preload"
          as="image"
          href="/ra99.webp"
          // @ts-ignore — fetchPriority is valid HTML but TS types lag behind
          fetchpriority="high"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <main className="flex-grow pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}