import { Router } from 'express';
import { getDb, type DocumentRow } from '../database.js';

const router = Router();

router.get('/:id/markdown', (req, res) => {
  const db = getDb();
  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(req.params.id) as DocumentRow | undefined;
  if (!doc) {
    res.status(404).json({ error: 'Document not found' });
    return;
  }

  const markdown = `# ${doc.title}\n\n${doc.content}`;
  res.type('text/markdown').send(markdown);
});

router.get('/:id/html', (req, res) => {
  const db = getDb();
  const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(req.params.id) as DocumentRow | undefined;
  if (!doc) {
    res.status(404).json({ error: 'Document not found' });
    return;
  }

  const escapedTitle = doc.title
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const escapedContent = doc.content
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/\n/g, '<br>\n');

  const paragraphs = escapedContent.split(/\n{2,}/).map((p: string) => `<p>${p}</p>`).join('\n');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapedTitle}</title>
<style>
body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 2rem; line-height: 1.6; color: #1a1a1a; }
h1 { border-bottom: 2px solid #e5e7eb; padding-bottom: 0.5rem; }
p { margin: 0.5rem 0; }
</style>
</head>
<body>
<h1>${escapedTitle}</h1>
${paragraphs}
</body>
</html>`;

  res.type('text/html').send(html);
});

export default router;
