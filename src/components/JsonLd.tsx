// PATH: src/components/JsonLd.tsx
// ADDITIONS vs previous version:
//   + profilePageSchema  — Google-recommended schema for personal portfolio/profile pages (2024+)
//   + speakable          — added to websiteSchema, tells AI/voice assistants what to read
//   + blogSchema         — CollectionPage for /blog, links author entity back to Person
//   + 3 more FAQ entries — AEO-targeted: autonomous systems, tech stack, contact
//   + breadcrumbs        — Blog added at position 6
// Everything else is identical to the previous version.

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
  worksFor: [
    { '@type': 'Organization', name: 'AIxRobo', url: 'https://aixrobo.com' },
    { '@type': 'Organization', name: 'NAFROK',  url: 'https://www.nafrok.com' },
  ],
  founder: [
    { '@type': 'Organization', '@id': `${BASE_URL}/#nafrok`, name: 'NAFROK' },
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
  ],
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
  sameAs: ['https://www.ahkhan.online', 'https://linkedin.com/in/ahmedhussainkhan'],
};

// ─── 4. WebSite (+ speakable) ─────────────────────────────────────────────────
// speakable tells AI assistants and voice search which content to read aloud.
// xpath targets the page title and meta description — the two clearest identity signals.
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
    xpath: [
      '/html/head/title',
      "/html/head/meta[@name='description']/@content",
    ],
  },
};

// ─── 5. ProfilePage ───────────────────────────────────────────────────────────
// Google's recommended schema for personal portfolio / profile pages (introduced 2024).
// The mainEntity link + dateModified signal to crawlers that this page IS A H Khan's
// canonical profile, not just a page that mentions him.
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
// Establishes /blog as an authored collection linked back to the Person entity.
// This helps AI crawlers (Perplexity, ChatGPT browsing) attribute blog content
// to A H Khan specifically rather than treating it as an anonymous page.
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
// These exact Q&A pairs are indexed for Google's FAQ rich results and serve as
// AEO targets — they're phrased the way users and AI assistants actually ask.
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Who is A H Khan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan (Ahmed Hussain Khan) is an AI and Robotics Researcher based in Bangalore, India. He is the founder of AIxRobo, an AI robotics company building humanoid robots and autonomous drones, and NAFROK, a professional web design agency. He has 3+ years of hands-on experience in machine learning, computer vision, drone development, and full-stack web development.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is AIxRobo?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'AIxRobo is an AI robotics company founded by A H Khan in Bangalore, India in 2025. It develops humanoid robots (AIxBot), autonomous drone systems (AIxDrone), and disaster management platforms (AIxRescue) for emergency response. The company focuses on physical intelligence, computer vision, and real-world autonomous systems.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is NAFROK?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'NAFROK is a professional web design agency in Bangalore founded by A H Khan in 2024. It has delivered 30+ custom websites for businesses across multiple industries with fixed pricing between ₹15,000 and ₹45,000, 1–3 week delivery, and a 100% money-back guarantee. Every site is built with SEO optimization and mobile-first design.',
      },
    },
    {
      '@type': 'Question',
      name: 'What research has A H Khan published?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan has published research on "ROI in LLMs" — analyzing the economic viability, deployment costs, and return on investment limitations of Large Language Models in production, including LLM vs SLM analysis and RAG efficiency evaluation. He has also written "Alien Intelligence", exploring AGI scenarios and 10–15 year predictions for autonomous systems.',
      },
    },
    {
      '@type': 'Question',
      name: 'Where is A H Khan based?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan is based in Bangalore, Karnataka, India. Both his companies — AIxRobo and NAFROK — are founded and operated from Bangalore.',
      },
    },
    {
      '@type': 'Question',
      name: 'What autonomous systems is A H Khan building?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan is building two main autonomous systems at AIxRobo: AIxDrone, an autonomous aerial vehicle using LiDAR, GPS, and IMU sensor fusion for real-time AI navigation and multi-drone swarm coordination; and AIxRescue, a disaster response platform that coordinates drone swarms and ground robots for emergency operations including thermal imaging-based victim detection.',
      },
    },
    {
      '@type': 'Question',
      name: 'What programming languages and tools does A H Khan use?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan works with Python, TensorFlow, and PyTorch for machine learning; React.js and Next.js for web development; OpenCV for computer vision; ArduPilot for autonomous drone flight control; Node.js for backend development; and Kotlin for Android development. His AI research covers LLM deployment, RAG systems, and edge AI for robotics.',
      },
    },
    {
      '@type': 'Question',
      name: 'How can I contact A H Khan or collaborate with him?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A H Khan can be reached at ahkhan.nafrok@gmail.com or through the contact form at ahkhan.online. He typically responds within 24–48 hours. For web design projects, NAFROK offers fixed-price packages between ₹15,000 and ₹45,000 with a 1–3 week delivery guarantee and 100% money-back guarantee.',
      },
    },
  ],
};

// ─── 8. BreadcrumbList (+ Blog) ───────────────────────────────────────────────
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home',        item: BASE_URL },
    { '@type': 'ListItem', position: 2, name: 'About',       item: `${BASE_URL}/#about` },
    { '@type': 'ListItem', position: 3, name: 'Experience',  item: `${BASE_URL}/#experience` },
    { '@type': 'ListItem', position: 4, name: 'Projects',    item: `${BASE_URL}/#projects` },
    { '@type': 'ListItem', position: 5, name: 'Client Work', item: `${BASE_URL}/#gallery` },
    { '@type': 'ListItem', position: 6, name: 'Blog',        item: `${BASE_URL}/blog` },
    { '@type': 'ListItem', position: 7, name: 'Contact',     item: `${BASE_URL}/#contact` },
  ],
};

// ─── 9. Research / ScholarlyArticle ───────────────────────────────────────────
const researchSchema = {
  '@context': 'https://schema.org',
  '@type': 'ScholarlyArticle',
  headline: 'ROI in LLMs: Analyzing Return on Investment Limitations in Large Language Models',
  author: {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: 'A H Khan',
  },
  datePublished: '2024',
  description:
    'Research analyzing economic viability, deployment costs, energy efficiency, and ROI challenges in Large Language Model deployment. Includes LLM vs SLM comparative analysis and RAG efficiency evaluation.',
  keywords: ['LLM', 'ROI', 'Artificial Intelligence', 'Machine Learning', 'Economic Analysis', 'RAG'],
  inLanguage: 'en',
  publisher: {
    '@type': 'Organization',
    name: 'AIxRobo Research',
    url: 'https://aixrobo.com',
  },
};

// ─── Render all schemas ───────────────────────────────────────────────────────
// One <script> tag per schema — cleaner for debugging, same crawl result.
const schemas = [
  personSchema,
  nafrokSchema,
  aixroboSchema,
  websiteSchema,
  profilePageSchema,   // NEW
  blogSchema,          // NEW
  faqSchema,
  breadcrumbSchema,
  researchSchema,
];

// Server Component — no "use client". Google reads JSON-LD immediately,
// before any JavaScript executes on the page.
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