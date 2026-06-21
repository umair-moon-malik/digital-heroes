import { getPortfoliosCollection } from '@/lib/mongodb';
import { validatePortfolio } from '@/lib/validate';

/**
 * GET /api/portfolio/edit/[token]
 * Fetch full portfolio data for editing (includes all editable fields).
 * Never exposes the raw _id.
 */
export async function GET(_request, ctx) {
  const { token } = await ctx.params;

  if (!token) {
    return Response.json({ error: 'Missing token.' }, { status: 400 });
  }

  try {
    const collection = await getPortfoliosCollection();
    const portfolio = await collection.findOne(
      { editToken: token },
      { projection: { _id: 0 } } // keep editToken so client can confirm it matched
    );

    if (!portfolio) {
      return Response.json({ error: 'Invalid or expired edit token.' }, { status: 404 });
    }

    return Response.json(portfolio);
  } catch (err) {
    console.error('[GET /api/portfolio/edit/[token]]', err);
    return Response.json({ error: 'Failed to fetch portfolio.' }, { status: 500 });
  }
}

/**
 * PUT /api/portfolio/edit/[token]
 * Save edits to an existing portfolio.
 */
export async function PUT(request, ctx) {
  const { token } = await ctx.params;

  if (!token) {
    return Response.json({ error: 'Missing token.' }, { status: 400 });
  }

  let raw;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  // Server-side validation and sanitization
  const { data, errors } = validatePortfolio(raw);
  if (errors) {
    return Response.json({ error: 'Validation failed.', fields: errors }, { status: 422 });
  }

  try {
    const collection = await getPortfoliosCollection();
    const result = await collection.updateOne(
      { editToken: token },
      {
        $set: {
          ...data,
          updatedAt: new Date(),
        },
      }
    );

    if (result.matchedCount === 0) {
      return Response.json({ error: 'Invalid or expired edit token.' }, { status: 404 });
    }

    // Return the updated slug so the client can redirect to the portfolio
    const updated = await collection.findOne(
      { editToken: token },
      { projection: { slug: 1, _id: 0 } }
    );

    return Response.json({ success: true, slug: updated.slug });
  } catch (err) {
    console.error('[PUT /api/portfolio/edit/[token]]', err);
    return Response.json({ error: 'Failed to save portfolio.' }, { status: 500 });
  }
}
