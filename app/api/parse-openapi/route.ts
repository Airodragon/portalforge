import { NextRequest, NextResponse } from 'next/server';
import { parseOpenApiToPortalConfig } from '@/lib/openapi/parser';
import { createClient } from '@/lib/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const { spec } = await req.json();

    if (!spec || typeof spec !== 'string') {
      return NextResponse.json({ error: 'OpenAPI spec is required' }, { status: 400 });
    }

    const config = await parseOpenApiToPortalConfig(spec);

    const supabase = await createClient();
    const { data, error } = await supabase
      .from('portals')
      .insert({ name: config.name, config })
      .select('id')
      .single();

    if (error) throw error;

    return NextResponse.json({ id: data.id, config });
  } catch (err) {
    console.error('Parse OpenAPI error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Parsing failed' },
      { status: 500 }
    );
  }
}
