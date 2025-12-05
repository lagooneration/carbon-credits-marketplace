import React, { createContext, useContext, useState } from 'react';

// Create the context
const AppContext = createContext();

// Custom hook to use the context
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

// Provider component
export const AppProvider = ({ children }) => {
    const [plantedItems, setPlantedItems] = useState([]);
    const [activeSection, setActiveSection] = useState('landing');

    const value = {
        plantedItems,
        setPlantedItems,
        activeSection,
        setActiveSection,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
