import Database, { Database as DatabaseType } from 'better-sqlite3';
import path from 'path';

const db: DatabaseType = new Database(path.join(__dirname, '..', 'deleg-it.db'));

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');

export function initDatabase() {
  db.exec(`
    -- Users table
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      full_name TEXT NOT NULL,
      ine TEXT,
      role TEXT DEFAULT 'student' CHECK(role IN ('student', 'delegate', 'admin')),
      promotion TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- File collections (Collecteur Intelligent)
    CREATE TABLE IF NOT EXISTS collections (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      delegate_id TEXT NOT NULL,
      deadline DATETIME,
      status TEXT DEFAULT 'open' CHECK(status IN ('open', 'closed')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (delegate_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS collected_files (
      id TEXT PRIMARY KEY,
      collection_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      original_name TEXT NOT NULL,
      renamed_file TEXT NOT NULL,
      file_path TEXT NOT NULL,
      file_size INTEGER,
      mime_type TEXT,
      integrity_hash TEXT,
      status TEXT DEFAULT 'valid' CHECK(status IN ('valid', 'invalid', 'pending')),
      uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (collection_id) REFERENCES collections(id),
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    -- Treasury (Gestionnaire de Trésorerie)
    CREATE TABLE IF NOT EXISTS treasury_campaigns (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      amount REAL NOT NULL,
      delegate_id TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (delegate_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS payments (
      id TEXT PRIMARY KEY,
      campaign_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      amount REAL NOT NULL,
      status TEXT DEFAULT 'pending' CHECK(status IN ('paid', 'pending', 'late')),
      paid_at DATETIME,
      receipt_number TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (campaign_id) REFERENCES treasury_campaigns(id),
      FOREIGN KEY (user_id) REFERENCES users(id)
    );

    -- Votes (Système de Vote Sécurisé)
    CREATE TABLE IF NOT EXISTS polls (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      delegate_id TEXT NOT NULL,
      status TEXT DEFAULT 'active' CHECK(status IN ('active', 'closed')),
      ends_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (delegate_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS poll_options (
      id TEXT PRIMARY KEY,
      poll_id TEXT NOT NULL,
      label TEXT NOT NULL,
      vote_count INTEGER DEFAULT 0,
      FOREIGN KEY (poll_id) REFERENCES polls(id)
    );

    CREATE TABLE IF NOT EXISTS votes (
      id TEXT PRIMARY KEY,
      poll_id TEXT NOT NULL,
      user_id TEXT NOT NULL,
      option_id TEXT NOT NULL,
      voted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (poll_id) REFERENCES polls(id),
      FOREIGN KEY (user_id) REFERENCES users(id),
      FOREIGN KEY (option_id) REFERENCES poll_options(id),
      UNIQUE(poll_id, user_id)
    );

    -- Announcements (Hub de Diffusion)
    CREATE TABLE IF NOT EXISTS announcements (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      priority TEXT DEFAULT 'normal' CHECK(priority IN ('urgent', 'high', 'normal', 'low')),
      category TEXT,
      delegate_id TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (delegate_id) REFERENCES users(id)
    );

    -- Library (Bibliothèque des Promotions)
    CREATE TABLE IF NOT EXISTS library_resources (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT,
      category TEXT NOT NULL CHECK(category IN ('exam', 'script', 'summary', 'guide')),
      module_name TEXT,
      promotion TEXT,
      file_path TEXT NOT NULL,
      file_name TEXT NOT NULL,
      uploaded_by TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (uploaded_by) REFERENCES users(id)
    );
  `);

  // Seed a default admin/delegate user
  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get('delegate@inpt.ac.ma');
  if (!existing) {
    const bcrypt = require('bcryptjs');
    const { v4: uuidv4 } = require('uuid');
    const hash = bcrypt.hashSync('delegate123', 10);
    db.prepare(`
      INSERT INTO users (id, email, password, full_name, ine, role, promotion)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(uuidv4(), 'delegate@inpt.ac.ma', hash, 'Délégué INPT', 'INE001', 'delegate', '2024');
  }
}

export default db;
