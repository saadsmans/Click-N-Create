import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Maximize2,
  X,
  Layers,
  Sparkles,
  Code2,
  Globe,
  FileText,
  ExternalLink,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead.tsx';
import { MY_WORKS, BuiltWorkItem } from '../data/projects.ts';
import { WORK_ARCHITECTURAL_STANDARDS } from '../data/websiteContent.ts';

interface MyWorksPageProps {
  onNavigate: (path: string) => void;
}

export const MyWorksPage: React.FC<MyWorksPageProps> = ({ onNavigate }) => {
  const [zoomedWork, setZoomedWork] = useState<BuiltWorkItem | null>(null);

  return (
    <div className="min-h-screen pt-24 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <SEOHead
        title="My Works | Live Platforms & Websites Built by Saad M — Click N Create"
        description="Explore flagship web platforms and client websites designed and engineered by Saad M at Click N Create. Open any project for its full page-by-page breakdown and technical specifications."
        canonicalPath="/my-works"
      />

      {/* Page Hero */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="max-w-4xl space-y-5 mb-14"
      >
        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Selected Live Builds · Designed &amp; Built by Saad M</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black uppercase tracking-tight text-slate-900 dark:text-white leading-[1.06]">
          MY <span className="text-cyber-gradient">WORKS</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          Browse brief summaries and real front-page previews of the platforms and websites I have built. Open any project’s dedicated page to inspect its complete page-by-page breakdown, features, and architecture.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 dark:bg-[#00F0FF] text-white dark:text-slate-950 font-mono text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all shadow-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Commission Your Website</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/portfolio')}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold uppercase tracking-wider hover:border-cyan-500 transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>View Saad’s Portfolio &amp; CV</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>

      {/* Brief Project Cards Linking to Dedicated Project Pages */}
      <div className="space-y-10 mb-20">
        {MY_WORKS.map((work, index) => (
          <motion.article
            key={work.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="rounded-3xl overflow-hidden bg-white dark:bg-[#0A0F1D]/90 border border-slate-200 dark:border-white/10 shadow-2xl hover:border-cyan-500/40 transition-colors"
          >
            {/* Top Meta Ribbon */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 bg-slate-50 dark:bg-[#070B14] border-b border-slate-200 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                <span className="font-bold text-cyan-700 dark:text-[#00F0FF] tabular-nums">
                  PROJECT {work.number}
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                <span className="uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  {work.category}
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                  {work.pagesBreakdown.length} Pages Documented
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {work.liveUrl && (
                  <a
                    href={work.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-mono font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 shadow-sm"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setZoomedWork(work)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-mono font-bold text-slate-700 dark:text-slate-200 hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-[#00F0FF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Preview</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Front Design Screenshot Column */}
              <div className="lg:col-span-6 bg-slate-950 relative group border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => onNavigate(`/projects/${work.slug}`)}
                  className="w-full h-full block text-left cursor-pointer overflow-hidden"
                  aria-label={`Open full project page for ${work.title}`}
                >
                  <img
                    src={work.frontImage}
                    alt={work.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500 min-h-[250px] sm:min-h-[320px]"
                  />
                </button>
              </div>

              {/* Brief Summary & Dedicated Page CTA Column */}
              <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/projects/${work.slug}`)}
                      className="text-left group cursor-pointer"
                    >
                      <h2 className="text-2xl sm:text-3xl font-display font-black text-slate-900 dark:text-white tracking-tight group-hover:text-cyan-700 dark:group-hover:text-[#00F0FF] transition-colors">
                        {work.title}
                      </h2>
                    </button>
                    <p className="text-xs font-mono text-cyan-700 dark:text-[#00F0FF] mt-1">
                      {work.clientRole}
                    </p>
                  </div>

                  {/* Brief 1–2 Sentence Description */}
                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {work.briefDescription}
                  </p>

                  {/* Compact Key Metrics Strip */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {work.metrics.slice(0, 3).map((m) => (
                      <div
                        key={m.label}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10"
                      >
                        <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {m.label}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums truncate">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Primary CTA Row: Full Project Page + Visit Live Site buttons side by side */}
                <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-white/10">
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 leading-relaxed">
                    {work.techStack.slice(0, 5).join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/projects/${work.slug}`)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-[#00F0FF] text-white dark:text-slate-950 font-mono text-xs font-extrabold uppercase tracking-wider hover:opacity-90 transition-all cursor-pointer whitespace-nowrap shrink-0 shadow-md"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Full Project Page &amp; Data</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    {work.liveUrl && (
                      <a
                        href={work.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs font-extrabold uppercase tracking-wider transition-all whitespace-nowrap shrink-0 shadow-md"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>Visit Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Architectural Craft Standards */}
      <section className="rounded-3xl p-6 sm:p-10 bg-slate-50 dark:bg-[#0A0F1D]/70 border border-slate-200 dark:border-white/10 mb-16">
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF] mb-2">
            <Code2 className="w-4 h-4" />
            <span>How Every Build Is Engineered</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-black uppercase text-slate-900 dark:text-white">
            CRAFT STANDARDS BEHIND MY WORKS
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {WORK_ARCHITECTURAL_STANDARDS.map((std) => (
            <div
              key={std.number}
              className="p-5 rounded-2xl bg-white dark:bg-[#070B14] border border-slate-200 dark:border-white/10 space-y-2.5"
            >
              <span className="text-xs font-mono font-black text-cyan-600 dark:text-[#00F0FF]">
                {std.number}
              </span>
              <h3 className="text-base font-display font-bold text-slate-900 dark:text-white">
                {std.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {std.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-slate-900 via-[#0B1224] to-slate-950 border border-cyan-500/30 text-center space-y-5">
        <h2 className="text-2xl sm:text-4xl font-display font-black uppercase text-white">
          WANT A CUSTOM WEBSITE BUILT BY <span className="text-[#00F0FF]">SAAD M</span>?
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Whether you need a flagship interactive web application, an editorial showcase, or a complete online store, let’s map out your build at a transparent £35/hr or fixed milestone rate.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('/estimator')}
            className="px-6 py-3.5 rounded-xl bg-[#00F0FF] text-slate-950 font-mono text-xs font-bold uppercase tracking-wider hover:bg-cyan-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Estimate Your Project
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="px-6 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Contact Saad Directly
          </button>
        </div>
      </div>

      {/* Fullscreen Screenshot Lightbox */}
      <AnimatePresence>
        {zoomedWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedWork(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl rounded-3xl bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-white/15 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-white/10">
                <div className="min-w-0">
                  <h3 className="font-display font-black text-lg text-slate-900 dark:text-white truncate">
                    {zoomedWork.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                    {zoomedWork.clientRole}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const target = `/projects/${zoomedWork.slug}`;
                      setZoomedWork(null);
                      onNavigate(target);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-[#00F0FF] text-white dark:text-slate-950 font-mono text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>Open Project Page</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomedWork(null)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close preview"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="max-h-[75vh] overflow-y-auto bg-slate-950">
                <img
                  src={zoomedWork.frontImage}
                  alt={zoomedWork.imageAlt}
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
