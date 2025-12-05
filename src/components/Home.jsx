import React, { useState } from 'react';
import LandingPage from './LandingPage';
import MapExplorerWithMap from './MapExplorerWithMap';
import RenewableMethods from './RenewableMethods';
import Vendors from './Vendors';
import { useAppContext } from '../context/AppContext';

const SECTIONS = {
    LANDING: 'landing',
    METHODS: 'methods',
    MAP: 'map',
    VENDORS: 'vendors',
};

function Home() {
    const { plantedItems, setPlantedItems, activeSection, setActiveSection } = useAppContext();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const getTransformValue = () => {
        switch (activeSection) {
            case SECTIONS.LANDING: return 'translateX(0%)';
            case SECTIONS.METHODS: return 'translateX(-25%)';
            case SECTIONS.MAP: return 'translateX(-50%)';
            case SECTIONS.VENDORS: return 'translateX(-75%)';
            default: return 'translateX(0%)';
        }
    };

    const handleNavClick = (section) => {
        setActiveSection(section);
        setMobileMenuOpen(false);
    };

    return (
        <div style={{
            width: '100vw',
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            backgroundColor: '#f3f4f6',
            position: 'fixed',
            top: 0,
            left: 0,
        }}>
            {/* Header / Navigation - Hide on landing page */}
            {activeSection !== SECTIONS.LANDING && (
                <header style={{
                    backgroundColor: '#f1f1f1ff',
                    padding: '0.75rem 1rem',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                    zIndex: 100,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexShrink: 0,
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <img src="./logo-svg.svg" alt="Logo" style={{ width: '40px', height: '40px', marginTop: '2px' }} />
                        <h1 style={{ fontSize: '1.25rem', margin: 0, color: '#1f2937' }}>
                            Citizen Corrects
                        </h1>
                    </div>

                    {/* Desktop Navigation */}
                    <nav style={{
                        display: 'flex',
                        gap: '0.5rem',
                    }}>
                        <style>{`
              @media (max-width: 768px) {
                .desktop-nav { display: none !important; }
                .mobile-menu-btn { display: flex !important; }
              }
              @media (min-width: 769px) {
                .desktop-nav { display: flex !important; }
                .mobile-menu-btn { display: none !important; }
                .mobile-menu { display: none !important; }
              }
            `}</style>

                        <div className="desktop-nav" style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => handleNavClick(SECTIONS.METHODS)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    backgroundColor: activeSection === SECTIONS.METHODS ? '#22c55e' : 'transparent',
                                    color: activeSection === SECTIONS.METHODS ? 'white' : '#4b5563',
                                    border: activeSection === SECTIONS.METHODS ? 'none' : '1px solid #e5e7eb',
                                    borderRadius: '9999px',
                                    fontWeight: '600',
                                    fontSize: '0.875rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                Renewable Methods
                            </button>
                            <button
                                onClick={() => handleNavClick(SECTIONS.MAP)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    backgroundColor: activeSection === SECTIONS.MAP ? '#22c55e' : 'transparent',
                                    color: activeSection === SECTIONS.MAP ? 'white' : '#4b5563',
                                    border: activeSection === SECTIONS.MAP ? 'none' : '1px solid #e5e7eb',
                                    borderRadius: '9999px',
                                    fontWeight: '600',
                                    fontSize: '0.875rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                Interactive Map
                            </button>
                            <button
                                onClick={() => handleNavClick(SECTIONS.VENDORS)}
                                style={{
                                    padding: '0.5rem 1rem',
                                    backgroundColor: activeSection === SECTIONS.VENDORS ? '#22c55e' : 'transparent',
                                    color: activeSection === SECTIONS.VENDORS ? 'white' : '#4b5563',
                                    border: activeSection === SECTIONS.VENDORS ? 'none' : '1px solid #e5e7eb',
                                    borderRadius: '9999px',
                                    fontWeight: '600',
                                    fontSize: '0.875rem',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                Vendors
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="mobile-menu-btn"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            style={{
                                display: 'none',
                                padding: '0.5rem',
                                backgroundColor: 'transparent',
                                border: '1px solid #e5e7eb',
                                borderRadius: '0.375rem',
                                cursor: 'pointer',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 12h18M3 6h18M3 18h18" />
                            </svg>
                        </button>
                    </nav>
                </header>
            )}

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
                <div className="mobile-menu" style={{
                    position: 'absolute',
                    top: '70px',
                    right: '1rem',
                    backgroundColor: 'white',
                    borderRadius: '0.5rem',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                    zIndex: 101,
                    padding: '0.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                }}>
                    <button
                        onClick={() => handleNavClick(SECTIONS.METHODS)}
                        style={{
                            padding: '0.75rem 1.5rem',
                            backgroundColor: activeSection === SECTIONS.METHODS ? '#22c55e' : 'transparent',
                            color: activeSection === SECTIONS.METHODS ? 'white' : '#4b5563',
                            border: 'none',
                            borderRadius: '0.375rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            textAlign: 'left',
                        }}
                    >
                        Renewable Methods
                    </button>
                    <button
                        onClick={() => handleNavClick(SECTIONS.MAP)}
                        style={{
                            padding: '0.75rem 1.5rem',
                            backgroundColor: activeSection === SECTIONS.MAP ? '#22c55e' : 'transparent',
                            color: activeSection === SECTIONS.MAP ? 'white' : '#4b5563',
                            border: 'none',
                            borderRadius: '0.375rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            textAlign: 'left',
                        }}
                    >
                        Interactive Map
                    </button>
                    <button
                        onClick={() => handleNavClick(SECTIONS.VENDORS)}
                        style={{
                            padding: '0.75rem 1.5rem',
                            backgroundColor: activeSection === SECTIONS.VENDORS ? '#22c55e' : 'transparent',
                            color: activeSection === SECTIONS.VENDORS ? 'white' : '#4b5563',
                            border: 'none',
                            borderRadius: '0.375rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            textAlign: 'left',
                        }}
                    >
                        Vendors
                    </button>
                </div>
            )}

            {/* Sliding Content Area */}
            <div style={{
                flex: 1,
                width: '100%',
                position: 'relative',
                overflow: 'hidden',
                minHeight: 0,
            }}>
                <div style={{
                    display: 'flex',
                    width: '400%',
                    height: '100%',
                    transform: getTransformValue(),
                    transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                }}>
                    {/* Section 1: Landing */}
                    <div style={{
                        width: '25%',
                        height: '100%',
                        flexShrink: 0,
                    }}>
                        <LandingPage onGetStarted={() => setActiveSection(SECTIONS.METHODS)} />
                    </div>

                    {/* Section 2: Methods */}
                    <div style={{
                        width: '25%',
                        height: '100%',
                        flexShrink: 0,
                        overflowY: 'auto',
                        overflowX: 'hidden',
                    }}>
                        <RenewableMethods
                            onMethodSelect={(method) => console.log('Selected:', method)}
                            onProceedToMap={() => setActiveSection(SECTIONS.MAP)}
                        />
                    </div>

                    {/* Section 3: Map */}
                    <div style={{
                        width: '25%',
                        height: '100%',
                        flexShrink: 0,
                    }}>
                        <MapExplorerWithMap
                            onProceedToVendors={() => setActiveSection(SECTIONS.VENDORS)}
                            plantedItems={plantedItems}
                            setPlantedItems={setPlantedItems}
                        />
                    </div>

                    {/* Section 4: Vendors */}
                    <div style={{
                        width: '25%',
                        height: '100%',
                        flexShrink: 0,
                        overflowY: 'auto',
                        overflowX: 'hidden',
                    }}>
                        <Vendors plantedItems={plantedItems} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Home;
