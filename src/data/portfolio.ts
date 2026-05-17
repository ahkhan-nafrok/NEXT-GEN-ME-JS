// src/data/portfolio.ts
//
// Content file for A H Khan's portfolio.
// Written to be readable and natural — not SEO-stuffed, not AI-template-sounding.
// Every description is written in a voice that reflects how a real person
// talks about their work. Google's Helpful Content system penalises content
// that reads like it was generated for search engines rather than for humans.

// ─── Experiences ──────────────────────────────────────────────────────────────

export const experiences = [
  {
    title: "AI Researcher — AIxRobo",
    period: "2025 - PRESENT",
    role: "AI Robotics Innovation",
    description:
      "Founded AIxRobo to work on the problems that actually interest me — how do you make a robot that can perceive, decide, and act in unpredictable real-world environments? The focus is on physical intelligence: computer vision for autonomous navigation, sensor fusion, and AI systems that work when things go wrong, not just in controlled demos.",
    achievements: [
      "Developed AIxRescue, a disaster response platform coordinating drone swarms and ground robots for emergency operations",
      "Built AIxDrone, an autonomous flight system with real-time AI navigation and obstacle avoidance",
      "Published research on LLM ROI analysis — evaluating real deployment economics, not just benchmarks",
    ],
  },
  {
    title: "Developer — NAFROK",
    period: "2024 - PRESENT",
    role: "Professional Web Design Agency",
    description:
      "Started NAFROK with a straightforward idea: small businesses in Bangalore deserve well-built websites without the agency invoice that comes with them. Fixed pricing, honest timelines, no hidden costs. We've delivered 30+ sites across industries — from marble traders and CA firms to Japanese restaurants and e-commerce stores.",
    achievements: [
      "30+ websites delivered across interior design, restaurants, e-commerce, granite, CA firms, and more",
      "Fixed pricing at ₹15K–₹45K with a 100% money-back guarantee — no surprises",
      "1–3 week delivery. Average client conversion rate improved by 125% through intentional design",
    ],
  },
  {
    title: "AI & Robotics Researcher",
    period: "2023 - PRESENT",
    role: "Machine Learning & Computer Vision",
    description:
      "Most of my research sits at the intersection of ML and physical systems — how do you deploy a neural network on a robot that has to make decisions in milliseconds with incomplete sensor data? I'm particularly focused on computer vision for autonomous navigation and the practical economics of running AI models in production.",
    achievements: [
      "Published: 'ROI in LLMs' — a look at whether the economics of large language models actually work for most businesses",
      "Published: 'Alien Intelligence' — a research paper exploring AGI scenarios and what autonomous systems might look like in 10–15 years",
    ],
  },
  {
    title: "UAV Systems & Drone Builder",
    period: "2023 - PRESENT",
    role: "Autonomous Aerial Systems",
    description:
      "I build drones from the ground up — frame fabrication, flight controller configuration, ArduPilot tuning, and the software layers that make them autonomous. The interesting problems are in the edge cases: what does the drone do when GPS drops, when wind pushes it off course, or when it needs to coordinate with other drones without a central controller?",
    achievements: [],
  },
  {
    title: "Hardware & Systems Specialist",
    period: "2019 - PRESENT",
    role: "Computer Building & Optimization",
    description:
      "Six years of building custom PC systems — call centers, gaming setups, AI workstations. The consistent challenge is cost-performance optimization: getting the most out of a given budget, whether that's a ₹40,000 call center build or a high-end workstation for ML training. I've built 20+ systems to date.",
    achievements: [
      "Budget-optimized builds for call centers, gaming, and professional workloads — maximum performance per rupee",
      "BIOS tuning, overclocking, and system-level optimization for compute-intensive workloads",
    ],
  },
  {
    title: "Full-Stack Developer",
    period: "2022 - PRESENT",
    role: "Web & Mobile Application Development",
    description:
      "Building across the stack: React and Next.js on the front end, Python and Node.js on the back, Android with Kotlin for mobile. I also deploy ML models in production — connecting the research side to something that actually runs in a real application. NAFROK grew out of this work.",
    achievements: [],
  },
];

// ─── Education ────────────────────────────────────────────────────────────────

export const education = [
  {
    institution: "CMR University, Bangalore",
    degree: "Bachelor's in Business Administration",
    focus:
      "Artificial Intelligence, Machine Learning, Robotics Systems, Computer Vision, Neural Networks, Autonomous Systems",
  },
  {
    institution: "Google Certification",
    degree: "Fundamentals of Digital Marketing",
    focus: "Digital Marketing Strategy, Social Media Marketing, SEO Fundamentals, Content Strategy",
  },
  {
    institution: "Google Certification",
    degree: "Search Engine Marketing (SEO)",
    focus: "SEO Optimization, Search Engine Marketing, Web Analytics, Keyword Research",
  },
  {
    institution: "Coursera Certification",
    degree: "Profit Analysis using Economics",
    focus: "Economic Analysis, Business Metrics, ROI Calculation, Financial Analysis",
  },
];

// ─── Projects ─────────────────────────────────────────────────────────────────

export const projects = [
  {
    title: "NAFROK",
    subtitle: "Professional Web Design Agency",
    description:
      "Started NAFROK with a simple belief — small businesses deserve great websites without agency-scale invoices. Based in Bangalore, we've delivered 30+ custom sites across industries, with fixed pricing and a delivery timeline most agencies won't promise.",
    highlights: [
      { label: "30+ Projects", detail: "High-converting websites across diverse industries" },
      { label: "Fixed Pricing", detail: "₹15K–45K packages, no hidden costs, money-back guarantee" },
      { label: "1–3 Week Delivery", detail: "Fastest turnaround without compromising quality" },
      { label: "125% Conversion", detail: "Average client conversion rate boost via strategic design" },
      { label: "SEO Optimised", detail: "Every site built to rank on Google, mobile-first" },
      { label: "End-to-End", detail: "Design, development, hosting, maintenance and support" },
    ],
    tags: ["nafrok.com", "Web Design", "E-commerce", "SEO", "Agency"],
    icon: "globe",
    year: "2024",
  },
  {
    title: "Retail Joints",
    subtitle: "Call Center Infrastructure",
    description:
      "Built a fully operational call center from zero — 20+ machines, network, software, and security. Every rupee was accounted for. The result: a system that runs lean and handles real production load without fuss.",
    highlights: [
      { label: "20+ PC Builds", detail: "Custom-assembled systems for call center operations" },
      { label: "Cost-ROI Analysis", detail: "Max performance-per-rupee across all hardware decisions" },
      { label: "Network Setup", detail: "Call management software and communications infrastructure" },
      { label: "Security Layer", detail: "Network security protocols and system safeguards" },
    ],
    tags: ["Hardware", "Systems", "Infrastructure", "Optimization"],
    icon: "computer",
    year: "2023",
  },
  {
    title: "AIxRescue",
    subtitle: "Intelligent Disaster Response",
    description:
      "Disasters don't wait — and neither should rescue systems. AIxRescue coordinates drone swarms and ground robots to map, detect, and respond in real time. Built for the scenarios where every second directly determines who survives.",
    highlights: [
      { label: "Drone Swarms", detail: "Coordinated autonomous search and rescue missions" },
      { label: "Real-time Mapping", detail: "AI-based disaster area analysis and situational awareness" },
      { label: "Victim Detection", detail: "Thermal imaging and computer vision for survivor identification" },
      { label: "Resource Dashboard", detail: "Centralised command interface for emergency response teams" },
    ],
    tags: ["Drones", "AI", "Emergency", "Autonomous"],
    icon: "drone1",
    year: "2025",
  },
  {
    title: "AIxDrone",
    subtitle: "Autonomous Flight System",
    description:
      "Not just a drone — an aerial intelligence platform. AIxDrone fuses LiDAR, GPS, and IMU data to navigate, avoid, and decide in real time. Designed for multi-drone coordination in environments where GPS alone isn't enough.",
    highlights: [
      { label: "AI Navigation", detail: "Autonomous path planning and real-time decision algorithms" },
      { label: "Sensor Fusion", detail: "LiDAR, GPS and IMU combined for full environmental awareness" },
      { label: "Object Tracking", detail: "Real-time detection and tracking for safe autonomous flight" },
      { label: "Swarm Intel", detail: "Multi-drone coordination and dynamic formation protocols" },
    ],
    tags: ["Autonomous", "Vision", "Sensors", "AI"],
    icon: "drone2",
    year: "2025",
  },
  {
    title: "AI Research",
    subtitle: "Published Research Papers",
    description:
      "Two papers exploring very different corners of AI. One asks a practical question the industry avoids — are LLMs worth the cost? The other asks a bigger one — what happens when AGI takes over completely?",
    highlights: [
      {
        label: "ROI in LLMs",
        detail: "Economic viability of LLM deployment — cost, energy, real business trade-offs",
      },
      {
        label: "LLM vs SLM",
        detail: "Comparative analysis for practical, production-grade AI decisions",
      },
      {
        label: "RAG Efficiency",
        detail: "Retrieval-Augmented Generation evaluated in real-world applications",
      },
      {
        label: "Alien Intelligence",
        detail: "Sci-fi research paper — AGI takeover scenarios and 10–15 year predictions",
      },
    ],
    tags: ["Research", "LLM", "Economics", "RAG", "AGI"],
    icon: "research",
    year: "2024",
  },
];

// ─── Client Gallery ───────────────────────────────────────────────────────────
//
// altText is used in Gallery.tsx for image alt attributes.
// Good alt text = descriptive, includes client name + service type + NAFROK credit.
// This directly impacts how Google Images indexes your portfolio screenshots.

// Replace the `clients` array in your @/data/portfolio.ts with this.
// Search for: TODO — replace with actual URL / image path before deploying.

export const clients = [
  {
    name: "Slate Books",
    type: "E-commerce Store",
    url: "https://www.slatebooks.in/",
    img: "/GTA.webp",
    altText:
      "Slate Books e-commerce website — online bookstore designed and developed by NAFROK, Bangalore",
  },
  {
    name: "Gopal Pet Shop",
    type: "Pet Shop E-commerce · 200+ Products",
    url: "https://www.gopalpetshop.com/", // TODO: replace with actual URL
    img: "/gopalpetshop.webp",                      // TODO: add image to /public/clients/gopal.webp
    altText:
      "Gopal Pet Shop e-commerce website — 200+ products, 300 monthly orders, 1000+ visitors, designed by NAFROK, Bangalore",
  },
  {
    name: "Computer Builder",
    type: "Online Computer Store",
    url: "https://www.computerbuilder.in/",
    img: "/computer.webp",
    altText:
      "Computer Builder online store — custom PC and hardware website designed by NAFROK, Bangalore",
  },
  {
    name: "BNB Enterprises",
    type: "Marbles & Granites · 100+ Catalog",
    url: "https://bnbentglobal.com/",   // TODO: replace with actual URL
    img: "/bnb.webp",                         // TODO: add image to /public/clients/bnb.webp
    altText:
      "BNB Enterprises website — marbles and granites e-commerce with 100+ catalog, designed by NAFROK, Bangalore",
  },
  {
    name: "Aizaz Marble",
    type: "Granite & Marble E-commerce",
    url: "https://www.aizazmarbles.in/",
    img: "/aizaz.webp",
    altText:
      "Aizaz Marble Traders e-commerce website — granite and marble business website designed by NAFROK",
  },
  {
    name: "MSP International",
    type: "Marbles & Home Mandirs",
    url: "https://msp-marbles.vercel.app/",   // TODO: replace with actual URL
    img: "/msp-stone.webp",                         // TODO: add image to /public/clients/msp.webp
    altText:
      "MSP International website — marbles and home mandirs business website designed by NAFROK, Bangalore",
  },
  {
    name: "Stanwyck Interior",
    type: "Interior Design Portfolio",
    url: "https://stanwyck-interior.vercel.app/",
    img: "/interir.webp",
    altText:
      "Stanwyck Interior Design portfolio website — premium interior design site designed by NAFROK, Bangalore",
  },
  {
    name: "Founders Cube",
    type: "Chartered Accountancy Firm",
    url: "https://tal-1.vercel.app/",
    img: "/founders-min.webp",
    altText:
      "Founders Cube CA firm website — chartered accountancy professional services site designed by NAFROK",
  },
  {
    name: "Bao Bangalore",
    type: "Cafe & Restaurant",
    url: "https://baobangalore.vercel.app/",
    img: "/baobang.webp",
    altText:
      "Bao Bangalore cafe and restaurant website — modern dining website designed by NAFROK, Bangalore",
  },
  {
    name: "DOFU Japanese",
    type: "Restaurant",
    url: "https://dofu-two.vercel.app/",
    img: "/dofu.webp",
    altText:
      "DOFU Japanese restaurant website — modern restaurant site designed and developed by NAFROK",
  },
];

// ─── Skills ───────────────────────────────────────────────────────────────────

export const skills = [
  {
    title: "AI & MACHINE LEARNING",
    desc: "Deep Interest in Computer Vision, Deep Learning, Neural Networks, and NLP — applied directly to robotics research and real-world systems.",
    skills: ["TENSORFLOW", "PYTORCH", "OPENCV", "DEEP LEARNING"],
  },
  {
    title: "RESEARCH PUBLICATIONS",
    desc: "Published research on 'ROI in LLM' — analyzing the return-on-investment limitations within Large Language Models and their economic impact.",
    skills: ["LLM RESEARCH", "ROI ANALYSIS", "AI ECONOMICS"],
  },
  {
    title: "UAV & AUTONOMOUS DRONES",
    desc: "Specializing in UAV systems, custom drone development, and ArduPilot-based flight control for autonomous operations.",
    skills: ["ARDUPILOT", "DRONE SWARMS", "FLIGHT CONTROL"],
  },
  {
    title: "FULL-STACK DEVELOPMENT",
    desc: "Hands-on experience building across the full stack — React.js, Next.js, Android, Python, and Node.js from prototype to production.",
    skills: ["REACT.JS", "PYTHON", "KOTLIN", "NODE.JS", "NEXT.JS"],
  },
];

// ─── Social Links ─────────────────────────────────────────────────────────────

export const socialLinks = [
  { label: "LINKEDIN", url: "https://linkedin.com/in/ahmedhussainkhan" },
  { label: "GITHUB", url: "https://github.com/ahkhan-nafrok" },
  { label: "EMAIL", url: "mailto:ahkhan.nafrok@gmail.com" },
  { label: "NAFROK", url: "https://www.nafrok.com" },
  { label: "AIXROBO", url: "https://aixrobo.com" },
  { label: "RESUME", url: "#" },
];

// ─── Contact Info ─────────────────────────────────────────────────────────────

export const contactInfo = [
  { title: "EMAIL", value: "ahkhan.nafrok@gmail.com" },
  { title: "LOCATION", value: "Bangalore, India" },
  { title: "RESPONSE", value: "24-48 hours" },
];

// ─── Hero Tags ────────────────────────────────────────────────────────────────
// These render as visible keyword tags on the hero section.
// They're also semantically useful — search engines read visible page text.

export const heroTags = [
  "BANGALORE",
  "AI RESEARCHER",
  "NAFROK",
  "UAV systems",
  "FULL-STACK DEVELOPER",
  "AIXROBO",
];