export const sdgIndicators = {
  sdg3: {
    name: 'Good Health and Well-Being',
    targets: [
      {
        id: '3.3',
        description: 'Combat communicable diseases',
        relevance: 'Tracking disease patterns among migrant workers'
      },
      {
        id: '3.8',
        description: 'Universal health coverage',
        relevance: 'Ensuring healthcare access for all migrants'
      }
    ]
  },
  sdg10: {
    name: 'Reduced Inequalities',
    targets: [
      {
        id: '10.2',
        description: 'Social, economic and political inclusion',
        relevance: 'Providing equal healthcare access to migrant workers'
      },
      {
        id: '10.3',
        description: 'Equal opportunity and reduce inequalities',
        relevance: 'Eliminating discrimination in healthcare delivery'
      }
    ]
  }
};

export const calculateSDGImpact = (totalMigrants, totalRecords, topDiseases) => {
  return {
    sdg3Impact: {
      diseaseSurveillance: topDiseases.length,
      healthRecordsCovered: totalRecords,
      communicableDiseaseTracking: topDiseases.filter(d => 
        ['Tuberculosis', 'Malaria', 'Dengue', 'Typhoid'].includes(d.disease)
      ).length
    },
    sdg10Impact: {
      migrantsServed: totalMigrants,
      healthcareAccessProvided: totalRecords > 0,
      inclusionRate: totalRecords > 0 ? ((totalRecords / totalMigrants) * 100).toFixed(2) : 0
    }
  };
};
