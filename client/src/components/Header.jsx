import { Menu, PanelLeftClose, Sparkles } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle.jsx';
import { useChat } from '../context/ChatContext.jsx';

export function Header({ onOpenSidebar }) {
  const { activeId, clearConversation, messages } = useChat();
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onOpenSidebar} aria-label="Open chat history"><Menu size={20} /></button>
      <div className="topbar-brand"><span className="brand-mark small"><Sparkles size={16} /></span><span>AskAnything <span className="brand-ai">AI</span></span></div>
      <div className="topbar-actions">
        {activeId && messages.length > 0 && <button className="icon-button clear-button" onClick={clearConversation} title="Clear this chat" aria-label="Clear this chat"><PanelLeftClose size={18} /></button>}
        <ThemeToggle />
      </div>
    </header>
  );
}
