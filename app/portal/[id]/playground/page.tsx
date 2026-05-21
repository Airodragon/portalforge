import { createClient } from '@/lib/supabase/server';
import { PortalConfig } from '@/lib/types';
import { PlaygroundSection } from '@/components/portal/sections/PlaygroundSection';
import { notFound } from 'next/navigation';

interface PlaygroundPageProps {
  params: Promise<{ id: string }>;
}

export default async function PlaygroundPage({ params }: PlaygroundPageProps) {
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
    <div className="max-w-5xl mx-auto px-8 py-10">
      <div className="mb-8">
        <h1
          className="text-3xl font-bold mb-2"
          style={{ color: config.theme.foregroundColor }}
        >
          API Playground
        </h1>
        <p
          className="text-base opacity-60"
          style={{ color: config.theme.foregroundColor }}
        >
          Interactively test API endpoints. Select an endpoint, edit the request, and see the response.
        </p>
      </div>
      <PlaygroundSection config={config} />
    </div>
  );
}
