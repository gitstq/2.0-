import express from 'express';
import cors from 'cors';
import { getDb } from './database.js';
import documentsRouter from './routes/documents.js';
import foldersRouter from './routes/folders.js';
import notesRouter from './routes/notes.js';
import tagsRouter from './routes/tags.js';
import versionsRouter from './routes/versions.js';
import exportRouter from './routes/export.js';

const app = express();
const PORT = 3001;

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'] }));
app.use(express.json());

app.use('/api/documents', documentsRouter);
app.use('/api/folders', foldersRouter);
app.use('/api/notes', notesRouter);
app.use('/api/tags', tagsRouter);
app.use('/api/versions', versionsRouter);
app.use('/api/export', exportRouter);

app.use((err: Error, _req: express.Request, res: express.Response) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

getDb();

app.listen(PORT, () => {
  console.log(`QuillCraft server running on http://localhost:${PORT}`);
});
