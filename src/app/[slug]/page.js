import { notFound } from 'next/navigation';
import { getPortfoliosCollection } from '@/lib/mongodb';
import MinimalTheme from '@/components/portfolio/MinimalTheme';
import BoldTheme from '@/components/portfolio/BoldTheme';

// Force dynamic rendering — this page reads from DB at request time.
// Without this, Next.js tries to statically render at build time, failing
// because no real MongoDB connection exists at build.
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  try {
    const collection = await getPortfoliosCollection();
    const portfolio = await collection.findOne(
      { slug },
      { projection: { name: 1, title: 1, bio: 1, _id: 0 } }
    );
    if (!portfolio) return { title: 'Portfolio Not Found' };
    return {
      title: `${portfolio.name} — ${portfolio.title}`,
      description: portfolio.bio?.slice(0, 160) || `${portfolio.name}'s portfolio`,
    };
  } catch {
    return { title: 'Portfolio' };
  }
}

export default async function PortfolioPage({ params }) {
  const { slug } = await params;

  let portfolio;
  try {
    const collection = await getPortfoliosCollection();
    portfolio = await collection.findOne(
      { slug },
      { projection: { editToken: 0, _id: 0 } } // never expose editToken
    );
  } catch (err) {
    console.error('[PortfolioPage] DB error:', err);
    notFound();
  }

  if (!portfolio) {
    notFound();
  }

  if (portfolio.theme === 'bold') {
    return <BoldTheme portfolio={portfolio} />;
  }

  return <MinimalTheme portfolio={portfolio} />;
}
