import { WebsiteConfig } from './types';

export const initialWebsiteConfig: WebsiteConfig = {
  businessName: "The Pinnacle Media",
  tagline: "Built for the brands that don't settle",
  logoIcon: "Sparkles",
  themeColor: "emerald",
  primaryColor: "emerald",
  secondaryColor: "indigo",
  fontPairing: "Plus Jakarta Sans & JetBrains Mono",
  layoutStyle: "modern_bento",

  // Hero section
  heroHeading: "Built for the brands that don't settle.",
  heroSubheading: "We combine multi-channel media buying, conversion-rate optimization, and high-converting speed pipelines to scale your direct-to-consumer store or brand service.",
  heroButtonText: "Request Growth Audit",

  // About Us section
  aboutHeading: "Pioneering performance marketing with zero compromise",
  aboutStory: "Founded on a single obsession: small businesses and DTC brands deserve the exact same precision-buying frameworks as multi-billion dollar enterprises. We dismantle standard agency bloat to deploy sharp, battle-tested conversion setups that outperform the algorithm directly.",
  aboutTeamHeading: "Our Strategists & Performance Leads",
  team: [
    {
      id: "t1",
      name: "Saurabh Shinde",
      role: "Managing Partner & Media Specialist",
      bio: "Over 8 years managing hyper-efficient paid media portfolios, specializing in customer acquisition scale and dynamic funnel structures."
    },
    {
      id: "t2",
      name: "Anjana Sen",
      role: "Head of Infrastructure",
      bio: "Software architect dedication to building custom storefront speed pipelines, optimizing Lighthouse loads to under 1.8s."
    }
  ],
  values: [
    {
      id: "v1",
      title: "Full-Funnel Buy",
      description: "We align Facebook Ads, Google Performance Max, and conversion creative so they assist each other.",
      iconName: "Target"
    },
    {
      id: "v2",
      title: "Algorithmic Creatives",
      description: "Our design frameworks use strict Hook-Hold patterns built purely to lower customer acquisition costs.",
      iconName: "Zap"
    },
    {
      id: "v3",
      title: "Data Honesty",
      description: "Real attribution, zero fluff. We track true cash-on-cash margins as our primary success metrics.",
      iconName: "Eye"
    }
  ],

  // Services
  services: [
    {
      id: "s1",
      name: "Ecommerce Solutions",
      shortDescription: "Interactive, checkout-optimized engines tailored for massive customer lifetime value.",
      longDescription: "Turn one-time shoppers into brand disciples. We design elite headless systems, automated email retargeting, and subscription funnels engineered to maximize average order value (AOV) on day one.",
      iconName: "ShoppingBag",
      features: [
        "Frictionless checkout paths with zero drop-off",
        "Automated abandoned flow and push setups",
        "Multi-warehouse inventory & variant synchronicity",
        "Smart cart drawers with built-in upsell tiers"
      ],
      enabled: true
    },
    {
      id: "s2",
      name: "Performance Marketing",
      shortDescription: "Paid acquisition campaigns built to outperform the Meta, TikTok, and Google algorithms.",
      longDescription: "Stop burning budget on standard boosting. We implement high-impact custom audients, rigorous landing page testing, and localized bid structures that drive real, repeatable net margins.",
      iconName: "TrendingUp",
      features: [
        "Custom high-intent seed audiences",
        "Multi-variant dynamic creative testing",
        "Omni-channel attribution & custom pixels",
        "CPA reduction loops with scaled volume"
      ],
      enabled: true
    },
    {
      id: "s3",
      name: "Website & Developments",
      shortDescription: "Supercharged speed web frames boasting sub-2 second responsive layouts.",
      longDescription: "Every 100ms of lag kills 1% of your traffic's conversion. We compile razor-sharp React frameworks that yield perfect mobile responsiveness, elegant visual state handling, and pristine UI.",
      iconName: "Code",
      features: [
        "Lighthouse performance rating guaranteed 95+",
        "Stunning display typography & responsive design",
        "Modular, clean code optimized for organic search",
        "Secure interactive portal & API integrations"
      ],
      enabled: true
    },
    {
      id: "s4",
      name: "SEO (Search Engine Optimization)",
      shortDescription: "Domain-authority keyword strategy that secures eternal queues of buying traffic.",
      longDescription: "Ads rent clients; search engine optimization owns them. We rank you for primary, ready-to-buy search keys so you dominate your niche organically without constant PPC overhead.",
      iconName: "Search",
      features: [
        "Hyper-targeted transactional content funnels",
        "Technical crawls resolving visibility blocks",
        "Pristine, high-authority backlink development",
        "Local citation & schema markup supremacy"
      ],
      enabled: true
    },
    {
      id: "s5",
      name: "Marketing Creative",
      shortDescription: "Scroll-stopping assets, video hook concepts, and copy frameworks designed for buyers.",
      longDescription: "In modern media buying, creative is the ultimate targeting variable. We build high-CTR static ads, vertical reel formats, and human-crafted copywriting models that secure raw visual engagement.",
      iconName: "Sparkles",
      features: [
        "High-CTR thumbnail & graphic assets",
        "Engineered emotional text hooks and taglines",
        "Professional edit loops of product footage",
        "Unified brand guidelines with modern grids"
      ],
      enabled: true
    },
    {
      id: "s6",
      name: "Overseas Business Development",
      shortDescription: "Global expansion strategies, international legal compliance, and distribution paths.",
      longDescription: "Reach consumers in Europe, the Americas, or Asia. We help organize world billing integrations, localize translation engines, and optimize duty-friendly logistics chains to unlock absolute scale.",
      iconName: "Globe",
      features: [
        "Multi-currency dynamic checkout portals",
        "GDPR compliance and worldwide terms policy",
        "International logistics & fulfillment consulting",
        "Local market trend & search analysis"
      ],
      enabled: true
    }
  ],

  // Case Studies
  caseStudies: [
    {
      id: "c1",
      title: "From daily stress to $10M+ national brand footprint",
      client: "Orphic Wellness",
      category: "Performance Marketing",
      summary: "Refactored Meta spent with dynamic ad sequences and high-converting land assets, reducing cost-per-acquisition by 37% while multiplying bulk order volume.",
      results: [
        "Lowered acquisition costs by 37%",
        "Increased organic repeat buyers by 45%",
        "Scaled vertical ad budget with flat ROAS curve"
      ],
      metricValue: "$10M+",
      metricLabel: "DTC Revenue Generated",
      imageUrl: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?w=600&auto=format&fit=crop&q=80",
      enabled: true
    },
    {
      id: "c2",
      title: "Headless structure handles massive viral sales flow",
      client: "Komorebi Apparel",
      category: "Ecommerce Solutions",
      summary: "Migrated their standard legacy template to a super-fast custom React framework, preventing server checkout crashes during active live-selling campaigns.",
      results: [
        "Page response benchmark drop to 0.4s",
        "Shopping cart dropoff reduced by 22%",
        "100% server uptime during 50,000 active hits"
      ],
      metricValue: "0.4s",
      metricLabel: "Ultra-Fast Page Load",
      imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&auto=format&fit=crop&q=80",
      enabled: true
    },
    {
      id: "c3",
      title: "Local services booking scales with organic SEO",
      client: "Apex Solutions",
      category: "SEO Optimization",
      summary: "Rebuilt geographical authority landing templates to cover hyper-local high-intent search keys, capturing ready-to-buy commercial clients.",
      results: [
        "Ranked #1 for 20+ crucial search intents",
        "410+ monthly inbound consult requests direct",
        "Ad spend slashed by 55% while maintaining lead velocity"
      ],
      metricValue: "410+",
      metricLabel: "Monthly Organic Bookings",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
      enabled: true
    }
  ],

  // Contact Info
  email: "connect@marketops.in",
  phone: "+91 98765 43210",
  address: "DLF Cyber City, Building 10, Sector 24, Gurugram, HR, India",
  hours: "Monday - Friday: 10:00 AM - 7:00 PM (IST)",
  
  // Footer Links requested by user
  footerLinks: [
    { label: "Policy", url: "#policy" },
    { label: "Careers", url: "#careers" },
    { label: "Affiliate", url: "#affiliate" },
    { label: "Learning", url: "#learning" }
  ]
};

