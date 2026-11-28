import { AlertCircle, RefreshCw } from 'lucide-react';

export function ErrorMessage({ message, onRetry }) {
  if (!message) return null;
  return (
    <div className="error-card" role="alert">
      <AlertCircle size={18} />
      <p>{message}</p>
      {onRetry && <button onClick={onRetry}><RefreshCw size={14} /> Retry</button>}
    </div>
  );
}
