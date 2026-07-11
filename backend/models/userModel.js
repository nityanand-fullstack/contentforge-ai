const db = require('../config/db');

const PUBLIC_COLUMNS =
  'id, first_name, last_name, email, phone, use_case, credits, plan, is_blocked, created_at';

const userModel = {
  async ensureTable() {
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        first_name VARCHAR(80) NOT NULL,
        last_name VARCHAR(80) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        phone VARCHAR(32) NULL,
        use_case VARCHAR(64) NULL,
        credits INT NOT NULL DEFAULT 10,
        plan VARCHAR(32) NOT NULL DEFAULT 'free',
        is_blocked TINYINT(1) NOT NULL DEFAULT 0,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    // Migrations for pre-existing tables.
    const [planCol] = await db.query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_NAME = 'users'
         AND COLUMN_NAME = 'plan'`
    );
    if (planCol.length === 0) {
      await db.query(
        `ALTER TABLE users ADD COLUMN plan VARCHAR(32) NOT NULL DEFAULT 'free' AFTER credits`
      );
    }

    const [blockedCol] = await db.query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_NAME = 'users'
         AND COLUMN_NAME = 'is_blocked'`
    );
    if (blockedCol.length === 0) {
      await db.query(
        `ALTER TABLE users ADD COLUMN is_blocked TINYINT(1) NOT NULL DEFAULT 0 AFTER plan`
      );
    }
  },

  async findByEmail(email) {
    const [rows] = await db.query(
      'SELECT * FROM users WHERE email = ? LIMIT 1',
      [email]
    );
    return rows[0] || null;
  },

  async findById(id) {
    const [rows] = await db.query(
      `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = ? LIMIT 1`,
      [id]
    );
    return rows[0] || null;
  },

  async create({ first_name, last_name, email, password, phone, use_case }) {
    const [result] = await db.query(
      `INSERT INTO users
        (first_name, last_name, email, password, phone, use_case, credits)
       VALUES (?, ?, ?, ?, ?, ?, 10)`,
      [first_name, last_name, email, password, phone || null, use_case || null]
    );
    return result.insertId;
  },

  async getCredits(id) {
    const [rows] = await db.query(
      'SELECT credits FROM users WHERE id = ? LIMIT 1',
      [id]
    );
    return rows[0] ? rows[0].credits : null;
  },

  async deductCredits(id, amount) {
    const [result] = await db.query(
      'UPDATE users SET credits = credits - ? WHERE id = ? AND credits >= ?',
      [amount, id, amount]
    );
    return result.affectedRows === 1;
  },

  async refundCredits(id, amount) {
    await db.query(
      'UPDATE users SET credits = credits + ? WHERE id = ?',
      [amount, id]
    );
  },

  // Upgrade: set plan and grant the plan's credits in one statement.
  // We add (don't replace) credits so leftover balance is preserved.
  async applyPlanUpgrade(id, planCode, creditsToGrant) {
    const [result] = await db.query(
      `UPDATE users SET plan = ?, credits = credits + ? WHERE id = ?`,
      [planCode, creditsToGrant, id]
    );
    return result.affectedRows === 1;
  },

  // ---- admin queries ----

  async listForAdmin({ q = '', page = 1, limit = 20 }) {
    const offset = (page - 1) * limit;
    const search = q ? `%${q}%` : null;
    const where = search ? 'WHERE email LIKE ?' : '';
    const params = search ? [search] : [];

    const [countRows] = await db.query(
      `SELECT COUNT(*) AS c FROM users ${where}`,
      params
    );
    const [rows] = await db.query(
      `SELECT ${PUBLIC_COLUMNS} FROM users ${where}
       ORDER BY created_at DESC
       LIMIT ? OFFSET ?`,
      [...params, Number(limit), Number(offset)]
    );
    return { items: rows, total: countRows[0].c };
  },

  async setBlocked(id, blocked) {
    const [result] = await db.query(
      `UPDATE users SET is_blocked = ? WHERE id = ?`,
      [blocked ? 1 : 0, id]
    );
    return result.affectedRows === 1;
  },

  async setCredits(id, credits) {
    const safe = Math.max(0, Math.floor(Number(credits)));
    const [result] = await db.query(
      `UPDATE users SET credits = ? WHERE id = ?`,
      [safe, id]
    );
    return result.affectedRows === 1 ? safe : null;
  },
};

module.exports = userModel;
