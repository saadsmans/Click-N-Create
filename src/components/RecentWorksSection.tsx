import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ExternalLink,
  Maximize2,
  X,
  Layers,
  Sparkles,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import { MY_WORKS, BuiltWorkItem } from '../data/projects.ts';

interface RecentWorksSectionProps {
  onNavigate: (path: string) => void;
}

export const RecentWorksSection: React.FC<RecentWorksSectionProps> = ({ onNavigate }) => {
  const [previewWork, setPreviewWork] = useState<BuiltWorkItem | null>(null);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Header Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Recent Live Builds · Engineered By Saad M</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black uppercase tracking-tight text-slate-900 dark:text-white leading-tight">
            MY RECENT <span className="text-cyber-gradient">WORKS</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Real web platforms and client websites designed and built by Saad M. Select any project to explore its full page-by-page breakdown and technical architecture.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/my-works')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-mono text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all shadow-lg cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Explore My Works</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/portfolio')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-white/5 border border-slate-300 dark:border-white/15 text-slate-800 dark:text-slate-200 font-mono text-xs font-bold uppercase tracking-wider hover:border-cyan-500 transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Full Portfolio &amp; CV</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Featured Websites Landscape Stack */}
      <div className="space-y-8">
        {MY_WORKS.map((work, idx) => (
          <motion.article
            key={work.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="group rounded-3xl overflow-hidden bg-white dark:bg-[#0A0F1D]/90 border border-slate-200 dark:border-white/10 shadow-xl hover:border-cyan-500/50 transition-all grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Browser Top Chrome + Front Design Screenshot */}
            <div className="relative bg-slate-900/95 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-white/10 overflow-hidden flex flex-col lg:col-span-7">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-100 dark:bg-[#070B14] border-b border-slate-200 dark:border-white/10">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90 shrink-0" />
                  <span className="ml-2 text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                    WORK #{work.number} · {work.pagesBreakdown.length} Pages
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  {work.liveUrl && (
                    <a
                      href={work.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <Globe className="w-3 h-3" />
                      <span>Live</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewWork(work)}
                    aria-label={`Inspect full front design of ${work.clientName}`}
                    className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-700 dark:text-[#00F0FF] hover:underline cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Zoom</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate(`/projects/${work.slug}`)}
                className="block w-full overflow-hidden relative text-left cursor-pointer flex-1 aspect-[16/10] lg:aspect-auto lg:min-h-[340px]"
              >
                <img
                  src={work.frontImage}
                  alt={work.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </button>
            </div>

            {/* Card Body — Brief Description + Dedicated Project Page & Live Site CTAs */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="font-bold uppercase tracking-widest text-cyan-700 dark:text-[#00F0FF]">
                    {work.category}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 tabular-nums">
                    {work.year}
                  </span>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/projects/${work.slug}`)}
                    className="text-left cursor-pointer"
                  >
                    <h3 className="text-xl sm:text-2xl font-display font-black text-slate-900 dark:text-white tracking-tight hover:text-cyan-700 dark:hover:text-[#00F0FF] transition-colors">
                      {work.title}
                    </h3>
                  </button>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                    {work.clientRole}
                  </p>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {work.briefDescription}
                </p>

                {/* Metrics Strip */}
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {work.metrics.slice(0, 3).map((metric) => (
                    <div
                      key={metric.label}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/10"
                    >
                      <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {metric.label}
                      </div>
                      <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums truncate">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/projects/${work.slug}`)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-[#00F0FF] text-white dark:text-slate-950 font-mono text-xs font-extrabold uppercase tracking-wider hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Layers className="w-3.5 h-3.5" />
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
          </motion.article>
        ))}
      </div>

      {/* Lightbox Modal for Full Screenshot Inspection */}
      <AnimatePresence>
        {previewWork && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewWork(null)}
            className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl rounded-3xl bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-white/15 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-white/10">
                <div className="min-w-0">
                  <h4 className="font-display font-black text-base sm:text-lg text-slate-900 dark:text-white truncate">
                    {previewWork.title}
                  </h4>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate">
                    {previewWork.clientRole}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {previewWork.liveUrl && (
                    <a
                      href={previewWork.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider hover:bg-sky-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Open Live</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setPreviewWork(null)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                    aria-label="Close preview"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="max-h-[70vh] overflow-y-auto bg-slate-950">
                <img
                  src={previewWork.frontImage}
                  alt={previewWork.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
              <div className="p-5 flex flex-wrap items-center justify-between gap-4 bg-slate-50 dark:bg-[#070B14] border-t border-slate-200 dark:border-white/10">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  Designed &amp; Engineered by Saad M
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const target = `/projects/${previewWork.slug}`;
                    setPreviewWork(null);
                    onNavigate(target);
                  }}
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-mono text-xs font-bold uppercase tracking-wider hover:bg-cyan-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Open Full Project Page
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
