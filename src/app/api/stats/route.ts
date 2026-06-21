import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
  try {
    const kitsCount = await query<any>('SELECT COUNT(*) as count FROM kits');
    const assetsCount = await query<any>('SELECT COUNT(*) as count FROM kit_assets');
    const copyEvents = await query<any>("SELECT COUNT(*) as count FROM kpi_events WHERE event_type = 'copy_to_clipboard'");
    const recentKits = await query<any>('SELECT * FROM kits ORDER BY created_at DESC LIMIT 5');

    return NextResponse.json({
      totalKits: kitsCount[0]?.count || 0,
      totalAssets: assetsCount[0]?.count || 0,
      totalCopies: copyEvents[0]?.count || 0,
      recentKits
    });
  } catch (error) {
    console.error('Stats Error:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
