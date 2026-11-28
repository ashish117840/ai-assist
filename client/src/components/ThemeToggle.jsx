import { Moon, Sun } from 'lucide-react';
import { useChat } from '../context/ChatContext.jsx';

export function ThemeToggle() {
  const { theme, setTheme } = useChat();
  const nextTheme = theme === 'light' ? 'dark' : 'light';
  return (
    <button className="icon-button theme-toggle" onClick={() => setTheme(nextTheme)} aria-label={`Switch to ${nextTheme} mode`} title={`Switch to ${nextTheme} mode`}>
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}
