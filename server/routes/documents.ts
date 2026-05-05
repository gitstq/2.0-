import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getDb, type DocumentRow, type TagRow } from '../database.js';

const router = Router();

router.get('/', (_req, res) => {
  const db = getDb();
  const documents = db.prepare('SELECT * FROM documents ORDER BY updated_at DESC').all() as DocumentRow[];
  res.json(documents);
});

router.get('/:id', (req, res) => {
  const db = getDb();
  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(req.params.id) as DocumentRow | undefined;
  if (!doc) {
    res.status(404).json({ error: 'Document not found' });
    return;
  }
  const tags = db.prepare(
    'SELECT t.* FROM tags t JOIN document_tags dt ON t.id = dt.tag_id WHERE dt.document_id = ?'
  ).all(req.params.id) as TagRow[];
  res.json({ ...doc, tags });
});

router.post('/', (req, res) => {
  const db = getDb();
  const id = uuidv4();
  const now = new Date().toISOString();
  const { title, content, folder_id } = req.body;

  db.prepare(
    'INSERT INTO documents (id, title, content, folder_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(id, title || 'Untitled', content || '', folder_id ?? null, now, now);

  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(id) as DocumentRow;
  res.status(201).json(doc);
});

router.put('/:id', (req, res) => {
  const db = getDb();
  const existing = db.prepare('SELECT * FROM documents WHERE id = ?').get(req.params.id) as DocumentRow | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Document not found' });
    return;
  }

  const now = new Date().toISOString();
  const title = req.body.title ?? existing.title;
  const content = req.body.content ?? existing.content;
  const folder_id = req.body.folder_id !== undefined ? req.body.folder_id : existing.folder_id;

  if (content !== existing.content) {
    const versionId = uuidv4();
    db.prepare(
      'INSERT INTO versions (id, document_id, title, content, created_at) VALUES (?, ?, ?, ?, ?)'
    ).run(versionId, existing.id, existing.title, existing.content, now);
  }

  db.prepare(
    'UPDATE documents SET title = ?, content = ?, folder_id = ?, updated_at = ? WHERE id = ?'
  ).run(title, content, folder_id, now, req.params.id);

  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(req.params.id) as DocumentRow;
  res.json(doc);
});

router.delete('/:id', (req, res) => {
  const db = getDb();
  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(req.params.id) as DocumentRow | undefined;
  if (!doc) {
    res.status(404).json({ error: 'Document not found' });
    return;
  }

  db.prepare('DELETE FROM document_tags WHERE document_id = ?').run(req.params.id);
  db.prepare('DELETE FROM versions WHERE document_id = ?').run(req.params.id);
  db.prepare('DELETE FROM documents WHERE id = ?').run(req.params.id);

  res.status(204).send();
});

export default router;
