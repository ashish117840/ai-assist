import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const ChatContext = createContext(null);
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [theme, setTheme] = useState(() => localStorage.getItem('askanything-theme') || 'light');

  const refreshConversations = useCallback(async () => {
    try {
      const { data } = await api.get('/conversations');
      setConversations(data);
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Could not load chat history. Check your connection.');
    }
  }, []);

  useEffect(() => { refreshConversations(); }, [refreshConversations]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('askanything-theme', theme);
  }, [theme]);

  const newChat = useCallback(async () => {
    setError('');
    setMessages([]);
    setActiveId(null);
  }, []);

  const selectConversation = useCallback(async (id) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get(`/conversations/${id}`);
      setActiveId(id);
      setMessages(data.messages || []);
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Could not open this conversation.');
    } finally {
      setLoading(false);
    }
  }, []);

  const ensureConversation = useCallback(async () => {
    if (activeId) return activeId;
    const { data } = await api.post('/conversations');
    setActiveId(data.id);
    return data.id;
  }, [activeId]);

  const sendMessage = useCallback(async (rawContent) => {
    const content = rawContent.trim();
    if (!content || sending) return;
    setSending(true);
    setError('');
    const userMessage = { _id: `local-${Date.now()}`, role: 'user', content, createdAt: new Date().toISOString() };
    setMessages((current) => [...current, userMessage]);
    try {
      const conversationId = await ensureConversation();
      const { data } = await api.post(`/chat/${conversationId}/messages`, { content });
      setMessages((current) => [
        ...current.filter((message) => message._id !== userMessage._id),
        data.userMessage,
        data.message,
      ]);
      await refreshConversations();
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Your message could not be sent. Please try again.');
    } finally {
      setSending(false);
    }
  }, [ensureConversation, refreshConversations, sending]);

  const retryMessage = useCallback(async () => {
    const latestUser = [...messages].reverse().find((message) => message.role === 'user');
    if (latestUser) {
      setMessages((current) => current.filter((message) => !String(message._id).startsWith('local-')));
      await sendMessage(latestUser.content);
    }
  }, [messages, sendMessage]);

  const clearConversation = useCallback(async () => {
    if (!activeId) { setMessages([]); return; }
    await api.delete(`/conversations/${activeId}/messages`);
    setMessages([]);
    setError('');
    await refreshConversations();
  }, [activeId, refreshConversations]);

  const deleteConversation = useCallback(async (id) => {
    await api.delete(`/conversations/${id}`);
    setConversations((current) => current.filter((conversation) => conversation.id !== id));
    if (activeId === id) { setActiveId(null); setMessages([]); }
  }, [activeId]);

  const value = useMemo(() => ({
    conversations, activeId, messages, loading, sending, error, theme,
    setError, setTheme, newChat, selectConversation, sendMessage, retryMessage,
    clearConversation, deleteConversation, refreshConversations,
  }), [conversations, activeId, messages, loading, sending, error, theme, newChat, selectConversation, sendMessage, retryMessage, clearConversation, deleteConversation, refreshConversations]);

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used inside ChatProvider');
  return context;
}
