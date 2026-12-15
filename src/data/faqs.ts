export interface FaqItem {
  id: string;
  category: 'Pricing & Rates' | 'Services & Scope' | 'Process & Delivery' | 'Communication & Availability' | 'Technical & Technology' | 'Ownership & Legal';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  // ===================== PRICING & RATES (6) =====================
  {
    id: 'hourly-rate-details',
    category: 'Pricing & Rates',
    question: 'What is Saad M’s standard hourly rate and what is included?',
    answer: 'My standard freelance rate is £35 per hour. This covers custom UI/UX design, clean frontend and backend engineering, multi-device QA testing, technical SEO setup, and direct 1-on-1 consulting. You only pay for logged work with a clear itemized breakdown.'
  },
  {
    id: 'custom-project-pricing',
    category: 'Pricing & Rates',
    question: 'How do fixed-price packages work for complete websites?',
    answer: 'Once we define the required pages and features (such as a multi-page business website, personal portfolio, or full online store), I issue a written fixed-price milestone quote before work begins. Your agreed budget never increases unexpectedly.'
  },
  {
    id: 'payment-milestones-terms',
    category: 'Pricing & Rates',
    question: 'When and how do milestone payments work?',
    answer: 'For fixed-scope projects, billing is split cleanly across milestones: typically a 50% deposit to initiate architecture and design, with the remaining 50% due only after you review the staging build and approve it for launch.'
  },
  {
    id: 'accepted-payment-methods',
    category: 'Pricing & Rates',
    question: 'Which payment methods and currencies do you accept?',
    answer: 'I accept UK bank transfers (BACS / Faster Payments), international bank transfers (IBAN / SWIFT), UPI/Indian bank transfers, and online card payments via Stripe or PayPal in GBP, USD, EUR, or INR. Formal itemized PDF invoices are issued for every transaction.'
  },
  {
    id: 'hidden-costs-check',
    category: 'Pricing & Rates',
    question: 'Are there any hidden costs or mandatory monthly retainers?',
    answer: 'No. You only pay for the scope agreed in writing. Standard third-party infrastructure items—such as domain registration (~£10–£15/year) or a Shopify software subscription if chosen—are registered directly under your own account.'
  },
  {
    id: 'small-fixes-and-budget-options',
    category: 'Pricing & Rates',
    question: 'Do you handle smaller upgrades or fixes without a full rebuild?',
    answer: 'Yes. Whether you need a broken responsive layout repaired, a campaign landing page added, Core Web Vitals speed optimization, or refreshed brand assets, you can book me on an hourly basis at £35/hr.'
  },

  // ===================== SERVICES & SCOPE (6) =====================
  {
    id: 'services-breakdown-summary',
    category: 'Services & Scope',
    question: 'What core services does Click N Create provide?',
    answer: 'I work across six core disciplines: 1) Custom business & personal portfolio websites, 2) E-commerce stores (Shopify & WooCommerce), 3) Brand identity & graphic design (logos, banners, print collateral), 4) Managed hosting & maintenance, 5) Technical SEO & digital marketing, and 6) Custom web applications and interactive client portals.'
  },
  {
    id: 'landing-page-vs-multipage',
    category: 'Services & Scope',
    question: 'Should I choose a single-page site or a multi-page website?',
    answer: 'A single-page site works well for promoting one flagship offer, launching a personal profile, or converting paid ad clicks. A multi-page website (4–8+ pages) is ideal for businesses needing dedicated service pages, case studies, FAQs, and stronger multi-keyword Google SEO.'
  },
  {
    id: 'existing-site-redesign-upgrade',
    category: 'Services & Scope',
    question: 'Can you modernize or redesign my existing slow website?',
    answer: 'Yes. I audit your existing content, SEO URLs, and brand assets, then rebuild the platform with modern responsive layouts, sub-second page loads, and clean accessibility across smartphones, tablets, and desktops.'
  },
  {
    id: 'ecommerce-payment-gateway-setup',
    category: 'Services & Scope',
    question: 'How do customers pay on my online store?',
    answer: 'I integrate PCI-compliant checkout gateways supporting debit/credit cards, Apple Pay, Google Pay, and PayPal via Stripe or Shopify Payments—depositing revenue directly into your business bank account.'
  },
  {
    id: 'custom-web-apps-features',
    category: 'Services & Scope',
    question: 'Can you engineer custom pricing calculators, booking flows, or client portals?',
    answer: 'Yes. I build bespoke TypeScript web applications including interactive quote calculators, authenticated customer portals, automated PDF generators, and real-time interactive labs or dashboards.'
  },
  {
    id: 'brand-identity-and-collateral',
    category: 'Services & Scope',
    question: 'Do you also design logos, brand guidelines, and marketing collateral?',
    answer: 'Yes. Alongside web development, I produce scalable vector logos, cohesive typography and colour systems, Instagram & LinkedIn social media graphics, packaging concepts, and print-ready brochures or business cards.'
  },

  // ===================== PROCESS & DELIVERY (6) =====================
  {
    id: 'live-preview-and-prototypes',
    category: 'Process & Delivery',
    question: 'How will I review the website before it goes live?',
    answer: 'Every build progresses on a private live staging URL. You can open the link on your own phone and computer at every milestone, test interactive flows, and sign off before DNS switches to production.'
  },
  {
    id: 'project-timeline-expectations',
    category: 'Process & Delivery',
    question: 'How long does it typically take to design and launch a website?',
    answer: 'A focused campaign landing page, personal portfolio, or brand identity package typically takes 3 to 7 days. A multi-page business website takes 1 to 2 weeks, while e-commerce platforms and custom web applications usually require 2 to 4 weeks.'
  },
  {
    id: 'how-to-kickoff-project',
    category: 'Process & Delivery',
    question: 'How do I get started on a new project with Saad M?',
    answer: 'Reach out via the Contact page, message me directly on WhatsApp (+44 7927 548123), or use the Interactive Estimator to map your scope. We align on your goals, confirm your quote, and begin kickoff immediately.'
  },
  {
    id: 'revisions-and-review-cycles',
    category: 'Process & Delivery',
    question: 'Are design and staging revision rounds included?',
    answer: 'Yes. Fixed-scope packages include structured revision rounds during both visual design and live staging review so you can refine wording, imagery, and spacing before launch.'
  },
  {
    id: 'what-client-needs-to-provide',
    category: 'Process & Delivery',
    question: 'What materials do I need to provide before kickoff?',
    answer: 'Simply share your business or personal overview, logo (if you have one), service or product details, and any reference websites you like. If your copy or imagery is still in draft form, I can help structure the messaging and source clean visuals.'
  },
  {
    id: 'post-launch-warranty',
    category: 'Process & Delivery',
    question: 'What post-launch support is included once my site goes live?',
    answer: 'Every new website includes 30 calendar days of complimentary post-launch care covering bug fixes, cross-browser polish, and search indexing verification at zero extra cost.'
  },

  // ===================== COMMUNICATION & AVAILABILITY (5) =====================
  {
    id: 'direct-communication-channels',
    category: 'Communication & Availability',
    question: 'How will we communicate during the build?',
    answer: 'You communicate directly 1-on-1 with Saad M via WhatsApp (+44 7927 548123 / +91 9265129400) for fast updates, email (saadm.clickncreate@gmail.com) for asset transfers and formal quotes, or LinkedIn and Instagram (@saads.125).'
  },
  {
    id: 'freelancer-vs-bloated-agency',
    category: 'Communication & Availability',
    question: 'Why hire Saad M instead of a traditional large agency?',
    answer: 'Traditional agencies add heavy markups to cover multi-tier account managers and large office overhead. Working directly with me through Click N Create gives you dedicated full-stack engineering and design craft at a transparent £35/hr rate with zero middlemen.'
  },
  {
    id: 'timezone-and-response-time',
    category: 'Communication & Availability',
    question: 'How quickly do you respond to messages and support requests?',
    answer: 'Based in India and serving UK & worldwide clients remotely, I maintain wide overlap with UK, European, and global time zones—typically replying within 2 to 4 hours on WhatsApp and same-day via email.'
  },
  {
    id: 'current-availability-slots',
    category: 'Communication & Availability',
    question: 'Are you currently available for new freelance projects?',
    answer: 'Yes. I am currently accepting new websites, personal portfolios, e-commerce builds, brand identity systems, and custom web applications. Message me directly to reserve your kickoff slot.'
  },
  {
    id: 'international-remote-clients',
    category: 'Communication & Availability',
    question: 'Do you work with clients outside India and the United Kingdom?',
    answer: 'Yes. I collaborate remotely with clients across the UK, India, Europe, the Middle East, and North America using clear milestone schedules, live staging links, and multi-currency invoicing.'
  },

  // ===================== TECHNICAL & TECHNOLOGY (6) =====================
  {
    id: 'tech-stack-advantages',
    category: 'Technical & Technology',
    question: 'Why do you engineer custom websites instead of relying on heavy templates?',
    answer: 'Bloated multipurpose templates load unnecessary scripts that slow down mobile browsing and hurt conversion rates. By engineering clean React/TypeScript builds or lean WordPress and Shopify themes, your site loads in under a second and scales cleanly.'
  },
  {
    id: 'dark-light-mode-architecture',
    category: 'Technical & Technology',
    question: 'Can my website support both Dark Mode and Light Mode?',
    answer: 'Yes. I engineer dual-palette theme systems with WCAG AA contrast verification so visitors can switch effortlessly between light and dark appearances without visual glitches.'
  },
  {
    id: 'mobile-responsiveness-standards',
    category: 'Technical & Technology',
    question: 'Will my website perform seamlessly across all smartphones and tablets?',
    answer: 'Yes. Every layout, navigation menu, form, and checkout drawer is tested across compact and large iOS/Android viewports, tablets, and desktop screens to guarantee clean readability and tap targets.'
  },
  {
    id: 'performance-speed-seo',
    category: 'Technical & Technology',
    question: 'Will my website load fast and be structured properly for Google Search?',
    answer: 'Yes. Every project is optimized for sub-second First Contentful Paint and ships with semantic HTML headings, dynamic meta titles, OpenGraph cards, XML sitemaps, and Schema.org JSON-LD structured data.'
  },
  {
    id: 'domain-hosting-ssl-email',
    category: 'Technical & Technology',
    question: 'Do you handle domain DNS, cloud hosting, SSL certificates, and email routing?',
    answer: 'Yes. I manage zero-downtime DNS configuration, fast cloud/edge hosting deployment, automated HTTPS/SSL certificates, and preserve or configure your professional email records (MX/SPF/DKIM).'
  },
  {
    id: 'self-editing-content-handover',
    category: 'Technical & Technology',
    question: 'Can I edit text, prices, and imagery myself after launch?',
    answer: 'Yes. Whether built on WordPress, Shopify, or a custom CMS-backed React platform, I deliver intuitive editing controls along with a personalized handover video walkthrough.'
  },

  // ===================== OWNERSHIP & LEGAL (4) =====================
  {
    id: 'intellectual-property-ownership',
    category: 'Ownership & Legal',
    question: 'Who owns the source code, brand assets, and domain upon completion?',
    answer: 'You retain 100% ownership of all deliverables—including source code repositories, vector design files, content, and domain registrations—upon final milestone settlement.'
  },
  {
    id: 'contracts-and-ndas',
    category: 'Ownership & Legal',
    question: 'Do you provide written project agreements and sign NDAs?',
    answer: 'Yes. Every engagement starts with a clear written scope detailing deliverables, milestone pricing, and timelines. I routinely sign mutual Non-Disclosure Agreements (NDAs) for confidential commercial projects.'
  },
  {
    id: 'ongoing-maintenance-retainers',
    category: 'Ownership & Legal',
    question: 'Can you provide ongoing maintenance and feature growth after launch?',
    answer: 'Yes. You can request ad-hoc enhancements anytime at £35/hr with no retainer, or opt into a monthly Care Plan covering scheduled backups, security updates, uptime monitoring, and priority support.'
  },
  {
    id: 'gdpr-privacy-security-backups',
    category: 'Ownership & Legal',
    question: 'Are your websites built with security and UK GDPR / privacy compliance in mind?',
    answer: 'Yes. All deployments run over TLS 1.3 HTTPS with sanitized form inputs, clean cookie consent banners, privacy and terms documentation, and automated encrypted cloud backups.'
  }
];
