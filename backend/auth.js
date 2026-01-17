const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('./db');

const router = express.Router();
const SECRET = 'silud_secret';

function auth(req, res, next) {
  const token = req.headers.authorization;
  if (!token) return res.sendStatus(403);

  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.sendStatus(401);
    req.user = decoded;
    next();
  });
}

router.post('/register', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).send('Datos incompletos');
  }

  if (password.length < 4) {
    return res.status(400).send('La contraseña es muy corta');
  }

  const sql = 'INSERT INTO users (email, password, role) VALUES (?, ?, ?)';

  db.query(sql, [email, password, 'usuario'], err => {
    if (err) {
      return res.status(400).send('Usuario ya existe');
    }
    res.send('Usuario creado OK');
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(401).json({ error: 'Credenciales incorrectas' });
  }

  const sql = 'SELECT * FROM users WHERE email = ? AND password = ?';

  db.query(sql, [email, password], (err, results) => {
    if (err) return res.status(500).json({ error: 'Error del servidor' });
    if (results.length === 0) {
      return res.status(401).json({ error: 'Credenciales incorrectas' });
    }

    const user = results[0];

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role   // 🔥 CLAVE
      },
      SECRET,
      { expiresIn: '1h' }
    );

    res.json({ token });
  });
});

router.get('/role', auth, (req, res) => {
  res.json({ role: req.user.role });
});

module.exports = router;