import { NextResponse } from 'next/server';
import { execute } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: Request) {
  try {
    const { event_type, kit_id, asset_id, platform } = await request.json();
    const id = uuidv4();
    
    await execute(
      `INSERT INTO kpi_events (id, event_type, kit_id, asset_id, platform) 
       VALUES ('${id}', '${event_type}', '${kit_id}', '${asset_id}', '${platform}')`
    );
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('KPI Logging Error:', error);
    return NextResponse.json({ error: 'Failed to log KPI' }, { status: 500 });
  }
}
