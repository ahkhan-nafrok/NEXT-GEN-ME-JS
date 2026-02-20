import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  // PERF: Only load weights actually used — extralight (200) and light (300)
  weight: ["200", "300", "400"],
  display: "swap", // PERF: Prevent invisible text during font load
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

// PERF: Separate viewport export — Next.js 14+ best practice, prevents layout shift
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
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* PERF: Removed extra flex wrapper div — main already fills the layout */}
        <main className="flex-grow pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}