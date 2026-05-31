import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';
import { getDb } from '../config/db.js';
import { serializeUser } from '../controllers/userController.js';

export async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) {
      res.status(401);
      throw new Error('Token manquant');
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'change_this_secret');
    const user = await getDb().collection('users').findOne({ _id: new ObjectId(decoded.id) });
    if (!user) {
      res.status(401);
      throw new Error('Utilisateur introuvable');
    }
    req.user = serializeUser(user);
    next();
  } catch (error) {
    next(error);
  }
}

export function requireValidated(req, res, next) {
  if (req.user?.status === 'validated' || req.user?.role === 'admin') return next();
  res.status(403);
  next(new Error('Compte non validé par un administrateur'));
}

export function requireAdmin(req, res, next) {
  if (req.user?.role === 'admin') return next();
  res.status(403);
  next(new Error('Accès réservé aux administrateurs'));
}
