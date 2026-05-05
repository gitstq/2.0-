import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { Tag, CreateTagData } from '../../types';

interface TagManagerProps {
  tags: Tag[];
  compact?: boolean;
  onCreateTag?: (data: CreateTagData) => void;
  onDeleteTag?: (id: string) => void;
  selectedTagIds?: string[];
  onToggleTag?: (id: string) => void;
}

const TAG_COLORS = [
  '#D4956A', '#7A8B6F', '#8B7E74', '#C45B5B', '#6B8BA4', '#9B7EB8',
  '#B8A47E', '#7EB8A4', '#B87E9B', '#A4B87E',
];

export default function TagManager({
  tags,
  compact = false,
  onCreateTag,
  onDeleteTag,
  selectedTagIds,
  onToggleTag,
}: TagManagerProps) {
  const [showNew, setShowNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newColor, setNewColor] = useState(TAG_COLORS[0]);

  const handleCreate = () => {
    if (!newName.trim() || !onCreateTag) return;
    onCreateTag({ name: newName.trim(), color: newColor });
    setNewName('');
    setNewColor(TAG_COLORS[Math.floor(Math.random() * TAG_COLORS.length)]);
    setShowNew(false);
  };

  return (
    <div>
      <div className={`flex flex-wrap gap-1.5 ${compact ? '' : 'mb-3'}`}>
        {tags.map(tag => (
          <span
            key={tag.id}
            onClick={() => onToggleTag?.(tag.id)}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] transition-all cursor-default ${
              selectedTagIds?.includes(tag.id)
                ? 'ring-1 ring-offset-1 ring-current'
                : ''
            } ${onToggleTag ? 'cursor-pointer hover:opacity-80' : ''}`}
            style={{
              backgroundColor: `${tag.color}18`,
              color: tag.color,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: tag.color }}
            />
            {tag.name}
            {onDeleteTag && !compact && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteTag(tag.id);
                }}
                className="ml-0.5 p-0.5 rounded hover:bg-black/5 transition-colors"
              >
                <X size={10} />
              </button>
            )}
          </span>
        ))}

        {onCreateTag && (
          <button
            onClick={() => setShowNew(true)}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] text-ink-muted hover:text-ink hover:bg-cream transition-colors"
          >
            <Plus size={10} />
            {compact ? '' : '新标签'}
          </button>
        )}
      </div>

      {showNew && (
        <div className="animate-fade-in p-2 bg-paper border border-border-warm rounded-md">
          <input
            type="text"
            placeholder="标签名称"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreate();
              if (e.key === 'Escape') { setShowNew(false); setNewName(''); }
            }}
            autoFocus
            className="w-full px-2 py-1 text-xs bg-transparent border border-border-warm rounded placeholder:text-ink-muted/40 focus:outline-none focus:border-soft-orange/40 mb-2"
          />
          <div className="flex flex-wrap gap-1 mb-2">
            {TAG_COLORS.map(color => (
              <button
                key={color}
                onClick={() => setNewColor(color)}
                className={`w-5 h-5 rounded-full transition-transform ${
                  newColor === color ? 'ring-2 ring-offset-1 ring-ink/30 scale-110' : ''
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="flex gap-1">
            <button
              onClick={handleCreate}
              className="px-2 py-0.5 text-xs bg-soft-orange text-paper rounded hover:bg-soft-orange/90 transition-colors"
            >
              创建
            </button>
            <button
              onClick={() => { setShowNew(false); setNewName(''); }}
              className="px-2 py-0.5 text-xs text-ink-muted hover:text-ink transition-colors"
            >
              取消
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
