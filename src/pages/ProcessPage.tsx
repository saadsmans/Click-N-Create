import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Sparkles, Clock, ShieldCheck, Terminal } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading.tsx';
import { MagneticButton } from '../components/MagneticButton.tsx';
import { PROCESS_STAGES } from '../data/site.ts';
import { WEEKLY_CADENCE, CLIENT_LAUNCH_CHECKLIST } from '../data/websiteContent.ts';
import { useTheme } from '../context/ThemeContext.tsx';
import { useCustomization } from '../context/CustomizationContext.tsx';
import { SEOHead } from '../components/SEOHead.tsx';

interface ProcessPageProps {
  onNavigate: (path: string) => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({ onNavigate }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const { getPageContent } = useCustomization();
  const cms = getPageContent('process') || {};

  return (
    <div className="pt-28 pb-20 md:pt-36 relative overflow-x-clip w-full max-w-full">
      <SEOHead
        title="Development Process & Milestones | Saad M · Click N Create"
        description="Discover Saad M's 5-stage web engineering methodology at Click N Create: Discovery & Scope, Wireframes & UI, Agile Development, QA Testing, and Final Launch."
        canonicalPath="/process"
        keywords={[
          'freelance web development process',
          'Saad M workflow',
          'agile development milestones',
          'Click N Create process',
          'website delivery stages'
        ]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ===================== HERO SECTION ===================== */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-mono uppercase tracking-wider mb-4 ${
            isDark
              ? 'border-[#38BDF8]/30 bg-[#0C1222]/90 text-[#38BDF8]'
              : 'border-[#1D4ED8]/30 bg-[#F3E9DC]/75 text-[#1E40AF] shadow-2xs font-semibold'
          }`}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>{cms.badgeText || 'End-to-End Methodology'}</span>
          </div>

          <h1 className={`text-4xl sm:text-6xl md:text-7xl font-black font-display tracking-tight leading-[1.05] ${
            isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'
          }`}>
            {cms.heroTitle || 'HOW WE'} <span className="text-luxury-gradient">{cms.heroHighlight || 'COLLABORATE'}</span>
          </h1>

          <p className={`mt-5 text-base sm:text-xl leading-relaxed ${
            isDark ? 'text-[#94A3B8]' : 'text-[#475569]'
          }`}>
            {cms.heroSubtitle || 'A structured 5-stage blueprint engineered to eliminate guesswork, keep you directly involved at every milestone, and deliver production-grade code on time and within budget.'}
          </p>
        </div>

        {/* ===================== PROCESS STAGES DETAILED ===================== */}
        <div className="space-y-12 md:space-y-16 mb-20">
          {PROCESS_STAGES.map((stage, idx) => (
            <motion.div
              key={stage.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className={`p-8 sm:p-10 rounded-3xl border transition-all duration-300 backdrop-blur-xl ${
                isDark
                  ? 'border-white/10 bg-[#0C1222]/90 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] hover:border-[#38BDF8]/35'
                  : 'border-black/10 bg-white shadow-md hover:border-[#1D4ED8]/40'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left: Step indicator */}
                <div className="lg:col-span-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className={`text-3xl sm:text-4xl font-black font-display ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>
                      {stage.number}
                    </span>
                    <span className={`text-xs font-mono uppercase tracking-widest ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                      Stage {stage.number}
                    </span>
                  </div>

                  <h3 className={`text-2xl font-bold font-display tracking-tight ${
                    isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'
                  }`}>
                    {stage.stage}
                  </h3>

                  <div className={`flex items-center gap-2 text-xs font-mono pt-1 ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                    <Clock className={`w-3.5 h-3.5 ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`} />
                    <span>Typical Duration: {stage.durationEstimate}</span>
                  </div>
                </div>

                {/* Right: Description & Deliverables */}
                <div className="lg:col-span-8 space-y-5">
                  <h4 className={`text-lg font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                    {stage.title}
                  </h4>

                  <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                    {stage.description}
                  </p>

                  <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.06]">
                    <span className={`text-xs font-mono uppercase tracking-wider block mb-3 font-semibold ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                      Milestone Deliverables:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {stage.deliverables.map((item, dIdx) => (
                        <div
                          key={dIdx}
                          className={`flex items-start gap-2 text-xs sm:text-sm p-2.5 rounded-xl border ${
                            isDark ? 'border-white/10 bg-[#1A1D25] text-[#F1F5F9]/85' : 'border-black/10 bg-[#F3F6FA] text-[#475569]'
                          }`}
                        >
                          <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ===================== GUARANTEES & STANDARDS ===================== */}
        <div className="py-16 border-y border-black/[0.08] dark:border-white/[0.08] mb-20">
          <SectionHeading
            category="Quality Standards"
            title="STANDARDS UPHELD ON EVERY SINGLE PROJECT"
            subtitle="Whether you engage Click N Create for a 5-hour optimization sprint or a full custom platform build, these quality benchmarks are non-negotiable."
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
            }`}>
              <ShieldCheck className="w-6 h-6 text-emerald-500" />
              <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                Zero Lock-In
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                You retain complete, independent ownership of all repository code, domain registrations, and cloud hosting accounts.
              </p>
            </div>

            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
            }`}>
              <Terminal className={`w-6 h-6 ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`} />
              <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                Rigorous Mobile QA
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                Every layout is verified across iOS Safari, Android Chrome, tablet viewports, and laptops before staging review.
              </p>
            </div>

            <div className={`p-6 rounded-2xl border space-y-3 ${
              isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
            }`}>
              <Clock className={`w-6 h-6 ${isDark ? 'text-[#94A3B8]' : 'text-[#1E40AF]'}`} />
              <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                Direct Updates
              </h4>
              <p className={`text-xs leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                Clear milestone updates delivered directly via WhatsApp or email so you always know current progress.
              </p>
            </div>
          </div>
        </div>

        {/* ===================== COMMUNICATION CADENCE & CLIENT READINESS ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-black/[0.08] dark:border-white/[0.08] mb-16">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              category="Live Collaboration Rhythm"
              title="STAYING IN SYNC DURING THE BUILD"
              subtitle="Zero week-long radio silence. Review working staging links every 48 hours and communicate directly with Saad M."
              className="mb-4"
            />
            <div className="space-y-4">
              {WEEKLY_CADENCE.map((item) => (
                <div
                  key={item.cadence}
                  className={`p-5 rounded-2xl border space-y-1.5 ${
                    isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
                  }`}
                >
                  <span className={`text-xs font-mono font-bold uppercase ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>
                    {item.cadence}
                  </span>
                  <h4 className={`text-base font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                    {item.title}
                  </h4>
                  <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              category="Launch Faster"
              title="WHAT HELPS US KICK OFF QUICKLY"
              subtitle="Having these four items roughly ready speeds up Stage 01 & Stage 02 — though I can help prepare any missing piece."
              className="mb-4"
            />
            <div className="space-y-4">
              {CLIENT_LAUNCH_CHECKLIST.map((entry, idx) => (
                <div
                  key={entry.item}
                  className={`p-5 rounded-2xl border flex items-start gap-3.5 ${
                    isDark ? 'border-white/10 bg-[#0C1222]/85' : 'border-black/10 bg-white shadow-2xs'
                  }`}
                >
                  <span className={`font-mono text-xs font-bold tabular-nums mt-0.5 ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>
                    0{idx + 1}.
                  </span>
                  <div className="space-y-1">
                    <h4 className={`text-sm font-bold font-display ${isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'}`}>
                      {entry.item}
                    </h4>
                    <p className={`text-xs leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
                      {entry.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ===================== CTA ===================== */}
        <div className="py-16 text-center max-w-3xl mx-auto space-y-6">
          <span className={`text-xs font-mono tracking-widest uppercase block font-semibold ${isDark ? 'text-[#38BDF8]' : 'text-[#1D4ED8]'}`}>
            Ready to Begin Stage 01?
          </span>
          <h2 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight ${
            isDark ? 'text-[#F1F5F9]' : 'text-[#0F172A]'
          }`}>
            Let's Start with Discovery.
          </h2>
          <p className={`text-base sm:text-lg leading-relaxed ${isDark ? 'text-[#94A3B8]' : 'text-[#475569]'}`}>
            Send your project brief. I will personally review your requirements and provide an honest estimate.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              text="Send Project Brief"
              size="lg"
              variant="primary"
              onClick={() => onNavigate('/contact')}
            />
            <MagneticButton
              text="Explore Transparent Pricing"
              size="lg"
              variant="secondary"
              showArrow={false}
              onClick={() => onNavigate('/pricing')}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
