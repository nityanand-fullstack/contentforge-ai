const db = require('../config/db');

// Returns the minimal analytics payload the admin dashboard needs:
//   - totalUsers
//   - activeUsers (had any generation in the last 7 days)
//   - totalGenerations
//   - revenueMonthPaise (sum of paid transactions this calendar month)
//   - recentSignups (latest 5)
//   - recentPayments (latest 5 paid transactions)
exports.summary = async (_req, res) => {
  try {
    const [
      [usersRow],
      [activeRow],
      [genRow],
      [revRow],
      signupsRows,
      paymentsRows,
    ] = await Promise.all([
      db
        .query(`SELECT COUNT(*) AS c FROM users`)
        .then(([rows]) => rows),
      db
        .query(
          `SELECT COUNT(DISTINCT user_id) AS c
             FROM generations
            WHERE created_at >= NOW() - INTERVAL 7 DAY`
        )
        .then(([rows]) => rows),
      db
        .query(`SELECT COUNT(*) AS c FROM generations`)
        .then(([rows]) => rows),
      db
        .query(
          `SELECT COALESCE(SUM(amount_paise), 0) AS s
             FROM transactions
            WHERE status = 'paid'
              AND created_at >= DATE_FORMAT(NOW(), '%Y-%m-01')`
        )
        .then(([rows]) => rows),
      db
        .query(
          `SELECT id, first_name, last_name, email, plan, created_at
             FROM users
            ORDER BY created_at DESC
            LIMIT 5`
        )
        .then(([rows]) => rows),
      db
        .query(
          `SELECT t.id,
                  t.plan_code,
                  t.amount_paise,
                  t.razorpay_payment_id,
                  t.created_at,
                  u.email,
                  u.first_name,
                  u.last_name
             FROM transactions t
             LEFT JOIN users u ON u.id = t.user_id
            WHERE t.status = 'paid'
            ORDER BY t.created_at DESC
            LIMIT 5`
        )
        .then(([rows]) => rows),
    ]);

    return res.json({
      totalUsers: usersRow.c,
      activeUsers: activeRow.c,
      totalGenerations: genRow.c,
      revenueMonthPaise: Number(revRow.s) || 0,
      recentSignups: signupsRows.map((u) => ({
        id: u.id,
        email: u.email,
        first_name: u.first_name,
        last_name: u.last_name,
        plan: u.plan || 'free',
        created_at: u.created_at,
      })),
      recentPayments: paymentsRows.map((t) => ({
        id: t.id,
        email: t.email,
        first_name: t.first_name,
        last_name: t.last_name,
        plan_code: t.plan_code,
        amount_paise: t.amount_paise,
        razorpay_payment_id: t.razorpay_payment_id,
        created_at: t.created_at,
      })),
    });
  } catch (err) {
    console.error('admin stats error:', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
