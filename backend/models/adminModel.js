const bcrypt = require('bcrypt');
const db = require('../config/db');

const SALT_ROUNDS = 10;
const PUBLIC_COLUMNS = 'id, email, name, created_at';

const adminModel = {
  async ensureTable() {
    await db.query(`
      CREATE TABLE IF NOT EXISTS admins (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        name VARCHAR(80) NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_admin_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
  },

  // Sync the admin row to ADMIN_EMAIL/ADMIN_PASSWORD from env.
  // - If a row with ADMIN_EMAIL exists: update its password (and name).
  // - Else: insert a new row.
  // This makes editing the env file the authoritative way to change
  // the admin password — restart the backend and the new password
  // takes effect. Returns 'created' | 'updated' | null.
  async seedFromEnv() {
    const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD || '';
    const name = (process.env.ADMIN_NAME || 'Admin').trim();
    if (!email || !password) return null;

    const hash = await bcrypt.hash(password, SALT_ROUNDS);

    const existing = await this.findByEmail(email);
    if (existing) {
      await db.query(
        `UPDATE admins SET password = ?, name = ? WHERE id = ?`,
        [hash, name, existing.id]
      );
      return 'updated';
    }

    await db.query(
      `INSERT INTO admins (email, password, name) VALUES (?, ?, ?)`,
      [email, hash, name]
    );
    return 'created';
  },

  async findByEmail(email) {
    const [rows] = await db.query(
      `SELECT * FROM admins WHERE email = ? LIMIT 1`,
      [email]
    );
    return rows[0] || null;
  },

  async findById(id) {
    const [rows] = await db.query(
      `SELECT ${PUBLIC_COLUMNS} FROM admins WHERE id = ? LIMIT 1`,
      [id]
    );
    return rows[0] || null;
  },
};

module.exports = adminModel;
