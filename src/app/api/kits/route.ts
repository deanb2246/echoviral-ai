import { NextResponse } from 'next/server';
import { query, execute } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';
import { generateKitAssets } from '@/lib/generator';

export async function GET() {
  try {
    const kits = await query('SELECT * FROM kits ORDER BY created_at DESC');
    return NextResponse.json(kits);
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch kits' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { source_url, title } = await request.json();
    const id = uuidv4();
    
    await execute(`INSERT INTO kits (id, source_url, title, status) VALUES ('${id}', '${source_url}', '${title}', 'pending')`);
    
    // In a production app, this would be a background job.
    // For this build, we'll run it immediately for the user experience.
    await generateKitAssets(id, title, source_url);
    
    return NextResponse.json({ id, source_url, title, status: 'completed' });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ error: 'Failed to create kit' }, { status: 500 });
  }
}
