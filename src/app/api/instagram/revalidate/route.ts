import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

/**
 * On-demand refresh of the Instagram feed cache.
 *
 *   POST /api/instagram/revalidate
 *   Authorization: Bearer <INSTAGRAM_REVALIDATE_SECRET>
 *
 * Call it from a cron job or a Make/Zapier "new Instagram post" trigger to show
 * new posts immediately instead of waiting for the hourly refresh.
 */
export async function POST(request: Request) {
  const secret = process.env.INSTAGRAM_REVALIDATE_SECRET?.trim();
  const provided = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '');

  if (!secret || provided !== secret) {
    return NextResponse.json({ ok: false, message: 'Unauthorized' }, { status: 401 });
  }

  revalidateTag('instagram', { expire: 0 });
  return NextResponse.json({ ok: true, revalidatedAt: new Date().toISOString() });
}
