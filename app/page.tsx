import { Hero } from '@/components/landing/Hero';
import { FeatureGrid } from '@/components/landing/FeatureGrid';
import { DemoPreview } from '@/components/landing/DemoPreview';
import { StatsSection } from '@/components/landing/StatsSection';
import { buttonVariants } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">PortalForge AI</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/create"
              className={buttonVariants({ size: 'sm' }) + ' bg-indigo-600 hover:bg-indigo-700 text-white font-semibold'}
            >
              Get Started
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </div>
        </div>
      </nav>

      <div className="pt-14">
        <Hero />
        <StatsSection />
        <FeatureGrid />
        <DemoPreview />

        {/* Footer */}
        <footer className="border-t border-gray-100 py-10">
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-semibold text-gray-900 text-sm">PortalForge AI</span>
            </div>
            <p className="text-sm text-gray-400">
              Built for Hackathon 2026 · Powered by GPT-4o & Supabase
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
