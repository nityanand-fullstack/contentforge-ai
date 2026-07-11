const db = require('../config/db');

const generationModel = {
  async ensureTable() {
    await db.query(`
      CREATE TABLE IF NOT EXISTS generations (
        id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        user_id BIGINT UNSIGNED NOT NULL,
        type ENUM('text', 'image') NOT NULL,
        prompt TEXT NOT NULL,
        output MEDIUMTEXT NOT NULL,
        credits_used INT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_user_created (user_id, created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
  },

  async create({ user_id, type, prompt, output, credits_used }) {
    const [result] = await db.query(
      `INSERT INTO generations (user_id, type, prompt, output, credits_used)
       VALUES (?, ?, ?, ?, ?)`,
      [user_id, type, prompt, output, credits_used]
    );
    return result.insertId;
  },

  async listByUser(user_id, limit = 30) {
    const [rows] = await db.query(
      `SELECT id, type, prompt, output, credits_used, created_at
       FROM generations
       WHERE user_id = ?
       ORDER BY created_at DESC
       LIMIT ?`,
      [user_id, Number(limit)]
    );
    return rows;
  },

  // ---- admin queries ----

  async listForAdmin({ q = '', type = '', page = 1, limit = 20 }) {
    const offset = (page - 1) * limit;
    const where = [];
    const params = [];
    if (q) {
      where.push('(u.email LIKE ? OR g.prompt LIKE ?)');
      const like = `%${q}%`;
      params.push(like, like);
    }
    if (type && ['text', 'image'].includes(type)) {
      where.push('g.type = ?');
      params.push(type);
    }
    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

    const [countRows] = await db.query(
      `SELECT COUNT(*) AS c
         FROM generations g
         LEFT JOIN users u ON u.id = g.user_id
         ${whereSql}`,
      params
    );
    // Truncate output preview in the list so we don't ship MEDIUMTEXT blobs
    // for every row. Full output is fetched on detail view.
    const [rows] = await db.query(
      `SELECT g.id,
              g.user_id,
              g.type,
              g.prompt,
              LEFT(g.output, 240) AS output_preview,
              CHAR_LENGTH(g.output) AS output_length,
              g.credits_used,
              g.created_at,
              u.email,
              u.first_name,
              u.last_name
         FROM generations g
         LEFT JOIN users u ON u.id = g.user_id
         ${whereSql}
         ORDER BY g.created_at DESC
         LIMIT ? OFFSET ?`,
      [...params, Number(limit), Number(offset)]
    );
    return { items: rows, total: countRows[0].c };
  },

  async findById(id) {
    const [rows] = await db.query(
      `SELECT g.id,
              g.user_id,
              g.type,
              g.prompt,
              g.output,
              g.credits_used,
              g.created_at,
              u.email,
              u.first_name,
              u.last_name
         FROM generations g
         LEFT JOIN users u ON u.id = g.user_id
         WHERE g.id = ?
         LIMIT 1`,
      [id]
    );
    return rows[0] || null;
  },
};

module.exports = generationModel;
