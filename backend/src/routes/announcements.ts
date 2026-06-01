import { Router, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../database';
import { AuthRequest, authenticate, requireDelegate } from '../middleware/auth';

const router = Router();

// Create announcement
router.post('/', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  const { title, content, priority, category } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: 'Titre et contenu requis' });
  }

  const id = uuidv4();
  db.prepare(`
    INSERT INTO announcements (id, title, content, priority, category, delegate_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(id, title, content, priority || 'normal', category || null, req.user!.id);

  res.status(201).json({ id, title, content, priority: priority || 'normal', category });
});

// List announcements (with priority sorting)
router.get('/', authenticate, (req: AuthRequest, res: Response) => {
  const { category, priority } = req.query;

  let query = `
    SELECT a.*, u.full_name as delegate_name
    FROM announcements a
    JOIN users u ON a.delegate_id = u.id
  `;
  const conditions: string[] = [];
  const params: any[] = [];

  if (category) {
    conditions.push('a.category = ?');
    params.push(category);
  }
  if (priority) {
    conditions.push('a.priority = ?');
    params.push(priority);
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ` ORDER BY
    CASE a.priority
      WHEN 'urgent' THEN 1
      WHEN 'high' THEN 2
      WHEN 'normal' THEN 3
      WHEN 'low' THEN 4
    END,
    a.created_at DESC
  `;

  const announcements = db.prepare(query).all(...params);
  res.json(announcements);
});

// Delete announcement
router.delete('/:id', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  db.prepare('DELETE FROM announcements WHERE id = ?').run(req.params.id);
  res.json({ message: 'Annonce supprimée' });
});

export default router;
