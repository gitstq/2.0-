import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getDb, type TagRow, type DocumentRow } from '../database.js';

const router = Router();

router.get('/', (_req, res) => {
  const db = getDb();
  const tags = db.prepare('SELECT * FROM tags ORDER BY name ASC').all() as TagRow[];
  res.json(tags);
});

router.post('/', (req, res) => {
  const db = getDb();
  const id = uuidv4();
  const { name, color } = req.body;

  try {
    db.prepare(
      'INSERT INTO tags (id, name, color) VALUES (?, ?, ?)'
    ).run(id, name, color || '#6366f1');
  } catch (err: unknown) {
    const error = err as { code?: string };
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      res.status(409).json({ error: 'Tag name already exists' });
      return;
    }
    throw err;
  }

  const tag = db.prepare('SELECT * FROM tags WHERE id = ?').get(id) as TagRow;
  res.status(201).json(tag);
});

router.put('/:id', (req, res) => {
  const db = getDb();
  const existing = db.prepare('SELECT * FROM tags WHERE id = ?').get(req.params.id) as TagRow | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Tag not found' });
    return;
  }

  const name = req.body.name ?? existing.name;
  const color = req.body.color ?? existing.color;

  try {
    db.prepare('UPDATE tags SET name = ?, color = ? WHERE id = ?').run(name, color, req.params.id);
  } catch (err: unknown) {
    const error = err as { code?: string };
    if (error.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      res.status(409).json({ error: 'Tag name already exists' });
      return;
    }
    throw err;
  }

  const tag = db.prepare('SELECT * FROM tags WHERE id = ?').get(req.params.id) as TagRow;
  res.json(tag);
});

router.delete('/:id', (req, res) => {
  const db = getDb();
  const tag = db.prepare('SELECT * FROM tags WHERE id = ?').get(req.params.id) as TagRow | undefined;
  if (!tag) {
    res.status(404).json({ error: 'Tag not found' });
    return;
  }

  db.prepare('DELETE FROM document_tags WHERE tag_id = ?').run(req.params.id);
  db.prepare('DELETE FROM tags WHERE id = ?').run(req.params.id);
  res.status(204).send();
});

router.post('/:id/documents/:documentId', (req, res) => {
  const db = getDb();
  const tag = db.prepare('SELECT * FROM tags WHERE id = ?').get(req.params.id) as TagRow | undefined;
  if (!tag) {
    res.status(404).json({ error: 'Tag not found' });
    return;
  }
  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(req.params.documentId) as DocumentRow | undefined;
  if (!doc) {
    res.status(404).json({ error: 'Document not found' });
    return;
  }

  try {
    db.prepare(
      'INSERT INTO document_tags (document_id, tag_id) VALUES (?, ?)'
    ).run(req.params.documentId, req.params.id);
  } catch {
    res.status(409).json({ error: 'Tag already assigned to document' });
    return;
  }

  res.status(201).json({ document_id: req.params.documentId, tag_id: req.params.id });
});

router.delete('/:id/documents/:documentId', (req, res) => {
  const db = getDb();
  db.prepare(
    'DELETE FROM document_tags WHERE document_id = ? AND tag_id = ?'
  ).run(req.params.documentId, req.params.id);
  res.status(204).send();
});

export default router;
