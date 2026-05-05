import express from 'express';
import { createHealthRecord, getRecordsByMigrantId, getAllRecords } from '../controllers/recordController.js';

const router = express.Router();

router.post('/', createHealthRecord);
router.get('/', getAllRecords);
router.get('/migrant/:migrantId', getRecordsByMigrantId);

export default router;
