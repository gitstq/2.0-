import { useState, useCallback, useRef } from 'react';
import { api } from '../api/client';
import type { Note, CreateNoteData, UpdateNoteData } from '../types';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetchPromise = useRef<Promise<void> | null>(null);

  if (fetchPromise.current == null) {
    fetchPromise.current = api.getNotes()
      .then(data => {
        setNotes(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err instanceof Error ? err.message : '获取灵感笔记失败');
        setLoading(false);
      });
  }

  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getNotes();
      setNotes(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '获取灵感笔记失败');
    } finally {
      setLoading(false);
    }
  }, []);

  const createNote = useCallback(async (data: CreateNoteData) => {
    try {
      setError(null);
      const note = await api.createNote(data);
      setNotes(prev => [note, ...prev]);
      return note;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建灵感笔记失败');
      return null;
    }
  }, []);

  const updateNote = useCallback(async (id: string, data: UpdateNoteData) => {
    try {
      setError(null);
      const note = await api.updateNote(id, data);
      setNotes(prev => prev.map(n => n.id === id ? note : n));
      return note;
    } catch (err) {
      setError(err instanceof Error ? err.message : '更新灵感笔记失败');
      return null;
    }
  }, []);

  const deleteNote = useCallback(async (id: string) => {
    try {
      setError(null);
      await api.deleteNote(id);
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : '删除灵感笔记失败');
    }
  }, []);

  return {
    notes,
    loading,
    error,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
  };
}
