import { useCallback } from 'react';
import { useNotes } from '../hooks/useNotes';
import NoteBoard from '../components/notes/NoteBoard';
import type { CreateNoteData } from '../types';

export default function NotesPage() {
  const { notes, createNote, updateNote, deleteNote } = useNotes();

  const handleCreateNote = useCallback(async (data: CreateNoteData) => {
    await createNote(data);
  }, [createNote]);

  const handleUpdateNote = useCallback(async (id: string, data: Partial<typeof notes[0]>) => {
    await updateNote(id, data);
  }, [updateNote]);

  const handleDeleteNote = useCallback(async (id: string) => {
    await deleteNote(id);
  }, [deleteNote]);

  return (
    <NoteBoard
      notes={notes}
      onCreateNote={handleCreateNote}
      onUpdateNote={handleUpdateNote}
      onDeleteNote={handleDeleteNote}
    />
  );
}
