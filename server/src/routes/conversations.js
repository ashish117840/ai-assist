import { Router } from 'express';
import Conversation from '../models/Conversation.js';

const router = Router();

router.get('/', async (_req, res) => {
  const conversations = await Conversation.find({}, 'title updatedAt messages')
    .sort({ updatedAt: -1 })
    .lean();
  res.json(conversations.map(({ _id, title, updatedAt, messages }) => ({
    id: _id,
    title,
    updatedAt,
    messageCount: messages.length,
  })));
});

router.post('/', async (_req, res) => {
  const conversation = await Conversation.create({});
  res.status(201).json({ id: conversation.id, title: conversation.title, messages: [] });
});

router.get('/:id', async (req, res) => {
  const conversation = await Conversation.findById(req.params.id).lean();
  if (!conversation) return res.status(404).json({ error: 'Conversation not found.' });
  res.json({ ...conversation, id: conversation._id });
});

router.delete('/:id', async (req, res) => {
  const result = await Conversation.findByIdAndDelete(req.params.id);
  if (!result) return res.status(404).json({ error: 'Conversation not found.' });
  res.json({ message: 'Conversation deleted.' });
});

router.delete('/:id/messages', async (req, res) => {
  const conversation = await Conversation.findById(req.params.id);
  if (!conversation) return res.status(404).json({ error: 'Conversation not found.' });
  conversation.messages = [];
  conversation.title = 'New chat';
  await conversation.save();
  res.json({ id: conversation.id, title: conversation.title, messages: [] });
});

export default router;
