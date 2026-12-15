export interface NavItem {
  label: string;
  href: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  techStack: string[];
}

export interface WhyReasonItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ProcessStageItem {
  number: string;
  stage: string;
  title: string;
  description: string;
  deliverables: string[];
  durationEstimate: string;
}

export const SITE_CONFIG = {
  brand: 'Click N Create',
  founder: 'Saad M',
  domain: 'clickncreate.co.uk',
  siteUrl: 'https://clickncreate.co.uk',
  companyType: 'Independent Freelance Studio',
  role: 'Freelance Web Developer & Designer',
  headline: 'WEBSITES & ONLINE STORES BUILT TO GROW YOUR BUSINESS.',
  subheadline: 'I partner directly with small businesses, retail brands, startups, and professionals to build high-speed websites, custom e-commerce storefronts, distinctive brand identities, and reliable digital platforms.',
  hourlyRate: '£35/hr',
  hourlyRateNumber: 35,
  currency: '£',
  email: 'saadm.clickncreate@gmail.com',
  phone: '+44 7927 548123',
  indiaPhone: '+91 9265129400',
  whatsappUrl: 'https://wa.me/447927548123',
  linkedinUrl: 'https://www.linkedin.com/in/saad-m-aa54bb375?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  instagramUrl: 'https://www.instagram.com/saads.125?exln=aXEyZnduNGc3dThj',
  instagramHandle: '@saads.125',
  location: 'Bharuch, Gujarat, India · Serving UK & Worldwide',
  areaServed: 'United Kingdom, India, Europe & Worldwide Remote',
  priceRange: '£35/hr',
  aboutSummary: 'Click N Create is the independent web engineering and design practice of Saad M. I build websites that look sharp, load instantly, and remain effortless to manage—backed by transparent £35/hr billing or fixed milestone quotes.',
  copyright: `© ${new Date().getFullYear()} Click N Create · Saad M. All rights reserved.`
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'My Works', href: '/my-works' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Estimator', href: '/estimator' },
  { label: 'Process', href: '/process' },
  { label: 'Standards', href: '/standards' },
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' }
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'wordpress-development',
    title: 'Easy-to-Edit Business Websites (WordPress)',
    description: 'A clean, modern website built specifically for your business. You can easily log in to update text, swap photos, or publish announcements anytime with zero coding knowledge.',
    highlights: ['Intuitive visual editor for effortless self-updates', 'Looks sharp on all phones, tablets & desktop monitors', 'Built-in security hardening against spam & intrusions', 'Engineered for sub-second loading so customers never wait'],
    techStack: ['WordPress', 'Custom CMS', 'Mobile Friendly', 'Fast & Secure']
  },
  {
    id: 'shopify-woocommerce',
    title: 'Online Stores (Shopify & WooCommerce)',
    description: 'A complete e-commerce platform where customers can browse your catalog smoothly on mobile, add items to a slide-out cart, and check out securely via credit card, Apple Pay, or PayPal.',
    highlights: ['Accept debit cards, credit cards, Apple Pay & PayPal', 'Smooth slide-out cart designed for higher conversion', 'Streamlined product, pricing & stock management', 'Automated order receipts & shipping notifications'],
    techStack: ['Shopify', 'WooCommerce', 'Stripe Payments', 'PayPal']
  },
  {
    id: 'business-websites',
    title: 'Custom High-Speed Websites (React)',
    description: 'Built for businesses and professionals who want a custom, standout web presence that opens instantaneously, earns immediate client trust, and consistently drives enquiries.',
    highlights: ['Opens in under 1 second on mobile networks', 'Structured enquiry forms routed directly to your inbox', 'Distinctive design architecture that sets your brand apart', 'Complete technical SEO & structured schema setup'],
    techStack: ['React', 'TypeScript', 'Modern Design', 'SEO Ready']
  },
  {
    id: 'landing-pages',
    title: 'High-Converting Sales & Lead Pages',
    description: 'A focused campaign landing page built to promote a flagship service, launch a new product line, or maximize ROI on paid search and social ad campaigns.',
    highlights: ['Persuasive messaging hierarchy that drives action', 'Fast quote request & lead capture forms', 'Optimized for LinkedIn, Google & paid social clicks', 'Zero clutter or distractions for prospective buyers'],
    techStack: ['Lead Capture', 'Conversion UX', 'Ad Ready', 'Mobile Optimized']
  },
  {
    id: 'custom-web-apps',
    title: 'Custom Web Applications & Client Portals',
    description: 'Need bespoke software for your operations or clients? I build interactive pricing calculators, booking platforms, client onboarding workflows, and live reporting dashboards.',
    highlights: ['Real-time interactive calculations & filtering', 'Secure customer login portals & role access', 'Automated PDF quote & report exports', 'Seamless database, CRM & API integrations'],
    techStack: ['Custom Logic', 'Interactive Tools', 'Client Portals', 'API Integrations']
  },
  {
    id: 'speed-seo-overhaul',
    title: 'Website Speed Boost & Google Ranking Optimization',
    description: 'Is your existing website slow, outdated, or struggling to rank on Google? I audit bottlenecks, compress media pipelines, and repair technical SEO so your brand climbs search rankings.',
    highlights: ['Accelerates slow legacy sites up to 3x faster', 'Fixes crawl errors so search engines index every page', 'Implements rich Schema.org metadata for Google', 'Improves Core Web Vitals to reduce visitor bounce'],
    techStack: ['Google Search', 'Speed Boost', 'Image Optimization', 'Technical SEO']
  }
];

export const WHY_US_REASONS: WhyReasonItem[] = [
  {
    id: 'direct-comm',
    number: '01',
    title: 'Direct 1-on-1 Collaboration With Saad M (Zero Middlemen)',
    description: 'You work directly with the developer and designer building your website from day one—eliminating layers of account managers, miscommunication, and traditional agency markups.'
  },
  {
    id: 'transparent-pricing',
    number: '02',
    title: 'Honest £35/hr or Fixed-Price Milestones',
    description: 'You always know the exact commercial scope before kickoff. Work with me at a straightforward £35/hr freelance rate or lock in a fixed-price milestone package with zero hidden fees.'
  },
  {
    id: 'design-dev-synergy',
    number: '03',
    title: 'Unified Visual Design & Full-Stack Engineering',
    description: 'Combining Electronics & Communication engineering rigor with clean UI/UX craft—delivering bespoke aesthetics backed by resilient, fast-loading production code.'
  },
  {
    id: 'responsive-craft',
    number: '04',
    title: 'QA Tested Across Every Device & Viewport',
    description: 'Over 70% of modern web traffic originates on mobile devices. Every layout, button, form, and checkout flow is rigorously verified across iOS, Android, tablets, and widescreen desktops.'
  },
  {
    id: 'post-launch-care',
    number: '05',
    title: 'Long-Term Post-Launch Support',
    description: 'I stay reachable well beyond launch day. Message me directly on WhatsApp or email anytime for feature updates, seasonal changes, security maintenance, or scaling support.'
  }
];

export const PROCESS_STAGES: ProcessStageItem[] = [
  {
    number: '01',
    stage: 'PLAN',
    title: '1. Discovery & Technical Architecture Plan',
    description: 'We review your goals, target audience, and required integrations, then finalize a transparent pricing quote and clear delivery roadmap before writing a line of code.',
    deliverables: ['Detailed Scope Blueprint', 'Fixed Quote or Hourly Estimate', 'Asset & Onboarding Checklist'],
    durationEstimate: '1 – 2 Days'
  },
  {
    number: '02',
    stage: 'DESIGN',
    title: '2. Visual Direction & Interactive Layout Preview',
    description: 'I craft a bespoke visual system—defining typography, color tokens, and page layouts aligned with your brand—for your review and approval prior to build.',
    deliverables: ['Brand Palette & Type System', 'Homepage & Key Page Previews', 'Iterative Feedback & Sign-Off'],
    durationEstimate: '3 – 5 Days'
  },
  {
    number: '03',
    stage: 'BUILD',
    title: '3. Full-Stack Engineering & Content Integration',
    description: 'I write clean, modular code, integrate your copy and media, configure forms and payment gateways, and optimize performance across desktop and mobile.',
    deliverables: ['Private Staging Preview URL', 'Verified Forms & Inbox Routing', 'End-to-End Checkout Testing'],
    durationEstimate: '1 – 2 Weeks'
  },
  {
    number: '04',
    stage: 'LAUNCH',
    title: '4. Cross-Device QA, Deployment & Handover',
    description: 'I run thorough browser, speed, and security checks, connect your domain with SSL encryption, deploy to production, and deliver full ownership plus a personal walkthrough video.',
    deliverables: ['Live Production Website & DNS', 'Managed SSL Security Certificate', 'Personal Handover & CMS Video Guide'],
    durationEstimate: '1 – 2 Days'
  }
];
