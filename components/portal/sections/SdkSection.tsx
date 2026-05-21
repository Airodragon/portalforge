'use client';

import { useState } from 'react';
import { PortalConfig, SdkExample } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Check, Copy } from 'lucide-react';

const LANG_ICONS: Record<string, string> = {
  javascript: '🟨',
  python: '🐍',
  curl: '🌐',
};

function CodeBlock({
  code,
  config,
}: {
  code: string;
  config: PortalConfig;
}) {
  const [copied, setCopied] = useState(false);
  const isDark = config.theme.darkMode;

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <Button
        size="sm"
        variant="ghost"
        className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity z-10 h-7 w-7 p-0"
        onClick={copy}
      >
        {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
      </Button>
      <pre
        className="rounded-xl p-5 overflow-x-auto text-sm font-mono leading-relaxed"
        style={{
          backgroundColor: isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.05)',
          color: config.theme.foregroundColor,
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}

interface SdkSectionProps {
  config: PortalConfig;
}

export function SdkSection({ config }: SdkSectionProps) {
  const [activeLanguage, setActiveLanguage] = useState<string>(
    config.sdkExamples[0]?.language || 'javascript'
  );

  const activeExample = config.sdkExamples.find(
    (s: SdkExample) => s.language === activeLanguage
  );

  return (
    <div className="space-y-6">
      {/* Language tabs */}
      <div
        className="flex gap-1 p-1 rounded-xl w-fit"
        style={{
          backgroundColor: config.theme.darkMode
            ? 'rgba(255,255,255,0.06)'
            : 'rgba(0,0,0,0.05)',
        }}
      >
        {config.sdkExamples.map((example: SdkExample) => (
          <button
            key={example.language}
            onClick={() => setActiveLanguage(example.language)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{
              backgroundColor:
                activeLanguage === example.language
                  ? config.theme.primaryColor
                  : 'transparent',
              color:
                activeLanguage === example.language
                  ? '#fff'
                  : config.theme.foregroundColor,
            }}
          >
            <span>{LANG_ICONS[example.language] || '📄'}</span>
            {example.label}
          </button>
        ))}
      </div>

      {/* Code block */}
      {activeExample && (
        <CodeBlock code={activeExample.code} config={config} />
      )}

      {/* Install hint */}
      <div
        className="flex items-start gap-3 p-4 rounded-xl"
        style={{
          backgroundColor: `${config.theme.primaryColor}10`,
          border: `1px solid ${config.theme.primaryColor}30`,
        }}
      >
        <span className="text-lg">💡</span>
        <div>
          <p
            className="text-sm font-medium"
            style={{ color: config.theme.primaryColor }}
          >
            Getting Started
          </p>
          <p
            className="text-sm mt-0.5 opacity-70"
            style={{ color: config.theme.foregroundColor }}
          >
            Set your API key in the{' '}
            <code className="font-mono text-xs bg-black/10 px-1 rounded">
              Authorization
            </code>{' '}
            header. See the{' '}
            <a
              className="underline underline-offset-2 hover:opacity-80"
              style={{ color: config.theme.primaryColor }}
              href="#auth"
            >
              Authentication guide
            </a>{' '}
            for details.
          </p>
        </div>
      </div>
    </div>
  );
}
