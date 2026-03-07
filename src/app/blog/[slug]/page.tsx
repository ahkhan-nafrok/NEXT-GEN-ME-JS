// PATH: src/app/blog/[slug]/page.tsx
// Template for individual blog posts. Add content by populating blogPosts in data/blog.ts.
// generateMetadata produces per-post title/description/OG tags automatically.
// BlogPosting + BreadcrumbList schemas render server-side for immediate indexing.
import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { blogPosts } from '@/data/blog';

interface PageProps {
  params: { slug: string };
}

// Dynamic metadata — each post gets its own unique title, description, and OG image.
// Uses the root layout title template: "{post.title} | A H Khan"
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post || !post.published) return { title: 'Post Not Found' };

  return {
    title: post.title,
    description: post.description,
    authors: [{ name: 'A H Khan', url: 'https://www.ahkhan.online' }],
    alternates: {
      canonical: `https://www.ahkhan.online/blog/${post.slug}`,
    },
    openGraph: {
      type: 'article',
      url: `https://www.ahkhan.online/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ['https://www.ahkhan.online'],
      tags: post.tags,
      images: [
        {
          url: '/a-h-khan.webp',
          width: 1200,
          height: 630,
          alt: `${post.title} — A H Khan`,
          type: 'image/webp',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      creator: '@AHMEDAlp15',
      images: ['/a-h-khan.webp'],
    },
  };
}

// Pre-generates static paths for all published posts at build time.
// Add more posts to blogPosts array and they'll be included automatically.
export async function generateStaticParams() {
  return blogPosts
    .filter((p) => p.published)
    .map((p) => ({ slug: p.slug }));
}

export default function BlogPost({ params }: PageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post || !post.published) notFound();

  // BlogPosting schema — Google uses this to understand the article's topic,
  // author, and publication date. The @id links back to the author Person entity.
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `https://www.ahkhan.online/blog/${post.slug}#article`,
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    url: `https://www.ahkhan.online/blog/${post.slug}`,
    mainEntityOfPage: `https://www.ahkhan.online/blog/${post.slug}`,
    author: {
      '@type': 'Person',
      '@id': 'https://www.ahkhan.online/#person',
      name: 'A H Khan',
      url: 'https://www.ahkhan.online',
    },
    publisher: {
      '@type': 'Person',
      '@id': 'https://www.ahkhan.online/#person',
      name: 'A H Khan',
    },
    keywords: post.tags.join(', '),
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'Blog',
      '@id': 'https://www.ahkhan.online/blog#blog',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ahkhan.online' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ahkhan.online/blog' },
      {
        '@type': 'ListItem',
        position: 3,
        name: post.title,
        item: `https://www.ahkhan.online/blog/${post.slug}`,
      },
    ],
  };

  const displayDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-[9px] font-mono tracking-[0.2em] text-white/20">
              <li>
                <Link href="/" className="hover:text-white/50 transition-colors">HOME</Link>
              </li>
              <li className="text-white/10">/</li>
              <li>
                <Link href="/blog" className="hover:text-white/50 transition-colors">BLOG</Link>
              </li>
              <li className="text-white/10">/</li>
              <li className="text-white/40 truncate max-w-[160px] sm:max-w-xs">
                {post.title.toUpperCase()}
              </li>
            </ol>
          </nav>

          {/* Post header */}
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
              <time dateTime={post.date} className="text-[8px] font-mono text-white/25 tracking-widest">
                {displayDate.toUpperCase()}
              </time>
              <span className="text-white/10 text-xs">·</span>
              <span className="text-[8px] font-mono text-white/25 tracking-widest">
                {post.readTime} MIN READ
              </span>
              <span className="text-white/10 text-xs">·</span>
              <span className="text-[8px] font-mono text-white/25 tracking-widest">
                {post.category.toUpperCase()}
              </span>
            </div>

            {/* h1 — only one per page, clear keyword signal */}
            <h1 className="text-3xl sm:text-5xl font-extralight tracking-tight text-white/95 mb-5 leading-tight">
              {post.title}
            </h1>

            <p className="text-sm sm:text-[15px] font-light text-white/50 leading-relaxed mb-8">
              {post.description}
            </p>

            <div className="h-px w-full bg-white/[0.07]" />
          </header>

          {/* ─── Article body ─────────────────────────────────────────────────
              Drop your post content here.
              Options:
                1. JSX / React components directly
                2. MDX (install @next/mdx and update next.config.ts)
                3. Raw HTML via dangerouslySetInnerHTML (not recommended)
              The prose-* classes below (from @tailwindcss/typography) will
              style whatever you put here consistently with the site aesthetic.
          ─────────────────────────────────────────────────────────────────── */}
          <article
            className="
              prose prose-invert prose-sm sm:prose-base max-w-none
              prose-headings:font-light prose-headings:tracking-wide prose-headings:text-white/90
              prose-p:text-white/60 prose-p:font-light prose-p:leading-relaxed
              prose-a:text-white/70 prose-a:no-underline hover:prose-a:text-white prose-a:transition-colors
              prose-code:text-white/70 prose-code:font-mono prose-code:text-sm prose-code:bg-white/5 prose-code:px-1 prose-code:rounded
              prose-pre:bg-white/[0.04] prose-pre:border prose-pre:border-white/[0.08]
              prose-strong:text-white/90 prose-strong:font-light
              prose-blockquote:border-white/10 prose-blockquote:text-white/40 prose-blockquote:font-light
              prose-hr:border-white/10
            "
          >
            {/* Post body goes here */}
          </article>

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-white/[0.06]">
            <p className="text-[9px] font-mono tracking-[0.3em] text-white/20 mb-3">TOPICS</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[8px] font-mono text-white/25 border border-white/[0.07] px-3 py-1.5 tracking-widest"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Author card */}
          <div className="mt-10 border border-white/[0.06] p-6 sm:p-8">
            <p className="text-[9px] font-mono tracking-[0.3em] text-white/20 mb-4">WRITTEN BY</p>
            <p className="text-base font-light text-white/85 mb-1">A H Khan</p>
            <p className="text-[9px] font-mono tracking-[0.2em] text-white/25 mb-4">
              AI &amp; ROBOTICS RESEARCHER · BANGALORE, INDIA
            </p>
            <Link
              href="/"
              className="inline-block text-[8px] font-mono tracking-[0.2em] text-white/20 hover:text-white/50 transition-colors border border-white/[0.06] px-3 py-1.5"
            >
              VIEW PORTFOLIO →
            </Link>
          </div>

          {/* Back link */}
          <div className="mt-12 flex items-center gap-4">
            <div className="h-px w-10 bg-white/[0.07]" />
            <Link
              href="/blog"
              className="text-[9px] font-mono text-white/20 tracking-widest hover:text-white/50 transition-colors"
            >
              ← ALL POSTS
            </Link>
          </div>

        </div>
      </main>
    </>
  );
}
