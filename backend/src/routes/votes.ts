import { Router, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import db from '../database';
import { AuthRequest, authenticate, requireDelegate } from '../middleware/auth';

const router = Router();

// Create a poll
router.post('/', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  const { title, description, options, ends_at } = req.body;

  if (!title || !options || !Array.isArray(options) || options.length < 2) {
    return res.status(400).json({ error: 'Titre et au moins 2 options requis' });
  }

  const pollId = uuidv4();
  db.prepare(`
    INSERT INTO polls (id, title, description, delegate_id, ends_at)
    VALUES (?, ?, ?, ?, ?)
  `).run(pollId, title, description || null, req.user!.id, ends_at || null);

  const insertOption = db.prepare(`
    INSERT INTO poll_options (id, poll_id, label) VALUES (?, ?, ?)
  `);

  const createdOptions = options.map((label: string) => {
    const optId = uuidv4();
    insertOption.run(optId, pollId, label);
    return { id: optId, label, vote_count: 0 };
  });

  res.status(201).json({ id: pollId, title, description, options: createdOptions, status: 'active' });
});

// List polls
router.get('/', authenticate, (req: AuthRequest, res: Response) => {
  const polls = db.prepare(`
    SELECT p.*, u.full_name as delegate_name,
    (SELECT COUNT(*) FROM votes WHERE poll_id = p.id) as total_votes
    FROM polls p
    JOIN users u ON p.delegate_id = u.id
    ORDER BY p.created_at DESC
  `).all();

  res.json(polls);
});

// Get poll details with options and results
router.get('/:id', authenticate, (req: AuthRequest, res: Response) => {
  const poll = db.prepare(`
    SELECT p.*, u.full_name as delegate_name
    FROM polls p JOIN users u ON p.delegate_id = u.id
    WHERE p.id = ?
  `).get(req.params.id) as any;

  if (!poll) return res.status(404).json({ error: 'Vote non trouvé' });

  const options = db.prepare('SELECT * FROM poll_options WHERE poll_id = ?').all(req.params.id);
  const totalVotes = db.prepare('SELECT COUNT(*) as count FROM votes WHERE poll_id = ?').get(req.params.id) as any;
  const userVote = db.prepare('SELECT option_id FROM votes WHERE poll_id = ? AND user_id = ?').get(req.params.id, req.user!.id) as any;

  res.json({
    ...poll,
    options,
    total_votes: totalVotes.count,
    user_voted: !!userVote,
    user_vote_option: userVote?.option_id || null
  });
});

// Cast a vote
router.post('/:id/vote', authenticate, (req: AuthRequest, res: Response) => {
  const { option_id } = req.body;
  const pollId = req.params.id;

  const poll = db.prepare('SELECT * FROM polls WHERE id = ?').get(pollId) as any;
  if (!poll) return res.status(404).json({ error: 'Vote non trouvé' });
  if (poll.status === 'closed') return res.status(400).json({ error: 'Ce vote est fermé' });

  // Check if already voted
  const existing = db.prepare('SELECT id FROM votes WHERE poll_id = ? AND user_id = ?').get(pollId, req.user!.id);
  if (existing) return res.status(409).json({ error: 'Vous avez déjà voté' });

  // Verify option belongs to poll
  const option = db.prepare('SELECT id FROM poll_options WHERE id = ? AND poll_id = ?').get(option_id, pollId);
  if (!option) return res.status(400).json({ error: 'Option invalide' });

  const voteId = uuidv4();
  db.prepare('INSERT INTO votes (id, poll_id, user_id, option_id) VALUES (?, ?, ?, ?)').run(voteId, pollId, req.user!.id, option_id);
  db.prepare('UPDATE poll_options SET vote_count = vote_count + 1 WHERE id = ?').run(option_id);

  res.status(201).json({ message: 'Vote enregistré' });
});

// Close a poll
router.patch('/:id/close', authenticate, requireDelegate, (req: AuthRequest, res: Response) => {
  db.prepare('UPDATE polls SET status = ? WHERE id = ?').run('closed', req.params.id);
  res.json({ message: 'Vote fermé' });
});

export default router;
