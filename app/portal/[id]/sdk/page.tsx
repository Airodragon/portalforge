import { createClient } from '@/lib/supabase/server';
import { PortalConfig } from '@/lib/types';
import { SdkSection } from '@/components/portal/sections/SdkSection';
import { notFound } from 'next/navigation';

interface SdkPageProps {
  params: Promise<{ id: string }>;
}

export default async function SdkPage({ params }: SdkPageProps) {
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
          SDK Examples
        </h1>
        <p
          className="text-base opacity-60"
          style={{ color: config.theme.foregroundColor }}
        >
          Ready-to-use code examples for JavaScript, Python, and cURL
        </p>
      </div>
      <SdkSection config={config} />
    </div>
  );
}
