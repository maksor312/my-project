const express = require('express');
const router = express.Router();
const db = require('./db');

router.get('/', (req, res) => {
  db.all('SELECT * FROM interns', [], (err, rows) => {
    if (err) {
      console.error('error:', err);
      return res.status(500).json({ error: err.message });
    }
    /*console.log('interns from db:', rows);*/
    res.json(rows);
  });
});

router.post('/', (req, res) => {
  const { name, status, responsiblePerson, tags, startDate, duration, email } = req.body;
  if (!name || !status || !responsiblePerson || !tags || !duration || !email) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const query = 'INSERT INTO interns (name, status, responsiblePerson, tags, startDate, duration, email) VALUES (?, ?, ?, ?, ?, ?, ?)';
  db.run(query, [name, status, responsiblePerson, tags, startDate, duration, email], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: this.lastID });
  });
});

router.delete('/:id', (req, res) => {
  const id = req.params.id;
  db.run('DELETE FROM interns WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

router.put('/:id', (req, res) => {
  const id = req.params.id;
  const { name, status, responsiblePerson, tags, startDate, duration, email } = req.body;

  if (!name || !status || !responsiblePerson || !tags || !startDate || !duration || !email) {
    return res.status(400).json({ error: 'All fields are required for update' });
  }

  const query = `
    UPDATE interns
    SET name = ?, status = ?, responsiblePerson = ?, tags = ?, startDate = ?, duration = ?, email = ?
    WHERE id = ?
  `;
  const params = [name, status, responsiblePerson, tags, startDate, duration, email, id];

  db.run(query, params, function (err) {
    if (err) return res.status(500).json({ error: err.message });

    db.get('SELECT * FROM interns WHERE id = ?', [id], (err, row) => {
      if (err) return res.status(500).json({ error: 'Failed to retrieve updated intern' });

      res.json(row);
    });
  });

  console.log(`Received PUT request for intern ID: ${id}`);
  console.log('Request body:', req.body);
});




router.post('/interns/assigned', (req, res) => {
  const { userId } = req.body;

  db.all('SELECT * FROM interns WHERE assigned_to = ?', [userId], (err, interns) => {
    if (err) return res.status(500).json({ success: false, message: 'DB error' });
    return res.json({ success: true, interns });
  });
});

module.exports = router;
