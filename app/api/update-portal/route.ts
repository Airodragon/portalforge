import { NextRequest, NextResponse } from 'next/server';
import { updatePortalConfig } from '@/lib/ai/update-portal';
import { createClient } from '@/lib/supabase/server';
import { PortalConfig } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const { id, prompt, currentConfig } = await req.json() as {
      id: string;
      prompt: string;
      currentConfig: PortalConfig;
    };

    if (!id || !prompt || !currentConfig) {
      return NextResponse.json({ error: 'id, prompt, and currentConfig are required' }, { status: 400 });
    }

    const updatedConfig = await updatePortalConfig(currentConfig, prompt);

    const supabase = await createClient();
    const { error } = await supabase
      .from('portals')
      .update({ config: updatedConfig, name: updatedConfig.name })
      .eq('id', id);

    if (error) throw error;

    return NextResponse.json({ config: updatedConfig });
  } catch (err) {
    console.error('Update portal error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Update failed' },
      { status: 500 }
    );
  }
}
