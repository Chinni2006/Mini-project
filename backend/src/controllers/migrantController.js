import Migrant from '../models/migrant.js';

export const createMigrant = async (req, res) => {
  try {
    const { name, age, gender, native_state, language, contact, unique_id, state, district } = req.body;

    if (!name || !age || !gender || !native_state || !unique_id) {
      return res.status(400).json({ error: 'Required fields: name, age, gender, native_state, unique_id' });
    }

    if (!state || !district) {
      return res.status(400).json({ error: 'State and district are required' });
    }

    const existing = await Migrant.findByUniqueId(unique_id);
    if (existing) {
      return res.status(400).json({ error: 'Unique ID already exists' });
    }

    const migrantId = await Migrant.create(req.body);
    const migrant = await Migrant.findById(migrantId);

    res.status(201).json({
      message: 'Migrant registered successfully',
      migrant
    });
  } catch (error) {
    console.error('Create migrant error:', error);
    res.status(500).json({ error: 'Failed to create migrant' });
  }
};

export const getAllMigrants = async (req, res) => {
  try {
    // If user is a doctor, filter by their district
    if (req.user && req.user.role === 'doctor' && req.user.district) {
      const migrants = await Migrant.findByDistrict(req.user.district);
      res.json({ migrants });
    } else {
      // Admin and health workers can see all migrants
      const migrants = await Migrant.findAll();
      res.json({ migrants });
    }
  } catch (error) {
    console.error('Get migrants error:', error);
    res.status(500).json({ error: 'Failed to fetch migrants' });
  }
};

export const getMigrantById = async (req, res) => {
  try {
    const { id } = req.params;
    const migrant = await Migrant.findById(id);

    if (!migrant) {
      return res.status(404).json({ error: 'Migrant not found' });
    }

    res.json({ migrant });
  } catch (error) {
    console.error('Get migrant error:', error);
    res.status(500).json({ error: 'Failed to fetch migrant' });
  }
};
