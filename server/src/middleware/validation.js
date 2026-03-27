const { body, param, query } = require('express-validator');

const missionCreate = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 200 }).withMessage('Title must be 200 characters or less'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 }).withMessage('Description must be 2000 characters or less'),
  body('priority')
    .optional()
    .isIn(['LOW', 'MEDIUM', 'CRITICAL']).withMessage('Invalid priority'),
  body('status')
    .optional()
    .isIn(['PENDING', 'IN_PROGRESS', 'COMPLETED']).withMessage('Invalid status'),
  body('deadline')
    .optional({ values: 'null' })
    .isISO8601().withMessage('Invalid deadline format'),
  body('planetId')
    .optional({ values: 'null' })
    .isInt({ min: 1 }).withMessage('Invalid planet ID'),
];

const missionUpdate = [
  param('id').isInt({ min: 1 }).withMessage('Invalid mission ID'),
  ...missionCreate,
];

const missionStatusUpdate = [
  param('id').isInt({ min: 1 }).withMessage('Invalid mission ID'),
  body('status')
    .notEmpty().withMessage('Status is required')
    .isIn(['PENDING', 'IN_PROGRESS', 'COMPLETED']).withMessage('Invalid status'),
];

const missionId = [
  param('id').isInt({ min: 1 }).withMessage('Invalid mission ID'),
];

const planetCreate = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 50 }).withMessage('Name must be 50 characters or less'),
  body('color')
    .trim()
    .notEmpty().withMessage('Color is required')
    .matches(/^#[0-9a-fA-F]{6}$/).withMessage('Color must be a valid hex color'),
  body('icon')
    .trim()
    .notEmpty().withMessage('Icon is required')
    .isLength({ max: 30 }).withMessage('Icon must be 30 characters or less'),
];

const planetUpdate = [
  param('id').isInt({ min: 1 }).withMessage('Invalid planet ID'),
  ...planetCreate,
];

const planetId = [
  param('id').isInt({ min: 1 }).withMessage('Invalid planet ID'),
];

const missionFilters = [
  query('status')
    .optional()
    .isIn(['PENDING', 'IN_PROGRESS', 'COMPLETED']).withMessage('Invalid status filter'),
  query('priority')
    .optional()
    .isIn(['LOW', 'MEDIUM', 'CRITICAL']).withMessage('Invalid priority filter'),
  query('planetId')
    .optional()
    .isInt({ min: 1 }).withMessage('Invalid planet ID filter'),
  query('sort')
    .optional()
    .isIn(['newest', 'oldest', 'priority', 'deadline']).withMessage('Invalid sort option'),
];

module.exports = {
  missionCreate,
  missionUpdate,
  missionStatusUpdate,
  missionId,
  planetCreate,
  planetUpdate,
  planetId,
  missionFilters,
};
