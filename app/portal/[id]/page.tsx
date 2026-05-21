import { createClient } from '@/lib/supabase/server';
import { PortalConfig } from '@/lib/types';
import { HeroSection } from '@/components/portal/sections/HeroSection';
import { notFound } from 'next/navigation';

interface PortalPageProps {
  params: Promise<{ id: string }>;
}

export default async function PortalOverviewPage({ params }: PortalPageProps) {
  const { id } = await params;
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('portals')
    .select('config')
    .eq('id', id)
    .single();

  if (error || !data) notFound();

  const config = data.config as PortalConfig;

  return <HeroSection config={config} portalId={id} />;
}
