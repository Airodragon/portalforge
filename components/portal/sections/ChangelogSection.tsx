'use client';

import { PortalConfig } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

const TYPE_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  major: { bg: 'rgba(239,68,68,0.12)', text: 'rgb(220,38,38)', label: 'Major' },
  minor: { bg: 'rgba(59,130,246,0.12)', text: 'rgb(37,99,235)', label: 'Minor' },
  patch: { bg: 'rgba(34,197,94,0.12)', text: 'rgb(22,163,74)', label: 'Patch' },
};

interface ChangelogSectionProps {
  config: PortalConfig;
}

export function ChangelogSection({ config }: ChangelogSectionProps) {
  const { changelog, theme } = config;
  const isDark = theme.darkMode;

  return (
    <div className="space-y-8">
      {changelog.map((entry, i) => {
        const style = TYPE_STYLES[entry.type] || TYPE_STYLES.patch;
        return (
          <div key={i} className="relative pl-6">
            {/* Timeline line */}
            {i < changelog.length - 1 && (
              <div
                className="absolute left-[7px] top-8 bottom-[-24px] w-px"
                style={{
                  backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                }}
              />
            )}
            {/* Timeline dot */}
            <div
              className="absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2"
              style={{
                backgroundColor: i === 0 ? theme.primaryColor : (isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.15)'),
                borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
              }}
            />

            <div
              className="rounded-xl p-5 border"
              style={{
                backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
              }}
            >
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span
                  className="font-mono font-bold text-base"
                  style={{ color: theme.foregroundColor }}
                >
                  {entry.version}
                </span>
                <Badge
                  className="text-xs"
                  style={{
                    backgroundColor: style.bg,
                    color: style.text,
                    border: 'none',
                  }}
                >
                  {style.label}
                </Badge>
                <span
                  className="text-xs ml-auto opacity-40"
                  style={{ color: theme.foregroundColor }}
                >
                  {entry.date}
                </span>
              </div>

              <ul className="space-y-1.5">
                {entry.changes.map((change, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2 text-sm opacity-70"
                    style={{ color: theme.foregroundColor }}
                  >
                    <span
                      className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: theme.primaryColor }}
                    />
                    {change}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
