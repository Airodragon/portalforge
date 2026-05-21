import { createClient } from '@/lib/supabase/server';
import { PortalConfig } from '@/lib/types';
import { ApiDocsSection } from '@/components/portal/sections/ApiDocsSection';
import { notFound } from 'next/navigation';

interface DocsPageProps {
  params: Promise<{ id: string }>;
}

export default async function DocsPage({ params }: DocsPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('portals')
    .select('config')
    .eq('id', id)
    .single();

  if (error || !data) notFound();

  const config = data.config as PortalConfig;

  return (
    <div className="max-w-4xl mx-auto px-8 py-10">
      <div className="mb-8">
        <h1
          className="text-3xl font-bold mb-2"
          style={{ color: config.theme.foregroundColor }}
        >
          API Reference
        </h1>
        <p
          className="text-base opacity-60"
          style={{ color: config.theme.foregroundColor }}
        >
          {config.endpoints.length} endpoints · Base URL:{' '}
          <code
            className="font-mono text-sm px-1.5 py-0.5 rounded"
            style={{
              backgroundColor: config.theme.darkMode
                ? 'rgba(255,255,255,0.1)'
                : 'rgba(0,0,0,0.06)',
            }}
          >
            {config.overview.baseUrl}
          </code>
        </p>
      </div>
      <ApiDocsSection config={config} />
    </div>
  );
}
