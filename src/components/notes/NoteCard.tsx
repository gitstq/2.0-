import { useState, useRef, useEffect } from 'react';
import { Trash2, Pencil } from 'lucide-react';
import type { Note } from '../../types';

interface NoteCardProps {
  note: Note;
  onUpdate: (data: Partial<Note>) => void;
  onDelete: () => void;
}

export default function NoteCard({ note, onUpdate, onDelete }: NoteCardProps) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [showActions, setShowActions] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing && titleRef.current) {
      titleRef.current.focus();
    }
  }, [editing]);

  const handleSave = () => {
    onUpdate({ title: title.trim(), content: content.trim() });
    setEditing(false);
  };

  const handleCancel = () => {
    setTitle(note.title);
    setContent(note.content);
    setEditing(false);
  };

  const dateStr = new Date(note.updated_at).toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      className="note-card-shadow rounded-lg p-4 transition-all duration-200 group relative"
      style={{ backgroundColor: note.color || '#F5EDE3' }}
    >
      {showActions && !editing && (
        <div className="absolute top-2 right-2 flex gap-1 animate-fade-in">
          <button
            onClick={() => setEditing(true)}
            className="p-1 rounded bg-paper/60 text-ink-muted hover:text-ink transition-colors"
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={onDelete}
            className="p-1 rounded bg-paper/60 text-ink-muted hover:text-danger transition-colors"
          >
            <Trash2 size={12} />
          </button>
        </div>
      )}

      {editing ? (
        <div>
          <input
            ref={titleRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full font-serif text-sm font-semibold bg-transparent border-none outline-none placeholder:text-ink-muted/30 mb-2"
            placeholder="标题"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full text-xs bg-transparent border-none outline-none resize-none min-h-[60px] placeholder:text-ink-muted/30"
            placeholder="内容"
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSave}
              className="px-2 py-0.5 text-xs bg-soft-orange text-paper rounded hover:bg-soft-orange/90 transition-colors"
            >
              保存
            </button>
            <button
              onClick={handleCancel}
              className="px-2 py-0.5 text-xs text-ink-muted hover:text-ink transition-colors"
            >
              取消
            </button>
          </div>
        </div>
      ) : (
        <div>
          <h3 className="font-serif text-sm font-semibold text-ink mb-1.5 line-clamp-2">
            {note.title || '无标题'}
          </h3>
          {note.content && (
            <p className="text-xs text-ink-light/70 line-clamp-4 whitespace-pre-wrap">
              {note.content}
            </p>
          )}
          <p className="text-[10px] text-ink-muted/40 mt-3">{dateStr}</p>
        </div>
      )}
    </div>
  );
}
