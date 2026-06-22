import { AlertCircle, CheckCircle2, Inbox } from 'lucide-react';

export function Alert({ type = 'error', children }) {
  const Icon = type === 'success' ? CheckCircle2 : AlertCircle;
  return (
    <div className={`alert alert--${type}`} role="alert">
      <Icon size={18} />
      <span>{children}</span>
    </div>
  );
}

export function LoadingState({ label = 'Memuat data...' }) {
  return (
    <div className="state-panel">
      <span className="spinner" />
      <p>{label}</p>
    </div>
  );
}

export function EmptyState({ title, description }) {
  return (
    <div className="state-panel">
      <Inbox size={40} strokeWidth={1.5} />
      <strong>{title}</strong>
      <p>{description}</p>
    </div>
  );
}
