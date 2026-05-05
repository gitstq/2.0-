import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getDb, type FolderRow, type DocumentRow } from '../database.js';

const router = Router();

router.get('/', (_req, res) => {
  const db = getDb();
  const folders = db.prepare('SELECT * FROM folders ORDER BY name ASC').all() as FolderRow[];
  res.json(folders);
});

router.get('/:id', (req, res) => {
  const db = getDb();
  const folder = db.prepare('SELECT * FROM folders WHERE id = ?').get(req.params.id) as FolderRow | undefined;
  if (!folder) {
    res.status(404).json({ error: 'Folder not found' });
    return;
  }
  const children = db.prepare('SELECT * FROM folders WHERE parent_id = ?').all(req.params.id) as FolderRow[];
  const documents = db.prepare('SELECT * FROM documents WHERE folder_id = ?').all(req.params.id) as DocumentRow[];
  res.json({ ...folder, children, documents });
});

router.post('/', (req, res) => {
  const db = getDb();
  const id = uuidv4();
  const now = new Date().toISOString();
  const { name, parent_id } = req.body;

  db.prepare(
    'INSERT INTO folders (id, name, parent_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)'
  ).run(id, name || 'New Folder', parent_id ?? null, now, now);

  const folder = db.prepare('SELECT * FROM folders WHERE id = ?').get(id) as FolderRow;
  res.status(201).json(folder);
});

router.put('/:id', (req, res) => {
  const db = getDb();
  const existing = db.prepare('SELECT * FROM folders WHERE id = ?').get(req.params.id) as FolderRow | undefined;
  if (!existing) {
    res.status(404).json({ error: 'Folder not found' });
    return;
  }

  const now = new Date().toISOString();
  const name = req.body.name ?? existing.name;
  const parent_id = req.body.parent_id !== undefined ? req.body.parent_id : existing.parent_id;

  db.prepare(
    'UPDATE folders SET name = ?, parent_id = ?, updated_at = ? WHERE id = ?'
  ).run(name, parent_id, now, req.params.id);

  const folder = db.prepare('SELECT * FROM folders WHERE id = ?').get(req.params.id) as FolderRow;
  res.json(folder);
});

router.delete('/:id', (req, res) => {
  const db = getDb();
  const folder = db.prepare('SELECT * FROM folders WHERE id = ?').get(req.params.id) as FolderRow | undefined;
  if (!folder) {
    res.status(404).json({ error: 'Folder not found' });
    return;
  }

  db.prepare('UPDATE folders SET parent_id = ? WHERE parent_id = ?').run(folder.parent_id, req.params.id);
  db.prepare('UPDATE documents SET folder_id = ? WHERE folder_id = ?').run(folder.parent_id, req.params.id);
  db.prepare('DELETE FROM folders WHERE id = ?').run(req.params.id);

  res.status(204).send();
});

export default router;
