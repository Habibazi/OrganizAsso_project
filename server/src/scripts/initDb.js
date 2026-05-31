import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { connectDb, closeDb } from '../config/db.js';

dotenv.config();

const db = await connectDb();
const email = process.env.ADMIN_EMAIL || 'admin@organizasso.fr';
const existingAdmin = await db.collection('users').findOne({ email });

if (!existingAdmin) {
  const now = new Date();
  await db.collection('users').insertOne({
    name: process.env.ADMIN_NAME || 'Administrateur',
    email,
    passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin123!', 10),
    role: 'admin',
    status: 'validated',
    createdAt: now,
    updatedAt: now
  });
  console.log(`Admin créé : ${email}`);
} else {
  console.log(`Admin déjà existant : ${email}`);
}

await closeDb();
