import ReactMarkdown from 'react-markdown';
import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export function MessageBubble({ message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';
  const copy = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };
  return (
    <article className={`message-row ${isUser ? 'user-row' : 'assistant-row'}`}>
      {!isUser && <span className="assistant-avatar">✦</span>}
      <div className={`message-content ${isUser ? 'user-message' : 'assistant-message'}`}>
        <div className="message-label">{isUser ? 'You' : 'AskAnything'}</div>
        <div className="markdown-body"><ReactMarkdown>{message.content}</ReactMarkdown></div>
        {!isUser && <button className="copy-button" onClick={copy} aria-label="Copy response" title="Copy response">{copied ? <Check size={15} /> : <Copy size={15} />}</button>}
      </div>
    </article>
  );
}
