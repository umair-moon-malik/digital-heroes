import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const options = {};

/** @type {Promise<MongoClient> | undefined} */
let clientPromise;

/**
 * Returns a Promise that resolves to a connected MongoClient.
 * Throws if MONGODB_URI is not set.
 *
 * Connection is cached in development to survive hot-reloads.
 * In production, a new client is created per module instance (Vercel caches these).
 */
function getClientPromise() {
  if (!uri) {
    throw new Error(
      'MONGODB_URI is not defined. Add it to .env.local (see .env.example).'
    );
  }

  if (process.env.NODE_ENV === 'development') {
    // Reuse the connection across hot reloads in dev.
    if (!global._mongoClientPromise) {
      const client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect();
    }
    return global._mongoClientPromise;
  }

  // Production: create once per module instance.
  if (!clientPromise) {
    const client = new MongoClient(uri, options);
    clientPromise = client.connect();
  }
  return clientPromise;
}

export default getClientPromise;

/**
 * Get the portfolios collection.
 * @returns {Promise<import('mongodb').Collection>}
 */
export async function getPortfoliosCollection() {
  const client = await getClientPromise();
  return client.db('portfoliomaker').collection('portfolios');
}
