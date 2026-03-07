// PATH: src/app/blog/layout.tsx
// Provides metadata for all /blog/* routes.
// Wraps content in Navigation + Footer so both appear on every blog page.
// Inherits root layout's <html>, <head>, and pt-16 main wrapper.
import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Research & Writing',
  // Renders as "Research & Writing | A H Khan" via the root layout title template
  description:
    'Articles, research notes, and build logs by A H Khan — covering AI, robotics, LLM economics, autonomous drone development, and machine learning systems from Bangalore, India.',
  alternates: {
    canonical: 'https://www.ahkhan.online/blog',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.ahkhan.online/blog',
    title: 'Research & Writing — A H Khan',
    description:
      'Research notes and articles on AI, robotics, LLMs, and drone development by A H Khan from Bangalore.',
    images: [
      {
        url: '/a-h-khan.webp',
        width: 1200,
        height: 630,
        alt: 'A H Khan — AI & Robotics Researcher · Research & Writing',
        type: 'image/webp',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Research & Writing — A H Khan',
    description:
      'Research notes and articles on AI, robotics, LLMs, and drone development by A H Khan.',
    images: ['/a-h-khan.webp'],
    creator: '@AHMEDAlp15',
    site: '@AHMEDAlp15',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-black text-white min-h-screen overflow-x-hidden">
      <Navigation />
      {children}
      <Footer />
    </div>
  );
}
