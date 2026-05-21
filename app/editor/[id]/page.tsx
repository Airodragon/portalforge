'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PortalConfig, PortalTheme, THEME_PRESETS } from '@/lib/types';
import { createClient } from '@/lib/supabase/client';
import { AiPromptBar } from '@/components/editor/AiPromptBar';
import { ThemePanel } from '@/components/editor/ThemePanel';
import { PortalSidebar } from '@/components/portal/PortalSidebar';
import { HeroSection } from '@/components/portal/sections/HeroSection';
import { ApiDocsSection } from '@/components/portal/sections/ApiDocsSection';
import { Button, buttonVariants } from '@/components/ui/button';
import { ExternalLink, Loader2, Palette, Zap } from 'lucide-react';
import Link from 'next/link';

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [config, setConfig] = useState<PortalConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [showTheme, setShowTheme] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from('portals')
      .select('config')
      .eq('id', id)
      .single()
      .then(({ data, error }) => {
        if (error || !data) {
          router.push('/create');
          return;
        }
        setConfig(data.config as PortalConfig);
        setLoading(false);
      });
  }, [id, router]);

  const handleThemeChange = (theme: PortalTheme) => {
    if (!config) return;
    setConfig({ ...config, theme });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">Loading portal editor…</p>
        </div>
      </div>
    );
  }

  if (!config) return null;

  const isDark = config.theme.darkMode;

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      {/* Editor toolbar */}
      <header className="bg-white border-b border-gray-200 px-4 h-12 flex items-center justify-between shrink-0 z-10">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-1.5">
            <div className="w-5 h-5 rounded bg-indigo-600 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-xs text-gray-700">PortalForge</span>
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-sm font-medium text-gray-700 truncate max-w-48">{config.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="text-xs gap-1.5"
            onClick={() => setShowTheme(!showTheme)}
          >
            <Palette className="w-3.5 h-3.5" />
            Theme
          </Button>
          <Link
            href={`/portal/${id}`}
            target="_blank"
            className={buttonVariants({ size: 'sm' }) + ' text-xs bg-indigo-600 hover:bg-indigo-700 text-white gap-1.5'}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Portal
          </Link>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Theme panel */}
        {showTheme && (
          <div className="w-60 bg-white border-r border-gray-200 overflow-y-auto shrink-0">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Theme</p>
            </div>
            <ThemePanel config={config} onThemeChange={handleThemeChange} />
          </div>
        )}

        {/* Preview */}
        <div className="flex-1 overflow-auto">
          <div
            className="min-h-full"
            style={{ backgroundColor: config.theme.backgroundColor }}
          >
            {/* Scaled portal preview */}
            <div className="flex">
              <PortalSidebar config={config} portalId={id} />
              <main
                className="flex-1 px-8 py-10 max-w-4xl"
                style={{ color: config.theme.foregroundColor }}
              >
                <HeroSection config={config} portalId={id} />
                <div className="mt-12">
                  <h2
                    className="text-2xl font-bold mb-6"
                    style={{ color: config.theme.foregroundColor }}
                  >
                    API Reference
                  </h2>
                  <ApiDocsSection config={config} />
                </div>
              </main>
            </div>
          </div>
        </div>
      </div>

      {/* AI Prompt Bar */}
      <div className="shrink-0">
        <AiPromptBar portalId={id} config={config} onUpdate={setConfig} />
      </div>
    </div>
  );
}
