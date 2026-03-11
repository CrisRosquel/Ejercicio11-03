const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

// GET / - Pagina principal
router.get('/', (req, res) => {
  const logueado = req.session.logueado || false;
  res.render('index', { logueado });
});

// GET /api/monumentos - API que devuelve el geojson
router.get('/api/monumentos', (req, res) => {
  const filePath = path.join(__dirname, '..', 'public', 'data', 'monumentos.geojson');
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ error: 'Error al leer los datos' });
    }
    res.json(JSON.parse(data));
  });
});

// POST /login - Autenticacion
router.post('/login', (req, res) => {
  const { usuario, contrasena } = req.body;
  if (usuario === 'admin' && contrasena === '1234') {
    req.session.logueado = true;
    res.json({ ok: true });
  } else {
    res.json({ ok: false, mensaje: 'Credenciales incorrectas' });
  }
});

// GET /logout - Cerrar sesion
router.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;
