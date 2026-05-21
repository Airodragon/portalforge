import { NextRequest, NextResponse } from 'next/server';
import { generatePortalConfig } from '@/lib/ai/generate-portal';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    const config = await generatePortalConfig(prompt.trim());

    const supabase = await createClient();
    const { data, error } = await supabase
      .from('portals')
      .insert({ name: config.name, config })
      .select('id')
      .single();

    if (error) throw error;

    return NextResponse.json({ id: data.id, config });
  } catch (err) {
    console.error('Generate portal error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Generation failed' },
      { status: 500 }
    );
  }
}
