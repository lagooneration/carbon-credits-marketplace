// Vendor data for renewable energy installations

export const VENDOR_CATEGORIES = {
    TREE: 'tree',
    SOLAR: 'solar',
    WIND: 'wind',
    HYDRO: 'hydro',
};

export const VENDORS_DATA = [
    // Tree Planting Vendors
    {
        id: 'tree-1',
        name: 'GreenForest Solutions',
        category: VENDOR_CATEGORIES.TREE,
        rating: 4.8,
        location: 'Portland, OR',
        experience: '15 years',
        projects: 250,
        description: 'Leading reforestation company specializing in native species planting and ecosystem restoration.',
        services: ['Native tree planting', 'Forest management', 'Carbon offset programs'],
        certifications: ['FSC Certified', 'ISO 14001'],
        contactEmail: 'info@greenforest.com',
        phone: '+1-555-0101',
        priceRange: '$50-$200 per tree',
    },
    {
        id: 'tree-2',
        name: 'EcoPlant Specialists',
        category: VENDOR_CATEGORIES.TREE,
        rating: 4.6,
        location: 'Seattle, WA',
        experience: '10 years',
        projects: 180,
        description: 'Urban and rural tree planting experts with focus on biodiversity and sustainability.',
        services: ['Urban forestry', 'Fruit tree orchards', 'Landscape design'],
        certifications: ['Certified Arborist', 'Green Business'],
        contactEmail: 'contact@ecoplant.com',
        phone: '+1-555-0102',
        priceRange: '$40-$180 per tree',
    },
    {
        id: 'tree-3',
        name: 'TreeLife International',
        category: VENDOR_CATEGORIES.TREE,
        rating: 4.9,
        location: 'San Francisco, CA',
        experience: '20 years',
        projects: 400,
        description: 'Global reforestation initiative with local expertise in climate-resilient species.',
        services: ['Mass reforestation', 'Community programs', 'Educational workshops'],
        certifications: ['B-Corp', 'Climate Neutral'],
        contactEmail: 'hello@treelife.org',
        phone: '+1-555-0103',
        priceRange: '$45-$150 per tree',
    },

    // Solar Panel Vendors
    {
        id: 'solar-1',
        name: 'SunPower Systems Inc',
        category: VENDOR_CATEGORIES.SOLAR,
        rating: 4.7,
        location: 'Phoenix, AZ',
        experience: '12 years',
        projects: 500,
        description: 'Premium solar installation company with cutting-edge photovoltaic technology.',
        services: ['Residential solar', 'Commercial installations', 'Battery storage'],
        certifications: ['NABCEP Certified', 'Tesla Powerwall Certified'],
        contactEmail: 'sales@sunpowersys.com',
        phone: '+1-555-0201',
        priceRange: '$15,000-$30,000 per system',
    },
    {
        id: 'solar-2',
        name: 'Bright Energy Solutions',
        category: VENDOR_CATEGORIES.SOLAR,
        rating: 4.5,
        location: 'Los Angeles, CA',
        experience: '8 years',
        projects: 320,
        description: 'Affordable solar solutions with flexible financing and excellent customer service.',
        services: ['Solar panel installation', 'Maintenance plans', 'Energy audits'],
        certifications: ['NABCEP Certified', 'BBB A+ Rating'],
        contactEmail: 'info@brightenergy.com',
        phone: '+1-555-0202',
        priceRange: '$12,000-$25,000 per system',
    },
    {
        id: 'solar-3',
        name: 'SolarTech Innovations',
        category: VENDOR_CATEGORIES.SOLAR,
        rating: 4.9,
        location: 'Austin, TX',
        experience: '15 years',
        projects: 650,
        description: 'Industry leaders in solar technology with smart grid integration capabilities.',
        services: ['Smart solar systems', 'Grid-tied solutions', 'Off-grid systems'],
        certifications: ['NABCEP Master', 'EnergyStar Partner'],
        contactEmail: 'contact@solartech.com',
        phone: '+1-555-0203',
        priceRange: '$18,000-$35,000 per system',
    },

    // Wind Turbine Vendors
    {
        id: 'wind-1',
        name: 'WindPower Dynamics',
        category: VENDOR_CATEGORIES.WIND,
        rating: 4.6,
        location: 'Denver, CO',
        experience: '18 years',
        projects: 150,
        description: 'Commercial and residential wind turbine specialists with proven track record.',
        services: ['Turbine installation', 'Site assessment', 'Maintenance contracts'],
        certifications: ['AWEA Certified', 'ISO 9001'],
        contactEmail: 'info@windpowerdynamics.com',
        phone: '+1-555-0301',
        priceRange: '$30,000-$80,000 per turbine',
    },
    {
        id: 'wind-2',
        name: 'AeroWind Technologies',
        category: VENDOR_CATEGORIES.WIND,
        rating: 4.8,
        location: 'Chicago, IL',
        experience: '14 years',
        projects: 200,
        description: 'Innovative wind energy solutions for farms, businesses, and communities.',
        services: ['Small wind turbines', 'Hybrid systems', 'Energy storage'],
        certifications: ['AWEA Certified', 'UL Listed'],
        contactEmail: 'sales@aerowind.com',
        phone: '+1-555-0302',
        priceRange: '$25,000-$70,000 per turbine',
    },
    {
        id: 'wind-3',
        name: 'GreenWind Solutions',
        category: VENDOR_CATEGORIES.WIND,
        rating: 4.7,
        location: 'Boston, MA',
        experience: '11 years',
        projects: 175,
        description: 'Sustainable wind energy installations with focus on environmental impact.',
        services: ['Offshore wind', 'Onshore installations', 'Feasibility studies'],
        certifications: ['AWEA Certified', 'Green Business'],
        contactEmail: 'contact@greenwind.com',
        phone: '+1-555-0303',
        priceRange: '$28,000-$75,000 per turbine',
    },

    // Hydroelectric Vendors
    {
        id: 'hydro-1',
        name: 'HydroFlow Energy',
        category: VENDOR_CATEGORIES.HYDRO,
        rating: 4.5,
        location: 'Portland, OR',
        experience: '16 years',
        projects: 80,
        description: 'Micro-hydro and small-scale hydroelectric system experts.',
        services: ['Micro-hydro systems', 'Stream assessment', 'Turbine maintenance'],
        certifications: ['FERC Licensed', 'Professional Engineer'],
        contactEmail: 'info@hydroflow.com',
        phone: '+1-555-0401',
        priceRange: '$20,000-$100,000 per system',
    },
    {
        id: 'hydro-2',
        name: 'RiverPower Systems',
        category: VENDOR_CATEGORIES.HYDRO,
        rating: 4.7,
        location: 'Seattle, WA',
        experience: '12 years',
        projects: 95,
        description: 'Comprehensive hydroelectric solutions from design to installation.',
        services: ['Run-of-river systems', 'Pumped storage', 'Environmental consulting'],
        certifications: ['FERC Licensed', 'Environmental Certified'],
        contactEmail: 'sales@riverpower.com',
        phone: '+1-555-0402',
        priceRange: '$25,000-$120,000 per system',
    },
    {
        id: 'hydro-3',
        name: 'AquaEnergy Innovations',
        category: VENDOR_CATEGORIES.HYDRO,
        rating: 4.8,
        location: 'Boulder, CO',
        experience: '14 years',
        projects: 110,
        description: 'Cutting-edge hydroelectric technology with minimal environmental footprint.',
        services: ['Low-impact hydro', 'Fish-friendly turbines', 'Grid integration'],
        certifications: ['FERC Licensed', 'Low Impact Hydro Certified'],
        contactEmail: 'contact@aquaenergy.com',
        phone: '+1-555-0403',
        priceRange: '$22,000-$110,000 per system',
    },
];

// Helper function to get vendors by category
export const getVendorsByCategory = (category) => {
    return VENDORS_DATA.filter(vendor => vendor.category === category);
};

// Helper function to get vendors for planted items
export const getRelevantVendors = (plantedItems) => {
    if (!plantedItems || plantedItems.length === 0) {
        return VENDORS_DATA;
    }

    const categories = new Set();
    plantedItems.forEach(item => {
        if (item.type === 'tree') categories.add(VENDOR_CATEGORIES.TREE);
        if (item.type === 'solar') categories.add(VENDOR_CATEGORIES.SOLAR);
        if (item.type === 'wind') categories.add(VENDOR_CATEGORIES.WIND);
    });

    return VENDORS_DATA.filter(vendor => categories.has(vendor.category));
};
