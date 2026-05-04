const router = require('express').Router();
const validarToken = require('../middleware/validarToken');
const service = require('../services/peliculasService');

router.use(validarToken);

router.get('/', async (req, res) => res.json(await service.getAll()));

router.get('/:id', async (req, res) => {
  const peli = await service.getById(req.params.id);
  peli ? res.json(peli) : res.status(404).json({ error: 'No encontrada' });
});

router.post('/', async (req, res) => {
  res.status(201).json(await service.create(req.body));
});

router.put('/:id', async (req, res) => {
  const peli = await service.update(req.params.id, req.body);
  peli ? res.json(peli) : res.status(404).json({ error: 'No encontrada' });
});

router.delete('/:id', async (req, res) => {
  const ok = await service.remove(req.params.id);
  ok ? res.status(204).send() : res.status(404).json({ error: 'No encontrada' });
});

module.exports = router;