import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { jsPDF } from 'jspdf';
import {
  Sparkles,
  MapPin,
  Mail,
  Phone,
  Download,
  FileText,
  MessageSquare,
  Briefcase,
  Settings,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Code2,
  Cpu,
  Globe,
  Maximize2,
  X,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead.tsx';
import { MY_WORKS, BuiltWorkItem } from '../data/projects.ts';
import { SITE_CONFIG } from '../data/site.ts';
import { ENGINEERING_COURSEWORK_MODULES, PORTFOLIO_LAUNCH_CHECKLIST } from '../data/websiteContent.ts';

interface PortfolioPageProps {
  onNavigate: (path: string) => void;
}

type PortfolioTab = 'projects' | 'cv' | 'skills';

const SKILL_GROUPS = [
  {
    title: 'Frontend & Interactive UI',
    icon: Code2,
    skills: [
      { name: 'React 19 & TypeScript', level: 95 },
      { name: 'Tailwind CSS & Responsive Design', level: 96 },
      { name: 'Next.js, Framer Motion & GSAP', level: 88 },
      { name: 'HTML5, CSS3 & Accessibility (WCAG AA)', level: 94 },
    ],
  },
  {
    title: 'E-Commerce, CMS & Backend',
    icon: Globe,
    skills: [
      { name: 'Shopify & WooCommerce Storefronts', level: 92 },
      { name: 'WordPress Custom Builds & Elementor', level: 94 },
      { name: 'Node.js, Express & REST APIs', level: 88 },
      { name: 'Stripe, PayPal & Cloud Deployment', level: 90 },
    ],
  },
  {
    title: 'Electronics & Communication Engineering',
    icon: Cpu,
    skills: [
      { name: 'Circuit Simulation (IIT Bombay eSim / CircuitJS)', level: 90 },
      { name: 'Digital Logic, Signals & Communication Systems', level: 86 },
      { name: 'Microcontrollers & Embedded C Fundamentals', level: 84 },
      { name: 'Technical SEO, Performance & Analytics', level: 92 },
    ],
  },
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<PortfolioTab>('projects');
  const [previewWork, setPreviewWork] = useState<BuiltWorkItem | null>(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const handleDownloadCvPdf = () => {
    try {
      setDownloadingPdf(true);
      const doc = new jsPDF({ unit: 'pt', format: 'a4' });
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      let y = 52;

      const drawFooter = () => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(100, 116, 139);
        doc.text(
          'clickncreate.co.uk  ·  meridianplanner.vercel.app  ·  LinkedIn: Saad M  ·  Instagram: @saads.125',
          44,
          pageHeight - 28
        );
      };

      const ensureSpace = (needed: number) => {
        if (y + needed > pageHeight - 54) {
          drawFooter();
          doc.addPage();
          y = 52;
        }
      };

      // Header Banner
      doc.setFillColor(10, 15, 29);
      doc.rect(0, 0, pageWidth, 120, 'F');
      doc.setTextColor(0, 240, 255);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.text('OFFICIAL CURRICULUM VITAE · CLICK N CREATE', 44, 34);

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(26);
      doc.text('SAAD M', 44, 66);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(203, 213, 225);
      doc.text('Electronics & Communication Engineer | Independent Freelance Web Developer', 44, 86);
      doc.setFontSize(9.5);
      doc.text(
        'Bharuch, Gujarat, India  |  saadm.clickncreate@gmail.com  |  +91 9265129400 / +44 7927 548123',
        44,
        104
      );

      y = 146;
      const addSectionHeading = (title: string) => {
        ensureSpace(44);
        doc.setTextColor(8, 145, 178);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.text(title.toUpperCase(), 44, y);
        doc.setDrawColor(226, 232, 240);
        doc.line(44, y + 6, pageWidth - 44, y + 6);
        y += 22;
      };

      // Profile Summary
      addSectionHeading('Profile Summary');
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.8);
      const summaryLines = doc.splitTextToSize(
        'Electronics & Communication Engineering undergraduate (GEC Bharuch, 2023–2027) and Founder of Click N Create. Specialising in high-speed React & TypeScript web platforms (including Meridian — a 140-country luxury travel & itinerary planner), Shopify & WooCommerce e-commerce stores, interactive engineering portfolios, and clean brand identities for UK, Indian, and worldwide remote clients.',
        pageWidth - 88
      );
      doc.text(summaryLines, 44, y);
      y += summaryLines.length * 13.5 + 14;

      // Education
      addSectionHeading('Education & Technical Training');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.text('Bachelor of Engineering (B.E.) — Electronics & Communication Engineering', 44, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.setFontSize(9.5);
      doc.text('Government Engineering College (GEC), Bharuch, Gujarat, India  |  2023 – 2027', 44, y + 14);
      y += 32;

      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.text('IIT Bombay Spoken Tutorial — Circuit Simulation & SPICE Training', 44, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.setFontSize(9.5);
      doc.text('Hands-on simulation using eSim and CircuitJS for analog & digital circuit verification.', 44, y + 14);
      y += 32;

      // Freelance Experience
      addSectionHeading('Experience & Studio Leadership');
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.text('Founder & Lead Web Developer — Click N Create (clickncreate.co.uk)', 44, y);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.setFontSize(9.5);
      doc.text('UK & Worldwide Remote  |  Standard Rate: £35/hr or Fixed Milestones', 44, y + 14);
      y += 28;

      const bullets = [
        'Architected Meridian (meridianplanner.vercel.app), a luxury editorial multi-country travel & itinerary planner covering 140 countries across 7 continents with 2026 cost intelligence, 7-step wizard, compare studio, and 8-category budget splitter.',
        'Delivered bespoke client websites including Hammad Patel’s ECE Signal Lab Portfolio and Bhola Mohammed Owais’s AI & Data Science Portfolio.',
        'Engineered sub-second React, TypeScript, Next.js, and WordPress websites with full SEO, Schema.org JSON-LD, and dual dark/light theme systems.',
        'Built Shopify and WooCommerce e-commerce stores integrating Stripe, Apple Pay, PayPal, and mobile carts.',
      ];
      doc.setTextColor(30, 41, 59);
      bullets.forEach((b) => {
        const lines = doc.splitTextToSize(`• ${b}`, pageWidth - 96);
        ensureSpace(lines.length * 13 + 8);
        doc.text(lines, 50, y);
        y += lines.length * 13 + 4;
      });
      y += 10;

      // Selected Built Websites & Flagship Platforms
      addSectionHeading('Flagship Platforms & Built Websites');
      MY_WORKS.forEach((w) => {
        const titleLine = w.liveUrl
          ? `${w.title}  (${w.liveUrl.replace(/^https?:\/\//, '')})`
          : `${w.clientName} — ${w.category}`;
        const wLines = doc.splitTextToSize(w.summary, pageWidth - 88);
        const craftCount = w.keyFeaturesCraft ? w.keyFeaturesCraft.length : 0;
        ensureSpace(26 + wLines.length * 12.5 + (craftCount > 0 ? 40 : 0));

        doc.setTextColor(15, 23, 42);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10);
        doc.text(titleLine, 44, y);
        y += 13;
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(71, 85, 105);
        doc.setFontSize(9.3);
        doc.text(wLines, 44, y);
        y += wLines.length * 12.5 + 6;

        if (w.keyFeaturesCraft && w.keyFeaturesCraft.length > 0) {
          w.keyFeaturesCraft.forEach((feat) => {
            const fLines = doc.splitTextToSize(`– ${feat.title}: ${feat.detail}`, pageWidth - 100);
            ensureSpace(fLines.length * 12 + 4);
            doc.setTextColor(30, 41, 59);
            doc.setFontSize(8.8);
            doc.text(fLines, 54, y);
            y += fLines.length * 11.8 + 3;
          });
          y += 6;
        } else {
          y += 4;
        }
      });

      // Technical Skills
      addSectionHeading('Core Technical Stack');
      doc.setTextColor(30, 41, 59);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      const skillsText = doc.splitTextToSize(
        'Web & Frontend: React 19, TypeScript, JavaScript, Next.js, Tailwind CSS, Playfair Display Editorial Systems, Framer Motion, GSAP, Keyboard-First UX (Cmd+K), Local Persistence & Print Dossiers.  |  Backend & E-Commerce: Node.js, Express, Shopify, WooCommerce, WordPress, Stripe, REST APIs, Cloud DNS/SSL.  |  Engineering: Digital Electronics, Signals & Systems, eSim SPICE, CircuitJS, Embedded C.',
        pageWidth - 88
      );
      ensureSpace(skillsText.length * 13 + 12);
      doc.text(skillsText, 44, y);

      drawFooter();
      doc.save('Saad_M_Click_N_Create_CV.pdf');
    } finally {
      setDownloadingPdf(false);
    }
  };

  const scrollToCv = () => {
    setActiveTab('cv');
    const el = document.getElementById('portfolio-tab-content');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEOHead
        title="Saad M — Official Portfolio & Verified Credentials | Click N Create"
        description="Official portfolio, verified CV, engineering credentials, and featured websites by Saad M — Electronics & Communication Engineer and Freelance Web Developer at Click N Create."
        canonicalPath="/portfolio"
      />

      {/* ===================== HERO CREDENTIALS CARD (Matches Original Spec, Permanent Avatar, NO Camera Button) ===================== */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative rounded-3xl p-6 sm:p-10 lg:p-12 bg-white/90 dark:bg-[#0A0F1D]/90 border border-slate-200 dark:border-white/10 shadow-2xl overflow-hidden mb-10"
      >
        {/* Soft background atmospheric accent */}
        <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Identity, Bio, Meta Chips & Action Buttons */}
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 text-[11px] font-mono font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-cyan-600 dark:text-[#00F0FF]" />
              <span>OFFICIAL PORTFOLIO &amp; VERIFIED CREDENTIALS</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-tight text-slate-950 dark:text-white leading-none">
                SAAD M
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-blue-600 dark:text-[#38BDF8]">
                Electronics &amp; Communication Engineer | Web Developer
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Engineering modern, high-speed websites and innovative digital solutions with a solid technical foundation.
            </p>

            {/* Contact & Location Chips */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-200">
                <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-[#38BDF8]" />
                <span>Bharuch, Gujarat, India</span>
              </span>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-200 hover:border-cyan-500 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-[#38BDF8]" />
                <span>saadm.clickncreate@gmail.com</span>
              </a>

              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100/90 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-700 dark:text-slate-200">
                <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-[#38BDF8]" />
                <span>+91 9265129400 / +44 7927 548123</span>
              </span>

              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Open for Worldwide Projects</span>
              </span>
            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                type="button"
                onClick={handleDownloadCvPdf}
                disabled={downloadingPdf}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs font-extrabold uppercase tracking-wider shadow-lg shadow-sky-500/25 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{downloadingPdf ? 'GENERATING PDF...' : 'DOWNLOAD CV (PDF)'}</span>
              </button>

              <button
                type="button"
                onClick={scrollToCv}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-100 font-mono text-xs font-bold uppercase tracking-wider hover:border-cyan-500 transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-blue-600 dark:text-[#38BDF8]" />
                <span>VIEW FULL CV DOCUMENT</span>
              </button>

              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-mono text-xs font-bold tracking-wider transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Saad</span>
              </a>
            </div>
          </div>

          {/* Right Column: Permanent Avatar Frame (NO Camera Button) */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-64 sm:w-72 aspect-[4/5]">
              {/* Neon Rim Halo */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-cyan-400/50 via-purple-500/50 to-pink-500/50 blur-xl opacity-75" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-[#06060D] border-2 border-slate-900/20 dark:border-white/15 shadow-2xl">
                <img
                  src="/assets/aistudio/profile_photo_under_1mb-1_26da4b57.jpg"
                  alt="Saad M — Electronics & Communication Engineer and Freelance Web Developer"
                  className="w-full h-full object-cover object-center select-none pointer-events-none"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
                  <div>
                    <div className="text-sm font-display font-bold text-white leading-tight">
                      Saad M
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Available for Hire</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ===================== TAB NAVIGATION ===================== */}
      <div
        id="portfolio-tab-content"
        className="flex flex-wrap items-center justify-center gap-3 mb-10 scroll-mt-28"
      >
        {(
          [
            { id: 'projects', label: 'Featured Projects', icon: Briefcase },
            { id: 'cv', label: 'Curriculum Vitae', icon: FileText },
            { id: 'skills', label: 'Skills & Engineering', icon: Settings },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold tracking-wider transition-all cursor-pointer ${
                isActive
                  ? 'bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/25'
                  : 'bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:border-cyan-500'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ===================== TAB CONTENT ===================== */}
      <AnimatePresence mode="wait">
        {activeTab === 'projects' && (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="space-y-12"
          >
            {/* Live Built Client Websites (with Front Design Previews) */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF]">
                    Live Client Front Designs
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-display font-black uppercase text-slate-900 dark:text-white mt-1">
                    SIGNATURE BUILT WEBSITES
                  </h2>
                </div>
                <button
                  onClick={() => onNavigate('/my-works')}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-cyan-700 dark:text-[#00F0FF] hover:underline"
                >
                  <span>Open Full My Works Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-7">
                {MY_WORKS.map((work) => (
                  <div
                    key={work.id}
                    className="rounded-3xl overflow-hidden bg-white dark:bg-[#0A0F1D]/90 border border-slate-200 dark:border-white/10 shadow-xl hover:border-cyan-500/40 transition-colors"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="relative w-full overflow-hidden bg-slate-950 group lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10">
                        <button
                          type="button"
                          onClick={() => onNavigate(`/projects/${work.slug}`)}
                          className="w-full h-full block cursor-pointer"
                          aria-label={`Open full project page for ${work.title}`}
                        >
                          <img
                            src={work.frontImage}
                            alt={work.imageAlt}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewWork(work)}
                          className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 text-white text-[10px] font-mono font-bold uppercase hover:bg-slate-900 transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-3 h-3 text-[#00F0FF]" />
                          Preview
                        </button>
                      </div>
                      <div className="p-6 sm:p-7 space-y-4 flex flex-col justify-between lg:col-span-5">
                        <div className="space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                            <span className="font-bold uppercase tracking-wider text-cyan-700 dark:text-[#00F0FF]">
                              {work.category}
                            </span>
                            <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                              {work.pagesBreakdown.length} Pages
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onNavigate(`/projects/${work.slug}`)}
                            className="text-left cursor-pointer"
                          >
                            <h3 className="text-xl sm:text-2xl font-display font-black text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-[#00F0FF] transition-colors">
                              {work.title}
                            </h3>
                          </button>
                          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                            {work.clientRole}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {work.briefDescription}
                          </p>
                        </div>

                        <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-white/10">
                          <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            {work.techStack.slice(0, 5).join(' · ')}
                          </p>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => onNavigate(`/projects/${work.slug}`)}
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-[#00F0FF] text-white dark:text-slate-950 font-mono text-xs font-extrabold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <span>Full Project Page</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                            {work.liveUrl && (
                              <a
                                href={work.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold uppercase tracking-wider hover:border-cyan-500 transition-colors whitespace-nowrap shrink-0"
                              >
                                <Globe className="w-3.5 h-3.5 text-sky-500" />
                                <span>Live Site</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Launch QA Checklist */}
            <div className="rounded-3xl p-6 sm:p-8 bg-slate-50 dark:bg-[#0A0F1D]/70 border border-slate-200 dark:border-white/10">
              <h3 className="text-lg font-display font-black uppercase text-slate-900 dark:text-white mb-4">
                PORTFOLIO &amp; WEBSITE LAUNCH CHECKLIST
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {PORTFOLIO_LAUNCH_CHECKLIST.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'cv' && (
          <motion.div
            key="cv"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl p-6 sm:p-10 bg-white dark:bg-[#0A0F1D]/95 border border-slate-200 dark:border-white/10 shadow-2xl space-y-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-white/10">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF]">
                  Verified Curriculum Vitae
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 dark:text-white mt-1">
                  SAAD M — FULL CV DOCUMENT
                </h2>
              </div>
              <button
                type="button"
                onClick={handleDownloadCvPdf}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs font-extrabold uppercase tracking-wider shadow-lg cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Copy</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left CV Column */}
              <div className="lg:col-span-8 space-y-8">
                <section className="space-y-2.5">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF]">
                    01 · Professional Summary
                  </h3>
                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    Independent Freelance Web Developer &amp; Designer (Founder of Click N Create) and Electronics &amp; Communication Engineering undergraduate at Government Engineering College (GEC), Bharuch. Focused on engineering ultra-fast React/TypeScript web applications, Shopify &amp; WooCommerce storefronts, interactive technical portfolios, and clean visual brand identities for clients in the UK, India, and worldwide.
                  </p>
                </section>

                <section className="space-y-4">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF]">
                    02 · Education &amp; Certifications
                  </h3>
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                          <GraduationCap className="w-4 h-4 text-cyan-600 dark:text-[#00F0FF]" />
                          B.E. in Electronics &amp; Communication Engineering
                        </h4>
                        <span className="text-xs font-mono text-cyan-700 dark:text-[#00F0FF] font-bold">
                          2023 – 2027
                        </span>
                      </div>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                        Government Engineering College (GEC), Bharuch, Gujarat, India
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                        Core focus on Digital Electronics, Signals &amp; Systems, Communication Networks, Embedded C, and VLSI fundamentals—applying hardware engineering discipline directly to software performance.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                          IIT Bombay Spoken Tutorial — Circuit Simulation Training
                        </h4>
                        <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">
                          Certified Training
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                        Practical circuit design, SPICE schematic modeling, and live interactive signal simulation using eSim and CircuitJS.
                      </p>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF]">
                    03 · Experience
                  </h3>
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                        Founder &amp; Lead Web Developer — Click N Create
                      </h4>
                      <span className="text-xs font-mono text-cyan-700 dark:text-[#00F0FF] font-bold">
                        Independent · UK &amp; Remote
                      </span>
                    </div>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>
                          Designed &amp; engineered{' '}
                          <a
                            href="https://meridianplanner.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-cyan-700 dark:text-[#00F0FF] hover:underline"
                          >
                            Meridian — Luxury Global Travel &amp; Itinerary Planner
                          </a>{' '}
                          (meridianplanner.vercel.app), covering 140 countries across 7 continents with 2026 cost intelligence, a 7-step multi-country itinerary wizard, 3-country compare studio, 8-category budget splitter, ⌘K quick search, and print-ready dossiers.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>Designed &amp; developed bespoke live websites including Hammad Patel’s ECE Signal Lab Portfolio and Bhola Mohammed Owais’s AI &amp; Data Science Portfolio.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>Deliver end-to-end React/TypeScript web apps, WordPress corporate websites, and Shopify/WooCommerce e-commerce stores at £35/hr or fixed milestone scopes.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>Manage technical SEO, Schema.org JSON-LD, zero-downtime DNS/SSL deployment, and client handover training videos.</span>
                      </li>
                    </ul>
                  </div>
                </section>

                <section className="space-y-4">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF]">
                    04 · Flagship Engineered Projects
                  </h3>
                  <div className="space-y-4">
                    {MY_WORKS.map((work) => (
                      <div
                        key={work.id}
                        className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                            {work.title}
                          </h4>
                          {work.liveUrl ? (
                            <a
                              href={work.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-mono font-bold text-cyan-700 dark:text-[#00F0FF] hover:underline"
                            >
                              <span>{work.liveUrl.replace(/^https?:\/\//, '')}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                              {work.year}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {work.overview || work.summary}
                        </p>
                        {work.keyFeaturesCraft && (
                          <ul className="space-y-1.5 pt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                            {work.keyFeaturesCraft.map((feat) => (
                              <li key={feat.title} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-1" />
                                <span>
                                  <strong className="text-slate-900 dark:text-white">{feat.title}:</strong>{' '}
                                  {feat.detail}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              </div>

              {/* Right CV Sidebar */}
              <div className="lg:col-span-4 space-y-5">
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    Direct Contact
                  </h4>
                  <div className="space-y-2 text-xs font-mono text-slate-700 dark:text-slate-300">
                    <div>Location: Bharuch, Gujarat, India</div>
                    <div>Email: saadm.clickncreate@gmail.com</div>
                    <div>India: +91 9265129400</div>
                    <div>UK / WhatsApp: +44 7927 548123</div>
                    <div>Rate: £35/hr or Fixed Milestones</div>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <a
                      href={SITE_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 text-xs font-mono font-bold"
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      LinkedIn
                    </a>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-500/10 border border-pink-500/25 text-pink-600 dark:text-pink-400 text-xs font-mono font-bold"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      @saads.125
                    </a>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 space-y-3">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                    Languages &amp; Collaboration
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    <li>• English (Fluent — UK &amp; Global Clients)</li>
                    <li>• Hindi &amp; Gujarati (Native)</li>
                    <li>• Remote GMT/BST, IST &amp; EST overlap</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'skills' && (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {SKILL_GROUPS.map((group) => {
                const Icon = group.icon;
                return (
                  <div
                    key={group.title}
                    className="rounded-3xl p-6 bg-white dark:bg-[#0A0F1D]/90 border border-slate-200 dark:border-white/10 shadow-lg space-y-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-[#00F0FF]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                        {group.title}
                      </h3>
                    </div>

                    <div className="space-y-4">
                      {group.skills.map((skill) => (
                        <div key={skill.name} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-700 dark:text-slate-200 font-semibold">
                              {skill.name}
                            </span>
                            <span className="text-cyan-700 dark:text-[#00F0FF] font-bold">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-200 dark:bg-white/10 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ECE Coursework Mapping */}
            <div className="rounded-3xl p-6 sm:p-8 bg-slate-50 dark:bg-[#0A0F1D]/70 border border-slate-200 dark:border-white/10">
              <h3 className="text-xl font-display font-black uppercase text-slate-900 dark:text-white mb-2">
                HOW ELECTRONICS &amp; COMMUNICATION ENGINEERING STRENGTHENS MY WEB WORK
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                Academic foundations from Government Engineering College (GEC) Bharuch &amp; IIT Bombay Spoken Tutorial training applied directly to modern software architecture.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {ENGINEERING_COURSEWORK_MODULES.map((mod) => (
                  <div
                    key={mod.area}
                    className="p-5 rounded-2xl bg-white dark:bg-[#070B14] border border-slate-200 dark:border-white/10 space-y-1.5"
                  >
                    <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                      {mod.area}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {mod.relevance}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Hire CTA */}
      <div className="mt-16 rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-slate-900 via-[#0B1224] to-slate-950 border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl font-display font-black uppercase text-white">
            READY TO WORK DIRECTLY WITH <span className="text-[#00F0FF]">SAAD M</span>?
          </h2>
          <p className="text-sm text-slate-300 max-w-xl">
            Let’s discuss your website, portfolio, online store, or custom web application—transparent £35/hr rate or fixed milestone quote.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00F0FF] text-slate-950 font-mono text-xs font-extrabold uppercase tracking-wider hover:bg-cyan-300 transition-colors cursor-pointer"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigate('/my-works')}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-white/20 transition-colors cursor-pointer"
          >
            <span>See My Works</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {previewWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewWork(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-3xl bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-white/15 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10">
                <div>
                  <h3 className="font-display font-black text-base sm:text-lg text-slate-900 dark:text-white">
                    {previewWork.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {previewWork.clientRole}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const target = `/projects/${previewWork.slug}`;
                      setPreviewWork(null);
                      onNavigate(target);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-[#00F0FF] text-white dark:text-slate-950 font-mono text-xs font-extrabold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Open Project Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setPreviewWork(null)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close preview"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="max-h-[75vh] overflow-y-auto bg-slate-950">
                <img
                  src={previewWork.frontImage}
                  alt={previewWork.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
