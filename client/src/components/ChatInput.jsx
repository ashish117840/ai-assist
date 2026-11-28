import { ArrowUp, Paperclip } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export function ChatInput({ onSend, disabled }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);
  const submit = () => {
    if (!value.trim() || disabled) return;
    onSend(value);
    setValue('');
  };
  const onKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); submit(); }
  };
  useEffect(() => {
    const area = textareaRef.current;
    if (!area) return;
    area.style.height = 'auto';
    area.style.height = `${Math.min(area.scrollHeight, 180)}px`;
  }, [value]);
  return (
    <div className="composer-wrap">
      <div className="composer">
        <textarea ref={textareaRef} value={value} onChange={(event) => setValue(event.target.value)} onKeyDown={onKeyDown} placeholder="Message AskAnything..." rows={1} maxLength={30000} aria-label="Message AskAnything" />
        <div className="composer-footer">
          <button className="composer-tool" aria-label="Attachments are not available yet" title="Attachments coming soon" disabled><Paperclip size={17} /></button>
          <div className="composer-right"><span className="keyboard-hint">Shift + Enter for a new line</span><button className="send-button" onClick={submit} disabled={!value.trim() || disabled} aria-label="Send message"><ArrowUp size={19} /></button></div>
        </div>
      </div>
      <p className="disclaimer">AskAnything AI can make mistakes. Check important information.</p>
    </div>
  );
}
