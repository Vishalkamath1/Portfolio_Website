import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export const dynamic = 'force-dynamic';

export async function GET() {
  const timestamp = new Date().toISOString();

  if (!supabase) {
    return NextResponse.json(
      { ok: false, error: 'Supabase client is not configured', timestamp },
      { status: 500 }
    );
  }

  try {
    const { error } = await supabase
      .from('sarang_reviews')
      .select('id')
      .limit(1);

    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message, timestamp },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, timestamp });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Keep-alive query failed', timestamp },
      { status: 500 }
    );
  }
}
