'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';

const EXAMPLES = [
  'Build a developer portal for a payment processing API',
  'Create docs for a real-time messaging platform API',
  'Generate a portal for a ride-booking service API',
  'Build documentation for an AI image generation API',
  'Create a developer portal for a weather data API',
];

interface PromptFormProps {
  defaultValue?: string;
}

export function PromptForm({ defaultValue = '' }: PromptFormProps) {
  const [prompt, setPrompt] = useState(defaultValue);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');

      router.push(`/editor/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your API or product...&#10;&#10;e.g. Build a developer portal for a payment processing API that supports card payments, subscriptions, and webhooks."
          className="min-h-36 text-base resize-none border-gray-200 focus:border-indigo-400 focus:ring-indigo-400"
          disabled={loading}
        />

        {error && (
          <div className="text-sm text-red-500 bg-red-50 border border-red-200 px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        <Button
          type="submit"
          size="lg"
          disabled={!prompt.trim() || loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold h-12"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Generating your portal…
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 mr-2" />
              Generate Portal
            </>
          )}
        </Button>
      </form>

      {/* Examples */}
      <div>
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">
          Try an example
        </p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              onClick={() => setPrompt(ex)}
              disabled={loading}
              className="text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all disabled:opacity-40"
            >
              {ex.replace('Build a developer portal for a ', '').replace('Create docs for a ', '').replace('Generate a portal for a ', '').replace('Build documentation for an ', '').replace('Create a developer portal for a ', '')}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="flex items-center gap-2">
            {['Analyzing prompt', 'Generating endpoints', 'Creating SDK examples', 'Building your portal'].map((step, i) => (
              <div key={step} className="flex items-center gap-1.5 text-xs text-gray-500">
                <div
                  className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"
                  style={{ animationDelay: `${i * 200}ms` }}
                />
                {step}
                {i < 3 && <span className="text-gray-300 mx-1">·</span>}
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-400">This usually takes 8–12 seconds</p>
        </div>
      )}
    </div>
  );
}
