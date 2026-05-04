const router = require('express').Router();
const authService = require('../services/authService');

router.post('/register', async (req, res) => {
  try {
    if (req.headers['x-api-key'] !== process.env.API_KEY) 
      return res.status(403).json({ error: 'API Key inválida' });
    
    const { username, password } = req.body;
    const user = await authService.registrar(username, password);
    res.status(201).json({ id: user.id, username: user.username });
  } catch (err) {
    res.status(400).json({ error: 'Error al registrar' });
  }
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const result = await authService.login(username, password);
  result ? res.json(result) : res.status(401).json({ error: 'Credenciales inválidas' });
});

module.exports = router;