const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/stats
router.get('/', async (req, res) => {
  const [total, completed, inProgress, pending, byPriority] = await Promise.all([
    prisma.mission.count(),
    prisma.mission.count({ where: { status: 'COMPLETED' } }),
    prisma.mission.count({ where: { status: 'IN_PROGRESS' } }),
    prisma.mission.count({ where: { status: 'PENDING' } }),
    prisma.mission.groupBy({
      by: ['priority'],
      _count: { priority: true },
    }),
  ]);

  const priorityMap = {};
  byPriority.forEach((p) => {
    priorityMap[p.priority] = p._count.priority;
  });

  res.json({
    total,
    completed,
    inProgress,
    pending,
    byPriority: {
      LOW: priorityMap.LOW || 0,
      MEDIUM: priorityMap.MEDIUM || 0,
      CRITICAL: priorityMap.CRITICAL || 0,
    },
  });
});

module.exports = router;
