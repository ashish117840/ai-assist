import { Router } from 'express';
import { GoogleGenAI } from '@google/genai';
import Conversation from '../models/Conversation.js';

const router = Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

router.post('/:id/messages', async (req, res) => {
  const content = typeof req.body?.content === 'string' ? req.body.content.trim() : '';
  if (!content || content.length > 30000) {
    return res.status(400).json({ error: 'Message must contain 1–30,000 characters.' });
  }

  const conversation = await Conversation.findById(req.params.id);
  if (!conversation) return res.status(404).json({ error: 'Conversation not found.' });

  const isRetry = conversation.messages.at(-1)?.role === 'user' && conversation.messages.at(-1)?.content === content;
  const hasUserMessage = conversation.messages.some((message) => message.role === 'user');
  if (!isRetry) conversation.messages.push({ role: 'user', content });
  if (!hasUserMessage) {
    conversation.title = content.slice(0, 60) + (content.length > 60 ? '…' : '');
  }
  await conversation.save();

  try {
    const contents = conversation.messages.map(({ role, content: text }) => ({
      role: role === 'assistant' ? 'model' : 'user',
      parts: [{ text }],
    }));
    const result = await ai.models.generateContent({
      model,
      contents,
      config: { systemInstruction: 'You are AskAnything AI, a helpful, accurate, friendly assistant. Explain clearly and use markdown when it improves readability.' },
    });
    const answer = result.text?.trim();
    if (!answer) throw new Error('The AI returned an empty response. Please try again.');
    conversation.messages.push({ role: 'assistant', content: answer });
    await conversation.save();
    res.status(201).json({
      userMessage: conversation.messages.at(-2),
      message: conversation.messages.at(-1),
      title: conversation.title,
      updatedAt: conversation.updatedAt,
    });
  } catch (error) {
    console.error('Gemini request failed:', error.message);
    res.status(502).json({ error: 'AskAnything could not get a response right now. Please try again.' });
  }
});

export default router;
