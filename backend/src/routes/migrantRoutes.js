import express from 'express';
import { createMigrant, getAllMigrants, getMigrantById } from '../controllers/migrantController.js';
import { authenticate } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/', authenticate, createMigrant);
router.get('/', authenticate, getAllMigrants);
router.get('/:id', authenticate, getMigrantById);

export default router;
