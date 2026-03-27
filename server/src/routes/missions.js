const express = require('express');
const { validationResult } = require('express-validator');
const { PrismaClient } = require('@prisma/client');
const {
  missionCreate,
  missionUpdate,
  missionStatusUpdate,
  missionId,
  missionFilters,
} = require('../middleware/validation');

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

// GET /api/missions — list with filters & sorting
router.get('/', missionFilters, async (req, res) => {
  if (!handleValidation(req, res)) return;

  const { status, priority, planetId, sort } = req.query;
  const where = {};
  if (status) where.status = status;
  if (priority) where.priority = priority;
  if (planetId) where.planetId = parseInt(planetId);

  let orderBy;
  switch (sort) {
    case 'oldest':
      orderBy = { createdAt: 'asc' };
      break;
    case 'priority':
      orderBy = { priority: 'asc' };
      break;
    case 'deadline':
      orderBy = { deadline: 'asc' };
      break;
    default:
      orderBy = { createdAt: 'desc' };
  }

  const missions = await prisma.mission.findMany({
    where,
    orderBy,
    include: { planet: true },
  });
  res.json(missions);
});

// GET /api/missions/:id
router.get('/:id', missionId, async (req, res) => {
  if (!handleValidation(req, res)) return;

  const mission = await prisma.mission.findUnique({
    where: { id: parseInt(req.params.id) },
    include: { planet: true },
  });
  if (!mission) return res.status(404).json({ error: 'Mission not found' });
  res.json(mission);
});

// POST /api/missions
router.post('/', missionCreate, async (req, res) => {
  if (!handleValidation(req, res)) return;

  const { title, description, priority, status, deadline, planetId } = req.body;
  const mission = await prisma.mission.create({
    data: {
      title,
      description: description || null,
      priority: priority || 'LOW',
      status: status || 'PENDING',
      deadline: deadline ? new Date(deadline) : null,
      planetId: planetId ? parseInt(planetId) : null,
    },
    include: { planet: true },
  });
  res.status(201).json(mission);
});

// PUT /api/missions/:id
router.put('/:id', missionUpdate, async (req, res) => {
  if (!handleValidation(req, res)) return;

  const id = parseInt(req.params.id);
  const existing = await prisma.mission.findUnique({ where: { id } });
  if (!existing) return res.status(404).json({ error: 'Mission not found' });

  const { title, description, priority, status, deadline, planetId } = req.body;
  const mission = await prisma.mission.update({
    where: { id },
    data: {
      title,
      description: description !== undefined ? description : existing.description,
      priority: priority || existing.priority,
      status: status || existing.status,
      deadline: deadline !== undefined ? (deadline ? new Date(deadline) : null) : existing.deadline,
      planetId: planetId !== undefined ? (planetId ? parseInt(planetId) : null) : existing.planetId,
    },
    include: { planet: true },
  });
  res.json(mission);
});

// PATCH /api/missions/:id/status
router.patch('/:id/status', missionStatusUpdate, async (req, res) => {
  if (!handleValidation(req, res)) return;

  const id = parseInt(req.params.id);
  const existing = await prisma.mission.findUnique({ where: { id } });
  if (!existing) return res.status(404).json({ error: 'Mission not found' });

  const mission = await prisma.mission.update({
    where: { id },
    data: { status: req.body.status },
    include: { planet: true },
  });
  res.json(mission);
});

// DELETE /api/missions/:id
router.delete('/:id', missionId, async (req, res) => {
  if (!handleValidation(req, res)) return;

  const id = parseInt(req.params.id);
  const existing = await prisma.mission.findUnique({ where: { id } });
  if (!existing) return res.status(404).json({ error: 'Mission not found' });

  await prisma.mission.delete({ where: { id } });
  res.json({ message: 'Mission deleted' });
});

module.exports = router;
