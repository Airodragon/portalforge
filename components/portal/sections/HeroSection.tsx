'use client';

import { PortalConfig } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { ArrowRight, BookOpen, Play, Zap } from 'lucide-react';
import Link from 'next/link';

interface HeroSectionProps {
  config: PortalConfig;
  portalId: string;
}

export function HeroSection({ config, portalId }: HeroSectionProps) {
  const isDark = config.theme.darkMode;

  return (
    <div
      className="relative overflow-hidden"
      style={{
        backgroundColor: config.theme.backgroundColor,
        color: config.theme.foregroundColor,
      }}
    >
      {/* Gradient background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${config.theme.primaryColor}, transparent)`,
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 py-24 text-center">
        <Badge
          className="mb-6 text-sm px-3 py-1"
          style={{
            backgroundColor: `${config.theme.primaryColor}20`,
            color: config.theme.primaryColor,
            border: `1px solid ${config.theme.primaryColor}40`,
          }}
        >
          <Zap className="w-3 h-3 mr-1" />
          {config.overview.version}
        </Badge>

        <h1
          className="text-5xl md:text-6xl font-bold mb-6 leading-tight tracking-tight"
          style={{ color: config.theme.foregroundColor }}
        >
          {config.name}
        </h1>

        <p
          className="text-xl md:text-2xl mb-4 font-medium"
          style={{ color: config.theme.primaryColor }}
        >
          {config.tagline}
        </p>

        <p
          className="text-base md:text-lg mb-10 max-w-2xl mx-auto opacity-70 leading-relaxed"
          style={{ color: config.theme.foregroundColor }}
        >
          {config.overview.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            href={`/portal/${portalId}/docs`}
            className={buttonVariants({ size: 'lg' }) + ' text-base font-semibold'}
            style={{
              backgroundColor: config.theme.primaryColor,
              color: '#fff',
            }}
          >
            <BookOpen className="w-4 h-4 mr-2" />
            API Reference
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
          <Link
            href={`/portal/${portalId}/playground`}
            className={buttonVariants({ variant: 'outline', size: 'lg' }) + ' text-base font-semibold'}
            style={{
              borderColor: `${config.theme.primaryColor}50`,
              color: config.theme.foregroundColor,
            }}
          >
            <Play className="w-4 h-4 mr-2" />
            Try Playground
          </Link>
        </div>

        {/* Base URL pill */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-mono opacity-60"
          style={{
            backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: config.theme.accentColor }}
          />
          {config.overview.baseUrl}
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-2 mt-10">
          {config.overview.features.map((feature, i) => (
            <span
              key={i}
              className="text-xs px-3 py-1 rounded-full opacity-60"
              style={{
                backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
              }}
            >
              {feature}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
