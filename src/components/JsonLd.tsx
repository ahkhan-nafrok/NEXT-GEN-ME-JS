// src/components/JsonLd.tsx
//
// Server Component — renders JSON-LD structured data into <head> server-side.
// Google reads this immediately without waiting for JavaScript to execute.
//
// Schemas included:
//   1. Person      — A H Khan entity with sameAs links (entity consolidation)
//   2. Organization — NAFROK
//   3. Organization — AIxRobo
//   4. WebSite     — enables sitelinks search box eligibility
//   5. FAQPage     — can generate rich result FAQ accordion in search results
//   6. BreadcrumbList — navigation path for rich results
//
// Why all in one component: Google's guidelines recommend keeping related
// structured data on the same page. Splitting across components risks one
// being rendered client-side and missed during indexing.

const BASE_URL = "https://www.ahkhan.online";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${BASE_URL}/#person`,
  name: "A H Khan",
  alternateName: ["Ahmed Hussain Khan", "A.H. Khan", "AH Khan", "Ahmed Khan"],
  givenName: "Ahmed Hussain",
  familyName: "Khan",
  url: BASE_URL,
  image: {
    "@type": "ImageObject",
    url: `${BASE_URL}/a-h-khan.webp`,
    caption: "A H Khan — AI & Robotics Researcher, Founder of NAFROK and AIxRobo",
    width: 400,
    height: 400,
  },
  // Job titles ordered by primary identity — researcher first, then founder roles
  jobTitle: [
    "AI & Robotics Researcher",
    "Founder",
    "Machine Learning Researcher",
    "UAV Systems Developer",
  ],
  description:
    "A H Khan is an AI and Robotics Researcher based in Bangalore, India. He is the founder of AIxRobo (AI robotics company) and NAFROK (professional web design agency). His research covers humanoid robots, autonomous drones, computer vision, and machine learning systems for real-world applications.",
  // sameAs is the most important field for entity consolidation.
  // Google uses these links to connect your identity across the web.
  // This is why "aixrobo.com" was showing 11 impressions for your personal site —
  // Google already partially links these. Explicit sameAs will strengthen it.
  sameAs: [
    "https://www.nafrok.com",
    "https://aixrobo.com",
    "https://linkedin.com/in/ahmedhussainkhan",
    "https://github.com/ahkhan-nafrok",
    "https://twitter.com/AHMEDAlp15",
  ],
  worksFor: [
    {
      "@type": "Organization",
      name: "AIxRobo",
      url: "https://aixrobo.com",
    },
    {
      "@type": "Organization",
      name: "NAFROK",
      url: "https://www.nafrok.com",
    },
  ],
  // founder is separate from worksFor — makes the founding relationship explicit
  founder: [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#nafrok`,
      name: "NAFROK",
    },
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#aixrobo`,
      name: "AIxRobo",
    },
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "CMR University",
    url: "https://www.cmr.edu.in/",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Robotics Engineering",
    "Computer Vision",
    "Neural Networks",
    "Autonomous Drones",
    "UAV Systems",
    "Humanoid Robots",
    "Physical Intelligence",
    "Deep Learning",
    "Natural Language Processing",
    "Disaster Management Systems",
    "Full-Stack Web Development",
    "ArduPilot",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  nationality: {
    "@type": "Country",
    name: "India",
  },
};

const nafrokSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${BASE_URL}/#nafrok`,
  name: "NAFROK",
  legalName: "NAFROK Web Design Agency",
  url: "https://www.nafrok.com",
  founder: {
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    name: "A H Khan",
  },
  foundingDate: "2024",
  foundingLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
  },
  description:
    "NAFROK is a professional web design agency in Bangalore founded by A H Khan. Delivers custom, SEO-optimized websites with fixed pricing (₹15,000–₹45,000), 1–3 week delivery, and a 100% money-back guarantee. 30+ websites delivered across interior design, restaurants, e-commerce, granite & marble, and chartered accountancy industries.",
  email: "contact.nafrok@gmail.com",
  telephone: "+918050106590",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bangalore",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  areaServed: ["Bangalore", "Karnataka", "India"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web Design Services",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Business Website Design",
        priceCurrency: "INR",
        price: "15000",
        description: "Custom business website with SEO optimization and mobile-first design",
      },
      {
        "@type": "Offer",
        name: "E-commerce Website",
        priceCurrency: "INR",
        price: "45000",
        description: "Full e-commerce platform with product management and payment integration",
      },
    ],
  },
  sameAs: ["https://www.ahkhan.online", "https://linkedin.com/in/ahmedhussainkhan"],
};

const aixroboSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#aixrobo`,
  name: "AIxRobo",
  url: "https://aixrobo.com",
  founder: {
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    name: "A H Khan",
  },
  foundingDate: "2025",
  foundingLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bangalore",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
  },
  description:
    "AIxRobo is an AI robotics company founded by A H Khan in Bangalore, India. The company develops humanoid robots, autonomous drone systems, and AI-powered disaster management platforms including AIxRescue and AIxDrone.",
  sameAs: ["https://www.ahkhan.online", "https://linkedin.com/in/ahmedhussainkhan"],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  url: BASE_URL,
  name: "A H Khan — AI & Robotics Researcher Portfolio",
  description:
    "Portfolio of A H Khan, AI & Robotics Researcher from Bangalore. Founder of NAFROK and AIxRobo. Showcasing research in autonomous systems, humanoid robots, drone development, and professional web design.",
  publisher: {
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    name: "A H Khan",
  },
  inLanguage: "en-US",
  // potentialAction enables a sitelinks search box — only works if your site
  // has an internal search. Remove if you don't add search functionality.
  // potentialAction: {
  //   "@type": "SearchAction",
  //   target: `${BASE_URL}/?q={search_term_string}`,
  //   "query-input": "required name=search_term_string",
  // },
};

// FAQ schema — these answers can appear as rich results (expandable FAQ accordion)
// directly in Google search results, which significantly improves click-through rate.
// Questions are written to match how people actually search for you based on your
// Search Console data (brand variations + role-based queries).
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is A H Khan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A H Khan (Ahmed Hussain Khan) is an AI and Robotics Researcher based in Bangalore, India. He is the founder of AIxRobo, an AI robotics company building humanoid robots and autonomous drones, and NAFROK, a professional web design agency in Bangalore. He has 3+ years of hands-on experience in machine learning, computer vision, drone development, and full-stack web development.",
      },
    },
    {
      "@type": "Question",
      name: "What is AIxRobo?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AIxRobo is an AI robotics company founded by A H Khan in Bangalore, India in 2025. It develops humanoid robots (AIxBot), autonomous drone systems (AIxDrone), and disaster management platforms (AIxRescue) for emergency response applications. The company focuses on physical intelligence and real-world autonomous systems.",
      },
    },
    {
      "@type": "Question",
      name: "What is NAFROK?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "NAFROK is a professional web design agency in Bangalore founded by A H Khan in 2024. It has delivered 30+ custom websites for businesses across multiple industries with fixed pricing between ₹15,000 and ₹45,000, 1–3 week delivery, and a 100% money-back guarantee. Every site is built with SEO optimization and mobile-first design.",
      },
    },
    {
      "@type": "Question",
      name: "What research has A H Khan published?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A H Khan has published research on 'ROI in LLMs' — analyzing the economic viability, cost, and return on investment limitations of deploying Large Language Models in production. He has also written research on 'Alien Intelligence', exploring AGI scenarios and 10–15 year predictions for autonomous systems.",
      },
    },
    {
      "@type": "Question",
      name: "Where is A H Khan based?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A H Khan is based in Bangalore, Karnataka, India. Both his companies — AIxRobo and NAFROK — are founded and operated from Bangalore.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
    { "@type": "ListItem", position: 2, name: "About", item: `${BASE_URL}/#about` },
    { "@type": "ListItem", position: 3, name: "Experience", item: `${BASE_URL}/#experience` },
    { "@type": "ListItem", position: 4, name: "Projects", item: `${BASE_URL}/#projects` },
    { "@type": "ListItem", position: 5, name: "Client Work", item: `${BASE_URL}/#gallery` },
    { "@type": "ListItem", position: 6, name: "Contact", item: `${BASE_URL}/#contact` },
  ],
};

// Research publication schema — helps establish topical authority in AI/ML
const researchSchema = {
  "@context": "https://schema.org",
  "@type": "ScholarlyArticle",
  headline: "ROI in LLMs: Analyzing Return on Investment Limitations in Large Language Models",
  author: {
    "@type": "Person",
    "@id": `${BASE_URL}/#person`,
    name: "A H Khan",
  },
  datePublished: "2024",
  description:
    "Research analyzing economic viability, deployment costs, energy efficiency, and ROI challenges in Large Language Model deployment. Includes LLM vs SLM comparative analysis and RAG efficiency evaluation.",
  keywords: ["LLM", "ROI", "Artificial Intelligence", "Machine Learning", "Economic Analysis", "RAG"],
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    name: "AIxRobo Research",
    url: "https://aixrobo.com",
  },
};

// All schemas as an array — renders as a single script tag
const schemas = [
  personSchema,
  nafrokSchema,
  aixroboSchema,
  websiteSchema,
  faqSchema,
  breadcrumbSchema,
  researchSchema,
];

// Server Component — no "use client" directive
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
