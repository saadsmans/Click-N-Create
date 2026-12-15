/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Suspense, lazy } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { motion } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { CustomizationProvider } from './context/CustomizationContext.tsx';
import { ScrollProgress } from './components/ScrollProgress.tsx';
import { CustomCursor } from './components/CustomCursor.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { CookieConsent } from './components/CookieConsent.tsx';
import { AnalyticsTracker } from './components/AnalyticsTracker.tsx';
import { LivePreviewBar } from './components/LivePreviewBar.tsx';

// Eager initial landing page; code-split secondary routes & heavy modals for instant first paint
import { HomePage } from './pages/HomePage.tsx';

function lazyWithRetry<T extends React.ComponentType<any>>(
  loader: () => Promise<{ default: T }>,
  retries = 2
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        return await loader();
      } catch (err) {
        lastError = err;
        if (attempt < retries) {
          await new Promise((resolve) => window.setTimeout(resolve, 350 * (attempt + 1)));
        }
      }
    }
    throw lastError;
  });
}

class ChunkErrorBoundary extends React.Component<
  { children: React.ReactNode; resetKey: string },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; resetKey: string }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidUpdate(prevProps: { resetKey: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-24 text-center">
          <p className="text-sm font-mono uppercase tracking-widest text-cyan-600 dark:text-[#00F0FF] mb-2">
            Connection Interrupted
          </p>
          <h2 className="text-2xl font-display font-bold mb-3">
            Could not load this page module
          </h2>
          <p className="text-sm opacity-75 max-w-md mb-6">
            A temporary network hiccup prevented loading the page chunk. Click below to reload cleanly.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-[#00F0FF] text-white dark:text-slate-950 font-mono text-xs font-bold uppercase tracking-wider cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const ServicesPage = lazyWithRetry(() => import('./pages/ServicesPage.tsx').then((m) => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazyWithRetry(() => import('./pages/ServiceDetailPage.tsx').then((m) => ({ default: m.ServiceDetailPage })));
const MyWorksPage = lazyWithRetry(() => import('./pages/MyWorksPage.tsx').then((m) => ({ default: m.MyWorksPage })));
const ProjectDetailPage = lazyWithRetry(() => import('./pages/ProjectDetailPage.tsx').then((m) => ({ default: m.ProjectDetailPage })));
const PortfolioPage = lazyWithRetry(() => import('./pages/PortfolioPage.tsx').then((m) => ({ default: m.PortfolioPage })));
const AboutPage = lazyWithRetry(() => import('./pages/AboutPage.tsx').then((m) => ({ default: m.AboutPage })));
const PricingPage = lazyWithRetry(() => import('./pages/PricingPage.tsx').then((m) => ({ default: m.PricingPage })));
const ProcessPage = lazyWithRetry(() => import('./pages/ProcessPage.tsx').then((m) => ({ default: m.ProcessPage })));
const FAQPage = lazyWithRetry(() => import('./pages/FAQPage.tsx').then((m) => ({ default: m.FAQPage })));
const ContactPage = lazyWithRetry(() => import('./pages/ContactPage.tsx').then((m) => ({ default: m.ContactPage })));
const EstimatorPage = lazyWithRetry(() => import('./pages/EstimatorPage.tsx').then((m) => ({ default: m.EstimatorPage })));
const StandardsPage = lazyWithRetry(() => import('./pages/StandardsPage.tsx').then((m) => ({ default: m.StandardsPage })));
const PrivacyPolicyPage = lazyWithRetry(() => import('./pages/PrivacyPolicyPage.tsx').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazyWithRetry(() => import('./pages/TermsPage.tsx').then((m) => ({ default: m.TermsPage })));
const AdminPage = lazyWithRetry(() => import('./pages/AdminPage.tsx').then((m) => ({ default: m.AdminPage })));
const NotFoundPage = lazyWithRetry(() => import('./pages/NotFoundPage.tsx').then((m) => ({ default: m.NotFoundPage })));
const ThemeStudioModal = lazyWithRetry(() => import('./components/ThemeStudioModal.tsx').then((m) => ({ default: m.ThemeStudioModal })));

function normalizePath(rawPath: string): string {
  if (!rawPath) return '/';
  let cleaned = rawPath.trim();
  if (cleaned.includes('?')) cleaned = cleaned.split('?')[0];
  if (cleaned.includes('#') && !cleaned.startsWith('/#')) cleaned = cleaned.split('#')[0];
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    cleaned = cleaned.slice(0, -1);
  }
  return cleaned.toLowerCase() || '/';
}

const PageChunkFallback: React.FC = () => (
  <div className="min-h-[65vh] w-full flex items-center justify-center pt-28">
    <div className="w-7 h-7 rounded-full border-2 border-[#38BDF8]/30 border-t-[#38BDF8] animate-spin" />
  </div>
);

function AppContent() {
  const [isThemeStudioOpen, setIsThemeStudioOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return normalizePath(window.location.pathname);
    }
    return '/';
  });

  // Idle-prefetch primary navigation chunks so route transitions feel instant
  useEffect(() => {
    const prefetchCoreRoutes = () => {
      import('./pages/ServicesPage.tsx').catch(() => {});
      import('./pages/MyWorksPage.tsx').catch(() => {});
      import('./pages/ProjectDetailPage.tsx').catch(() => {});
      import('./pages/PortfolioPage.tsx').catch(() => {});
      import('./pages/EstimatorPage.tsx').catch(() => {});
      import('./pages/AboutPage.tsx').catch(() => {});
      import('./pages/PricingPage.tsx').catch(() => {});
    };

    const w = window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(prefetchCoreRoutes, { timeout: 2200 });
      return () => w.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(prefetchCoreRoutes, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Shortcut: Alt + A or Cmd/Ctrl + Shift + A to open Admin Hub
      if ((e.altKey && e.key.toLowerCase() === 'a') || (e.shiftKey && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'a')) {
        e.preventDefault();
        handleNavigate('/admin');
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavigate = (path: string) => {
    if (path.startsWith('/#')) {
      const targetId = path.replace('/#', '');
      const normalizedCurrent = normalizePath(currentPath);
      if (normalizedCurrent !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        setTimeout(() => {
          const el = document.getElementById(targetId);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    const normalizedTarget = normalizePath(path);
    if (normalizedTarget !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(normalizedTarget);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderCurrentPage = () => {
    const path = normalizePath(currentPath);

    if (path === '/' || path === '') {
      return <HomePage onNavigate={handleNavigate} />;
    }

    if (path === '/services') {
      return <ServicesPage onNavigate={handleNavigate} />;
    }

    if (path === '/my-works' || path === '/works') {
      return <MyWorksPage onNavigate={handleNavigate} />;
    }

    if (path === '/portfolio') {
      return <PortfolioPage onNavigate={handleNavigate} />;
    }

    if (path === '/about') {
      return <AboutPage onNavigate={handleNavigate} />;
    }

    if (path === '/pricing') {
      return <PricingPage onNavigate={handleNavigate} />;
    }

    if (path === '/estimator') {
      return <EstimatorPage onNavigate={handleNavigate} />;
    }

    if (path === '/process') {
      return <ProcessPage onNavigate={handleNavigate} />;
    }

    if (path === '/standards') {
      return <StandardsPage onNavigate={handleNavigate} />;
    }

    if (path === '/faq') {
      return <FAQPage onNavigate={handleNavigate} />;
    }

    if (path === '/contact') {
      return <ContactPage />;
    }

    if (path === '/admin' || path === '/backend' || path === '/admin/backend' || path === '/dashboard') {
      return <AdminPage onNavigate={handleNavigate} initialTab={path === '/backend' ? 'system_ops' : undefined} />;
    }

    if (path === '/privacy-policy') {
      return <PrivacyPolicyPage onNavigate={handleNavigate} />;
    }

    if (path === '/terms') {
      return <TermsPage onNavigate={handleNavigate} />;
    }

    if (path.startsWith('/services/')) {
      const slug = path.replace('/services/', '').replace(/\/$/, '');
      return <ServiceDetailPage slug={slug} onNavigate={handleNavigate} />;
    }

    if (path.startsWith('/projects/')) {
      const slug = path.replace('/projects/', '').replace(/\/$/, '');
      return <ProjectDetailPage slug={slug} onNavigate={handleNavigate} />;
    }

    if (path.startsWith('/my-works/')) {
      const slug = path.replace('/my-works/', '').replace(/\/$/, '');
      return <ProjectDetailPage slug={slug} onNavigate={handleNavigate} />;
    }

    if (path.startsWith('/works/')) {
      const slug = path.replace('/works/', '').replace(/\/$/, '');
      return <ProjectDetailPage slug={slug} onNavigate={handleNavigate} />;
    }

    return <NotFoundPage onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] transition-colors duration-300 relative flex flex-col justify-between overflow-x-clip w-full max-w-full">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Consolidated Real-Time Visitor Analytics Tracker */}
      <AnalyticsTracker currentPath={currentPath} />

      {/* Desktop Custom Cursor */}
      <CustomCursor />

      {/* Floating Interactive Live Theme Preview Controller */}
      <LivePreviewBar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenThemeStudio={() => setIsThemeStudioOpen(true)}
      />

      {/* Fixed Sticky Glass Navbar with Typographic Wordmark & Theme Toggle */}
      <Navbar
        currentPath={currentPath}
        onNavigate={handleNavigate}
        onOpenThemeStudio={() => setIsThemeStudioOpen(true)}
      />

      {/* Main Page Viewport with Crisp GPU-Composited Page Transitions */}
      <main className="flex-1 w-full max-w-full overflow-x-clip relative">
        <ChunkErrorBoundary resetKey={currentPath}>
          <Suspense fallback={<PageChunkFallback />}>
            <motion.div
              key={currentPath}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              {renderCurrentPage()}
            </motion.div>
          </Suspense>
        </ChunkErrorBoundary>
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* WordPress & Shopify Grade 100 Themes & 115 Fonts Studio Modal (loaded only when opened) */}
      {isThemeStudioOpen && (
        <Suspense fallback={null}>
          <ThemeStudioModal
            isOpen={isThemeStudioOpen}
            onClose={() => setIsThemeStudioOpen(false)}
          />
        </Suspense>
      )}

      {/* GDPR / UK DPA Cookie Consent Banner */}
      <CookieConsent />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <CustomizationProvider>
          <AppContent />
        </CustomizationProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
