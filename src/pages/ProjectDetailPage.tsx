import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Globe,
  Layers,
  LayoutGrid,
  Maximize2,
  MessageSquare,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import {
  MY_WORKS,
  UnifiedProjectDetail,
  findUnifiedProjectBySlug,
  getAllUnifiedProjects,
  resolveProjectSlug,
} from '../data/projects.ts';
import { SITE_CONFIG } from '../data/site.ts';
import { useTheme } from '../context/ThemeContext.tsx';
import { useCustomization } from '../context/CustomizationContext.tsx';
import { SEOHead } from '../components/SEOHead.tsx';

interface ProjectDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug, onNavigate }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { getPageContent } = useCustomization();
  const cmsPortfolio = getPageContent('portfolio');
  const cmsProjects = Array.isArray(cmsPortfolio?.projectsList) ? cmsPortfolio.projectsList : [];

  const project = findUnifiedProjectBySlug(slug, cmsProjects);
  const [selectedPageNum, setSelectedPageNum] = useState<string>('all');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Reset active page filter when switching between projects
  useEffect(() => {
    setSelectedPageNum('all');
    setIsLightboxOpen(false);
  }, [slug]);

  // Support ESC key to close fullscreen lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  if (!project) {
    return (
      <div className="pt-40 pb-24 text-center px-4 max-w-2xl mx-auto">
        <SEOHead
          title="Project Not Found | Saad M · Click N Create"
          description="The requested project dossier could not be located."
          canonicalPath="/my-works"
        />
        <h1 className="text-3xl font-display font-bold mb-4">Project Not Found</h1>
        <p className={isDark ? 'text-slate-400 mb-8' : 'text-slate-600 mb-8'}>
          The project page you requested does not exist or may have moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/my-works')}
            className={`px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isDark
                ? 'bg-[#38BDF8] text-[#040B16] hover:bg-[#7DD3FC]'
                : 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]'
            }`}
          >
            Back to My Works
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/portfolio')}
            className={`px-6 py-3 rounded-xl border text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              isDark
                ? 'border-white/15 bg-[#0C1222] text-slate-100 hover:bg-white/10'
                : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
            }`}
          >
            Open Portfolio
          </button>
        </div>
      </div>
    );
  }

  // Build clean navigation list for switcher + prev/next navigation
  const allProjects = getAllUnifiedProjects();
  const visibleSwitcherProjects =
    project.sourceType === 'built-work'
      ? allProjects.filter((p) => p.sourceType === 'built-work')
      : [
          ...allProjects.filter((p) => p.sourceType === 'built-work'),
          ...cmsProjects
            .filter((c: any) => c.id !== 'proj-meridian' && c.id !== 'proj_meridian')
            .map((c: any): UnifiedProjectDetail | undefined =>
              findUnifiedProjectBySlug(resolveProjectSlug(c.id), cmsProjects)
            )
            .filter((item: UnifiedProjectDetail | undefined): item is UnifiedProjectDetail =>
              Boolean(item)
            ),
        ];

  // Deduplicate switcher items by slug
  const uniqueSwitcher = visibleSwitcherProjects.filter(
    (item, index, arr) => arr.findIndex((x) => x.slug === item.slug) === index
  );
  const currentIdx = uniqueSwitcher.findIndex((p) => p.slug === project.slug);
  const prevProject =
    uniqueSwitcher.length > 1
      ? uniqueSwitcher[(currentIdx - 1 + uniqueSwitcher.length) % uniqueSwitcher.length]
      : MY_WORKS[0];
  const nextProject =
    uniqueSwitcher.length > 1
      ? uniqueSwitcher[(currentIdx + 1) % uniqueSwitcher.length]
      : MY_WORKS[0];

  const visiblePages =
    selectedPageNum === 'all'
      ? project.pagesBreakdown
      : project.pagesBreakdown.filter((pg) => pg.pageNumber === selectedPageNum);

  const hasValidLiveUrl =
    Boolean(project.liveUrl) && !project.liveUrl!.includes('example.com');

  return (
    <div className="pt-28 pb-24 md:pt-36 relative overflow-x-clip w-full max-w-full">
      <SEOHead
        title={`${project.title} | Project Dossier — Saad M · Click N Create`}
        description={project.briefDescription}
        canonicalPath={`/projects/${project.slug}`}
        keywords={[
          project.shortTitle.toLowerCase(),
          project.category.toLowerCase(),
          'Saad M portfolio project',
          'Click N Create case study',
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ===================== TOP UTILITY & PROJECT SWITCHER BAR ===================== */}
        <div
          className={`flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-10 border-b ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          <div className="flex items-center gap-4 self-start lg:self-auto">
            <button
              type="button"
              onClick={() =>
                onNavigate(project.sourceType === 'built-work' ? '/my-works' : '/portfolio')
              }
              className={`inline-flex items-center gap-2 text-xs font-medium transition-colors cursor-pointer group whitespace-nowrap shrink-0 ${
                isDark ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <ArrowLeft
                className={`w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform ${
                  isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                }`}
              />
              <span>
                {project.sourceType === 'built-work' ? 'All My Works' : 'Back to Portfolio'}
              </span>
            </button>

            <span aria-hidden="true" className={isDark ? 'text-slate-700' : 'text-slate-300'}>
              ·
            </span>

            <button
              type="button"
              onClick={() =>
                onNavigate(project.sourceType === 'built-work' ? '/portfolio' : '/my-works')
              }
              className={`text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isDark ? 'text-slate-400 hover:text-[#38BDF8]' : 'text-slate-500 hover:text-[#1D4ED8]'
              }`}
            >
              {project.sourceType === 'built-work' ? 'Portfolio & CV' : 'My Works'}
            </button>
          </div>

          <nav
            aria-label="Switch Project"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 -mx-1 px-1"
          >
            {uniqueSwitcher.map((item, idx) => {
              const isCurrent = item.slug === project.slug;
              const num = String(idx + 1).padStart(2, '0');
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigate(`/projects/${item.slug}`)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? isDark
                        ? 'bg-[#38BDF8] text-[#040B16] font-semibold'
                        : 'bg-[#1D4ED8] text-white font-semibold'
                      : isDark
                      ? 'text-slate-300 hover:bg-white/8 hover:text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`}
                >
                  <span className="font-mono tabular-nums opacity-75 mr-1.5">{num}.</span>
                  {item.shortTitle}
                </button>
              );
            })}
          </nav>
        </div>

        {/* ===================== 1. EDITORIAL HERO SPLIT ===================== */}
        <header
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pb-14 md:pb-16 border-b ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
              <span
                className={`font-mono font-bold tabular-nums ${
                  isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                }`}
              >
                Project {project.number}
              </span>
              <span aria-hidden="true" className={isDark ? 'text-slate-600' : 'text-slate-300'}>
                ·
              </span>
              <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                {project.category}
              </span>
              <span aria-hidden="true" className={isDark ? 'text-slate-600' : 'text-slate-300'}>
                ·
              </span>
              <span className={`font-mono tabular-nums ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {project.year}
              </span>
            </div>

            <div className="space-y-3">
              <h1
                className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight leading-[1.08] text-balance ${
                  isDark ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
                }`}
              >
                {project.title}
              </h1>

              <p
                className={`text-sm sm:text-base font-mono font-medium ${
                  isDark ? 'text-[#7DD3FC]' : 'text-[#1D4ED8]'
                }`}
              >
                {project.clientRole}
              </p>
            </div>

            <p
              className={`text-[15px] sm:text-base leading-[1.75] max-w-2xl ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              {project.summary}
            </p>

            {/* Primary Actions */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {hasValidLiveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`px-6 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
                    isDark
                      ? 'bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#040B16]'
                      : 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                  }`}
                >
                  <Globe className="w-4 h-4" />
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {project.frontImage && (
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className={`px-5 py-3 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isDark
                      ? 'border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-slate-100'
                      : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-900'
                  }`}
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>Inspect Full Front Design</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className={`px-5 py-3 rounded-xl text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  hasValidLiveUrl
                    ? isDark
                      ? 'border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-slate-100'
                      : 'border border-slate-300 bg-white hover:bg-slate-50 text-slate-900'
                    : isDark
                    ? 'bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#040B16]'
                    : 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                }`}
              >
                <span>Build Something Similar</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: High-Res Front Design Visual or Architectural Specimen */}
          <div className="lg:col-span-6 flex flex-col">
            {project.frontImage ? (
              <div
                className={`rounded-2xl overflow-hidden border h-full flex flex-col shadow-2xl ${
                  isDark
                    ? 'border-white/10 bg-[#070B14]'
                    : 'border-slate-200 bg-slate-950'
                }`}
              >
                <div
                  className={`flex items-center justify-between px-4 py-2.5 border-b text-[11px] font-mono ${
                    isDark
                      ? 'bg-[#0A0F1D] border-white/10 text-slate-400'
                      : 'bg-slate-100 border-slate-200 text-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90 shrink-0" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90 shrink-0" />
                    <span className="ml-2 truncate">
                      {hasValidLiveUrl
                        ? project.liveUrl!.replace(/^https?:\/\//, '')
                        : `${project.clientName} · Front Page Preview`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      isDark ? 'text-[#38BDF8] hover:text-white' : 'text-[#1D4ED8] hover:text-slate-950'
                    }`}
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Expand</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="relative flex-1 w-full overflow-hidden group cursor-zoom-in text-left bg-slate-950"
                >
                  <img
                    src={project.frontImage}
                    alt={project.imageAlt || `${project.title} front page screenshot`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500 min-h-[260px] sm:min-h-[340px]"
                  />
                </button>
              </div>
            ) : (
              <div
                className={`rounded-2xl border p-8 sm:p-10 h-full flex flex-col justify-between space-y-8 ${
                  isDark
                    ? 'bg-[#0C1222]/90 border-white/10'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="space-y-2">
                  <span
                    className={`font-mono text-xs font-bold uppercase tracking-widest ${
                      isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                    }`}
                  >
                    Architectural Blueprint · {project.year}
                  </span>
                  <h2
                    className={`text-2xl sm:text-3xl font-display font-extrabold tracking-tight ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {project.clientName}
                  </h2>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {project.themeStyle}
                  </p>
                </div>

                <div className="space-y-3">
                  <p
                    className={`text-xs font-mono uppercase tracking-wider ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    Pages Engineered ({project.pagesBreakdown.length})
                  </p>
                  <div className="space-y-2">
                    {project.pagesBreakdown.map((pg) => (
                      <div
                        key={pg.pageNumber}
                        className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-xs ${
                          isDark
                            ? 'bg-[#070B14]/80 border-white/10 text-slate-200'
                            : 'bg-white border-slate-200 text-slate-800'
                        }`}
                      >
                        <span className="font-semibold truncate">
                          <span className="font-mono opacity-60 mr-2">{pg.pageNumber}.</span>
                          {pg.pageName}
                        </span>
                        <span className="font-mono text-[11px] opacity-70 shrink-0">
                          {pg.routeLabel}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* ===================== 2. FULL-WIDTH KEY METRICS ROW ===================== */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-b ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          {project.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {metric.label}
              </p>
              <p
                className={`text-lg sm:text-xl font-extrabold font-display tabular-nums tracking-tight ${
                  isDark ? 'text-white' : 'text-slate-950'
                }`}
              >
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* ===================== 3. EXECUTIVE OVERVIEW ===================== */}
        <section
          className={`py-14 md:py-16 border-b ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-2">
              <p
                className={`text-xs font-semibold tracking-wide ${
                  isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                }`}
              >
                Project Overview
              </p>
              <h2
                className={`text-2xl sm:text-3xl font-extrabold font-display tracking-tight leading-tight ${
                  isDark ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
                }`}
              >
                Vision, Scope &amp; Craft
              </h2>
              <p className={`text-xs font-mono pt-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Client: {project.clientName} · {project.themeStyle}
              </p>
            </div>

            <div className="lg:col-span-8 space-y-5 max-w-3xl">
              <p
                className={`text-[15px] sm:text-base leading-[1.78] ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {project.overview}
              </p>

              <div className="pt-2">
                <p
                  className={`text-xs font-medium mb-2 ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  Core Stack &amp; Capabilities
                </p>
                <p
                  className={`text-sm font-medium leading-relaxed ${
                    isDark ? 'text-slate-200' : 'text-slate-800'
                  }`}
                >
                  {project.techStack.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 4. PAGE-WISE SEPARATE BREAKDOWN ===================== */}
        <section
          id="page-wise-breakdown"
          className={`py-16 md:py-20 border-b ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl space-y-2.5">
              <div
                className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wide ${
                  isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Page-by-Page Architecture &amp; Data</span>
              </div>
              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold font-display tracking-tight ${
                  isDark ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
                }`}
              >
                Complete Page-Wise Breakdown ({project.pagesBreakdown.length} Pages)
              </h2>
              <p
                className={`text-sm sm:text-base leading-relaxed ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                Every page and module inside {project.shortTitle} documented separately—inspect all pages together or select any individual page below.
              </p>
            </div>
          </div>

          {/* Interactive Page Selector Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 -mx-1 px-1">
            <button
              type="button"
              onClick={() => setSelectedPageNum('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedPageNum === 'all'
                  ? isDark
                    ? 'bg-[#38BDF8] text-[#040B16]'
                    : 'bg-[#1D4ED8] text-white'
                  : isDark
                  ? 'bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white'
                  : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
              }`}
            >
              All {project.pagesBreakdown.length} Pages
            </button>

            {project.pagesBreakdown.map((pg) => {
              const isSelected = selectedPageNum === pg.pageNumber;
              return (
                <button
                  key={pg.pageNumber}
                  type="button"
                  onClick={() => setSelectedPageNum(pg.pageNumber)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? isDark
                        ? 'bg-[#38BDF8] text-[#040B16]'
                        : 'bg-[#1D4ED8] text-white'
                      : isDark
                      ? 'bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <span className="font-mono tabular-nums opacity-75 mr-1.5">
                    Page {pg.pageNumber} ·
                  </span>
                  {pg.pageName.split('—')[0].trim()}
                </button>
              );
            })}
          </div>

          {/* Separated Page-by-Page Cards */}
          <div className="space-y-6">
            {visiblePages.map((pg) => (
              <article
                key={pg.pageNumber}
                className={`rounded-2xl border p-6 sm:p-8 transition-colors ${
                  isDark
                    ? 'bg-[#0C1222]/85 border-white/10 hover:border-[#38BDF8]/30'
                    : 'bg-white border-slate-200 hover:border-[#1D4ED8]/30'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                  {/* Left: Page Identity & Outcome */}
                  <div className="lg:col-span-4 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span
                        className={`font-bold tabular-nums ${
                          isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                        }`}
                      >
                        PAGE {pg.pageNumber}
                      </span>
                      <span aria-hidden="true" className={isDark ? 'text-slate-600' : 'text-slate-300'}>
                        ·
                      </span>
                      <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
                        {pg.routeLabel}
                      </span>
                    </div>

                    <h3
                      className={`text-xl sm:text-2xl font-display font-bold tracking-tight leading-snug ${
                        isDark ? 'text-white' : 'text-slate-950'
                      }`}
                    >
                      {pg.pageName}
                    </h3>

                    <p
                      className={`text-sm leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {pg.summary}
                    </p>

                    <div
                      className={`pt-4 border-t space-y-1.5 ${
                        isDark ? 'border-white/10' : 'border-slate-200'
                      }`}
                    >
                      <span
                        className={`text-[11px] font-mono font-bold uppercase tracking-wider block ${
                          isDark ? 'text-emerald-400' : 'text-emerald-700'
                        }`}
                      >
                        User Outcome
                      </span>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isDark ? 'text-slate-300' : 'text-slate-700'
                        }`}
                      >
                        {pg.userOutcome}
                      </p>
                    </div>
                  </div>

                  {/* Right: Complete Data, Features & Interactive Elements on This Page */}
                  <div className="lg:col-span-8 space-y-6">
                    <div className="space-y-3">
                      <h4
                        className={`text-xs font-mono font-bold uppercase tracking-widest ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        Data, Content &amp; Functionality on This Page
                      </h4>
                      <ul className="space-y-2.5">
                        {pg.dataAndFeatures.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed ${
                              isDark ? 'text-slate-200' : 'text-slate-700'
                            }`}
                          >
                            <CheckCircle2
                              className={`w-4 h-4 shrink-0 mt-1 ${
                                isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`pt-5 border-t space-y-2.5 ${
                        isDark ? 'border-white/10' : 'border-slate-200'
                      }`}
                    >
                      <h4
                        className={`text-xs font-mono font-bold uppercase tracking-widest ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        Interactive Capabilities
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {pg.interactiveElements.map((el) => (
                          <div
                            key={el}
                            className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm ${
                              isDark
                                ? 'bg-[#070B14]/70 border-white/10 text-slate-300'
                                : 'bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                          >
                            {el}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ===================== 5. KEY FEATURES & CRAFT ===================== */}
        <section
          className={`py-16 md:py-20 border-b ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          <div className="max-w-2xl mb-10 space-y-2">
            <div
              className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wide ${
                isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Engineering Highlights</span>
            </div>
            <h2
              className={`text-2xl sm:text-3xl font-extrabold font-display tracking-tight ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
              }`}
            >
              Key Features &amp; Craft
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.keyFeaturesCraft.map((feat, idx) => (
              <div
                key={feat.title}
                className={`p-6 rounded-2xl border space-y-2.5 ${
                  isDark
                    ? 'bg-[#0C1222]/80 border-white/10'
                    : 'bg-white border-slate-200'
                }`}
              >
                <span
                  className={`font-mono text-xs font-bold tabular-nums block ${
                    isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <h3
                  className={`text-base sm:text-lg font-display font-bold leading-snug ${
                    isDark ? 'text-white' : 'text-slate-950'
                  }`}
                >
                  {feat.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {feat.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== 6. DESIGN SYSTEM, ARCHITECTURE & DELIVERABLES ===================== */}
        <section
          className={`py-16 md:py-20 border-b ${
            isDark ? 'border-white/10' : 'border-slate-200'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Design System */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-1.5">
                <div
                  className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wide ${
                    isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                  }`}
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>Visual Language</span>
                </div>
                <h2
                  className={`text-2xl font-extrabold font-display tracking-tight ${
                    isDark ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
                  }`}
                >
                  Design System &amp; Theme Specs
                </h2>
              </div>

              <dl className="space-y-4">
                {[
                  { label: 'Color Palette', value: project.designSystem.palette },
                  { label: 'Typography', value: project.designSystem.typography },
                  { label: 'Theme Modes', value: project.designSystem.themeModes },
                  { label: 'Responsiveness', value: project.designSystem.responsiveness },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    className={`p-4 rounded-xl border ${
                      isDark
                        ? 'bg-[#0C1222]/75 border-white/10'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <dt
                      className={`text-xs font-mono font-bold uppercase tracking-wider mb-1 ${
                        isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                      }`}
                    >
                      {spec.label}
                    </dt>
                    <dd
                      className={`text-sm leading-relaxed ${
                        isDark ? 'text-slate-300' : 'text-slate-700'
                      }`}
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Technical Architecture & Deliverables */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div
                    className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wide ${
                      isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                    }`}
                  >
                    <Code2 className="w-3.5 h-3.5" />
                    <span>Engineering Notes</span>
                  </div>
                  <h2
                    className={`text-2xl font-extrabold font-display tracking-tight ${
                      isDark ? 'text-[#F8FAFC]' : 'text-[#0F172A]'
                    }`}
                  >
                    Technical Architecture
                  </h2>
                </div>

                <ul className="space-y-3">
                  {project.architectureNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed">
                      <span
                        className={`font-mono text-xs font-bold tabular-nums mt-0.5 shrink-0 ${
                          isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className={isDark ? 'text-slate-300' : 'text-slate-700'}>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`pt-6 border-t space-y-4 ${
                  isDark ? 'border-white/10' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Layers
                    className={`w-4 h-4 ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}
                  />
                  <h3
                    className={`text-lg font-display font-bold ${
                      isDark ? 'text-white' : 'text-slate-950'
                    }`}
                  >
                    Complete Project Deliverables
                  </h3>
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.deliverables.map((del) => (
                    <li
                      key={del}
                      className={`p-3.5 rounded-xl border flex items-start gap-2.5 text-xs sm:text-sm ${
                        isDark
                          ? 'bg-[#0C1222]/75 border-white/10 text-slate-200'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isDark ? 'text-emerald-400' : 'text-emerald-600'
                        }`}
                      />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== 7. CLOSING CTA & PREV/NEXT PROJECT NAVIGATION ===================== */}
        <section className="pt-16">
          <div
            className={`rounded-2xl border p-8 sm:p-12 text-center space-y-5 ${
              isDark
                ? 'bg-[#0C1222]/90 border-[#38BDF8]/20'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <h2
              className={`text-2xl sm:text-4xl font-display font-extrabold tracking-tight ${
                isDark ? 'text-white' : 'text-slate-950'
              }`}
            >
              Want a Custom Website Engineered to This Standard?
            </h2>
            <p
              className={`text-sm sm:text-base max-w-2xl mx-auto leading-relaxed ${
                isDark ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              Work directly with Saad M at Click N Create—transparent £35/hr rate or fixed milestone scope with complete code ownership.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className={`px-6 py-3.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#040B16]'
                    : 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                }`}
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-6 py-3.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
                  isDark
                    ? 'border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-slate-100'
                    : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-900'
                }`}
              >
                <MessageSquare className="w-4 h-4 text-emerald-500" />
                <span>WhatsApp Saad</span>
              </a>
            </div>
          </div>

          {/* Previous / Next Project Bar */}
          {uniqueSwitcher.length > 1 && (
            <div
              className={`mt-12 pt-8 border-t flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 ${
                isDark ? 'border-white/10' : 'border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => onNavigate(`/projects/${prevProject.slug}`)}
                className={`group p-4 rounded-xl border text-left transition-colors cursor-pointer flex items-center gap-3 ${
                  isDark
                    ? 'border-white/10 bg-[#0C1222]/70 hover:border-[#38BDF8]/35'
                    : 'border-slate-200 bg-white hover:border-[#1D4ED8]/35'
                }`}
              >
                <ArrowLeft
                  className={`w-4 h-4 shrink-0 group-hover:-translate-x-0.5 transition-transform ${
                    isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                  }`}
                />
                <div>
                  <span className={`text-[11px] block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Previous Project
                  </span>
                  <span className={`text-sm font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {prevProject.shortTitle}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onNavigate(`/projects/${nextProject.slug}`)}
                className={`group p-4 rounded-xl border text-right transition-colors cursor-pointer flex items-center justify-end gap-3 ${
                  isDark
                    ? 'border-white/10 bg-[#0C1222]/70 hover:border-[#38BDF8]/35'
                    : 'border-slate-200 bg-white hover:border-[#1D4ED8]/35'
                }`}
              >
                <div>
                  <span className={`text-[11px] block ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    Next Project
                  </span>
                  <span className={`text-sm font-bold font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {nextProject.shortTitle}
                  </span>
                </div>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform ${
                    isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'
                  }`}
                />
              </button>
            </div>
          )}
        </section>
      </div>

      {/* ===================== FULLSCREEN SCREENSHOT LIGHTBOX ===================== */}
      <AnimatePresence>
        {isLightboxOpen && project.frontImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl rounded-2xl bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-white/15 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 dark:border-white/10">
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white truncate">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                    {project.clientRole} · {project.year}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {hasValidLiveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#38BDF8] text-[#040B16] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#7DD3FC] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Visit Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(false)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close fullscreen preview"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="max-h-[78vh] overflow-y-auto bg-slate-950">
                <img
                  src={project.frontImage}
                  alt={project.imageAlt || `${project.title} front page screenshot`}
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
