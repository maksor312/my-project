const express = require('express');
const router = express.Router();
const db = require('./db');

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  db.get('SELECT id, email, role FROM users WHERE email = ? AND password = ?', [email, password], (err, user) => {
    if (err) return res.status(500).json({ success: false, message: 'DB error' });
    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });

    return res.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    });
  });
});

router.get('/users', (req, res) => {
  const role = req.query.role;

  const query = role
    ? 'SELECT id, email FROM users WHERE role = ?'
    : 'SELECT id, email FROM users';

  const params = role ? [role] : [];

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});


module.exports = router;