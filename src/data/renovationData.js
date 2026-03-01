// Renovation categories data
export const renovationCategories = [
  {
    name: 'Bathroom Renovation',
    sections: [
      {
        name: 'Demolition',
        description: 'Existing shower walls all around, Shower Tiles, Bathroom floor, shower base and Toilet.',
        subItems: []
      },
      {
        name: 'Construction',
        description: 'Cement board, waterproof spackling and Tiling for shower walls.',
        subItems: ['Bench and Niche inside shower']
      },
      {
        name: 'Plumbing',
        description: 'Replumbing of hot and cold water lines for Shower, drain and plumbing for Front shower system',
        subItems: []
      },
      {
        name: 'Tiling',
        description: 'Entire Bathroom shower wall all sides (no ceiling), Shower Floor, Niche and Bench',
        subItems: []
      },
      {
        name: 'Installation',
        description: 'Shower system, Replace and Install Exhaust for bathroom, Replace existing bathroom handbars (towel rack and toilet sheet holder), Faucets, Door moldings, Mirror',
        subItems: []
      },
      {
        name: 'Flooring',
        description: '',
        subItems: [
          'Finish entire floor with concrete mix',
          'Install tiles with separators',
          'Finish tiles with Grout'
        ]
      },
      {
        name: 'Paint',
        description: 'Entire bathroom walls, ceiling and door moldings.',
        subItems: []
      },
      {
        name: 'Electric',
        description: '',
        subItems: [
          'Light in front of the shower in the ceiling',
          'Direct power light for mirror',
          'Replacement of existing Vanity light, all switches and outlets.'
        ]
      },
      {
        name: 'Garbage Removal',
        description: 'Removal of all garbage and construction debris produced from the work. Packaging materials and wood pallets are not included.',
        subItems: []
      }
    ],
    items: [
      { name: 'Cement board', maxCoverage: '' },
      { name: 'Versabond Concrete mix', maxCoverage: '' },
      { name: 'Plumbing', maxCoverage: '' },
      { name: 'Shower doors', maxCoverage: '$600' },
      { name: 'Vanity', maxCoverage: '$500' },
      { name: 'Tiles (Shower Walls and Shower floor)', maxCoverage: '$2/sqft' },
      { name: 'Spackle', maxCoverage: '' },
      { name: 'Paint Walls (Bath and Spa)', maxCoverage: '$85/G' },
      { name: 'Paint ceiling (Bath and Spa)', maxCoverage: '$50/G' },
      { name: 'Faucet', maxCoverage: '$60' },
      { name: 'Grout, Pencils, Corners, Saddles', maxCoverage: '' },
      { name: 'Mirror', maxCoverage: '$120' },
      { name: 'Vanity Light', maxCoverage: '$120' },
      { name: 'Shower system', maxCoverage: '$150' },
      { name: 'Toilets', maxCoverage: '$120' },
      { name: 'Moldings, Misc', maxCoverage: '' },
      { name: 'Exhaust', maxCoverage: '$65' }
    ],
    laborOnly: 11000,
    allInclusive: 17000
  },
  {
    name: 'Kitchen Renovation',
    sections: [
      {
        name: 'Demolition',
        description: 'Remove existing cabinets, countertops, backsplash, and appliances',
        subItems: ['Remove old flooring', 'Disconnect plumbing and electrical']
      },
      {
        name: 'Cabinetry',
        description: 'Install new kitchen cabinets',
        subItems: ['Base cabinets', 'Wall cabinets', 'Cabinet hardware']
      },
      {
        name: 'Countertops',
        description: 'Install new countertops',
        subItems: ['Measure and template', 'Cut and install', 'Seal edges']
      },
      {
        name: 'Backsplash',
        description: 'Tile backsplash installation',
        subItems: ['Prepare wall surface', 'Install tile', 'Grout and seal']
      },
      {
        name: 'Appliances',
        description: 'Install kitchen appliances',
        subItems: ['Refrigerator', 'Oven/Stove', 'Dishwasher', 'Microwave']
      },
      {
        name: 'Plumbing',
        description: 'Install sink and faucet',
        subItems: ['Connect water lines', 'Install garbage disposal', 'Connect drain']
      },
      {
        name: 'Electrical',
        description: 'Update electrical for kitchen',
        subItems: ['Install under-cabinet lighting', 'Update outlets', 'Install pendant lights']
      },
      {
        name: 'Flooring',
        description: 'Install new kitchen flooring',
        subItems: ['Remove old flooring', 'Prepare subfloor', 'Install new flooring', 'Install baseboards']
      },
      {
        name: 'Painting',
        description: 'Paint kitchen walls and ceiling',
        subItems: ['Prime walls', 'Paint walls', 'Paint ceiling', 'Touch up trim']
      }
    ],
    items: [
      { name: 'Cabinets', maxCoverage: '$5000' },
      { name: 'Countertops', maxCoverage: '$2000' },
      { name: 'Backsplash tile', maxCoverage: '$500' },
      { name: 'Sink', maxCoverage: '$300' },
      { name: 'Faucet', maxCoverage: '$200' },
      { name: 'Refrigerator', maxCoverage: '$1500' },
      { name: 'Oven/Stove', maxCoverage: '$1200' },
      { name: 'Dishwasher', maxCoverage: '$800' },
      { name: 'Microwave', maxCoverage: '$300' },
      { name: 'Flooring', maxCoverage: '$4/sqft' },
      { name: 'Paint', maxCoverage: '$50/gallon' },
      { name: 'Lighting fixtures', maxCoverage: '$400' },
      { name: 'Cabinet hardware', maxCoverage: '$200' }
    ],
    laborOnly: 15000,
    allInclusive: 25000
  },
  {
    name: 'Basement Finishing',
    sections: [
      {
        name: 'Framing',
        description: 'Frame walls for basement rooms',
        subItems: ['Layout walls', 'Install bottom and top plates', 'Install studs', 'Frame door openings']
      },
      {
        name: 'Electrical',
        description: 'Rough-in electrical',
        subItems: ['Run wiring', 'Install outlet boxes', 'Install switch boxes', 'Install ceiling boxes']
      },
      {
        name: 'Plumbing',
        description: 'Rough-in plumbing',
        subItems: ['Run water lines', 'Install drain lines', 'Rough-in for bathroom']
      },
      {
        name: 'Insulation',
        description: 'Install insulation',
        subItems: ['Install batt insulation', 'Vapor barrier', 'Seal air leaks']
      },
      {
        name: 'Drywall',
        description: 'Install and finish drywall',
        subItems: ['Hang drywall', 'Tape and mud', 'Sand and texture']
      },
      {
        name: 'Flooring',
        description: 'Install basement flooring',
        subItems: ['Subfloor preparation', 'Install underlayment', 'Install flooring']
      },
      {
        name: 'Trim',
        description: 'Install trim and doors',
        subItems: ['Install baseboards', 'Install door casings', 'Install interior doors']
      },
      {
        name: 'Painting',
        description: 'Paint walls and trim',
        subItems: ['Prime walls', 'Paint walls', 'Paint trim', 'Paint ceiling']
      }
    ],
    items: [
      { name: 'Lumber for framing', maxCoverage: '$1500' },
      { name: 'Drywall', maxCoverage: '$800' },
      { name: 'Insulation', maxCoverage: '$600' },
      { name: 'Electrical wire and boxes', maxCoverage: '$400' },
      { name: 'Plumbing pipes and fittings', maxCoverage: '$500' },
      { name: 'Flooring', maxCoverage: '$3/sqft' },
      { name: 'Interior doors', maxCoverage: '$200 each' },
      { name: 'Trim and molding', maxCoverage: '$400' },
      { name: 'Paint and primer', maxCoverage: '$150' },
      { name: 'Light fixtures', maxCoverage: '$300' }
    ],
    laborOnly: 18000,
    allInclusive: 28000
  }
];

// Function to get category by name
export const getCategoryByName = (name) => {
  return renovationCategories.find(cat => cat.name === name);
};

// Function to add new category template
export const addCategoryTemplate = (newCategory) => {
  renovationCategories.push(newCategory);
  return newCategory;
};