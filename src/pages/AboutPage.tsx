import React from 'react';
import {
  Terminal,
  MessageSquare,
  ShieldCheck,
  ArrowUpRight,
  Linkedin,
  Instagram,
  Mail,
  Sparkles,
  FileText,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading.tsx';
import { MagneticButton } from '../components/MagneticButton.tsx';
import { SITE_CONFIG } from '../data/site.ts';
import { ENGINEERING_COURSEWORK_MODULES, TIMEZONE_AVAILABILITY } from '../data/websiteContent.ts';
import { useTheme } from '../context/ThemeContext.tsx';
import { useCustomization } from '../context/CustomizationContext.tsx';
import { SEOHead } from '../components/SEOHead.tsx';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { getPageContent } = useCustomization();
  const cms = getPageContent('about') || {};

  return (
    <div className="pt-28 pb-20 md:pt-36 relative overflow-x-clip w-full max-w-full">
      <SEOHead
        title="About Saad M | Click N Create — Freelance Web Developer & Designer"
        description="Meet Saad M, Founder of Click N Create — Electronics & Communication Engineering undergraduate and independent freelance web developer crafting high-speed React websites, e-commerce stores, and bespoke web applications."
        canonicalPath="/about"
        keywords={[
          'Saad M',
          'about Click N Create',
          'freelance web developer UK',
          'GEC Bharuch ECE developer',
          'React TypeScript freelancer',
          'e-commerce web developer'
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ===================== HERO SECTION ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16 md:mb-20">
          <div className="lg:col-span-8 max-w-3xl">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-mono uppercase tracking-wider mb-4 ${
              isDark
                ? 'border-[#38BDF8]/30 bg-[#0C1222]/90 text-[#38BDF8]'
                : 'border-[#1D4ED8]/30 bg-[#F3E9DC]/75 text-[#1E40AF] shadow-2xs font-semibold'
            }`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{cms.badgeText || 'Saad M · Independent Freelance Web Developer'}</span>
            </div>

            <h1 className={`text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tight leading-[1.05] ${
              isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'
            }`}>
              {cms.heroTitle || 'THE DEVELOPER BEHIND'} <span className="text-luxury-gradient">{cms.heroHighlight || 'CLICK N CREATE'}</span>
            </h1>

            <p className={`mt-5 text-base sm:text-xl leading-relaxed ${
              isDark ? 'text-[#94A3B8]' : 'text-[#475569]'
            }`}>
              {cms.heroSubtitle || (
                <>
                  I am <strong className={isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}>Saad M</strong> — an Electronics &amp; Communication Engineering undergraduate at GEC Bharuch and independent web developer building high-speed React websites, conversion-focused e-commerce stores, and custom web applications with transparent pricing and direct 1-on-1 collaboration.
                </>
              )}
            </p>

            {/* Quick Contact Bar */}
            <div className="pt-6 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs transition-colors shadow-2xs"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp: {SITE_CONFIG.phone}</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-mono transition-colors ${
                  isDark ? 'border-white/15 bg-[#0C1222] hover:border-[#38BDF8]/40 text-[#F1F5F9]' : 'border-black/15 bg-white hover:border-[#1D4ED8]/40 text-[#0F172A] shadow-2xs'
                }`}
              >
                <Mail className={`w-3.5 h-3.5 ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`} />
                <span>{SITE_CONFIG.email}</span>
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-mono transition-colors ${
                  isDark ? 'border-white/15 bg-[#0C1222] hover:border-[#38BDF8]/40 text-[#F1F5F9]' : 'border-black/15 bg-white hover:border-[#1D4ED8]/40 text-[#0F172A] shadow-2xs'
                }`}
              >
                <Linkedin className={`w-3.5 h-3.5 ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`} />
                <span>Saad M on LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-[#94A3B8]" />
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-mono transition-colors ${
                  isDark ? 'border-white/15 bg-[#0C1222] hover:border-pink-400/50 text-[#F1F5F9]' : 'border-black/15 bg-white hover:border-pink-500/50 text-[#0F172A] shadow-2xs'
                }`}
              >
                <Instagram className="w-3.5 h-3.5 text-pink-500" />
                <span>{SITE_CONFIG.instagramHandle}</span>
                <ArrowUpRight className="w-3 h-3 text-[#94A3B8]" />
              </a>
            </div>
          </div>

          {/* Permanent Saad M Profile Card (NO Camera Button) */}
          <div className="lg:col-span-4">
            <div className={`p-6 sm:p-7 rounded-3xl border space-y-5 shadow-xl ${
              isDark ? 'border-[#38BDF8]/25 bg-[#0C1222]/95' : 'border-black/10 bg-white'
            }`}>
              <div className="flex items-center gap-4 pb-4 border-b border-black/[0.08] dark:border-white/[0.08]">
                <img
                  src="/assets/aistudio/profile_photo_under_1mb-1_26da4b57.jpg"
                  alt="Saad M — Founder of Click N Create"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[#38BDF8]/60 shadow-md select-none pointer-events-none shrink-0"
                />
                <div>
                  <div className="font-display font-black text-lg text-slate-900 dark:text-white leading-tight">
                    Saad M
                  </div>
                  <div className="text-[11px] font-mono text-[#38BDF8] font-semibold">
                    ECE Engineer · Web Dev
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-500 font-bold mt-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>AVAILABLE FOR HIRE</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between py-1 border-b border-black/[0.05] dark:border-white/[0.05]">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Education</span>
                  <span className="font-bold">B.E. ECE · GEC Bharuch</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-black/[0.05] dark:border-white/[0.05]">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Standard Rate</span>
                  <span className={`font-bold ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>£35 / hour</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-black/[0.05] dark:border-white/[0.05]">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Location</span>
                  <span className="font-bold">Bharuch, India · UK</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-black/[0.05] dark:border-white/[0.05]">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Collaboration</span>
                  <span className="font-bold">Direct 1-on-1</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Delivery</span>
                  <span className="font-bold text-emerald-500">Milestone-Based</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/portfolio')}
                className={`w-full py-2.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                  isDark
                    ? 'bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#060913]'
                    : 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Portfolio &amp; CV</span>
              </button>
            </div>
          </div>
        </div>

        {/* ===================== PERSONAL STORY & CORE VALUES ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-20 border-b border-black/[0.08] dark:border-white/[0.08]">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              category="My Story & Approach"
              title="ENGINEERING MODERN WEBSITES WITHOUT AGENCY FRICTION"
              subtitle="How I combine Electronics & Communication Engineering discipline with full-stack web craft."
              className="mb-6"
            />

            <div className={`space-y-4 text-base sm:text-lg leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
              <p>
                {cms.bioParagraph1 || 'I founded Click N Create to solve a recurring problem across the web industry: traditional legacy agencies often burden clients with layers of account bureaucracy, slow turnaround cycles, and inflated retainers that rarely translate into faster, higher-converting websites.'}
              </p>
              <p>
                {cms.bioParagraph2 || (
                  <>
                    As an independent developer and <strong className={isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}>B.E. Electronics &amp; Communication Engineering</strong> student at Government Engineering College (GEC) Bharuch (2023–2027) with IIT Bombay Spoken Tutorial circuit simulation training (eSim &amp; CircuitJS), I bring systematic engineering precision directly into every website, storefront, and web application I deliver.
                  </>
                )}
              </p>
              <p>
                My standard freelance rate is transparently published at <strong className={`font-bold ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>£35 per hour</strong> for agile tasks and ongoing upgrades, alongside locked fixed-milestone quotes for complete websites, portfolios, online stores, and bespoke applications.
              </p>
            </div>

            {/* Direct Values Bento */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className={`p-5 rounded-2xl border ${
                isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
              }`}>
                <Terminal className={`w-6 h-6 mb-3 ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`} />
                <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>Clean Code Guarantee</h4>
                <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                  Zero fragile templates or bloated plugin stacks. Every project ships with maintainable React, TypeScript, and semantic markup.
                </p>
              </div>

              <div className={`p-5 rounded-2xl border ${
                isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
              }`}>
                <ShieldCheck className="w-6 h-6 text-emerald-500 mb-3" />
                <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>100% Asset Ownership</h4>
                <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                  Your company retains full ownership of source code, domain accounts, cloud hosting, and brand files upon final settlement.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Company Operating Model */}
          <div className="lg:col-span-5 space-y-6">
            <div className={`rounded-3xl border p-8 backdrop-blur-2xl ${
              isDark ? 'border-white/15 bg-[#0C1222]/95 shadow-xl' : 'border-black/10 bg-white shadow-md'
            }`}>
              <span className={`text-xs font-mono uppercase tracking-wider block mb-2 font-semibold ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>
                Working With Saad M
              </span>
              <h3 className={`text-2xl font-bold font-display tracking-tight mb-6 ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                Freelance Engagement Model
              </h3>

              <div className="space-y-4 text-sm font-mono">
                <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Standard Hourly Rate</span>
                  <span className={`text-base font-bold ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>£35 / Hour</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Fixed Milestone Pricing</span>
                  <span className={isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}>Tailored by Scope</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Direct Channels</span>
                  <span className="text-emerald-500 font-semibold">WhatsApp &amp; Email</span>
                </div>

                <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Typical Turnaround</span>
                  <span className={isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}>1 – 3 Weeks</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className={isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}>Project Intake</span>
                  <span className="text-emerald-500 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Available Now
                  </span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className={`w-full py-3.5 px-4 rounded-xl font-display font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    isDark ? 'bg-[#F1F5F9] text-[#060913] hover:bg-[#38BDF8]' : 'bg-[#0F172A] text-white hover:bg-[#2a2b30]'
                  }`}
                >
                  <span>Start a Project With Saad</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick WhatsApp Callout Card */}
            <div className={`p-6 rounded-2xl border flex items-center justify-between gap-4 ${
              isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
            }`}>
              <div>
                <span className={`text-xs font-mono uppercase block ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>Prefer Instant Messaging?</span>
                <span className={`text-sm font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                  Message Saad Directly on WhatsApp
                </span>
              </div>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{SITE_CONFIG.phone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* ===================== TECH STACK & TOOLS ===================== */}
        <div className="py-20 border-b border-black/[0.08] dark:border-white/[0.08]">
          <SectionHeading
            category="Technical Stack"
            title="TOOLS & METHODOLOGY"
            subtitle="The modern, battle-tested technologies our engineers use to build fast, scalable, and responsive digital products."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
            }`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${
                isDark ? 'bg-[#38BDF8]/10 text-[#38BDF8]' : 'bg-[#F3E9DC] text-[#1E40AF]'
              }`}>
                TS
              </div>
              <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                React 19 & TypeScript
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                Type-safe component architecture with predictable state and sub-second browser rendering.
              </p>
            </div>

            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
            }`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${
                isDark ? 'bg-[#94A3B8]/10 text-[#94A3B8]' : 'bg-[#EAE6DF] text-[#475569]'
              }`}>
                CSS
              </div>
              <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                Tailwind CSS
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                Utility-first styling with zero runtime bloat, bespoke design tokens, and instant responsiveness.
              </p>
            </div>

            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
            }`}>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-mono font-bold text-sm">
                FX
              </div>
              <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                Framer Motion & GSAP
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                Fluid spring-physics micro-interactions and scroll choreography respecting accessibility standards.
              </p>
            </div>

            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
            }`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-sm ${
                isDark ? 'bg-[#7DD3FC]/10 text-[#7DD3FC]' : 'bg-[#F3E9DC] text-[#1D4ED8]'
              }`}>
                SEO
              </div>
              <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                On-Page SEO & Schema
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                Structured Schema.org JSON-LD, OpenGraph share previews, and Core Web Vitals speed optimization.
              </p>
            </div>
          </div>
        </div>

        {/* ===================== ECE ENGINEERING FOUNDATIONS & GLOBAL TIMEZONE AVAILABILITY ===================== */}
        <div className="py-20 border-b border-black/[0.08] dark:border-white/[0.08] space-y-16">
          <div className="space-y-6">
            <SectionHeading
              category="Academic & Technical Roots"
              title="ELECTRONICS & COMMUNICATION ENGINEERING FOUNDATION"
              subtitle="B.E. Electronics & Communication Engineering (GEC Bharuch, 2023–2027) & IIT Bombay Spoken Tutorial circuit simulation applied to web software."
              className="mb-4"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {ENGINEERING_COURSEWORK_MODULES.map((mod) => (
                <div
                  key={mod.area}
                  className={`p-6 rounded-2xl border space-y-2.5 ${
                    isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
                  }`}
                >
                  <h4 className={`text-sm font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                    {mod.area}
                  </h4>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                    {mod.relevance}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeading
              category="Working Hours & Overlapping Support"
              title="TIMEZONE COVERAGE & RESPONSE WINDOWS"
              subtitle="Direct 1-on-1 collaboration windows with clients across the United Kingdom, India, Europe, Middle East, and North America."
              className="mb-4"
            />

            <div className={`rounded-2xl border overflow-hidden ${isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'}`}>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[620px]">
                  <thead>
                    <tr className={`border-b text-xs font-mono uppercase tracking-wider ${isDark ? 'border-white/10 bg-white/[0.03] text-slate-300' : 'border-black/10 bg-slate-50 text-slate-700'}`}>
                      <th className="py-3.5 px-5 font-bold">Client Region</th>
                      <th className="py-3.5 px-5 font-bold">Timezone</th>
                      <th className="py-3.5 px-5 font-bold">Live Collaboration Window</th>
                      <th className="py-3.5 px-5 font-bold">Primary Channel</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 dark:divide-white/10 text-xs sm:text-sm">
                    {TIMEZONE_AVAILABILITY.map((tz) => (
                      <tr key={tz.region}>
                        <td className={`py-3.5 px-5 font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>{tz.region}</td>
                        <td className={`py-3.5 px-5 font-mono ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>{tz.timezone}</td>
                        <td className={`py-3.5 px-5 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{tz.overlapWindow}</td>
                        <td className={`py-3.5 px-5 font-mono text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{tz.supportChannel}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* ===================== CTA ===================== */}
        <div className="py-20 text-center max-w-3xl mx-auto space-y-6">
          <span className={`text-xs font-mono tracking-widest uppercase block font-semibold ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>
            Ready to Work Directly With Saad M?
          </span>
          <h2 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight ${
            isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'
          }`}>
            Let's Build Something Fast &amp; Memorable.
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
            Standard rate: £35/hr or tailored fixed-scope milestone quote. Reach out via form, email, LinkedIn, Instagram (@saads.125), or WhatsApp.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              text="Send Project Enquiry"
              size="lg"
              variant="primary"
              onClick={() => onNavigate('/contact')}
            />
            <MagneticButton
              text="Explore My Works"
              size="lg"
              variant="secondary"
              showArrow={false}
              onClick={() => onNavigate('/my-works')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
