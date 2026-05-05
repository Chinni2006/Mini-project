import Migrant from '../models/migrant.js';
import HealthRecord from '../models/healthrecords.js';

export const getAnalytics = async (req, res) => {
  try {
    const totalMigrants = await Migrant.count();
    const totalRecords = await HealthRecord.count();
    const topDiseases = await HealthRecord.getTopDiseases(10);

    res.json({
      totalMigrants,
      totalRecords,
      topDiseases,
      sdgIndicators: {
        sdg3: {
          name: 'Good Health and Well-Being',
          target: '3.3 - Combat communicable diseases',
          contribution: `Tracking ${totalRecords} health records for disease surveillance`
        },
        sdg10: {
          name: 'Reduced Inequalities',
          target: '10.2 - Social, economic and political inclusion',
          contribution: `Providing healthcare access to ${totalMigrants} migrant workers`
        }
      }
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
};
