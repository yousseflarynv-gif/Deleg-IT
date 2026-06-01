import { Router, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../database';
import { AuthRequest, authenticate, requireDelegate } from '../middleware/auth';

const router = Router();

// Create a treasury campaign
router.post('/campaigns', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  const { title, description, amount, student_ids } = req.body;
  const id = uuidv4();

  db.prepare(`
    INSERT INTO treasury_campaigns (id, title, description, amount, delegate_id)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, title, description || null, amount, req.user!.id);

  // Create payment entries for each student
  if (student_ids && Array.isArray(student_ids)) {
    const insert = db.prepare(`
      INSERT INTO payments (id, campaign_id, user_id, amount, status)
      VALUES (?, ?, ?, ?, 'pending')
    `);
    for (const studentId of student_ids) {
      insert.run(uuidv4(), id, studentId, amount);
    }
  }

  res.status(201).json({ id, title, description, amount });
});

// List campaigns
router.get('/campaigns', authenticate, (req: AuthRequest, res: Response) => {
  const campaigns = db.prepare(`
    SELECT tc.*,
      (SELECT COUNT(*) FROM payments WHERE campaign_id = tc.id AND status = 'paid') as paid_count,
      (SELECT COUNT(*) FROM payments WHERE campaign_id = tc.id AND status = 'pending') as pending_count,
      (SELECT COUNT(*) FROM payments WHERE campaign_id = tc.id AND status = 'late') as late_count,
      (SELECT COUNT(*) FROM payments WHERE campaign_id = tc.id) as total_count,
      (SELECT SUM(amount) FROM payments WHERE campaign_id = tc.id AND status = 'paid') as collected_amount
    FROM treasury_campaigns tc
    ORDER BY tc.created_at DESC
  `).all();

  res.json(campaigns);
});

// Get campaign details with payments
router.get('/campaigns/:id', authenticate, (req: AuthRequest, res: Response) => {
  const campaign = db.prepare('SELECT * FROM treasury_campaigns WHERE id = ?').get(req.params.id);
  if (!campaign) return res.status(404).json({ error: 'Campagne non trouvée' });

  const payments = db.prepare(`
    SELECT p.*, u.full_name, u.email, u.ine
    FROM payments p
    JOIN users u ON p.user_id = u.id
    WHERE p.campaign_id = ?
    ORDER BY u.full_name
  `).all(req.params.id);

  res.json({ ...campaign, payments });
});

// Update payment status (delegate marks as paid)
router.patch('/payments/:id', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  const { status } = req.body;
  if (!['paid', 'pending', 'late'].includes(status)) {
    return res.status(400).json({ error: 'Statut invalide' });
  }

  const receiptNumber = status === 'paid' ? `REC-${Date.now()}` : null;
  const paidAt = status === 'paid' ? new Date().toISOString() : null;

  db.prepare(`
    UPDATE payments SET status = ?, receipt_number = ?, paid_at = ? WHERE id = ?
  `).run(status, receiptNumber, paidAt, req.params.id);

  res.json({ message: 'Statut mis à jour', receipt_number: receiptNumber });
});

// Get dashboard stats
router.get('/dashboard', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  const stats = db.prepare(`
    SELECT
      (SELECT COUNT(*) FROM payments WHERE status = 'paid') as total_paid,
      (SELECT COUNT(*) FROM payments WHERE status = 'pending') as total_pending,
      (SELECT COUNT(*) FROM payments WHERE status = 'late') as total_late,
      (SELECT COALESCE(SUM(amount), 0) FROM payments WHERE status = 'paid') as total_collected
  `).get();

  res.json(stats);
});

// Get students list for campaign creation
router.get('/students', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  const students = db.prepare(`
    SELECT id, full_name, email, ine, promotion FROM users WHERE role = 'student' ORDER BY full_name
  `).all();
  res.json(students);
});

export default router;
