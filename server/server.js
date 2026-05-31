import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import { connectDb, closeDb } from './src/config/db.js';
import authRoutes from './src/routes/authRoutes.js';
import userRoutes from './src/routes/userRoutes.js';
import messageRoutes from './src/routes/messageRoutes.js';
import adminRoutes from './src/routes/adminRoutes.js';
import { notFound, errorHandler } from './src/middleware/errorHandler.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 200, message: 'API OrganizAsso opérationnelle' });
});

app.use('/api', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

connectDb()
  .then(() => {
    app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error('Impossible de connecter MongoDB :', error.message);
    process.exit(1);
  });

process.on('SIGINT', async () => {
  await closeDb();
  process.exit(0);
});
