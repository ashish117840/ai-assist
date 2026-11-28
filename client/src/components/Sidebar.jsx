import { useMemo, useState } from 'react';
import { MessageSquare, MoreHorizontal, Plus, Search, Sparkles, Trash2, X } from 'lucide-react';
import { useChat } from '../context/ChatContext.jsx';

export function Sidebar({ open, onClose }) {
  const { conversations, activeId, newChat, selectConversation, deleteConversation } = useChat();
  const [query, setQuery] = useState('');
  const grouped = useMemo(() => {
    const today = new Date();
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const startOfYesterday = new Date(startOfToday);
    startOfYesterday.setDate(startOfYesterday.getDate() - 1);
    return conversations.filter((conversation) => conversation.title.toLowerCase().includes(query.trim().toLowerCase())).reduce((groups, conversation) => {
      const date = new Date(conversation.updatedAt);
      const key = date >= startOfToday ? 'Today' : date >= startOfYesterday ? 'Yesterday' : 'Previous 7 days';
      (groups[key] ||= []).push(conversation);
      return groups;
    }, {});
  }, [conversations, query]);

  const handleDelete = async (event, id) => {
    event.stopPropagation();
    if (window.confirm('Delete this conversation? This cannot be undone.')) await deleteConversation(id);
  };

  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="sidebar-top">
        <a className="sidebar-logo" href="/" onClick={(event) => event.preventDefault()}><span className="brand-mark"><Sparkles size={18} /></span><span>AskAnything <b>AI</b></span></a>
        <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close sidebar"><X size={19} /></button>
      </div>
      <button className="new-chat-button" onClick={() => { newChat(); onClose(); }}><Plus size={18} /><span>New chat</span></button>
      <label className="sidebar-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search chats" aria-label="Search chats" /></label>
      <div className="history-list">
        {Object.keys(grouped).length === 0 ? <div className="history-empty"><MessageSquare size={19} /><span>{query ? 'No matching conversations.' : 'Your conversations will show up here.'}</span></div> : Object.entries(grouped).map(([group, items]) => (
          <section className="history-group" key={group}>
            <h2>{group}</h2>
            {items.map((conversation) => (
              <button key={conversation.id} className={`history-item ${activeId === conversation.id ? 'history-active' : ''}`} onClick={() => { selectConversation(conversation.id); onClose(); }} title={conversation.title}>
                <MessageSquare size={15} /><span>{conversation.title}</span><span className="history-delete" onClick={(event) => handleDelete(event, conversation.id)} role="button" aria-label={`Delete ${conversation.title}`} title="Delete conversation"><Trash2 size={14} /></span>
              </button>
            ))}
          </section>
        ))}
      </div>
      <div className="sidebar-bottom">
        <div className="profile-avatar">A</div><div className="profile-copy"><strong>AskAnything AI</strong><span>Personal workspace</span></div><button className="icon-button profile-more" aria-label="More options"><MoreHorizontal size={19} /></button>
      </div>
    </aside>
  );
}
