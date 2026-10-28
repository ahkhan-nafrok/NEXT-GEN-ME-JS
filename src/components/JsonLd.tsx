// src/components/JsonLd.tsx
// Server Component. Emits ONE @graph script instead of nine separate blocks.
import {
  SITE,
  SITE_URL,
  ORGS,
  SOCIAL,
  LAST_MODIFIED,
  SITE_CREATED,
  absoluteUrl,
} from '@/lib/site';
import { blogPosts } from '@/data/blog';

const ID = {
  person: `${SITE_URL}/#person`,
  website: `${SITE_URL}/#website`,
  profile: `${SITE_URL}/#profilepage`,
  nafrok: `${SITE_URL}/#nafrok`,
  aixrobo: `${SITE_URL}/#aixrobo`,
  blog: `${SITE_URL}/blog#blog`,
} as const;

const address = {
  '@type': 'PostalAddress',
  addressLocality: SITE.city,
  addressRegion: SITE.region,
  addressCountry: SITE.country,
} as const;

// ─── Person ──────────────────────────────────────────────────────────────────
const person = {
  '@type': 'Person',
  '@id': ID.person,
  name: SITE.name,
  alternateName: [SITE.fullName, 'A.H. Khan', 'AH Khan', 'Ahmed Khan'],
  givenName: 'Ahmed Hussain',
  familyName: 'Khan',
  url: SITE_URL,
  image: {
    '@type': 'ImageObject',
    url: absoluteUrl('/a-h-khan.webp'),
    caption: 'A H Khan — AI & Robotics Researcher, Founder of NAFROK and AIxRobo',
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
    ORGS.nafrok.url,
    ORGS.aixrobo.url,
    SOCIAL.linkedin,
    SOCIAL.github,
    SOCIAL.twitter,
  ],
  worksFor: [{ '@id': ID.aixrobo }, { '@id': ID.nafrok }],
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'CMR University',
    url: 'https://www.cmr.edu.in/',
    address,
  },
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Fundamentals of Digital Marketing',
      credentialCategory: 'Certificate',
      recognizedBy: { '@type': 'Organization', name: 'Google', url: 'https://grow.google' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Search Engine Marketing (SEO)',
      credentialCategory: 'Certificate',
      recognizedBy: { '@type': 'Organization', name: 'Google', url: 'https://grow.google' },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      name: 'Profit Analysis using Economics',
      credentialCategory: 'Certificate',
      recognizedBy: { '@type': 'Organization', name: 'Coursera', url: 'https://www.coursera.org' },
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
  knowsLanguage: { '@type': 'Language', name: 'English' },
  address,
  nationality: { '@type': 'Country', name: 'India' },
};

// ─── NAFROK ──────────────────────────────────────────────────────────────────
const nafrok = {
  '@type': 'ProfessionalService',
  '@id': ID.nafrok,
  name: ORGS.nafrok.name,
  legalName: 'NAFROK Web Design Agency',
  url: ORGS.nafrok.url,
  founder: { '@id': ID.person },
  foundingDate: '2024',
  foundingLocation: { '@type': 'Place', address },
  description:
    'NAFROK is a professional web design agency in Bangalore founded by A H Khan. Delivers custom, SEO-optimized websites with fixed pricing (₹15,000–₹45,000), 1–3 week delivery, and a 100% money-back guarantee. 30+ websites delivered across interior design, restaurants, e-commerce, granite & marble, and chartered accountancy industries.',
  email: ORGS.nafrok.email,
  telephone: ORGS.nafrok.phone,
  address,
  areaServed: ['Bangalore', 'Karnataka', 'India'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Web Design Services',
    itemListElement: [
      {
        '@type': 'Offer',
        name: 'Business Website Design',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'INR',
          minPrice: 15000,
        },
        description:
          'Custom business website with SEO optimization and mobile-first design (starting price)',
      },
      {
        '@type': 'Offer',
        name: 'E-commerce Website',
        priceCurrency: 'INR',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'INR',
          minPrice: 45000,
        },
        description:
          'Full e-commerce platform with product management and payment integration (starting price)',
      },
    ],
  },
  sameAs: [SITE_URL, SOCIAL.linkedin],
};

// ─── AIxRobo ─────────────────────────────────────────────────────────────────
const aixrobo = {
  '@type': 'Organization',
  '@id': ID.aixrobo,
  name: ORGS.aixrobo.name,
  url: ORGS.aixrobo.url,
  founder: { '@id': ID.person },
  foundingDate: '2025',
  foundingLocation: { '@type': 'Place', address },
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
  sameAs: [SITE_URL, SOCIAL.linkedin],
};

// ─── WebSite + ProfilePage ───────────────────────────────────────────────────
const website = {
  '@type': 'WebSite',
  '@id': ID.website,
  url: SITE_URL,
  name: SITE.title,
  description:
    'Portfolio of A H Khan, AI & Robotics Researcher from Bangalore. Founder of NAFROK and AIxRobo. Showcasing research in autonomous systems, humanoid robots, drone development, and professional web design.',
  publisher: { '@id': ID.person },
  inLanguage: SITE.locale,
};

const profilePage = {
  '@type': 'ProfilePage',
  '@id': ID.profile,
  url: SITE_URL,
  name: SITE.title,
  // Must be full ISO 8601 datetimes with timezone, or Search Console flags them.
  dateCreated: SITE_CREATED,
  dateModified: LAST_MODIFIED,
  mainEntity: { '@id': ID.person },
  isPartOf: { '@id': ID.website },
  inLanguage: SITE.locale,
  // Speakable targets visible body content, not <head> metadata.
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['h1', '#about p'],
  },
};

// ─── FAQPage ─────────────────────────────────────────────────────────────────
const faq = {
  '@type': 'FAQPage',
  mainEntity: [
    {
      q: 'Who is A H Khan?',
      a: 'A H Khan (Ahmed Hussain Khan) is an AI and Robotics Researcher based in Bangalore, India, and the founder of AIxRobo and NAFROK. He researches physical intelligence, autonomous drones, humanoid robots, and machine learning systems — with 3+ years of hands-on experience across computer vision, UAV development, and full-stack engineering.',
    },
    {
      q: 'What does A H Khan research?',
      a: 'A H Khan researches physical intelligence — the intersection of AI and real-world robotic systems. His active research areas include computer vision for autonomous navigation, sensor fusion in UAV systems, neural network architectures for real-time decision-making, and the economics of LLM deployment. He has published on ROI in LLMs and AGI scenarios.',
    },
    {
      q: 'What is AIxRobo?',
      a: 'AIxRobo is an AI robotics company founded by A H Khan in Bangalore, India in 2025. It builds autonomous drone systems (AIxDrone), disaster response platforms (AIxRescue), and humanoid robot research — focused on real-world physical intelligence rather than controlled lab demos.',
    },
    {
      q: 'What is NAFROK?',
      a: 'NAFROK is a web design agency in Bangalore founded by A H Khan in 2024. It delivers custom, SEO-optimized websites with fixed pricing between ₹15,000 and ₹45,000 and a 1–3 week delivery guarantee — with 30+ sites delivered across restaurants, e-commerce, interior design, CA firms, and marble businesses.',
    },
    {
      q: 'What is AIxRescue?',
      a: 'AIxRescue is an autonomous disaster response platform built by A H Khan at AIxRobo. It coordinates drone swarms and ground robots to map disaster zones, detect survivors using thermal imaging and computer vision, and give emergency teams real-time situational awareness.',
    },
    {
      q: 'What is AIxDrone?',
      a: 'AIxDrone is an autonomous aerial intelligence platform developed by A H Khan. It fuses LiDAR, GPS, and IMU sensor data for real-time AI navigation, object tracking, and obstacle avoidance — designed for multi-drone swarm coordination in GPS-degraded environments.',
    },
    {
      q: 'Who is building autonomous drones in Bangalore?',
      a: 'A H Khan, founder of AIxRobo, is actively developing autonomous drone systems in Bangalore, India. His work includes AIxDrone — a multi-sensor autonomous flight platform — and AIxRescue, a drone-coordinated disaster response system. His research covers ArduPilot flight control, swarm intelligence, and AI-powered navigation.',
    },
    {
      q: 'Are LLMs worth the cost for businesses?',
      a: 'According to research by A H Khan on ROI in LLMs, most businesses cannot justify the energy cost, latency trade-offs, and infrastructure overhead of deploying large language models directly. His research argues that fine-tuned smaller language models and RAG-based systems deliver better cost-performance ratios for most real-world production use cases.',
    },
    {
      q: 'What programming languages and tools does A H Khan use?',
      a: 'A H Khan uses Python, TensorFlow, and PyTorch for machine learning; OpenCV for computer vision; ArduPilot for autonomous drone systems; React.js and Next.js for web development; Node.js for backend services; and Kotlin for Android apps. His robotics research focuses on sensor fusion, edge AI, and real-time inference on embedded systems.',
    },
    {
      q: 'How can I hire A H Khan or work with NAFROK?',
      a: `A H Khan can be reached at ${SITE.email} or via the contact form at ${SITE_URL.replace('https://', '')} — he typically replies within 24–48 hours. For web design, NAFROK offers fixed-price packages between ₹15,000 and ₹45,000 with a 1–3 week turnaround and 100% money-back guarantee.`,
    },
  ].map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

// ─── Research article (only emitted once the post actually exists) ──────────
const roiPost = blogPosts.find((p) => p.slug === 'roi-in-llms' && p.published);

const research = roiPost
  ? {
      '@type': 'ScholarlyArticle',
      '@id': `${absoluteUrl(`/blog/${roiPost.slug}`)}#article`,
      headline: roiPost.title,
      url: absoluteUrl(`/blog/${roiPost.slug}`),
      author: { '@id': ID.person },
      datePublished: roiPost.date,
      description: roiPost.description,
      keywords: roiPost.tags,
      inLanguage: 'en',
      publisher: { '@id': ID.aixrobo },
      isPartOf: { '@id': ID.blog },
    }
  : null;

// ─── Render ──────────────────────────────────────────────────────────────────
const graph = {
  '@context': 'https://schema.org',
  '@graph': [person, nafrok, aixrobo, website, profilePage, faq, ...(research ? [research] : [])],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so a stray "</script>" in content can never break out of the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, '\\u003c') }}
    />
  );
}