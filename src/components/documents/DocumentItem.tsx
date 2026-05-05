import { useState } from 'react';
import { FileText, Trash2 } from 'lucide-react';
import type { Document } from '../../types';

interface DocumentItemProps {
  document: Document;
  isActive: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export default function DocumentItem({ document, isActive, onSelect, onDelete }: DocumentItemProps) {
  const [showDelete, setShowDelete] = useState(false);

  const excerpt = document.content
    ? document.content.slice(0, 80).replace(/[#*_\n]/g, ' ').trim()
    : '空白文档';

  const dateStr = new Date(document.updated_at).toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div
      onMouseEnter={() => setShowDelete(true)}
      onMouseLeave={() => setShowDelete(false)}
      onClick={onSelect}
      className={`group flex items-start gap-2.5 px-3 py-2.5 cursor-pointer transition-colors ${
        isActive
          ? 'bg-sidebar-active border-l-2 border-soft-orange'
          : 'hover:bg-sidebar-hover border-l-2 border-transparent'
      }`}
    >
      <FileText
        size={15}
        className={`mt-0.5 flex-shrink-0 ${isActive ? 'text-soft-orange' : 'text-ink-muted'}`}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h3 className={`text-sm truncate ${isActive ? 'font-medium text-ink' : 'text-ink-light'}`}>
            {document.title || '无标题'}
          </h3>
          {showDelete && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-0.5 rounded text-ink-muted/50 hover:text-danger transition-colors flex-shrink-0"
            >
              <Trash2 size={12} />
            </button>
          )}
        </div>
        <p className="text-xs text-ink-muted/60 truncate mt-0.5">{excerpt}</p>
        <p className="text-[10px] text-ink-muted/40 mt-1">{dateStr}</p>
      </div>
    </div>
  );
}
