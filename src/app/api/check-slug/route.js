import { getPortfoliosCollection } from '@/lib/mongodb';
import { isReservedSlug } from '@/lib/reserved-slugs';

/**
 * GET /api/check-slug?slug=xyz
 * Returns whether a given slug is available (not reserved + not taken in DB).
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug')?.toLowerCase().trim();

  if (!slug) {
    return Response.json({ error: 'Missing slug parameter.' }, { status: 400 });
  }

  // Check reserved blocklist first — no DB hit needed
  if (isReservedSlug(slug)) {
    return Response.json({ available: false, reason: 'reserved' });
  }

  try {
    const collection = await getPortfoliosCollection();
    const existing = await collection.findOne({ slug }, { projection: { _id: 1 } });
    return Response.json({ available: !existing });
  } catch (err) {
    console.error('[GET /api/check-slug]', err);
    return Response.json({ error: 'Failed to check slug.' }, { status: 500 });
  }
}
