import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';
import { getDb } from '../config/db.js';

export function serializeUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
}

function createToken(user) {
  return jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET || 'change_this_secret', { expiresIn: '7d' });
}

export async function signup(req, res, next) {
  try {
    const { name, email, password, password2 } = req.body;
    if (!name || !email || !password || !password2) {
      res.status(400);
      throw new Error('Tous les champs sont obligatoires');
    }
    if (password !== password2) {
      res.status(400);
      throw new Error('Les mots de passe ne correspondent pas');
    }

    const db = getDb();
    const existingUser = await db.collection('users').findOne({ email: email.toLowerCase() });
    if (existingUser) {
      res.status(409);
      throw new Error('Email déjà utilisé');
    }

    const now = new Date();
    const result = await db.collection('users').insertOne({
      name,
      email: email.toLowerCase(),
      passwordHash: await bcrypt.hash(password, 10),
      role: 'member',
      status: 'pending',
      createdAt: now,
      updatedAt: now
    });

    const user = await db.collection('users').findOne({ _id: result.insertedId });
    res.status(201).json({ message: 'Compte créé. Il attend la validation admin.', user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400);
      throw new Error('Email et mot de passe obligatoires');
    }

    const user = await getDb().collection('users').findOne({ email: email.toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      res.status(401);
      throw new Error('Identifiants incorrects');
    }
    if (user.status === 'rejected') {
      res.status(403);
      throw new Error('Compte refusé');
    }

    res.json({ token: createToken(user), user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}

export function logout(req, res) {
  res.json({ message: 'Déconnexion réussie' });
}

export function getMe(req, res) {
  res.json({ user: req.user });
}

export async function getUsers(req, res, next) {
  try {
    const users = await getDb().collection('users').find({ status: 'validated' }).sort({ name: 1 }).toArray();
    res.json({ users: users.map(serializeUser) });
  } catch (error) {
    next(error);
  }
}

export async function getUserById(req, res, next) {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      res.status(400);
      throw new Error('Identifiant invalide');
    }
    const user = await getDb().collection('users').findOne({ _id: new ObjectId(req.params.id) });
    if (!user) {
      res.status(404);
      throw new Error('Utilisateur introuvable');
    }
    res.json({ user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function updateUser(req, res, next) {
  try {
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Modification interdite');
    }
    const allowed = {};
    if (req.body.name) allowed.name = req.body.name;
    if (!Object.keys(allowed).length) {
      res.status(400);
      throw new Error('Aucun champ à modifier');
    }
    allowed.updatedAt = new Date();

    await getDb().collection('users').updateOne({ _id: new ObjectId(req.params.id) }, { $set: allowed });
    const user = await getDb().collection('users').findOne({ _id: new ObjectId(req.params.id) });
    res.json({ message: 'Utilisateur mis à jour', user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}
