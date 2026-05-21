'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { FileCode2, Loader2, Upload, X } from 'lucide-react';

export function OpenApiUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleFile = (f: File) => {
    const ext = f.name.split('.').pop()?.toLowerCase();
    if (!['json', 'yaml', 'yml'].includes(ext || '')) {
      setError('Please upload a JSON or YAML file');
      return;
    }
    setFile(f);
    setError(null);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) handleFile(dropped);
  }, []);

  const handleSubmit = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);

    try {
      const spec = await file.text();
      const res = await fetch('/api/parse-openapi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ spec }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Parsing failed');

      router.push(`/editor/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer
          ${dragging ? 'border-indigo-400 bg-indigo-50' : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'}
        `}
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <input
          id="file-input"
          type="file"
          accept=".json,.yaml,.yml"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />

        {file ? (
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2">
              <FileCode2 className="w-8 h-8 text-indigo-500" />
              <div className="text-left">
                <p className="font-medium text-gray-900 text-sm">{file.name}</p>
                <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(1)} KB</p>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); setFile(null); }}
                className="ml-3 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-indigo-600 font-medium">File ready ✓</p>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto">
              <Upload className="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <p className="text-gray-700 font-medium">Drop your OpenAPI spec here</p>
              <p className="text-sm text-gray-400 mt-1">
                Supports <span className="font-mono">.json</span>,{' '}
                <span className="font-mono">.yaml</span>,{' '}
                <span className="font-mono">.yml</span> — OpenAPI 2.0 and 3.x
              </p>
            </div>
            <p className="text-xs text-gray-400">or click to browse</p>
          </div>
        )}
      </div>

      {error && (
        <div className="text-sm text-red-500 bg-red-50 border border-red-200 px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      <Button
        size="lg"
        disabled={!file || loading}
        onClick={handleSubmit}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-base font-semibold h-12"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Parsing spec & generating portal…
          </>
        ) : (
          <>
            <FileCode2 className="w-4 h-4 mr-2" />
            Generate from OpenAPI Spec
          </>
        )}
      </Button>

      {loading && (
        <p className="text-xs text-center text-gray-400">
          Parsing your spec and enriching with AI… takes about 10–15 seconds
        </p>
      )}

      <p className="text-xs text-center text-gray-400">
        Try with the{' '}
        <a
          href="https://petstore3.swagger.io/api/v3/openapi.json"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-500 underline hover:text-indigo-600"
          onClick={async (e) => {
            e.preventDefault();
            const res = await fetch('https://petstore3.swagger.io/api/v3/openapi.json');
            const text = await res.text();
            const blob = new Blob([text], { type: 'application/json' });
            handleFile(new File([blob], 'petstore.json', { type: 'application/json' }));
          }}
        >
          Petstore example
        </a>
      </p>
    </div>
  );
}
