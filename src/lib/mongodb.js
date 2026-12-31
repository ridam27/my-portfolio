import { MongoClient } from 'mongodb';

const DB_NAME = process.env.MONGODB_DB || 'ridam_portfolio';

let cachedPromise = globalThis._mongoClientPromise || null;

export async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in environment variables.');
  }

  if (!cachedPromise) {
    const client = new MongoClient(uri);
    cachedPromise = client.connect().catch((err) => {
      cachedPromise = null;
      if (process.env.NODE_ENV !== 'production') {
        globalThis._mongoClientPromise = null;
      }
      throw err;
    });

    if (process.env.NODE_ENV !== 'production') {
      globalThis._mongoClientPromise = cachedPromise;
    }
  }

  const client = await cachedPromise;
  return client.db(DB_NAME);
}
