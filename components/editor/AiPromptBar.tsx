'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Sparkles } from 'lucide-react';
import { PortalConfig } from '@/lib/types';

const SUGGESTIONS = [
  'Make it dark mode',
  'Use a Stripe-like theme',
  'Add a rate limiting section',
  'Make it Linear-style',
  'Add a webhooks endpoint',
];

interface AiPromptBarProps {
  portalId: string;
  config: PortalConfig;
  onUpdate: (config: PortalConfig) => void;
}

export function AiPromptBar({ portalId, config, onUpdate }: AiPromptBarProps) {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/update-portal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: portalId, prompt, currentConfig: config }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed');

      onUpdate(data.config);
      setPrompt('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white px-4 py-3">
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 text-indigo-500 shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <Input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder='Refine your portal with AI... e.g. "Make it dark mode with a Stripe-like theme"'
          className="flex-1 border-0 focus-visible:ring-0 text-sm bg-transparent"
          disabled={loading}
        />
        <Button
          type="submit"
          size="sm"
          disabled={!prompt.trim() || loading}
          className="shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white"
        >
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Update'}
        </Button>
      </form>

      {/* Quick suggestions */}
      <div className="flex gap-2 mt-2 flex-wrap">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => setPrompt(s)}
            disabled={loading}
            className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-600 hover:bg-indigo-100 hover:text-indigo-700 transition-colors disabled:opacity-40"
          >
            {s}
          </button>
        ))}
      </div>

      {error && (
        <p className="text-xs text-red-500 mt-1.5">{error}</p>
      )}
    </div>
  );
}
