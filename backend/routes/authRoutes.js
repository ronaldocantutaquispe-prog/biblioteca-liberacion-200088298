const express = require('express');
const jwt = require('jsonwebtoken');
const { leerDB } = require('../utils/dbJson');
const { JWT_SECRET } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/login', (req, res) => {
  const { correo, password } = req.body;

  if (!correo || !password) {
    return res.status(400).json({ ok: false, mensaje: 'Correo y contraseña son obligatorios' });
  }

  const db = leerDB();
  const usuario = db.usuarios.find(
    (u) => u.correo === correo && u.password === password
  );

  if (!usuario) {
    return res.status(401).json({ ok: false, mensaje: 'Credenciales incorrectas' });
  }

  const payload = { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '2h' });

  return res.json({ ok: true, token, usuario: payload });
});

module.exports = router;
