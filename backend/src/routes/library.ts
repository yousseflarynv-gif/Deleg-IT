import { Router, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import db from '../database';
import { AuthRequest, authenticate } from '../middleware/auth';

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(process.env.UPLOAD_DIR || './uploads', 'library');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${uuidv4()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({ storage, limits: { fileSize: 50 * 1024 * 1024 } }); // 50MB

// Upload a resource
router.post('/', authenticate, upload.single('file'), (req: AuthRequest, res: Response) => {
  const { title, description, category, module_name, promotion } = req.body;

  if (!title || !category || !req.file) {
    return res.status(400).json({ error: 'Titre, catégorie et fichier requis' });
  }

  if (!['exam', 'script', 'summary', 'guide'].includes(category)) {
    return res.status(400).json({ error: 'Catégorie invalide (exam, script, summary, guide)' });
  }

  const id = uuidv4();
  db.prepare(`
    INSERT INTO library_resources (id, title, description, category, module_name, promotion, file_path, file_name, uploaded_by)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, title, description || null, category, module_name || null, promotion || null, req.file.path, req.file.originalname, req.user!.id);

  res.status(201).json({ id, title, category, module_name, promotion, file_name: req.file.originalname });
});

// List resources with filters
router.get('/', authenticate, (req: AuthRequest, res: Response) => {
  const { category, module_name, promotion, search } = req.query;

  let query = `
    SELECT lr.*, u.full_name as uploaded_by_name
    FROM library_resources lr
    JOIN users u ON lr.uploaded_by = u.id
  `;
  const conditions: string[] = [];
  const params: any[] = [];

  if (category) {
    conditions.push('lr.category = ?');
    params.push(category);
  }
  if (module_name) {
    conditions.push('lr.module_name = ?');
    params.push(module_name);
  }
  if (promotion) {
    conditions.push('lr.promotion = ?');
    params.push(promotion);
  }
  if (search) {
    conditions.push('(lr.title LIKE ? OR lr.description LIKE ?)');
    params.push(`%${search}%`, `%${search}%`);
  }

  if (conditions.length > 0) {
    query += ' WHERE ' + conditions.join(' AND ');
  }

  query += ' ORDER BY lr.created_at DESC';

  const resources = db.prepare(query).all(...params);
  res.json(resources);
});

// Download a resource
router.get('/:id/download', authenticate, (req: AuthRequest, res: Response) => {
  const resource = db.prepare('SELECT * FROM library_resources WHERE id = ?').get(req.params.id) as any;
  if (!resource) return res.status(404).json({ error: 'Ressource non trouvée' });

  if (!fs.existsSync(resource.file_path)) {
    return res.status(404).json({ error: 'Fichier non trouvé sur le serveur' });
  }

  res.download(resource.file_path, resource.file_name);
});

// Delete a resource
router.delete('/:id', authenticate, (req: AuthRequest, res: Response) => {
  const resource = db.prepare('SELECT * FROM library_resources WHERE id = ?').get(req.params.id) as any;
  if (!resource) return res.status(404).json({ error: 'Ressource non trouvée' });

  // Only uploader or delegate can delete
  if (resource.uploaded_by !== req.user!.id && req.user!.role !== 'delegate' && req.user!.role !== 'admin') {
    return res.status(403).json({ error: 'Non autorisé' });
  }

  if (fs.existsSync(resource.file_path)) {
    fs.unlinkSync(resource.file_path);
  }
  db.prepare('DELETE FROM library_resources WHERE id = ?').run(req.params.id);
  res.json({ message: 'Ressource supprimée' });
});

export default router;
