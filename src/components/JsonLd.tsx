// PATH: src/components/JsonLd.tsx
//
// Server Component — renders JSON-LD structured data into <head> server-side.
// Google reads this immediately without waiting for JavaScript to execute.
//
// ─── Schema inventory ────────────────────────────────────────────────────────
//   1.  Person              — A H Khan entity, credentials, knowsAbout, graph links
//   2.  ProfessionalService — NAFROK with offers + local signals
//   3.  Organization        — AIxRobo with areaServed + knowsAbout
//   4.  WebSite + Speakable — sitelinks eligibility + AI Overview body targeting
//   5.  ProfilePage         — Google 2024+ recommended for portfolio pages
//   6.  Blog CollectionPage — /blog entity linked to Person
//   7.  FAQPage             — 10 AEO-targeted Q&A pairs
//   8.  BreadcrumbList      — real URL paths only (no hash anchors)
//   9.  ScholarlyArticle    — ROI in LLMs research with @id + url
//
// ─── Fixes vs previous version ───────────────────────────────────────────────
//   FIX 1: Speakable — xpath (head meta) → cssSelector (visible body content)
//   FIX 2: BreadcrumbList — hash anchor items removed (not valid page URLs)
//   FIX 3: Person.worksFor — added @id refs linking to defined schemas
//   FIX 4: ScholarlyArticle — added @id + url + isPartOf
//   FIX 5: Person.hasCredential — Google + Coursera certs added (E-E-A-T)
//   FIX 6: FAQPage — upgraded to 10-question AEO set (discovery + research queries)

const BASE_URL = 'https://www.ahkhan.online';

// ─── 1. Person ────────────────────────────────────────────────────────────────
const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${BASE_URL}/#person`,
  name: 'A H Khan',
  alternateName: ['Ahmed Hussain Khan', 'A.H. Khan', 'AH Khan', 'Ahmed Khan'],
  givenName: 'Ahmed Hussain',
  familyName: 'Khan',
  url: BASE_URL,
  image: {
    '@type': 'ImageObject',
    url: `${BASE_URL}/a-h-khan.webp`,
    caption: 'A H Khan — AI & Robotics Researcher, Founder of NAFROK and AIxRobo',
    width: 400,
    height: 400,
  },
  jobTitle: [
    'AI & Robotics Researcher',
    'Founder',
    'Machine Learning Researcher',
    'UAV Systems Developer',
  ],
  description:
    'A H Khan is an AI and Robotics Researcher based in Bangalore, India. He is the founder of AIxRobo (AI robotics company) and NAFROK (professional web design agency). His research covers humanoid robots, autonomous drones, computer vision, and machine learning systems for real-world applications.',
  sameAs: [
    'https://www.nafrok.com',
    'https://aixrobo.com',
    'https://linkedin.com/in/ahmedhussainkhan',
    'https://github.com/ahkhan-nafrok',
    'https://twitter.com/AHMEDAlp15',
  ],
  // FIX 3: @id references now link to the fully-defined schemas below.
  // Previously orphaned nodes — now a proper connected entity graph.
  worksFor: [
    {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#aixrobo`,
      name: 'AIxRobo',
      url: 'https://aixrobo.com',
    },
    {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#nafrok`,
      name: 'NAFROK',
      url: 'https://www.nafrok.com',
    },
  ],
  founder: [
    { '@type': 'Organization', '@id': `${BASE_URL}/#nafrok`,  name: 'NAFROK' },
    { '@type': 'Organization', '@id': `${BASE_URL}/#aixrobo`, name: 'AIxRobo' },
  ],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'CMR University',
    url: 'https://www.cmr.edu.in/',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
  },
  // FIX 5: hasCredential — direct E-E-A-T authority signals.
  // Google treats verifiable credentials as expertise proof for the entity.
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Fundamentals of Digital Marketing',
      credentialCategory: 'Certificate',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Google',
        url: 'https://grow.google',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Search Engine Marketing (SEO)',
      credentialCategory: 'Certificate',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Google',
        url: 'https://grow.google',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Profit Analysis using Economics',
      credentialCategory: 'Certificate',
      recognizedBy: {
        '@type': 'Organization',
        name: 'Coursera',
        url: 'https://www.coursera.org',
      },
    },
  ],
  knowsAbout: [
    'Artificial Intelligence',
    'Machine Learning',
    'Robotics Engineering',
    'Computer Vision',
    'Neural Networks',
    'Autonomous Drones',
    'UAV Systems',
    'Humanoid Robots',
    'Physical Intelligence',
    'Deep Learning',
    'Natural Language Processing',
    'Disaster Management Systems',
    'Full-Stack Web Development',
    'ArduPilot',
    'Large Language Models',
    'Retrieval-Augmented Generation',
    'Sensor Fusion',
    'Swarm Intelligence',
  ],
  knowsLanguage: {
    '@type': 'Language',
    name: 'English',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bangalore',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  nationality: { '@type': 'Country', name: 'India' },
};

// ─── 2. NAFROK ────────────────────────────────────────────────────────────────
const nafrokSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${BASE_URL}/#nafrok`,
  name: 'NAFROK',
  legalName: 'NAFROK Web Design Agency',
  url: 'https://www.nafrok.com',
  founder: {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: 'A H Khan',
  },
  foundingDate: '2024',
  foundingLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
  },
  description:
    'NAFROK is a professional web design agency in Bangalore founded by A H Khan. Delivers custom, SEO-optimized websites with fixed pricing (₹15,000–₹45,000), 1–3 week delivery, and a 100% money-back guarantee. 30+ websites delivered across interior design, restaurants, e-commerce, granite & marble, and chartered accountancy industries.',
  email: 'contact.nafrok@gmail.com',
  telephone: '+918050106590',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bangalore',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  areaServed: ['Bangalore', 'Karnataka', 'India'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web Design Services',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Business Website Design',
        priceCurrency: 'INR',
        price: '15000',
        description: 'Custom business website with SEO optimization and mobile-first design',
      },
      {
        '@type': 'Offer',
        name: 'E-commerce Website',
        priceCurrency: 'INR',
        price: '45000',
        description: 'Full e-commerce platform with product management and payment integration',
      },
    ],
  },
  sameAs: ['https://www.ahkhan.online', 'https://linkedin.com/in/ahmedhussainkhan'],
};

// ─── 3. AIxRobo ───────────────────────────────────────────────────────────────
const aixroboSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${BASE_URL}/#aixrobo`,
  name: 'AIxRobo',
  url: 'https://aixrobo.com',
  founder: {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: 'A H Khan',
  },
  foundingDate: '2025',
  foundingLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bangalore',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
  },
  description:
    'AIxRobo is an AI robotics company founded by A H Khan in Bangalore, India. The company develops humanoid robots, autonomous drone systems, and AI-powered disaster management platforms including AIxRescue and AIxDrone.',
  areaServed: ['Bangalore', 'Karnataka', 'India', 'Global'],
  knowsAbout: [
    'Autonomous Robotics',
    'Humanoid Robots',
    'Drone Systems',
    'Computer Vision',
    'Disaster Management AI',
    'Physical Intelligence',
    'Swarm Intelligence',
  ],
  sameAs: ['https://www.ahkhan.online', 'https://linkedin.com/in/ahmedhussainkhan'],
};

// ─── 4. WebSite + Speakable ───────────────────────────────────────────────────
// FIX 1: Speakable now uses cssSelector targeting visible BODY content.
// Previous version used xpath on <head> meta — Speakable is for readable page
// content, not metadata. Google AI Overview extracts from what users actually see.
//
// cssSelector targets:
//   h1         — hero name heading (strongest identity signal on page)
//   #about p   — about section paragraph (bio, most descriptive body text)
//
// If you rename section IDs, update these selectors to match.
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${BASE_URL}/#website`,
  url: BASE_URL,
  name: 'A H Khan — AI & Robotics Researcher Portfolio',
  description:
    'Portfolio of A H Khan, AI & Robotics Researcher from Bangalore. Founder of NAFROK and AIxRobo. Showcasing research in autonomous systems, humanoid robots, drone development, and professional web design.',
  publisher: {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: 'A H Khan',
  },
  inLanguage: 'en-US',
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', '#about p'],
  },
};

// ─── 5. ProfilePage ───────────────────────────────────────────────────────────
// Google's 2024+ recommended schema for personal portfolio pages.
// mainEntity signals this page IS the canonical entity page for A H Khan —
// not just a page that mentions him.
const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${BASE_URL}/#profilepage`,
  dateCreated: '2024-01-01',
  dateModified: '2026-03-07',
  url: BASE_URL,
  name: 'A H Khan — AI & Robotics Researcher Portfolio',
  mainEntity: {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: 'A H Khan',
  },
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
  },
  inLanguage: 'en-US',
};

// ─── 6. Blog CollectionPage ───────────────────────────────────────────────────
const blogSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE_URL}/blog#collectionpage`,
  url: `${BASE_URL}/blog`,
  name: 'Research & Writing — A H Khan',
  description:
    'Articles, research notes, and build logs by A H Khan covering AI, robotics, LLM economics, autonomous drone development, and machine learning systems from Bangalore, India.',
  author: {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: 'A H Khan',
  },
  isPartOf: {
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
  },
  inLanguage: 'en-US',
};

// ─── 7. FAQPage ───────────────────────────────────────────────────────────────
// FIX 6: 10-question AEO set replacing the old 8 brand-only questions.
//
// Mix of query types:
//   Identity    (#1, #2)  — "who is" / "what does X do"
//   Companies   (#3, #4)  — brand + service searches
//   Projects    (#5, #6)  — specific technology searches
//   Discovery   (#7, #8)  — people who don't know you yet
//   Credibility (#9, #10) — hiring / collaboration intent
//
// Rule: key fact always in sentence 1 — AI Overview reads first 1–2 sentences.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Who is A H Khan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan (Ahmed Hussain Khan) is an AI and Robotics Researcher based in Bangalore, India, and the founder of AIxRobo and NAFROK. He researches physical intelligence, autonomous drones, humanoid robots, and machine learning systems — with 3+ years of hands-on experience across computer vision, UAV development, and full-stack engineering.',
      },
    },
    {
      '@type': 'Question',
      name: 'What does A H Khan research?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan researches physical intelligence — the intersection of AI and real-world robotic systems. His active research areas include computer vision for autonomous navigation, sensor fusion in UAV systems, neural network architectures for real-time decision-making, and the economics of LLM deployment. He has published on ROI in LLMs and AGI scenarios.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is AIxRobo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AIxRobo is an AI robotics company founded by A H Khan in Bangalore, India in 2025. It builds autonomous drone systems (AIxDrone), disaster response platforms (AIxRescue), and humanoid robot research — focused on real-world physical intelligence rather than controlled lab demos.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is NAFROK?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'NAFROK is a web design agency in Bangalore founded by A H Khan in 2024. It delivers custom, SEO-optimized websites with fixed pricing between ₹15,000 and ₹45,000 and a 1–3 week delivery guarantee — with 30+ sites delivered across restaurants, e-commerce, interior design, CA firms, and marble businesses.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is AIxRescue?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AIxRescue is an autonomous disaster response platform built by A H Khan at AIxRobo. It coordinates drone swarms and ground robots to map disaster zones, detect survivors using thermal imaging and computer vision, and give emergency teams real-time situational awareness.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is AIxDrone?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AIxDrone is an autonomous aerial intelligence platform developed by A H Khan. It fuses LiDAR, GPS, and IMU sensor data for real-time AI navigation, object tracking, and obstacle avoidance — designed for multi-drone swarm coordination in GPS-degraded environments.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who is building autonomous drones in Bangalore?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan, founder of AIxRobo, is actively developing autonomous drone systems in Bangalore, India. His work includes AIxDrone — a multi-sensor autonomous flight platform — and AIxRescue, a drone-coordinated disaster response system. His research covers ArduPilot flight control, swarm intelligence, and AI-powered navigation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Are LLMs worth the cost for businesses?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'According to research by A H Khan on ROI in LLMs, most businesses cannot justify the energy cost, latency trade-offs, and infrastructure overhead of deploying large language models directly. His research argues that fine-tuned smaller language models and RAG-based systems deliver better cost-performance ratios for most real-world production use cases.',
      },
    },
    {
      '@type': 'Question',
      name: 'What programming languages and tools does A H Khan use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan uses Python, TensorFlow, and PyTorch for machine learning; OpenCV for computer vision; ArduPilot for autonomous drone systems; React.js and Next.js for web development; Node.js for backend services; and Kotlin for Android apps. His robotics research focuses on sensor fusion, edge AI, and real-time inference on embedded systems.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I hire A H Khan or work with NAFROK?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan can be reached at ahkhan.nafrok@gmail.com or via the contact form at ahkhan.online — he typically replies within 24–48 hours. For web design, NAFROK offers fixed-price packages between ₹15,000 and ₹45,000 with a 1–3 week turnaround and 100% money-back guarantee.',
      },
    },
  ],
};

// ─── 8. BreadcrumbList ────────────────────────────────────────────────────────
// FIX 2: Previous version included #hash anchor items (#about, #experience etc.)
// BreadcrumbList is strictly for PAGE hierarchy — hash fragments are not pages.
// Google's Rich Results Test flags hash anchors in breadcrumbs as invalid.
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE_URL}/blog` },
  ],
};

// ─── 9. ScholarlyArticle ─────────────────────────────────────────────────────
// FIX 4: Added @id, url, and isPartOf.
// Without @id Google cannot entity-match this paper to the Person schema.
// url points to the blog post slug — update when published.
const researchSchema = {
  '@context': 'https://schema.org',
  '@type': 'ScholarlyArticle',
  '@id': `${BASE_URL}/blog/roi-in-llms#article`,
  headline: 'ROI in LLMs: Analyzing Return on Investment Limitations in Large Language Models',
  url: `${BASE_URL}/blog/roi-in-llms`,
  author: {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: 'A H Khan',
  },
  datePublished: '2024',
  description:
    'Research analyzing economic viability, deployment costs, energy efficiency, and ROI challenges in Large Language Model deployment. Includes LLM vs SLM comparative analysis and RAG efficiency evaluation for real-world production use cases.',
  keywords: [
    'LLM', 'ROI', 'Artificial Intelligence', 'Machine Learning',
    'Economic Analysis', 'RAG', 'SLM', 'AI Deployment',
  ],
  inLanguage: 'en',
  publisher: {
    '@type': 'Organization',
    '@id': `${BASE_URL}/#aixrobo`,
    name: 'AIxRobo Research',
    url: 'https://aixrobo.com',
  },
  isPartOf: {
    '@type': 'Blog',
    '@id': `${BASE_URL}/blog#blog`,
  },
};

// ─── Render ───────────────────────────────────────────────────────────────────
const schemas = [
  personSchema,
  nafrokSchema,
  aixroboSchema,
  websiteSchema,
  profilePageSchema,
  blogSchema,
  faqSchema,
  breadcrumbSchema,
  researchSchema,
];

export default function JsonLd() {
  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}