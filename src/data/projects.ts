export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  image: string;
  tagline: string;
  category: "Full-Stack" | "Web Tools" | "AI & Desktop";
  featured: boolean;
  badgeColor: string;
  techStack: string[];
  challenges: string;
  futurePlans: string;
  liveLink: string;
  githubLink: string;
}

export const projects: ProjectItem[] = [
  {
    id: 6,
    title: "DineDeck",
    description:
      "Curated Catering & Event Dining Platform with Pay-After-Completion & Gemini AI",
    image: "/projects/dinedeck.png",
    tagline: "Catering Platform",
    category: "Full-Stack",
    featured: true,
    badgeColor:
      "bg-badge-emerald-bg text-badge-emerald-text border-badge-emerald-border",
    techStack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS",
      "Express 5",
      "MongoDB",
      "BetterAuth",
      "SSLCommerz",
      "Gemini AI",
    ],
    challenges:
      "Built a three-role Pay-After-Completion catering workflow with immutable menu snapshots, same-origin BetterAuth JWKS proxy, MongoDB ACID transactions for SSLCommerz settlement verification, and a grounded Google Gemini AI concierge.",
    futurePlans:
      "Adding live caterer kitchen prep telemetry, multi-branch scheduling calendars, and automated VAT-compliant B2B corporate billing.",
    liveLink: "https://dine-deck-client.vercel.app",
    githubLink: "https://github.com/Md-Rifat-Al-Faisal/DineDeck-client",
  },
  {
    id: 1,
    title: "GearNest",
    description:
      "Modern Smart-Rental Marketplace for Heavy Machinery & Industrial Equipment",
    image: "/projects/gearnest.png",
    tagline: "Rental Marketplace",
    category: "Full-Stack",
    featured: true,
    badgeColor:
      "bg-badge-amber-bg text-badge-amber-text border-badge-amber-border",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "BetterAuth",
      "Stripe",
      "MongoDB",
    ],
    challenges:
      "Engineered atomic inventory locks across concurrent equipment bookings, Stripe hosted checkout webhooks with server-validated pricing, JWKS JWT verification on an Express 5 API, and role-based workspaces for Customers, Fleet Owners, and Admins.",
    futurePlans:
      "Adding real-time GPS fleet telemetry tracking, multi-currency invoice exports, and predictive maintenance alerts for partner fleet owners.",
    liveLink: "https://gearnest-client.vercel.app",
    githubLink: "https://github.com/Md-Rifat-Al-Faisal/gearnest-client",
  },
  {
    id: 3,
    title: "RenoCalcHub",
    description: "High-Performance Construction Calculator Suite",
    image: "/projects/renocalchub.png",
    tagline: "Calculators",
    category: "Web Tools",
    featured: true,
    badgeColor:
      "bg-badge-blue-bg text-badge-blue-text border-badge-blue-border",
    techStack: [
      "JavaScript",
      "HTML/CSS",
      "Tailwind CSS",
      "Python (automation)",
      "Fuse.js",
    ],
    challenges:
      "Synthesizing high-precision mathematical formulas across 27+ calculators while maintaining sub-millisecond client-side fuzzy search speeds using Fuse.js.",
    futurePlans:
      "Migrating to Next.js 16 Server Components and introducing saved user calculation histories with PDF quotation exports.",
    liveLink: "https://renocalchub.com",
    githubLink: "https://github.com/Md-Rifat-Al-Faisal/RenoCalcHub",
  },
  {
    id: 2,
    title: "CivicConnect",
    description:
      "Community Social Development & Volunteer Coordination Platform",
    image: "/projects/civicconnect.png",
    tagline: "Civic Tech",
    category: "Full-Stack",
    featured: false,
    badgeColor:
      "bg-badge-emerald-bg text-badge-emerald-text border-badge-emerald-border",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "BetterAuth",
      "Express.js",
      "MongoDB",
    ],
    challenges:
      "Built dynamic event discovery with future-date validation, one-click volunteer RSVP backed by unique compound indexes, BetterAuth email/Google OAuth sessions issuing JWKS-verified JWTs, and cascading RSVP cleanup on event deletion.",
    futurePlans:
      "Introducing district-level geospatial volunteer heatmaps, verified NGO partner badges, and QR check-in passes for local drives.",
    liveLink: "https://civicconnect-client.vercel.app",
    githubLink: "https://github.com/Md-Rifat-Al-Faisal/gathergood-client",
  },
  {
    id: 4,
    title: "Bazar Dor",
    description: "Full-Stack Next.js E-Commerce Platform",
    image: "/projects/bazar-dor.png",
    tagline: "E-Commerce",
    category: "Full-Stack",
    featured: false,
    badgeColor:
      "bg-badge-blue-bg text-badge-blue-text border-badge-blue-border",
    techStack: [
      "Next.js App Router",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "BetterAuth",
    ],
    challenges:
      "Architected secure session management and implemented high-efficiency, sub-second client-side routing, filtering, and catalog state hydration.",
    futurePlans:
      "Integrating Stripe & bKash payment gateways, plus a full merchant analytics and inventory management control plane.",
    liveLink: "https://bazar-dor-eight-beta.vercel.app/",
    githubLink: "https://github.com/Md-Rifat-Al-Faisal/bazar-dor",
  },
  {
    id: 5,
    title: "ArtScale",
    description: "AI-Powered Image Upscaling Desktop Application",
    image: "/projects/artscale.png",
    tagline: "AI Desktop App",
    category: "AI & Desktop",
    featured: false,
    badgeColor:
      "bg-badge-purple-bg text-badge-purple-text border-badge-purple-border",
    techStack: ["React", "Electron", "Python", "Real-ESRGAN"],
    challenges:
      "Bridging a local Python Real-ESRGAN super-resolution deep learning model with an Electron-React desktop client seamlessly without IPC bottlenecking.",
    futurePlans:
      "Adding multi-threaded batch upscaling, custom checkpoint fine-tuning, and cloud asset synchronization.",
    liveLink: "https://art-scale-six.vercel.app/",
    githubLink: "https://github.com/Md-Rifat-Al-Faisal/ArtScale",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
