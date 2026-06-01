import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import db from '../database';

const router = Router();

router.post('/register', (req: Request, res: Response) => {
  const { email, password, full_name, ine, promotion } = req.body;

  if (!email || !password || !full_name) {
    return res.status(400).json({ error: 'Email, mot de passe et nom complet requis' });
  }

  // Validate institutional email
  if (!email.endsWith('@inpt.ac.ma') && !email.endsWith('@etu.inpt.ac.ma')) {
    return res.status(400).json({ error: 'Email institutionnel INPT requis (@inpt.ac.ma ou @etu.inpt.ac.ma)' });
  }

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) {
    return res.status(409).json({ error: 'Cet email est déjà utilisé' });
  }

  const id = uuidv4();
  const hashedPassword = bcrypt.hashSync(password, 10);

  db.prepare(`
    INSERT INTO users (id, email, password, full_name, ine, role, promotion)
    VALUES (?, ?, ?, ?, ?, 'student', ?)
  `).run(id, email, hashedPassword, full_name, ine || null, promotion || null);

  const token = jwt.sign(
    { id, email, role: 'student', full_name },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  );

  res.status(201).json({ token, user: { id, email, full_name, role: 'student', promotion } });
});

router.post('/login', (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email et mot de passe requis' });
  }

  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email) as any;
  if (!user) {
    return res.status(401).json({ error: 'Identifiants invalides' });
  }

  if (!bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Identifiants invalides' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role, full_name: user.full_name },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  );

  res.json({ token, user: { id: user.id, email: user.email, full_name: user.full_name, role: user.role, promotion: user.promotion } });
});

export default router;
