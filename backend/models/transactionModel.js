const db = require('../config/db');

const transactionModel = {
  async ensureTable() {
    await db.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        user_id BIGINT UNSIGNED NOT NULL,
        plan_code VARCHAR(32) NOT NULL,
        razorpay_order_id VARCHAR(64) NOT NULL,
        razorpay_payment_id VARCHAR(64) NULL,
        razorpay_signature VARCHAR(255) NULL,
        amount_paise INT NOT NULL,
        status ENUM('created', 'paid', 'failed') NOT NULL DEFAULT 'created',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uniq_order (razorpay_order_id),
        INDEX idx_user (user_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    // Rollback migration: rename amount_cents back to amount_paise if needed.
    const [centsCol] = await db.query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_NAME = 'transactions'
         AND COLUMN_NAME = 'amount_cents'`
    );
    if (centsCol.length > 0) {
      await db.query(
        `ALTER TABLE transactions CHANGE COLUMN amount_cents amount_paise INT NOT NULL`
      );
    }
  },

  async create({ user_id, plan_code, razorpay_order_id, amount_paise }) {
    const [result] = await db.query(
      `INSERT INTO transactions (user_id, plan_code, razorpay_order_id, amount_paise)
       VALUES (?, ?, ?, ?)`,
      [user_id, plan_code, razorpay_order_id, amount_paise]
    );
    return result.insertId;
  },

  async findByOrderId(razorpay_order_id) {
    const [rows] = await db.query(
      `SELECT * FROM transactions WHERE razorpay_order_id = ? LIMIT 1`,
      [razorpay_order_id]
    );
    return rows[0] || null;
  },

  async markPaid({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
    const [result] = await db.query(
      `UPDATE transactions
       SET status = 'paid',
           razorpay_payment_id = ?,
           razorpay_signature = ?
       WHERE razorpay_order_id = ? AND status = 'created'`,
      [razorpay_payment_id, razorpay_signature, razorpay_order_id]
    );
    return result.affectedRows === 1;
  },

  async markFailed(razorpay_order_id) {
    await db.query(
      `UPDATE transactions SET status = 'failed' WHERE razorpay_order_id = ?`,
      [razorpay_order_id]
    );
  },

  // Pending-only delete: only orders that never reached `paid` or
  // `failed` can be removed. Paid rows are a permanent audit record
  // and must not be deletable from the admin UI.
  async deletePending(id) {
    const [result] = await db.query(
      `DELETE FROM transactions WHERE id = ? AND status = 'created'`,
      [id]
    );
    return result.affectedRows === 1;
  },

  async deleteAllPending() {
    const [result] = await db.query(
      `DELETE FROM transactions WHERE status = 'created'`
    );
    return result.affectedRows;
  },

  // ---- admin queries ----

  async getAdminStats() {
    const [rows] = await db.query(
      `SELECT
         COUNT(*) AS total,
         SUM(CASE WHEN status = 'paid'    THEN 1 ELSE 0 END) AS paid_count,
         SUM(CASE WHEN status = 'created' THEN 1 ELSE 0 END) AS pending_count,
         SUM(CASE WHEN status = 'failed'  THEN 1 ELSE 0 END) AS failed_count,
         COALESCE(SUM(CASE WHEN status = 'paid' THEN amount_paise END), 0) AS revenue_paise
       FROM transactions`
    );
    const r = rows[0] || {};
    return {
      total: Number(r.total) || 0,
      paid: Number(r.paid_count) || 0,
      pending: Number(r.pending_count) || 0,
      failed: Number(r.failed_count) || 0,
      revenue_paise: Number(r.revenue_paise) || 0,
    };
  },

  async listForAdmin({ q = '', status = '', page = 1, limit = 20 }) {
    const offset = (page - 1) * limit;
    const where = [];
    const params = [];
    if (q) {
      where.push('(u.email LIKE ? OR t.razorpay_order_id LIKE ? OR t.razorpay_payment_id LIKE ?)');
      const like = `%${q}%`;
      params.push(like, like, like);
    }
    if (status && ['created', 'paid', 'failed'].includes(status)) {
      where.push('t.status = ?');
      params.push(status);
    }
    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const [countRows] = await db.query(
      `SELECT COUNT(*) AS c
         FROM transactions t
         LEFT JOIN users u ON u.id = t.user_id
         ${whereSql}`,
      params
    );
    const [rows] = await db.query(
      `SELECT t.id,
              t.user_id,
              t.plan_code,
              t.razorpay_order_id,
              t.razorpay_payment_id,
              t.amount_paise,
              t.status,
              t.created_at,
              t.updated_at,
              u.email,
              u.first_name,
              u.last_name
         FROM transactions t
         LEFT JOIN users u ON u.id = t.user_id
         ${whereSql}
         ORDER BY t.created_at DESC
         LIMIT ? OFFSET ?`,
      [...params, Number(limit), Number(offset)]
    );
    return { items: rows, total: countRows[0].c };
  },
};

module.exports = transactionModel;
