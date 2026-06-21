import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const kits = await query<any>(`SELECT * FROM kits WHERE id = '${id}'`);
    
    if (kits.length === 0) {
      return NextResponse.json({ error: 'Kit not found' }, { status: 404 });
    }
    
    const assets = await query<any>(`SELECT * FROM kit_assets WHERE kit_id = '${id}'`);
    
    return NextResponse.json({ ...kits[0], assets });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch kit' }, { status: 500 });
  }
}
