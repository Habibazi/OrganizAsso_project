import { MongoClient } from 'mongodb';

let client;
let db;

export async function connectDb() {
  if (db) return db;
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
  const dbName = process.env.DB_NAME || 'organizasso';
  client = new MongoClient(uri);
  await client.connect();
  db = client.db(dbName);
  const usersCollection = db.collection('users');
  await usersCollection.createIndex({ email: 1 }, { unique: true });
  await usersCollection.createIndex({ status: 1 });
  await usersCollection.createIndex({ role: 1 });

  const messagesCollection = db.collection('messages');
  await messagesCollection.createIndex({ forum: 1, createdAt: -1 });
  await messagesCollection.createIndex({ authorId: 1 });

  const messageIndexes = await messagesCollection.indexes();
  const hasTextIndex = messageIndexes.some((index) => index.key && index.key._fts === 'text');
  if (!hasTextIndex) {
    await messagesCollection.createIndex({ content: 'text' });
  }
  return db;
}

export function getDb() {
  if (!db) throw new Error('Base de données non connectée');
  return db;
}

export async function closeDb() {
  if (client) await client.close();
  client = undefined;
  db = undefined;
}
