import express from 'express';
import { getAllUsers, getUsersByRole } from '../controllers/userController.js';

const router = express.Router();

router.get('/', getAllUsers);
router.get('/role/:role', getUsersByRole);

export default router;