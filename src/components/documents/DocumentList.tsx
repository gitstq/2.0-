import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import type { Document } from '../../types';
import DocumentItem from './DocumentItem';
import EmptyState from '../common/EmptyState';

interface DocumentListProps {
  documents: Document[];
  currentDocumentId?: string;
  onSelectDocument: (doc: Document) => void;
  onCreateDocument: () => void;
  onDeleteDocument: (id: string) => void;
}

export default function DocumentList({
  documents,
  currentDocumentId,
  onSelectDocument,
  onCreateDocument,
  onDeleteDocument,
}: DocumentListProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDocuments = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-72 border-r border-border-warm bg-cream/30 flex flex-col h-full">
      <div className="px-3 py-3 border-b border-border-warm">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-serif text-sm font-semibold text-ink">文档列表</h2>
          <button
            onClick={onCreateDocument}
            className="p-1 rounded text-ink-muted hover:text-soft-orange hover:bg-cream transition-colors"
            title="新建文档"
          >
            <Plus size={16} />
          </button>
        </div>
        <div className="relative">
          <Search size={13} className="absolute left-2 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input
            type="text"
            placeholder="搜索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-7 pr-2 py-1.5 text-xs bg-paper border border-border-warm rounded-md placeholder:text-ink-muted/40 focus:outline-none focus:border-soft-orange/40 transition-colors"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredDocuments.length === 0 ? (
          <EmptyState
            title="暂无文档"
            description="创建你的第一篇文档，开始写作之旅"
            action={
              <button
                onClick={onCreateDocument}
                className="px-4 py-1.5 text-sm bg-soft-orange text-paper rounded-md hover:bg-soft-orange/90 transition-colors"
              >
                创建文档
              </button>
            }
          />
        ) : (
          <div className="py-1">
            {filteredDocuments.map(doc => (
              <DocumentItem
                key={doc.id}
                document={doc}
                isActive={doc.id === currentDocumentId}
                onSelect={() => onSelectDocument(doc)}
                onDelete={() => onDeleteDocument(doc.id)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="px-3 py-2 border-t border-border-warm">
        <p className="text-[10px] text-ink-muted/50">{documents.length} 篇文档</p>
      </div>
    </div>
  );
}
