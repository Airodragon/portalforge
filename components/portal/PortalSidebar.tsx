'use client';

import { PortalConfig } from '@/lib/types';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  BookOpen,
  Code2,
  Home,
  Lock,
  Play,
  Zap,
  GitMerge,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Overview', href: '', icon: Home },
  { label: 'API Reference', href: '/docs', icon: BookOpen },
  { label: 'SDKs', href: '/sdk', icon: Code2 },
  { label: 'Playground', href: '/playground', icon: Play },
  { label: 'Authentication', href: '/auth', icon: Lock },
  { label: 'Changelog', href: '/changelog', icon: GitMerge },
];

interface PortalSidebarProps {
  config: PortalConfig;
  portalId: string;
}

export function PortalSidebar({ config, portalId }: PortalSidebarProps) {
  const pathname = usePathname();
  const { theme } = config;
  const isDark = theme.darkMode;

  const borderColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';

  return (
    <aside
      className="w-64 shrink-0 min-h-screen border-r flex flex-col"
      style={{
        backgroundColor: theme.backgroundColor,
        borderColor,
      }}
    >
      {/* Logo / Brand */}
      <div
        className="flex items-center gap-2.5 px-5 py-5 border-b"
        style={{ borderColor }}
      >
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: theme.primaryColor }}
        >
          <Zap className="w-4 h-4 text-white" />
        </div>
        <div>
          <p
            className="font-semibold text-sm leading-tight"
            style={{ color: theme.foregroundColor }}
          >
            {config.name}
          </p>
          <p
            className="text-xs opacity-40"
            style={{ color: theme.foregroundColor }}
          >
            {config.overview.version}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p
          className="text-xs font-semibold uppercase tracking-wider px-2 mb-2 opacity-40"
          style={{ color: theme.foregroundColor }}
        >
          Documentation
        </p>
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const fullHref = `/portal/${portalId}${href}`;
          const isActive = href === '' ? pathname === fullHref : pathname.startsWith(fullHref);

          return (
            <Link
              key={href}
              href={fullHref}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all'
              )}
              style={{
                backgroundColor: isActive ? `${theme.primaryColor}18` : 'transparent',
                color: isActive ? theme.primaryColor : theme.foregroundColor,
                opacity: isActive ? 1 : 0.65,
                fontWeight: isActive ? 500 : 400,
              }}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Base URL footer */}
      <div
        className="px-4 py-3 border-t"
        style={{ borderColor }}
      >
        <p
          className="text-xs font-mono truncate opacity-40"
          style={{ color: theme.foregroundColor }}
        >
          {config.overview.baseUrl}
        </p>
      </div>
    </aside>
  );
}
