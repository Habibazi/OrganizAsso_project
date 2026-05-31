import { ObjectId } from 'mongodb';
import { getDb } from '../config/db.js';

function serializeMessage(message) {
  return {
    id: message._id.toString(),
    forum: message.forum,
    content: message.content,
    authorId: message.authorId.toString(),
    authorName: message.authorName,
    createdAt: message.createdAt,
    updatedAt: message.updatedAt,
    replies: (message.replies || []).map((reply) => ({
      id: reply._id.toString(),
      content: reply.content,
      authorId: reply.authorId.toString(),
      authorName: reply.authorName,
      createdAt: reply.createdAt,
      updatedAt: reply.updatedAt
    }))
  };
}

function checkForumAccess(req, forum) {
  if (forum === 'private' && req.user.role !== 'admin') {
    const error = new Error('Forum privé réservé aux administrateurs');
    error.status = 403;
    throw error;
  }
}

export async function getMessages(req, res, next) {
  try {
    const forum = req.query.forum || 'public';
    checkForumAccess(req, forum);
    const messages = await getDb().collection('messages').find({ forum }).sort({ createdAt: -1 }).toArray();
    res.json({ data: messages.map(serializeMessage) });
  } catch (error) {
    res.status(error.status || res.statusCode || 500);
    next(error);
  }
}

export async function getMessageById(req, res, next) {
  try {
    const message = await getDb().collection('messages').findOne({ _id: new ObjectId(req.params.id) });
    if (!message) {
      res.status(404);
      throw new Error('Message introuvable');
    }
    checkForumAccess(req, message.forum);
    res.json({ data: serializeMessage(message) });
  } catch (error) {
    res.status(error.status || res.statusCode || 500);
    next(error);
  }
}

export async function createMessage(req, res, next) {
  try {
    const { forum = 'public', content } = req.body;
    if (!content || !content.trim()) {
      res.status(400);
      throw new Error('Contenu obligatoire');
    }
    if (!['public', 'private'].includes(forum)) {
      res.status(400);
      throw new Error('Forum invalide');
    }
    checkForumAccess(req, forum);

    const now = new Date();
    const result = await getDb().collection('messages').insertOne({
      forum,
      content,
      authorId: new ObjectId(req.user.id),
      authorName: req.user.name,
      createdAt: now,
      updatedAt: now,
      replies: []
    });

    const message = await getDb().collection('messages').findOne({ _id: result.insertedId });
    res.status(201).json({ message: 'Message créé', data: serializeMessage(message) });
  } catch (error) {
    res.status(error.status || res.statusCode || 500);
    next(error);
  }
}

export async function replyToMessage(req, res, next) {
  try {
    const { content } = req.body;
    const message = await getDb().collection('messages').findOne({ _id: new ObjectId(req.params.id) });
    if (!message) {
      res.status(404);
      throw new Error('Message introuvable');
    }
    checkForumAccess(req, message.forum);
    if (!content || !content.trim()) {
      res.status(400);
      throw new Error('Contenu de réponse obligatoire');
    }

    const now = new Date();
    await getDb().collection('messages').updateOne(
      { _id: message._id },
      {
        $push: { replies: { _id: new ObjectId(), content, authorId: new ObjectId(req.user.id), authorName: req.user.name, createdAt: now, updatedAt: now } },
        $set: { updatedAt: now }
      }
    );

    const updated = await getDb().collection('messages').findOne({ _id: message._id });
    res.status(201).json({ message: 'Réponse ajoutée', data: serializeMessage(updated) });
  } catch (error) {
    res.status(error.status || res.statusCode || 500);
    next(error);
  }
}

export async function updateMessage(req, res, next) {
  try {
    const { content } = req.body;
    const message = await getDb().collection('messages').findOne({ _id: new ObjectId(req.params.id) });
    if (!message) {
      res.status(404);
      throw new Error('Message introuvable');
    }
    checkForumAccess(req, message.forum);
    if (message.authorId.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Modification interdite');
    }

    await getDb().collection('messages').updateOne({ _id: message._id }, { $set: { content, updatedAt: new Date() } });
    const updated = await getDb().collection('messages').findOne({ _id: message._id });
    res.json({ message: 'Message modifié', data: serializeMessage(updated) });
  } catch (error) {
    res.status(error.status || res.statusCode || 500);
    next(error);
  }
}

export async function deleteMessage(req, res, next) {
  try {
    const message = await getDb().collection('messages').findOne({ _id: new ObjectId(req.params.id) });
    if (!message) {
      res.status(404);
      throw new Error('Message introuvable');
    }
    checkForumAccess(req, message.forum);
    if (message.authorId.toString() !== req.user.id && req.user.role !== 'admin') {
      res.status(403);
      throw new Error('Suppression interdite');
    }
    await getDb().collection('messages').deleteOne({ _id: message._id });
    res.json({ message: 'Message supprimé' });
  } catch (error) {
    res.status(error.status || res.statusCode || 500);
    next(error);
  }
}

export async function searchMessages(req, res, next) {
  try {
    const q = req.query.q || '';
    const forum = req.query.forum || 'public';
    checkForumAccess(req, forum);
    const filter = q.trim()
      ? { forum, $or: [{ content: { $regex: q, $options: 'i' } }, { authorName: { $regex: q, $options: 'i' } }] }
      : { forum };
    const messages = await getDb().collection('messages').find(filter).sort({ createdAt: -1 }).toArray();
    res.json({ data: messages.map(serializeMessage) });
  } catch (error) {
    res.status(error.status || res.statusCode || 500);
    next(error);
  }
}
