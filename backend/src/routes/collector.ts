import { Router, Response } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { v4 as uuidv4 } from 'uuid';
import archiver from 'archiver';
import db from '../database';
import { AuthRequest, authenticate, requireDelegate } from '../middleware/auth';

const router = Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(process.env.UPLOAD_DIR || './uploads', 'collections');
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `${uuidv4()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Format non autorisé. Formats acceptés: PDF, DOC, DOCX, JPG, PNG'));
    }
  }
});

// Create a new collection
router.post('/', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  const { title, description, deadline } = req.body;
  const id = uuidv4();

  db.prepare(`
    INSERT INTO collections (id, title, description, delegate_id, deadline)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, title, description || null, req.user!.id, deadline || null);

  res.status(201).json({ id, title, description, deadline, status: 'open' });
});

// List all collections
router.get('/', authenticate, (req: AuthRequest, res: Response) => {
  const collections = db.prepare(`
    SELECT c.*, u.full_name as delegate_name,
    (SELECT COUNT(*) FROM collected_files WHERE collection_id = c.id) as file_count
    FROM collections c
    JOIN users u ON c.delegate_id = u.id
    ORDER BY c.created_at DESC
  `).all();

  res.json(collections);
});

// Get collection details
router.get('/:id', authenticate, (req: AuthRequest, res: Response) => {
  const collection = db.prepare(`
    SELECT c.*, u.full_name as delegate_name
    FROM collections c JOIN users u ON c.delegate_id = u.id
    WHERE c.id = ?
  `).get(req.params.id);

  if (!collection) return res.status(404).json({ error: 'Collection non trouvée' });

  const files = db.prepare(`
    SELECT cf.*, u.full_name as uploader_name
    FROM collected_files cf
    JOIN users u ON cf.user_id = u.id
    WHERE cf.collection_id = ?
    ORDER BY cf.uploaded_at DESC
  `).all(req.params.id);

  res.json({ ...collection, files });
});

// Upload file to collection
router.post('/:id/upload', authenticate, upload.single('file'), (req: AuthRequest, res: Response) => {
  const collection = db.prepare('SELECT * FROM collections WHERE id = ?').get(req.params.id) as any;
  if (!collection) return res.status(404).json({ error: 'Collection non trouvée' });
  if (collection.status === 'closed') return res.status(400).json({ error: 'Collection fermée' });

  if (!req.file) return res.status(400).json({ error: 'Fichier requis' });

  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user!.id) as any;
  const ext = path.extname(req.file.originalname);
  const nameParts = user.full_name.toUpperCase().split(' ');
  const lastName = nameParts[0] || 'NOM';
  const firstName = nameParts.slice(1).join('_') || 'PRENOM';
  const renamedFile = `${lastName}_${firstName}_${user.ine || 'INE'}${ext}`;

  // Compute file hash for integrity
  const fileBuffer = fs.readFileSync(req.file.path);
  const hash = crypto.createHash('sha256').update(fileBuffer).digest('hex');

  const id = uuidv4();
  db.prepare(`
    INSERT INTO collected_files (id, collection_id, user_id, original_name, renamed_file, file_path, file_size, mime_type, integrity_hash)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, req.params.id, req.user!.id, req.file.originalname, renamedFile, req.file.path, req.file.size, req.file.mimetype, hash);

  res.status(201).json({ id, original_name: req.file.originalname, renamed_file: renamedFile, integrity_hash: hash, status: 'valid' });
});

// Download collection as ZIP
router.get('/:id/download', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  const collection = db.prepare('SELECT * FROM collections WHERE id = ?').get(req.params.id) as any;
  if (!collection) return res.status(404).json({ error: 'Collection non trouvée' });

  const files = db.prepare('SELECT * FROM collected_files WHERE collection_id = ?').all(req.params.id) as any[];

  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename="${collection.title}.zip"`);

  const archive = archiver('zip', { zlib: { level: 9 } });
  archive.pipe(res);

  files.forEach((file: any) => {
    if (fs.existsSync(file.file_path)) {
      archive.file(file.file_path, { name: file.renamed_file });
    }
  });

  archive.finalize();
});

// Close collection
router.patch('/:id/close', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  db.prepare('UPDATE collections SET status = ? WHERE id = ?').run('closed', req.params.id);
  res.json({ message: 'Collection fermée' });
});

export default router;
