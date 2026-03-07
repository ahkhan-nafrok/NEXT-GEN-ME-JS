// PATH: src/app/blog/page.tsx
import Link from 'next/link';
import { blogPosts, blogCategories } from '@/data/blog';

// JSON-LD for this specific page — Blog entity + Breadcrumb.
// These are separate from the global JsonLd in layout.tsx which covers the home page.
function BlogPageJsonLd() {
  const blogEntity = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': 'https://www.ahkhan.online/blog#blog',
    url: 'https://www.ahkhan.online/blog',
    name: 'Research & Writing — A H Khan',
    description:
      'Research notes, build logs, and articles on AI, robotics, LLMs, and autonomous systems by A H Khan from Bangalore, India.',
    author: {
      '@type': 'Person',
      '@id': 'https://www.ahkhan.online/#person',
      name: 'A H Khan',
    },
    inLanguage: 'en-US',
    isPartOf: {
      '@type': 'WebSite',
      '@id': 'https://www.ahkhan.online/#website',
    },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.ahkhan.online' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://www.ahkhan.online/blog' },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogEntity) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
    </>
  );
}

export default function BlogPage() {
  const published = blogPosts.filter((p) => p.published);

  return (
    <>
      <BlogPageJsonLd />

      <main className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="max-w-5xl mx-auto">

          {/* Breadcrumb — visible to users and search crawlers */}
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-[9px] font-mono tracking-[0.2em] text-white/20">
              <li>
                <Link href="/" className="hover:text-white/50 transition-colors">HOME</Link>
              </li>
              <li className="text-white/10">/</li>
              <li className="text-white/40">BLOG</li>
            </ol>
          </nav>

          {/* Section header — matches site section pattern */}
          <div className="mb-14 sm:mb-20">
            <div className="flex items-baseline gap-5 mb-3">
              <span className="text-[10px] font-mono text-white/15 tracking-widest">007</span>
              <h1 className="text-5xl sm:text-7xl md:text-8xl font-extralight tracking-tight text-white">
                RESEARCH &amp; WRITING
              </h1>
            </div>
            <div className="h-px w-full bg-white/[0.07] mb-4" />
            <div className="flex items-center justify-between mt-2">
              <span className="text-[9px] font-mono text-white/20 tracking-widest">
                AI · ROBOTICS · LLM RESEARCH · DRONE SYSTEMS
              </span>
              <span className="hidden sm:block text-[9px] font-mono text-white/15 tracking-widest">
                BANGALORE, IN
              </span>
            </div>
          </div>

          {/* Topic clusters — keyword signals even when posts array is empty.
              These are crawlable text, not just decorative. */}
          <div className="mb-14">
            <p className="text-[9px] font-mono tracking-[0.3em] text-white/20 mb-4">TOPICS</p>
            <div className="flex flex-wrap gap-2">
              {blogCategories.map((cat) => (
                <span
                  key={cat}
                  className="text-[9px] font-mono tracking-[0.15em] text-white/30 border border-white/[0.07] px-3 py-1.5 cursor-default"
                >
                  {cat.toUpperCase()}
                </span>
              ))}
            </div>
          </div>

          {/* Posts list */}
          {published.length === 0 ? (
            // Empty state — matches the site's terminal aesthetic, doesn't look broken
            <div className="border border-white/[0.06] p-10 sm:p-16 text-center">
              <p className="text-[9px] font-mono tracking-[0.3em] text-white/15 mb-5">
                INITIALIZING CONTENT BUFFER...
              </p>
              <p className="text-[10px] font-mono tracking-[0.15em] text-white/10 mb-8">
                ▓▓▓▓▓▓▓░░░░░░░░░░░░░ 35%
              </p>
              <p className="text-sm font-light text-white/35 leading-relaxed max-w-sm mx-auto mb-4">
                Research notes and build logs on the way — LLM economics, autonomous drone
                development, and AI systems from Bangalore.
              </p>
              <p className="text-[9px] font-mono tracking-[0.3em] text-white/15">
                FIRST POST · SOON
              </p>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {published.map((post) => (
                <article
                  key={post.slug}
                  className="border border-white/[0.07] hover:border-white/[0.18] transition-colors duration-300 group"
                >
                  <Link href={`/blog/${post.slug}`} className="block p-6 sm:p-8">
                    {/* Post meta */}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
                      <time
                        dateTime={post.date}
                        className="text-[8px] font-mono text-white/25 tracking-widest"
                      >
                        {post.date}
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

                    {/* Title */}
                    <h2 className="text-xl sm:text-2xl font-light tracking-wide text-white/80 group-hover:text-white transition-colors duration-300 mb-2">
                      {post.title}
                    </h2>

                    {/* Description */}
                    <p className="text-xs sm:text-sm font-light text-white/40 leading-relaxed">
                      {post.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[8px] font-mono text-white/20 border border-white/[0.06] px-2 py-1 tracking-widest"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}

          {/* Back to portfolio */}
          <div className="mt-16 sm:mt-24 flex items-center gap-4">
            <div className="h-px w-10 bg-white/[0.07]" />
            <Link
              href="/"
              className="text-[9px] font-mono text-white/20 tracking-widest hover:text-white/50 transition-colors"
            >
              ← BACK TO PORTFOLIO
            </Link>
          </div>

        </div>
      </main>
    </>
  );
}
