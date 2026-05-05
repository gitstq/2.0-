import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Note, CreateNoteData } from '../../types';
import NoteCard from './NoteCard';
import EmptyState from '../common/EmptyState';

interface NoteBoardProps {
  notes: Note[];
  onCreateNote: (data: CreateNoteData) => void;
  onUpdateNote: (id: string, data: Partial<Note>) => void;
  onDeleteNote: (id: string) => void;
}

const NOTE_COLORS = ['#F5EDE3', '#E8D5C4', '#D4E5D0', '#D5DDE8', '#E8D5E0', '#F5E3C4'];

export default function NoteBoard({ notes, onCreateNote, onUpdateNote, onDeleteNote }: NoteBoardProps) {
  const [showNewNote, setShowNewNote] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  const handleCreate = () => {
    if (!newTitle.trim()) return;
    const color = NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
    onCreateNote({ title: newTitle.trim(), content: newContent.trim(), color });
    setNewTitle('');
    setNewContent('');
    setShowNewNote(false);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-serif text-2xl font-bold text-ink">灵感板</h1>
            <p className="text-sm text-ink-muted mt-1">记录你的灵感碎片、想法和素材</p>
          </div>
          <button
            onClick={() => setShowNewNote(true)}
            className="flex items-center gap-1.5 px-3 py-2 text-sm bg-soft-orange text-paper rounded-md hover:bg-soft-orange/90 transition-colors"
          >
            <Plus size={16} />
            新灵感
          </button>
        </div>

        {showNewNote && (
          <div className="mb-6 p-4 bg-paper border border-border-warm rounded-lg animate-fade-in">
            <input
              type="text"
              placeholder="灵感标题..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              autoFocus
              className="w-full px-2 py-1.5 font-serif text-base bg-transparent border-none outline-none placeholder:text-ink-muted/30"
            />
            <textarea
              placeholder="写下你的灵感..."
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              className="w-full mt-2 px-2 py-1.5 text-sm bg-transparent border-none outline-none resize-none min-h-[80px] placeholder:text-ink-muted/30"
            />
            <div className="flex gap-2 mt-3">
              <button
                onClick={handleCreate}
                className="px-3 py-1.5 text-sm bg-soft-orange text-paper rounded hover:bg-soft-orange/90 transition-colors"
              >
                保存
              </button>
              <button
                onClick={() => { setShowNewNote(false); setNewTitle(''); setNewContent(''); }}
                className="px-3 py-1.5 text-sm text-ink-muted hover:text-ink transition-colors"
              >
                取消
              </button>
            </div>
          </div>
        )}

        {notes.length === 0 && !showNewNote ? (
          <EmptyState
            title="灵感板是空的"
            description="捕捉每一个闪现的灵感，它们可能成为下一篇佳作的开端"
            action={
              <button
                onClick={() => setShowNewNote(true)}
                className="px-4 py-1.5 text-sm bg-soft-orange text-paper rounded-md hover:bg-soft-orange/90 transition-colors"
              >
                记录灵感
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onUpdate={(data) => onUpdateNote(note.id, data)}
                onDelete={() => onDeleteNote(note.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
