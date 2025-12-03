// Game logic and constants for renewable energy items

export const ITEM_TYPES = {
    TREE: 'tree',
    SOLAR: 'solar',
    WIND: 'wind',
};

export const ITEM_CONFIG = {
    [ITEM_TYPES.TREE]: {
        name: 'Tree',
        icon: '🌳',
        cost: 50,
        carbonCreditsPerYear: 22, // kg CO2 absorbed per year
        currencyPerYear: 5,
        color: '#22c55e',
        description: 'Absorbs CO2 and provides oxygen',
    },
    [ITEM_TYPES.SOLAR]: {
        name: 'Solar Panel',
        icon: '🪟',
        cost: 500,
        carbonCreditsPerYear: 180, // kg CO2 offset per year
        currencyPerYear: 45,
        color: '#f59e0b',
        description: 'Clean energy from the sun',
    },
    [ITEM_TYPES.WIND]: {
        name: 'Wind Turbine',
        icon: '🌀',
        cost: 1000,
        carbonCreditsPerYear: 400, // kg CO2 offset per year
        currencyPerYear: 100,
        color: '#3b82f6',
        description: 'Harness wind power',
    },
};

export const calculateTotalStats = (plantedItems) => {
    const stats = {
        totalCost: 0,
        totalCarbonCredits: 0,
        totalCurrency: 0,
        itemCounts: {
            [ITEM_TYPES.TREE]: 0,
            [ITEM_TYPES.SOLAR]: 0,
            [ITEM_TYPES.WIND]: 0,
        },
    };

    plantedItems.forEach((item) => {
        const config = ITEM_CONFIG[item.type];
        if (config) {
            stats.totalCost += config.cost;
            stats.totalCarbonCredits += config.carbonCreditsPerYear;
            stats.totalCurrency += config.currencyPerYear;
            stats.itemCounts[item.type]++;
        }
    });

    return stats;
};

export const generateItemId = () => {
    return `item-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
