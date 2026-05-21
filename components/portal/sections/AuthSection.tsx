'use client';

import { useState } from 'react';
import { PortalConfig } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Check, Copy, Lock, Shield } from 'lucide-react';

interface AuthSectionProps {
  config: PortalConfig;
}

export function AuthSection({ config }: AuthSectionProps) {
  const [copied, setCopied] = useState(false);
  const { authGuide, theme } = config;
  const isDark = theme.darkMode;

  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div
          className="p-3 rounded-xl shrink-0"
          style={{ backgroundColor: `${theme.primaryColor}15` }}
        >
          <Lock className="w-5 h-5" style={{ color: theme.primaryColor }} />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3
              className="font-semibold text-lg"
              style={{ color: theme.foregroundColor }}
            >
              {authGuide.method}
            </h3>
            <Badge
              className="text-xs"
              style={{
                backgroundColor: `${theme.primaryColor}15`,
                color: theme.primaryColor,
                border: `1px solid ${theme.primaryColor}30`,
              }}
            >
              Recommended
            </Badge>
          </div>
          <p
            className="text-sm opacity-70"
            style={{ color: theme.foregroundColor }}
          >
            {authGuide.description}
          </p>
        </div>
      </div>

      {/* Steps */}
      <div>
        <h4
          className="text-sm font-semibold mb-4"
          style={{ color: theme.foregroundColor }}
        >
          Setup Steps
        </h4>
        <div className="space-y-3">
          {authGuide.steps.map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5"
                style={{ backgroundColor: theme.primaryColor }}
              >
                {i + 1}
              </div>
              <p
                className="text-sm leading-relaxed pt-0.5"
                style={{ color: theme.foregroundColor, opacity: 0.8 }}
              >
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Header example */}
      {authGuide.headerExample && (
        <div>
          <h4
            className="text-sm font-semibold mb-2"
            style={{ color: theme.foregroundColor }}
          >
            Request Header
          </h4>
          <div className="relative group">
            <Button
              size="sm"
              variant="ghost"
              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 p-0 z-10"
              onClick={() => copy(authGuide.headerExample || '')}
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            </Button>
            <pre
              className="rounded-xl p-4 text-sm font-mono overflow-x-auto"
              style={{
                backgroundColor: isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.05)',
                color: theme.foregroundColor,
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
              }}
            >
              {authGuide.headerExample}
            </pre>
          </div>
        </div>
      )}

      {/* Code example */}
      <div>
        <h4
          className="text-sm font-semibold mb-2"
          style={{ color: theme.foregroundColor }}
        >
          Code Example
        </h4>
        <div className="relative group">
          <Button
            size="sm"
            variant="ghost"
            className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-7 w-7 p-0 z-10"
            onClick={() => copy(authGuide.codeExample)}
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
          </Button>
          <pre
            className="rounded-xl p-4 text-sm font-mono overflow-x-auto leading-relaxed"
            style={{
              backgroundColor: isDark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.05)',
              color: theme.foregroundColor,
              border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
            }}
          >
            {authGuide.codeExample}
          </pre>
        </div>
      </div>

      {/* Security note */}
      <div
        className="flex items-start gap-3 p-4 rounded-xl"
        style={{
          backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
        }}
      >
        <Shield className="w-4 h-4 mt-0.5 shrink-0 opacity-60" style={{ color: theme.foregroundColor }} />
        <p className="text-sm opacity-60" style={{ color: theme.foregroundColor }}>
          Keep your API keys secure. Never expose them in client-side code or public repositories. Use environment variables to store credentials.
        </p>
      </div>
    </div>
  );
}
