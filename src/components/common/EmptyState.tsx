import { type ReactNode } from 'react';
import { FileText } from 'lucide-react';

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export default function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="mb-4 text-ink-muted/40">
        {icon || <FileText size={48} strokeWidth={1} />}
      </div>
      <h3 className="font-serif text-lg font-semibold text-ink-muted mb-2">{title}</h3>
      <p className="text-sm text-ink-muted/70 max-w-xs mb-6">{description}</p>
      {action}
    </div>
  );
}
