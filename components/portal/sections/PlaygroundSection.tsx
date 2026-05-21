'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { ApiEndpoint, PortalConfig } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Play, ChevronDown } from 'lucide-react';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), { ssr: false });

const METHOD_COLORS: Record<string, string> = {
  GET: 'bg-emerald-500/15 text-emerald-600 border-emerald-500/30',
  POST: 'bg-blue-500/15 text-blue-600 border-blue-500/30',
  PUT: 'bg-amber-500/15 text-amber-600 border-amber-500/30',
  PATCH: 'bg-orange-500/15 text-orange-600 border-orange-500/30',
  DELETE: 'bg-red-500/15 text-red-600 border-red-500/30',
};

function mockResponse(endpoint: ApiEndpoint): string {
  try {
    const parsed = JSON.parse(endpoint.responseExample);
    return JSON.stringify({ ...parsed, _mock: true, timestamp: new Date().toISOString() }, null, 2);
  } catch {
    return JSON.stringify({ success: true, data: {}, _mock: true, timestamp: new Date().toISOString() }, null, 2);
  }
}

interface PlaygroundSectionProps {
  config: PortalConfig;
}

export function PlaygroundSection({ config }: PlaygroundSectionProps) {
  const { endpoints, theme } = config;
  const isDark = theme.darkMode;
  const [selectedEndpoint, setSelectedEndpoint] = useState<ApiEndpoint>(endpoints[0]);
  const [requestBody, setRequestBody] = useState<string>(
    endpoints[0]?.requestBodyExample || '{}'
  );
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<number | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleSelectEndpoint = (endpoint: ApiEndpoint) => {
    setSelectedEndpoint(endpoint);
    setRequestBody(endpoint.requestBodyExample || '{}');
    setResponse(null);
    setStatus(null);
    setDropdownOpen(false);
  };

  const handleSend = async () => {
    setLoading(true);
    setResponse(null);
    await new Promise((r) => setTimeout(r, 600 + Math.random() * 800));
    setResponse(mockResponse(selectedEndpoint));
    setStatus(200);
    setLoading(false);
  };

  const borderColor = isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
  const bgPanel = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)';
  const editorBg = isDark ? '#0d0d14' : '#f8f9fa';

  return (
    <div className="space-y-5">
      {/* Endpoint selector */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border text-left hover:opacity-80 transition-opacity"
          style={{ borderColor, backgroundColor: bgPanel, color: theme.foregroundColor }}
        >
          <Badge className={`font-mono text-xs px-2 py-0.5 border shrink-0 ${METHOD_COLORS[selectedEndpoint.method]}`}>
            {selectedEndpoint.method}
          </Badge>
          <code className="font-mono text-sm flex-1 truncate">{selectedEndpoint.path}</code>
          <ChevronDown className={`w-4 h-4 opacity-40 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        {dropdownOpen && (
          <div
            className="absolute top-full left-0 right-0 mt-1 rounded-xl border overflow-hidden z-20 shadow-xl"
            style={{ borderColor, backgroundColor: isDark ? '#1a1a2e' : '#ffffff' }}
          >
            {endpoints.map((ep) => (
              <button
                key={ep.id}
                onClick={() => handleSelectEndpoint(ep)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:opacity-70 transition-opacity border-b last:border-b-0"
                style={{ borderColor, color: theme.foregroundColor }}
              >
                <Badge className={`font-mono text-xs px-2 py-0.5 border shrink-0 ${METHOD_COLORS[ep.method]}`}>
                  {ep.method}
                </Badge>
                <code className="font-mono text-sm flex-1 truncate">{ep.path}</code>
                <span className="text-xs opacity-40 hidden sm:block">{ep.summary}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Request / Response panels */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Request */}
        <div
          className="rounded-xl border overflow-hidden"
          style={{ borderColor, backgroundColor: bgPanel }}
        >
          <div
            className="flex items-center justify-between px-4 py-2.5 border-b"
            style={{ borderColor }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider opacity-50" style={{ color: theme.foregroundColor }}>
              Request Body
            </span>
            <Button
              size="sm"
              className="h-8 text-xs font-semibold gap-1.5"
              style={{ backgroundColor: theme.primaryColor, color: '#fff' }}
              onClick={handleSend}
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                <Play className="w-3 h-3" />
              )}
              {loading ? 'Sending…' : 'Send'}
            </Button>
          </div>
          <div style={{ height: 260, backgroundColor: editorBg }}>
            <MonacoEditor
              height="260px"
              language="json"
              theme={isDark ? 'vs-dark' : 'light'}
              value={requestBody}
              onChange={(v) => setRequestBody(v || '{}')}
              options={{
                minimap: { enabled: false },
                fontSize: 13,
                scrollBeyondLastLine: false,
                lineNumbers: 'off',
                folding: false,
                renderLineHighlight: 'none',
                padding: { top: 12, bottom: 12 },
              }}
            />
          </div>
        </div>

        {/* Response */}
        <div
          className="rounded-xl border overflow-hidden"
          style={{ borderColor, backgroundColor: bgPanel }}
        >
          <div
            className="flex items-center justify-between px-4 py-2.5 border-b"
            style={{ borderColor }}
          >
            <span className="text-xs font-semibold uppercase tracking-wider opacity-50" style={{ color: theme.foregroundColor }}>
              Response
            </span>
            {status && (
              <span className="text-xs font-mono px-2 py-0.5 rounded" style={{ backgroundColor: 'rgba(34,197,94,0.15)', color: 'rgb(22,163,74)' }}>
                {status} OK
              </span>
            )}
          </div>
          <div style={{ height: 260, backgroundColor: editorBg }}>
            {response ? (
              <MonacoEditor
                height="260px"
                language="json"
                theme={isDark ? 'vs-dark' : 'light'}
                value={response}
                options={{
                  minimap: { enabled: false },
                  fontSize: 13,
                  readOnly: true,
                  scrollBeyondLastLine: false,
                  lineNumbers: 'off',
                  folding: false,
                  renderLineHighlight: 'none',
                  padding: { top: 12, bottom: 12 },
                }}
              />
            ) : (
              <div
                className="h-full flex flex-col items-center justify-center gap-2 opacity-30"
                style={{ color: theme.foregroundColor }}
              >
                <Play className="w-8 h-8" />
                <span className="text-sm">Click &ldquo;Send&rdquo; to see the response</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Note */}
      <p
        className="text-xs opacity-40 text-center"
        style={{ color: theme.foregroundColor }}
      >
        This is an interactive mock playground. Responses are simulated for demo purposes.
      </p>
    </div>
  );
}
