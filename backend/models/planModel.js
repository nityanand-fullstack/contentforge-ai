const db = require('../config/db');

// Initial seed plans — only INSERT IGNORE'd into the table on first
// boot. After that, the DB is the source of truth and admins manage
// plans through the admin panel. We deliberately do NOT sync seed
// values back to existing rows on every boot.
const SEED_PLANS = [
  {
    code: 'free',
    name: 'Free',
    price_paise: 0,
    credits: 10,
    is_paid: 0,
    is_active: 1,
  },
  {
    code: 'pro',
    name: 'Pro',
    price_paise: 2000, // ₹20 — UI shows as "$9"
    credits: 100,
    is_paid: 1,
    is_active: 1,
  },
  {
    code: 'premium',
    name: 'Premium',
    price_paise: 4900, // ₹49 — UI shows as "$19"
    credits: 200,
    is_paid: 1,
    is_active: 1,
  },
];

const PUBLIC_COLUMNS = 'code, name, price_paise, credits, is_paid, is_active';

const planModel = {
  async ensureTable() {
    await db.query(`
      CREATE TABLE IF NOT EXISTS plans (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        code VARCHAR(32) NOT NULL UNIQUE,
        name VARCHAR(64) NOT NULL,
        price_paise INT NOT NULL DEFAULT 0,
        credits INT NOT NULL DEFAULT 0,
        is_paid TINYINT(1) NOT NULL DEFAULT 0,
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    // Rollback migration: a previous attempt may have used price_cents.
    const [centsCol] = await db.query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_NAME = 'plans'
         AND COLUMN_NAME = 'price_cents'`
    );
    if (centsCol.length > 0) {
      await db.query(
        `ALTER TABLE plans CHANGE COLUMN price_cents price_paise INT NOT NULL DEFAULT 0`
      );
    }

    // Migration: add is_active to pre-existing tables.
    const [activeCol] = await db.query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_NAME = 'plans'
         AND COLUMN_NAME = 'is_active'`
    );
    if (activeCol.length === 0) {
      await db.query(
        `ALTER TABLE plans ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1 AFTER is_paid`
      );
    }

    // Migration: add updated_at to pre-existing tables.
    const [updatedCol] = await db.query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_NAME = 'plans'
         AND COLUMN_NAME = 'updated_at'`
    );
    if (updatedCol.length === 0) {
      await db.query(
        `ALTER TABLE plans ADD COLUMN updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`
      );
    }

    // Initial seed for fresh installs only — INSERT IGNORE.
    // Existing rows are NOT touched (admin edits stay).
    for (const plan of SEED_PLANS) {
      await db.query(
        `INSERT IGNORE INTO plans (code, name, price_paise, credits, is_paid, is_active)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          plan.code,
          plan.name,
          plan.price_paise,
          plan.credits,
          plan.is_paid,
          plan.is_active,
        ]
      );
    }
  },

  // User-facing: only active plans.
  async listActive() {
    const [rows] = await db.query(
      `SELECT ${PUBLIC_COLUMNS} FROM plans
        WHERE is_active = 1
        ORDER BY price_paise ASC`
    );
    return rows;
  },

  // Admin-facing: every plan (active + inactive).
  async listForAdmin() {
    const [rows] = await db.query(
      `SELECT ${PUBLIC_COLUMNS}, created_at, updated_at FROM plans
        ORDER BY price_paise ASC`
    );
    return rows;
  },

  async findByCode(code) {
    const [rows] = await db.query(
      `SELECT ${PUBLIC_COLUMNS} FROM plans WHERE code = ? LIMIT 1`,
      [code]
    );
    return rows[0] || null;
  },

  async create({ code, name, price_paise, credits, is_paid, is_active }) {
    await db.query(
      `INSERT INTO plans (code, name, price_paise, credits, is_paid, is_active)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [code, name, price_paise, credits, is_paid ? 1 : 0, is_active ? 1 : 0]
    );
    return this.findByCode(code);
  },

  // Partial update — only fields present in `patch` are written.
  // `code` is intentionally not updatable.
  async update(code, patch) {
    const fields = [];
    const values = [];
    if (typeof patch.name === 'string') {
      fields.push('name = ?');
      values.push(patch.name);
    }
    if (Number.isInteger(patch.price_paise)) {
      fields.push('price_paise = ?');
      values.push(patch.price_paise);
    }
    if (Number.isInteger(patch.credits)) {
      fields.push('credits = ?');
      values.push(patch.credits);
    }
    if (typeof patch.is_paid === 'boolean') {
      fields.push('is_paid = ?');
      values.push(patch.is_paid ? 1 : 0);
    }
    if (typeof patch.is_active === 'boolean') {
      fields.push('is_active = ?');
      values.push(patch.is_active ? 1 : 0);
    }
    if (fields.length === 0) return this.findByCode(code);

    values.push(code);
    const [result] = await db.query(
      `UPDATE plans SET ${fields.join(', ')} WHERE code = ?`,
      values
    );
    if (result.affectedRows === 0) return null;
    return this.findByCode(code);
  },

  async setActive(code, active) {
    const [result] = await db.query(
      `UPDATE plans SET is_active = ? WHERE code = ?`,
      [active ? 1 : 0, code]
    );
    if (result.affectedRows === 0) return null;
    return this.findByCode(code);
  },
};

module.exports = planModel;
