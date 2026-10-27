import type { Metadata } from 'next';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { SITE, absoluteUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Research & Writing',
  description:
    'Articles, research notes, and build logs by A H Khan — covering AI, robotics, LLM economics, autonomous drone development, and machine learning systems from Bangalore, India.',
  alternates: {
    canonical: absoluteUrl('/blog'),
  },
  openGraph: {
    type: 'website',
    url: absoluteUrl('/blog'),
    title: 'Research & Writing — A H Khan',
    description:
      'Research notes and articles on AI, robotics, LLMs, and drone development by A H Khan from Bangalore.',
    images: [
      {
        url: absoluteUrl('/a-h-khan.webp'),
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
    images: [absoluteUrl('/a-h-khan.webp')],
    creator: SITE.twitterHandle,
    site: SITE.twitterHandle,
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