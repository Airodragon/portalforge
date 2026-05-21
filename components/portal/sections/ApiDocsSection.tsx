'use client';

import { useState } from 'react';
import { ApiEndpoint, PortalConfig } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronRight } from 'lucide-react';

const METHOD_COLORS: Record<string, string> = {
  GET: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
  POST: 'bg-blue-500/15 text-blue-600 border-blue-500/30',
  PUT: 'bg-amber-500/15 text-amber-600 border-amber-500/30',
  PATCH: 'bg-orange-500/15 text-orange-600 border-orange-500/30',
  DELETE: 'bg-red-500/15 text-red-600 border-red-500/30',
};

function EndpointCard({
  endpoint,
  config,
}: {
  endpoint: ApiEndpoint;
  config: PortalConfig;
}) {
  const [open, setOpen] = useState(false);
  const isDark = config.theme.darkMode;
  const borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
  const bgCard = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)';
  const bgExpanded = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.03)';

  return (
    <div
      className="rounded-xl border overflow-hidden transition-all duration-200"
      style={{
        borderColor,
        backgroundColor: bgCard,
      }}
    >
      <button
        className="w-full flex items-center gap-3 px-5 py-4 text-left hover:opacity-80 transition-opacity"
        onClick={() => setOpen(!open)}
      >
        <Badge
          className={cn('font-mono text-xs px-2 py-0.5 border shrink-0', METHOD_COLORS[endpoint.method])}
        >
          {endpoint.method}
        </Badge>
        <code
          className="font-mono text-sm flex-1 truncate"
          style={{ color: config.theme.foregroundColor }}
        >
          {endpoint.path}
        </code>
        <span
          className="text-sm hidden sm:block flex-1 text-left truncate opacity-60"
          style={{ color: config.theme.foregroundColor }}
        >
          {endpoint.summary}
        </span>
        {open ? (
          <ChevronDown className="w-4 h-4 opacity-40 shrink-0" />
        ) : (
          <ChevronRight className="w-4 h-4 opacity-40 shrink-0" />
        )}
      </button>

      {open && (
        <div
          className="px-5 pb-5 pt-2 border-t space-y-5"
          style={{ borderColor, backgroundColor: bgExpanded }}
        >
          <p
            className="text-sm opacity-70"
            style={{ color: config.theme.foregroundColor }}
          >
            {endpoint.description}
          </p>

          {/* Parameters */}
          {endpoint.parameters.length > 0 && (
            <div>
              <h4
                className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-50"
                style={{ color: config.theme.foregroundColor }}
              >
                Parameters
              </h4>
              <div className="space-y-1">
                {endpoint.parameters.map((p) => (
                  <div
                    key={p.name}
                    className="flex items-start gap-3 text-sm"
                    style={{ color: config.theme.foregroundColor }}
                  >
                    <code
                      className="font-mono text-xs px-1.5 py-0.5 rounded shrink-0"
                      style={{
                        backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
                      }}
                    >
                      {p.name}
                    </code>
                    <span className="opacity-40 text-xs shrink-0">{p.type}</span>
                    {p.required && (
                      <Badge variant="destructive" className="text-xs py-0 h-4 shrink-0">
                        required
                      </Badge>
                    )}
                    <span className="opacity-60 text-xs">{p.description}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Request body */}
          {endpoint.requestBodyExample && (
            <div>
              <h4
                className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-50"
                style={{ color: config.theme.foregroundColor }}
              >
                Request Body
              </h4>
              <pre
                className="text-xs rounded-lg p-3 overflow-x-auto font-mono leading-relaxed"
                style={{
                  backgroundColor: isDark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.06)',
                  color: config.theme.foregroundColor,
                }}
              >
                {endpoint.requestBodyExample}
              </pre>
            </div>
          )}

          {/* Response */}
          <div>
            <h4
              className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-50"
              style={{ color: config.theme.foregroundColor }}
            >
              Response
            </h4>
            <pre
              className="text-xs rounded-lg p-3 overflow-x-auto font-mono leading-relaxed"
              style={{
                backgroundColor: isDark ? 'rgba(0,0,0,0.4)' : 'rgba(0,0,0,0.06)',
                color: config.theme.foregroundColor,
              }}
            >
              {endpoint.responseExample}
            </pre>
          </div>

          {/* Status codes */}
          <div className="flex flex-wrap gap-2">
            {endpoint.statusCodes.map((s) => (
              <div
                key={s.code}
                className="flex items-center gap-1.5 text-xs px-2 py-1 rounded-md"
                style={{
                  backgroundColor:
                    s.code < 300
                      ? 'rgba(34,197,94,0.1)'
                      : s.code < 400
                      ? 'rgba(234,179,8,0.1)'
                      : 'rgba(239,68,68,0.1)',
                  color:
                    s.code < 300
                      ? 'rgb(22,163,74)'
                      : s.code < 400
                      ? 'rgb(161,98,7)'
                      : 'rgb(220,38,38)',
                }}
              >
                <span className="font-mono font-semibold">{s.code}</span>
                <span className="opacity-80">{s.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

interface ApiDocsSectionProps {
  config: PortalConfig;
}

export function ApiDocsSection({ config }: ApiDocsSectionProps) {
  const tags = [...new Set(config.endpoints.flatMap((e) => e.tags || []))];
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filtered = activeTag
    ? config.endpoints.filter((e) => e.tags?.includes(activeTag))
    : config.endpoints;

  return (
    <div className="space-y-6">
      {/* Tag filter */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <button
            className={cn(
              'text-xs px-3 py-1 rounded-full border transition-all',
              !activeTag ? 'font-semibold' : 'opacity-50 hover:opacity-80'
            )}
            style={{
              borderColor: config.theme.primaryColor,
              backgroundColor: !activeTag ? config.theme.primaryColor : 'transparent',
              color: !activeTag ? '#fff' : config.theme.foregroundColor,
            }}
            onClick={() => setActiveTag(null)}
          >
            All
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              className={cn(
                'text-xs px-3 py-1 rounded-full border transition-all',
                activeTag === tag ? 'font-semibold' : 'opacity-50 hover:opacity-80'
              )}
              style={{
                borderColor: config.theme.primaryColor,
                backgroundColor: activeTag === tag ? config.theme.primaryColor : 'transparent',
                color: activeTag === tag ? '#fff' : config.theme.foregroundColor,
              }}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-3">
        {filtered.map((endpoint) => (
          <EndpointCard key={endpoint.id} endpoint={endpoint} config={config} />
        ))}
      </div>
    </div>
  );
}
