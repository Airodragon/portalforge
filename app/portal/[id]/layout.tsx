import { createClient } from '@/lib/supabase/server';
import { PortalConfig } from '@/lib/types';
import { PortalSidebar } from '@/components/portal/PortalSidebar';
import { notFound } from 'next/navigation';

interface PortalLayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

export default async function PortalLayout({ children, params }: PortalLayoutProps) {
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
    <div
      className="min-h-screen flex"
      style={{
        backgroundColor: config.theme.backgroundColor,
        color: config.theme.foregroundColor,
        fontFamily: config.theme.fontFamily,
      }}
    >
      <PortalSidebar config={config} portalId={id} />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
