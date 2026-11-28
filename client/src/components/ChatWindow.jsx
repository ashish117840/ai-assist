import { useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext.jsx';
import { Header } from './Header.jsx';
import { WelcomeScreen } from './WelcomeScreen.jsx';
import { MessageBubble } from './MessageBubble.jsx';
import { ChatInput } from './ChatInput.jsx';
import { TypingIndicator } from './TypingIndicator.jsx';
import { ErrorMessage } from './ErrorMessage.jsx';

export function ChatWindow({ onOpenSidebar }) {
  const { messages, sending, loading, error, sendMessage, retryMessage, activeId, setError } = useChat();
  const bottomRef = useRef(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, sending]);
  const submit = (text) => { setError(''); sendMessage(text); };
  return (
    <main className="chat-panel">
      <Header onOpenSidebar={onOpenSidebar} />
      <section className="chat-scroll" aria-live="polite">
        {loading ? <div className="loading-state"><span className="loader" />Opening your conversation…</div> : messages.length === 0 ? <WelcomeScreen onPrompt={submit} /> : (
          <div className="conversation-thread">
            {messages.map((message) => <MessageBubble key={message._id || `${message.role}-${message.createdAt}`} message={message} />)}
            {sending && <TypingIndicator />}
            {error && <ErrorMessage message={error} onRetry={retryMessage} />}
            <div ref={bottomRef} />
          </div>
        )}
        {messages.length === 0 && error && <div className="empty-error"><ErrorMessage message={error} /></div>}
      </section>
      <ChatInput onSend={submit} disabled={sending || loading} />
      <span className="chat-id-sr" aria-hidden="true">{activeId || ''}</span>
    </main>
  );
}
