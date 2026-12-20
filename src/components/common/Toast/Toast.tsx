import { Star } from 'lucide-react';
import './Toast.css';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div className="toast" role="status" aria-live="polite">
      <Star
        size={15}
        fill="currentColor"
        className="toast__icon"
        aria-hidden="true"
      />
      <span className="toast__message">{message}</span>
    </div>
  );
}
