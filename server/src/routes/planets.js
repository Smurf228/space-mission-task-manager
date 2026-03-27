const express = require('express');
const { validationResult } = require('express-validator');
const { PrismaClient } = require('@prisma/client');
const { planetCreate, planetUpdate, planetId } = require('../middleware/validation');

const router = express.Router();
const prisma = new PrismaClient();

function handleValidation(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return false;
  }
  return true;
}

// GET /api/planets
router.get('/', async (req, res) => {
  const planets = await prisma.planet.findMany({
    orderBy: { name: 'asc' },
    include: { _count: { select: { missions: true } } },
  });
  res.json(planets);
});

// POST /api/planets
router.post('/', planetCreate, async (req, res) => {
  if (!handleValidation(req, res)) return;

  const { name, color, icon } = req.body;
  const planet = await prisma.planet.create({
    data: { name, color, icon },
  });
  res.status(201).json(planet);
});

// PUT /api/planets/:id
router.put('/:id', planetUpdate, async (req, res) => {
  if (!handleValidation(req, res)) return;

  const id = parseInt(req.params.id);
  const existing = await prisma.planet.findUnique({ where: { id } });
  if (!existing) return res.status(404).json({ error: 'Planet not found' });

  const { name, color, icon } = req.body;
  const planet = await prisma.planet.update({
    where: { id },
    data: { name, color, icon },
  });
  res.json(planet);
});

// DELETE /api/planets/:id
router.delete('/:id', planetId, async (req, res) => {
  if (!handleValidation(req, res)) return;

  const id = parseInt(req.params.id);
  const existing = await prisma.planet.findUnique({
    where: { id },
    include: { _count: { select: { missions: true } } },
  });
  if (!existing) return res.status(404).json({ error: 'Planet not found' });

  if (existing._count.missions > 0) {
    return res.status(400).json({
      error: `Cannot delete planet with ${existing._count.missions} active mission(s). Reassign them first.`,
    });
  }

  await prisma.planet.delete({ where: { id } });
  res.json({ message: 'Planet deleted' });
});

module.exports = router;
