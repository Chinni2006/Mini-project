import HealthRecord from '../models/healthrecords.js';
import Migrant from '../models/migrant.js';

export const createHealthRecord = async (req, res) => {
  try {
    const { migrant_id, disease, diagnosis_date, treatment, follow_up_date, notes } = req.body;

    if (!migrant_id || !disease || !diagnosis_date) {
      return res.status(400).json({ error: 'Required fields: migrant_id, disease, diagnosis_date' });
    }

    const migrant = await Migrant.findById(migrant_id);
    if (!migrant) {
      return res.status(404).json({ error: 'Migrant not found' });
    }

    const recordId = await HealthRecord.create(req.body);
    const records = await HealthRecord.findByMigrantId(migrant_id);
    const newRecord = records.find(r => r.id === recordId);

    res.status(201).json({
      message: 'Health record created successfully',
      record: newRecord
    });
  } catch (error) {
    console.error('Create health record error:', error);
    res.status(500).json({ error: 'Failed to create health record' });
  }
};

export const getRecordsByMigrantId = async (req, res) => {
  try {
    const { migrantId } = req.params;
    const records = await HealthRecord.findByMigrantId(migrantId);
    res.json({ records });
  } catch (error) {
    console.error('Get records error:', error);
    res.status(500).json({ error: 'Failed to fetch records' });
  }
};

export const getAllRecords = async (req, res) => {
  try {
    const records = await HealthRecord.findAll();
    res.json({ records });
  } catch (error) {
    console.error('Get all records error:', error);
    res.status(500).json({ error: 'Failed to fetch records' });
  }
};
