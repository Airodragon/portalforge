'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PromptForm } from '@/components/create/PromptForm';
import { OpenApiUploader } from '@/components/create/OpenApiUploader';
import Link from 'next/link';
import { ArrowLeft, FileCode2, Sparkles, Zap } from 'lucide-react';

function CreatePageInner() {
  const searchParams = useSearchParams();
  const [tab, setTab] = useState<'prompt' | 'openapi'>('prompt');

  useEffect(() => {
    if (searchParams.get('tab') === 'openapi') {
      setTab('openapi');
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center gap-3">
          <Link href="/" className="text-gray-400 hover:text-gray-600 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-sm">PortalForge AI</span>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Build your developer portal
          </h1>
          <p className="text-gray-500 text-lg">
            Describe your API or upload a spec. Your portal will be ready in seconds.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-gray-100 rounded-xl mb-8">
          <button
            onClick={() => setTab('prompt')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              tab === 'prompt'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            Text Prompt
          </button>
          <button
            onClick={() => setTab('openapi')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
              tab === 'openapi'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FileCode2 className="w-4 h-4" />
            OpenAPI Spec
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          {tab === 'prompt' ? <PromptForm /> : <OpenApiUploader />}
        </div>

        <p className="text-xs text-center text-gray-400 mt-6">
          Generation typically takes 8–15 seconds · Powered by GPT-4o
        </p>
      </main>
    </div>
  );
}

export default function CreatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50" />}>
      <CreatePageInner />
    </Suspense>
  );
}
