import { v4 as uuidv4 } from 'uuid';
import { getPortfoliosCollection } from '@/lib/mongodb';
import { buildSlug, randomSuffix } from '@/lib/slugify';
import { isReservedSlug } from '@/lib/reserved-slugs';
import { validatePortfolio } from '@/lib/validate';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

/**
 * POST /api/portfolio
 * Create a new portfolio. Rate-limited, validated, slug-deduplicated.
 */
export async function POST(request) {
  // ── Rate limiting ─────────────────────────────────────────────────────────
  const ip = getClientIp(request);
  const { allowed, retryAfterSeconds } = checkRateLimit(ip);
  if (!allowed) {
    return Response.json(
      { error: 'Too many portfolios created. Please try again later.' },
      {
        status: 429,
        headers: { 'Retry-After': String(retryAfterSeconds) },
      }
    );
  }

  // ── Parse body ────────────────────────────────────────────────────────────
  let raw;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  // ── Server-side validation ────────────────────────────────────────────────
  const { data, errors } = validatePortfolio(raw);
  if (errors) {
    return Response.json({ error: 'Validation failed.', fields: errors }, { status: 422 });
  }

  // ── Slug generation ───────────────────────────────────────────────────────
  const collection = await getPortfoliosCollection();

  // Ensure unique indexes exist (idempotent — safe to call repeatedly)
  await collection.createIndex({ slug: 1 }, { unique: true });
  await collection.createIndex({ editToken: 1 }, { unique: true });

  let slug = buildSlug(data.name);
  let slugAttempts = 0;
  const MAX_ATTEMPTS = 10;

  while (slugAttempts < MAX_ATTEMPTS) {
    // Check reserved blocklist first
    if (isReservedSlug(slug)) {
      slug = buildSlug(data.name, true); // force a suffix
      slugAttempts++;
      continue;
    }

    // Check DB uniqueness
    const existing = await collection.findOne({ slug }, { projection: { _id: 1 } });
    if (!existing) break; // slug is available

    slug = `${buildSlug(data.name)}-${randomSuffix()}`;
    slugAttempts++;
  }

  if (slugAttempts >= MAX_ATTEMPTS) {
    // Extremely unlikely — fallback to pure random
    slug = `portfolio-${uuidv4().slice(0, 8)}`;
  }

  // ── Generate edit token ───────────────────────────────────────────────────
  const editToken = uuidv4();

  // ── Insert ────────────────────────────────────────────────────────────────
  const now = new Date();
  const doc = {
    ...data,
    slug,
    editToken,
    createdAt: now,
    updatedAt: now,
  };

  try {
    await collection.insertOne(doc);
  } catch (err) {
    // Handle rare duplicate key race conditions
    if (err.code === 11000) {
      return Response.json(
        { error: 'Slug conflict. Please try again.' },
        { status: 409 }
      );
    }
    console.error('[POST /api/portfolio]', err);
    return Response.json({ error: 'Failed to create portfolio.' }, { status: 500 });
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  return Response.json(
    {
      slug,
      editToken,
      portfolioUrl: `${baseUrl}/${slug}`,
      editUrl: `${baseUrl}/edit/${editToken}`,
    },
    { status: 201 }
  );
}
