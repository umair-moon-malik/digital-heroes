import { getPortfoliosCollection } from '@/lib/mongodb';

/**
 * GET /api/portfolio/[slug]
 * Fetch public portfolio data. Never exposes editToken.
 */
export async function GET(_request, ctx) {
  const { slug } = await ctx.params;

  if (!slug) {
    return Response.json({ error: 'Missing slug.' }, { status: 400 });
  }

  try {
    const collection = await getPortfoliosCollection();
    const portfolio = await collection.findOne(
      { slug: slug.toLowerCase() },
      // Exclude editToken from public responses
      { projection: { editToken: 0, _id: 0 } }
    );

    if (!portfolio) {
      return Response.json({ error: 'Portfolio not found.' }, { status: 404 });
    }

    return Response.json(portfolio);
  } catch (err) {
    console.error('[GET /api/portfolio/[slug]]', err);
    return Response.json({ error: 'Failed to fetch portfolio.' }, { status: 500 });
  }
}
