import { MongoClient, Db } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable in .env.local");
}

interface Cached {
  client: MongoClient | null;
  db: Db | null;
  connecting?: Promise<MongoClient> | null;
  failedAt?: number;
}

declare global {
  // eslint-disable-next-line no-var
  var _mongoCached: Cached | undefined;
}

const cached: Cached = global._mongoCached ?? { client: null, db: null };

if (!global._mongoCached) {
  global._mongoCached = cached;
}

// The driver waits 30s by default, which leaves visitors staring at a blank page when the
// database is down. Fail quickly, share one attempt, and pause briefly before trying again.
const SELECTION_TIMEOUT_MS = 5000;
const RETRY_AFTER_MS = 15000;

export async function getDb(): Promise<Db> {
  if (cached.db) return cached.db;
  if (cached.failedAt && Date.now() - cached.failedAt < RETRY_AFTER_MS) {
    throw new Error("Database unavailable (recent connection failure)");
  }

  cached.connecting ??= MongoClient.connect(MONGODB_URI, { serverSelectionTimeoutMS: SELECTION_TIMEOUT_MS });
  try {
    const client = await cached.connecting;
    cached.client = client;
    cached.db = client.db("mkca");
    cached.failedAt = undefined;
    return cached.db;
  } catch (error) {
    cached.failedAt = Date.now();
    throw error;
  } finally {
    cached.connecting = null;
  }
}
