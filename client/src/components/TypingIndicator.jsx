export function TypingIndicator() {
  return (
    <div className="typing-row" role="status" aria-label="AskAnything AI is thinking">
      <span className="assistant-avatar">✦</span>
      <div className="typing-bubble"><span /><span /><span /></div>
    </div>
  );
}
