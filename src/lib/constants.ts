import {
  Service,
  Solution,
  IndustrySolution,
  ProcessStep,
  Testimonial,
  TeamMember,
  FAQ,
  SocialLink,
  ContactInfo,
  Metric,
} from "@/types";
import { Home, Layers, Sparkles, Users, Mail } from "lucide-react";

export const COMPANY_NAME = "Braniax Solutions";
export const COMPANY_TAGLINE = "Empowering People. Elevating Businesses. Bridging the Digital Divide.";
export const COMPANY_DESCRIPTION =
  "We design, build, and scale cutting-edge digital products and software solutions that help ambitious businesses accelerate growth, streamline operations, and drive measurable impact.";

export const COMPANY_INFO = {
  name: "Braniax Solutions",
  tagline: COMPANY_TAGLINE,
  email: "info@braniaxsolutions.com",
  phone: "+1 (555) 123-4567",
  address: "100 Innovation Way, Suite 400, Tech City, TC 94105",
  startProjectUrl: "/contact",
  scheduleCallUrl: "/contact",
};

export const NAV_LINKS = [
  { name: "Home", label: "Home", href: "/", icon: Home },
  { name: "Services", label: "Services", href: "/services", icon: Layers },
  { name: "Solutions", label: "Solutions", href: "/solutions", icon: Sparkles },
  { name: "About", label: "About", href: "/about", icon: Users },
  { name: "Contact", label: "Contact", href: "/contact", icon: Mail },
];

export const METRICS: Metric[] = [
  {
    value: 98,
    suffix: "%",
    label: "Client Satisfaction",
    description: "Consistently delivering high-impact results with exceptional stakeholder approval rates.",
  },
  {
    value: 150,
    suffix: "+",
    label: "Projects Delivered",
    description: "Enterprise software, digital products, and motion campaigns successfully deployed globally.",
  },
  {
    value: 10,
    suffix: "+",
    label: "Years Experience",
    description: "Decade of combined senior leadership in full-stack engineering and product strategy.",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Dedicated Support",
    description: "Round-the-clock infrastructure monitoring and responsive technical account support.",
  },
];

export const SERVICES: Service[] = [
  {
    title: "Innovative Software Solutions",
    slug: "innovative-software-solutions",
    description:
      "Enterprise-grade custom software, robust web applications, scalable cloud infrastructure, and intelligent API integrations tailored to propel your business into the future.",
    pills: [
      "Full Stack Dev",
      "API Dev & Integrations",
      "AI Dev Services",
      "Low-code/No-code Dev",
      "Custom Web & Mobile Platforms",
    ],
    image: "/services/software-solutions.svg",
    icon: "Code2",
    features: [
      "Modern full-stack web and mobile architectures (Next.js, React Native, Node.js)",
      "High-throughput RESTful and GraphQL API design with secure auth systems",
      "Custom AI model integrations, LLM workflows, and intelligent automation",
      "Cloud-native deployments on AWS, Google Cloud, and Vercel with automated CI/CD",
      "Scalable database architectures (PostgreSQL, MongoDB, Redis) built for 99.99% uptime",
    ],
  },
  {
    title: "Product Designs (UI/UX)",
    slug: "product-designs",
    description:
      "Human-centered digital product design that turns complex challenges into intuitive, conversion-focused user interfaces and delightful digital experiences.",
    pills: [
      "UI/UX Design",
      "UX Research",
      "Usability Testing",
      "Design Systems",
      "Interaction Designs",
      "Website Wireframing & Prototyping",
    ],
    image: "/services/product-designs.svg",
    icon: "Palette",
    features: [
      "End-to-end user experience research, behavioral personas, and customer journey mapping",
      "Comprehensive, token-based Figma design systems for rapid and consistent product scaling",
      "High-fidelity clickable prototypes that validate workflows prior to development",
      "Data-backed conversion rate optimization (CRO) and user-tested checkout flows",
      "WCAG 2.1 AA accessibility compliance across mobile and desktop viewports",
    ],
  },
  {
    title: "Motion Designs",
    slug: "motion-designs",
    description:
      "High-impact motion graphics, 3D animations, and dynamic visual storytelling that capture user attention, boost engagement, and simplify complex product offerings.",
    pills: [
      "SaaS Demos",
      "Service Explainer Videos",
      "Logo Animations",
      "Storyboarding",
      "Sound Design",
      "Product Animations & Teasers",
    ],
    image: "/services/motion-designs.svg",
    icon: "PlayCircle",
    features: [
      "Dynamic SaaS platform walkthroughs that boost sign-ups and reduce customer onboarding friction",
      "High-production product launch teasers and social media advertisement reels",
      "Micro-interactions and bespoke Lottie vector animations for web and mobile interfaces",
      "Immersive 3D motion renders, kinetic typography, and custom spatial sound design",
      "Multi-platform format delivery optimized for 4K web, mobile displays, and digital billboards",
    ],
  },
  {
    title: "Brand Development",
    slug: "brand-development",
    description:
      "Strategic branding and identity systems that establish unmistakable market authority, inspire stakeholder trust, and communicate your unique value proposition.",
    pills: [
      "Brand Guidelines",
      "Rebranding",
      "Brand Strategy",
      "Collateral Design",
      "Logo Designs & Visual Assets",
    ],
    image: "/services/brand-development.svg",
    icon: "Sparkles",
    features: [
      "Strategic market positioning, brand narrative development, and core messaging frameworks",
      "Modern vector logo systems with responsive variations for digital and physical applications",
      "Comprehensive brand style guides encompassing typography, palette, iconography, and voice",
      "Omnichannel marketing collateral, investor pitch decks, and commercial presentation kits",
      "Seamless digital brand rollout across web properties, mobile apps, and social touchpoints",
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Planning",
    description:
      "We dive deep into your business objectives, target audience, competitive landscape, and technical requirements to define a foolproof project roadmap.",
    icon: "Compass",
    details: [
      "Stakeholder interviews & goals definition",
      "Technical feasibility and architecture planning",
      "Detailed project timeline, milestones, and scope mapping",
    ],
  },
  {
    number: "02",
    title: "UI/UX Architecture",
    description:
      "We architect intuitive user journeys, low-fidelity wireframes, and pixel-perfect design systems that align with your brand identity and optimize engagement.",
    icon: "Palette",
    details: [
      "Information architecture & user flow blueprints",
      "Interactive Figma prototypes and user testing",
      "Component design systems built for scale",
    ],
  },
  {
    number: "03",
    title: "Development & Integration",
    description:
      "Our engineering team translates approved designs into scalable, clean, and high-performance code with robust backend logic and third-party integrations.",
    icon: "Code2",
    details: [
      "Modular, type-safe frontend and backend engineering",
      "Database schema modeling and secure API development",
      "Continuous integration, automated builds, and peer code reviews",
    ],
  },
  {
    number: "04",
    title: "Testing & Deployment",
    description:
      "Rigorous quality assurance, end-to-end testing, and zero-downtime cloud deployment ensure your digital product launches flawlessly and operates at peak reliability.",
    icon: "Rocket",
    details: [
      "Comprehensive cross-device, accessibility, and load testing",
      "Production deployment with cloud infrastructure monitoring",
      "Knowledge transfer, documentation, and ongoing maintenance support",
    ],
  },
];

export const CASE_STUDIES: Solution[] = [
  {
    title: "MASZ Africa Service Explainer",
    category: "Motion Designs",
    description:
      "An engaging, animated service explainer video illustrating logistics and supply chain optimization across African cross-border markets.",
    tools: ["Figma", "After Effects", "DaVinci Resolve"],
    slug: "masz-africa-service-explainer",
    badge: "Motion Graphics",
    features: [
      "Over 120,000 views in the first 30 days of campaign rollout",
      "38% increase in client demo requests from logistics enterprises",
      "Multi-language voiceover and localized typography versions",
    ],
  },
  {
    title: "Ronan Collections Web Dev",
    category: "Innovative Software Solutions",
    description:
      "A blazing-fast, headless e-commerce and catalog platform engineered for high-volume luxury fashion with seamless payment workflows.",
    tools: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
    slug: "ronan-collections-web-dev",
    badge: "Web Platform",
    features: [
      "Sub-800ms page load times across global CDNs",
      "Stripe and localized payment gateway integration with 3D Secure",
      "Custom inventory synchronization engine with automated stock alerts",
    ],
  },
  {
    title: "BlackAsh Services Promotional Video",
    category: "Motion Designs",
    description:
      "High-energy corporate promotional video and brand teaser showcasing premium facility management and security solutions.",
    tools: ["After Effects", "Premiere Pro", "Blender"],
    slug: "blackash-services-promo",
    badge: "Brand Video",
    features: [
      "4K cinematic grading and customized spatial audio track",
      "52% higher engagement rate on corporate LinkedIn campaigns",
      "Custom 3D kinetic typography and brand element animations",
    ],
  },
  {
    title: "ComePlay Website Design",
    category: "Product Designs",
    description:
      "A vibrant, gamified web interface designed for an interactive gaming tournament hub, focusing on high conversion and community engagement.",
    tools: ["Figma", "Design Systems", "Prototyping"],
    slug: "comeplay-website-design",
    badge: "UI/UX Design",
    features: [
      "Complete design system with 60+ modular, reusable UI components",
      "Gamified tournament bracket interactive viewer",
      "Mobile-first responsive experience tested across 20+ screen sizes",
    ],
  },
  {
    title: "Create Connect Mobile App Design",
    category: "Product Designs",
    description:
      "A sleek mobile application interface connecting creative professionals with global brands for collaborative freelance projects.",
    tools: ["Figma", "iOS/Android UI", "User Flow"],
    slug: "create-connect-mobile-app",
    badge: "Mobile UI",
    features: [
      "Streamlined 3-step creator portfolio onboarding flow",
      "Integrated direct messaging and milestone-based contract viewer",
      "Dark and light theme specifications with fluid gesture interactions",
    ],
  },
  {
    title: "GlowUp Website Teaser",
    category: "Motion Designs",
    description:
      "A futuristic, 3D product animation teaser for a beauty-tech brand showcasing next-generation skincare formulation science.",
    tools: ["Cinema 4D", "After Effects", "Motion Graphics"],
    slug: "glowup-website-teaser",
    badge: "3D Animation",
    features: [
      "Photorealistic particle physics and liquid fluid dynamics simulations",
      "Viral social media teaser campaign garnering 250k+ organic impressions",
      "Seamless HTML5 video background loops optimized for low bandwidth",
    ],
  },
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    title: "FinTech & Banking",
    industry: "Financial Services",
    slug: "fintech",
    description:
      "Ultra-secure financial platforms, automated billing engines, fraud detection integrations, and compliant payment gateways designed for scale.",
    features: [
      "PCI-DSS compliant infrastructure architecture",
      "Real-time transaction tracking and ledger APIs",
      "Automated KYC and AML identity verification workflows",
    ],
    icon: "CircleDollarSign",
    badge: "Finance",
  },
  {
    title: "HealthTech & MedTech",
    industry: "Healthcare",
    slug: "healthtech",
    description:
      "HIPAA-conscious patient management portals, telemedicine booking engines, and secure medical data visualization dashboards.",
    features: [
      "End-to-end encrypted medical record communication",
      "Telehealth video consultation integrations",
      "Streamlined electronic appointment scheduling",
    ],
    icon: "Activity",
    badge: "Healthcare",
  },
  {
    title: "EdTech & Learning",
    industry: "Education",
    slug: "edtech",
    description:
      "Scalable learning management systems, interactive course builders, student progress metrics, and virtual classroom tools.",
    features: [
      "Gamified quiz engines and certification issuance",
      "Video streaming optimization with adaptive bitrates",
      "Institutional role-based access and student grading",
    ],
    icon: "GraduationCap",
    badge: "Education",
  },
  {
    title: "E-Commerce & Retail",
    industry: "Retail & Consumer",
    slug: "ecommerce",
    description:
      "Omnichannel retail platforms, lightning-fast product search, inventory syncing, and high-conversion checkout funnels.",
    features: [
      "Headless commerce with sub-second page transitions",
      "Smart product recommendation algorithms",
      "Multi-currency, localized tax, and shipping calculations",
    ],
    icon: "ShoppingBag",
    badge: "Retail",
  },
  {
    title: "GovTech & Public Sector",
    industry: "Public Sector",
    slug: "govtech",
    description:
      "Accessible, transparent citizen portals, digital document verification services, and municipal administrative software.",
    features: [
      "Strict WCAG 2.1 AAA accessibility standards",
      "Audit-proof immutable logging and activity records",
      "Automated digital permit application processing",
    ],
    icon: "Building2",
    badge: "Public Sector",
  },
  {
    title: "Enterprise Solutions",
    industry: "Enterprise",
    slug: "enterprise",
    description:
      "Custom ERP workflows, automated reporting suites, CRM enhancements, and internal business process automation.",
    features: [
      "Single Sign-On (SSO) via SAML and OAuth2",
      "Role-based permission systems and audit trails",
      "Seamless integration with SAP, Salesforce, and legacy systems",
    ],
    icon: "Cpu",
    badge: "Enterprise",
  },
];

export const CORE_PILLARS = [
  {
    title: "Empowering People",
    description:
      "We build intuitive digital tools that simplify everyday tasks, remove technical friction, and unlock human potential across every level of an organization.",
    icon: "Users",
  },
  {
    title: "Elevating Businesses",
    description:
      "Through resilient architectures, modern software methodologies, and distinctive branding, we turn our partners into market leaders who define their categories.",
    icon: "TrendingUp",
  },
  {
    title: "Bridging the Digital Divide",
    description:
      "Technology should be universally accessible. We are committed to crafting digital experiences that empower emerging markets and bridge technical barriers worldwide.",
    icon: "Globe2",
  },
];

export const CORE_VALUES = [
  {
    title: "Innovation",
    description:
      "We reject the status quo, constantly exploring cutting-edge tools and creative approaches to solve complex business problems.",
    icon: "Lightbulb",
  },
  {
    title: "Excellence",
    description:
      "We hold our craft to the highest standards. Every line of code, pixel, and interaction is engineered with obsessive attention to detail.",
    icon: "Award",
  },
  {
    title: "Collaboration",
    description:
      "We believe the finest results emerge from true partnerships. We work shoulder-to-shoulder with our clients at every step.",
    icon: "Handshake",
  },
  {
    title: "Integrity",
    description:
      "Transparency, accountability, and honest communication are at the foundation of every client engagement and project delivery.",
    icon: "ShieldCheck",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Alex Braniax",
    role: "Founder & Chief Executive Officer",
    image: "/team/alex.jpg",
    bio: "Visionary leader with 12+ years of experience scaling software engineering teams and delivering enterprise digital transformations.",
    socialLinks: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      github: "https://github.com",
    },
  },
  {
    name: "Elena Rostova",
    role: "Head of Product & Design",
    image: "/team/elena.jpg",
    bio: "Former design director who has crafted award-winning user experiences and design systems for global SaaS platforms.",
    socialLinks: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  },
  {
    name: "Marcus Vance",
    role: "Chief Technology Officer",
    image: "/team/marcus.jpg",
    bio: "Cloud architect and full-stack technologist passionate about high-concurrency systems, microservices, and AI integrations.",
    socialLinks: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  },
  {
    name: "Sophia Chen",
    role: "Lead Motion & Brand Strategist",
    image: "/team/sophia.jpg",
    bio: "Award-winning creative director specializing in 3D motion graphics, brand identity, and commercial storytelling.",
    socialLinks: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
    },
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "David K.",
    role: "Chief Operating Officer",
    company: "MASZ Africa",
    text: "These guys just get it. We explained our idea once and they nailed the whole thing.",
    rating: 5,
  },
  {
    name: "Sarah M.",
    role: "Founder & CEO",
    company: "Ronan Collections",
    text: "Honestly, I didn't expect it to turn out this good. Everything just clicked.",
    rating: 5,
  },
  {
    name: "Michael T.",
    role: "Managing Director",
    company: "BlackAsh Services",
    text: "Super easy to work with — no stress, no delays, just good energy and great results.",
    rating: 5,
  },
  {
    name: "Amina R.",
    role: "Product Lead",
    company: "ComePlay Media",
    text: "Our app finally feels like something people want to use.",
    rating: 5,
  },
  {
    name: "James L.",
    role: "Technical Co-founder",
    company: "Create Connect",
    text: "They didn't just build what we asked for — they made it better. Way better.",
    rating: 5,
  },
  {
    name: "Clara W.",
    role: "Head of Marketing",
    company: "GlowUp Labs",
    text: "We hopped on one call and knew we were in good hands.",
    rating: 5,
  },
];

export const FAQS: FAQ[] = [
  {
    question: "How do I get started?",
    answer:
      "Getting started is simple! Reach out through our contact form or book an introductory discovery call. We'll discuss your goals, scope out your requirements, and provide a clear project roadmap along with an estimate within 24 hours.",
  },
  {
    question: "What services do you offer?",
    answer:
      "We provide end-to-end digital solutions across four core pillars: Innovative Software Solutions (custom web, mobile, AI & cloud development), Product Designs (UI/UX research, wireframing, design systems), Motion Designs (product explainers, SaaS demos, 3D motion), and Brand Development (brand identity, logos, collateral).",
  },
  {
    question: "How long does a project typically take?",
    answer:
      "Project timelines vary based on scope and complexity. Small to medium design sprints or promotional motion teasers generally take 2 to 4 weeks. Full-scale web applications, enterprise platforms, and complex MVP developments typically span 6 to 12 weeks with weekly sprint demos.",
  },
  {
    question: "Can you work with our existing codebase or design system?",
    answer:
      "Absolutely. We frequently collaborate with internal engineering and design departments. We conduct a thorough technical audit of your existing repository or Figma system, adopt your conventions, and seamlessly integrate to accelerate your roadmap.",
  },
];

export const COMPANY_STATS = [
  { label: "Client Satisfaction", value: "98%" },
  { label: "Projects Delivered", value: "150+" },
  { label: "Years Experience", value: "10+" },
  { label: "Dedicated Support", value: "24/7" },
];

export const CONTACT_INFO: ContactInfo = {
  email: "info@braniaxsolutions.com",
  phone: "+1 (555) 123-4567",
  address: {
    street: "100 Innovation Way, Suite 400",
    city: "Tech City",
    state: "TC",
    zip: "94105",
    country: "United States",
  },
  formattedAddress: "100 Innovation Way, Suite 400, Tech City, TC 94105",
  workingHours: "Monday - Friday: 9:00 AM - 6:00 PM EST",
  supportEmail: "support@braniaxsolutions.com",
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "LinkedIn", href: "https://linkedin.com/company/braniax-solutions", icon: "Linkedin" },
  { name: "Twitter/X", href: "https://x.com/braniaxsolutions", icon: "Twitter" },
  { name: "GitHub", href: "https://github.com/braniax-solutions", icon: "Github" },
  { name: "Behance", href: "https://behance.net/braniaxsolutions", icon: "Behance" },
  { name: "Dribbble", href: "https://dribbble.com/braniaxsolutions", icon: "Dribbble" },
  { name: "Instagram", href: "https://instagram.com/braniaxsolutions", icon: "Instagram" },
];

export const BUDGET_OPTIONS = [
  "<$1,000",
  "$1,000 - $3,000",
  "$3,000 - $5,000",
  "$5,000+",
];

export const SERVICE_OPTIONS = [
  "Innovative Software Solutions",
  "Product Designs (UI/UX)",
  "Motion Designs",
  "Brand Development",
  "AI & Cloud Engineering",
  "Full Digital Transformation",
];
