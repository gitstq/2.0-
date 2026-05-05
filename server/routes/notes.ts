import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getDb, type NoteRow } from '../database.js';

const router = Router();

router.get('/', (_req, res) => {
  const db = getDb();
  const notes = db.prepare('SELECT * FROM notes ORDER BY updated_at DESC').all() as NoteRow[];
  res.json(notes);
});

router.get('/:id', (req, res) => {
  const db = getDb();
  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id) as NoteRow | undefined;
  if (!note) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }
  res.json(note);
});

router.post('/', (req, res) => {
  const db = getDb();
  const id = uuidv4();
  const now = new Date().toISOString();
  const { title, content, color } = req.body;

  db.prepare(
    'INSERT INTO notes (id, title, content, color, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(id, title || 'New Note', content || '', color || '#ffffff', now, now);

  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(id) as NoteRow;
  res.status(201).json(note);
});

router.put('/:id', (req, res) => {
  const db = getDb();
  const existing = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id) as NoteRow | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }

  const now = new Date().toISOString();
  const title = req.body.title ?? existing.title;
  const content = req.body.content ?? existing.content;
  const color = req.body.color ?? existing.color;

  db.prepare(
    'UPDATE notes SET title = ?, content = ?, color = ?, updated_at = ? WHERE id = ?'
  ).run(title, content, color, now, req.params.id);

  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id) as NoteRow;
  res.json(note);
});

router.delete('/:id', (req, res) => {
  const db = getDb();
  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id) as NoteRow | undefined;
  if (!note) {
    res.status(404).json({ error: 'Note not found' });
    return;
  }

  db.prepare('DELETE FROM notes WHERE id = ?').run(req.params.id);
  res.status(204).send();
});

export default router;
