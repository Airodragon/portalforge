import { createClient } from '@/lib/supabase/server';
import { PortalConfig } from '@/lib/types';
import { ChangelogSection } from '@/components/portal/sections/ChangelogSection';
import { notFound } from 'next/navigation';

interface ChangelogPageProps {
  params: Promise<{ id: string }>;
}

export default async function ChangelogPage({ params }: ChangelogPageProps) {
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
    <div className="max-w-3xl mx-auto px-8 py-10">
      <div className="mb-8">
        <h1
          className="text-3xl font-bold mb-2"
          style={{ color: config.theme.foregroundColor }}
        >
          Changelog
        </h1>
        <p
          className="text-base opacity-60"
          style={{ color: config.theme.foregroundColor }}
        >
          Release history and version notes for {config.name}
        </p>
      </div>
      <ChangelogSection config={config} />
    </div>
  );
}
