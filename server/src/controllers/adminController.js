import { ObjectId } from 'mongodb';
import { getDb } from '../config/db.js';
import { serializeUser } from './userController.js';

async function updateUserStatus(id, status) {
  await getDb().collection('users').updateOne({ _id: new ObjectId(id) }, { $set: { status, updatedAt: new Date() } });
  return getDb().collection('users').findOne({ _id: new ObjectId(id) });
}

async function updateUserRole(id, role) {
  await getDb().collection('users').updateOne({ _id: new ObjectId(id) }, { $set: { role, updatedAt: new Date() } });
  return getDb().collection('users').findOne({ _id: new ObjectId(id) });
}

export async function getPendingUsers(req, res, next) {
  try {
    const users = await getDb().collection('users').find({ status: 'pending' }).sort({ createdAt: 1 }).toArray();
    res.json({ users: users.map(serializeUser) });
  } catch (error) {
    next(error);
  }
}

export async function validateUser(req, res, next) {
  try {
    const user = await updateUserStatus(req.params.id, 'validated');
    res.json({ message: 'Utilisateur validé', user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function rejectUser(req, res, next) {
  try {
    const user = await updateUserStatus(req.params.id, 'rejected');
    res.json({ message: 'Utilisateur refusé', user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function promoteUser(req, res, next) {
  try {
    const user = await updateUserRole(req.params.id, 'admin');
    res.json({ message: 'Utilisateur promu administrateur', user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function demoteUser(req, res, next) {
  try {
    const user = await updateUserRole(req.params.id, 'member');
    res.json({ message: 'Utilisateur rétrogradé membre', user: serializeUser(user) });
  } catch (error) {
    next(error);
  }
}

export async function getAdminMessages(req, res, next) {
  try {
    const messages = await getDb().collection('messages').find({ forum: 'private' }).sort({ createdAt: -1 }).toArray();
    res.json({ data: messages.map((message) => ({ ...message, id: message._id.toString(), authorId: message.authorId.toString() })) });
  } catch (error) {
    next(error);
  }
}
