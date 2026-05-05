import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getDb, type VersionRow, type DocumentRow } from '../database.js';

const router = Router();

router.get('/document/:documentId', (req, res) => {
  const db = getDb();
  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(req.params.documentId) as DocumentRow | undefined;
  if (!doc) {
    res.status(404).json({ error: 'Document not found' });
    return;
  }
  const versions = db.prepare(
    'SELECT * FROM versions WHERE document_id = ? ORDER BY created_at DESC'
  ).all(req.params.documentId) as VersionRow[];
  res.json(versions);
});

router.get('/:id', (req, res) => {
  const db = getDb();
  const version = db.prepare('SELECT * FROM versions WHERE id = ?').get(req.params.id) as VersionRow | undefined;
  if (!version) {
    res.status(404).json({ error: 'Version not found' });
    return;
  }
  res.json(version);
});

router.post('/:id/restore', (req, res) => {
  const db = getDb();
  const version = db.prepare('SELECT * FROM versions WHERE id = ?').get(req.params.id) as VersionRow | undefined;
  if (!version) {
    res.status(404).json({ error: 'Version not found' });
    return;
  }

  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(version.document_id) as DocumentRow | undefined;
  if (!doc) {
    res.status(404).json({ error: 'Document not found' });
    return;
  }

  const now = new Date().toISOString();

  if (doc.content !== version.content) {
    const versionId = uuidv4();
    db.prepare(
      'INSERT INTO versions (id, document_id, title, content, created_at) VALUES (?, ?, ?, ?, ?)'
    ).run(versionId, doc.id, doc.title, doc.content, now);
  }

  db.prepare(
    'UPDATE documents SET title = ?, content = ?, updated_at = ? WHERE id = ?'
  ).run(version.title, version.content, now, version.document_id);

  const updated = db.prepare('SELECT * FROM documents WHERE id = ?').get(version.document_id) as DocumentRow;
  res.json(updated);
});

export default router;
