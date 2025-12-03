import React from 'react';

function RenewableMethods({ onMethodSelect, onProceedToMap }) {
    const methods = [
        {
            name: 'Solar Energy',
            icon: '☀️',
            description: 'Harness the power of the sun with photovoltaic panels',
            benefits: ['Clean energy', 'Low maintenance', 'Long lifespan'],
            color: '#f59e0b',
        },
        {
            name: 'Wind Power',
            icon: '💨',
            description: 'Generate electricity from wind turbines',
            benefits: ['Renewable', 'Cost-effective', 'Scalable'],
            color: '#3b82f6',
        },
        {
            name: 'Tree Planting',
            icon: '🌳',
            description: 'Natural carbon capture through reforestation',
            benefits: ['CO₂ absorption', 'Biodiversity', 'Air quality'],
            color: '#22c55e',
        },
        {
            name: 'Hydroelectric',
            icon: '💧',
            description: 'Generate power from flowing water',
            benefits: ['Reliable', 'Efficient', 'Storage capable'],
            color: '#06b6d4',
        },
    ];

    return (
        <div style={{
            width: '100%',
            minHeight: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            backgroundColor: '#f0fdf4',
            padding: '2rem 1rem',
            overflowY: 'auto',
        }}>
            <div style={{ maxWidth: '1200px', width: '100%' }}>
                <h2 style={{
                    fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                    color: '#166534',
                    marginBottom: '0.5rem',
                    textAlign: 'center',
                }}>
                    Renewable Energy Methods
                </h2>
                <p style={{
                    fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                    color: '#15803d',
                    maxWidth: '700px',
                    margin: '0 auto 2.5rem',
                    textAlign: 'center',
                }}>
                    Explore sustainable solutions to reduce your carbon footprint and contribute to a greener future.
                </p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '1.5rem',
                    marginBottom: '2rem',
                }}>
                    {methods.map((method) => (
                        <div
                            key={method.name}
                            onClick={() => {
                                if (onMethodSelect) onMethodSelect(method);
                            }}
                            style={{
                                padding: '1.5rem',
                                backgroundColor: 'white',
                                borderRadius: '16px',
                                boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                border: '2px solid transparent',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-8px)';
                                e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
                                e.currentTarget.style.borderColor = method.color;
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
                                e.currentTarget.style.borderColor = 'transparent';
                            }}
                        >
                            <div style={{
                                fontSize: '3rem',
                                marginBottom: '1rem',
                                textAlign: 'center',
                            }}>
                                {method.icon}
                            </div>
                            <h3 style={{
                                fontSize: '1.5rem',
                                color: method.color,
                                marginBottom: '0.75rem',
                                fontWeight: 'bold',
                                textAlign: 'center',
                            }}>
                                {method.name}
                            </h3>
                            <p style={{
                                fontSize: '0.95rem',
                                color: '#4b5563',
                                marginBottom: '1rem',
                                lineHeight: '1.5',
                                textAlign: 'center',
                            }}>
                                {method.description}
                            </p>
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.5rem',
                            }}>
                                {method.benefits.map((benefit, idx) => (
                                    <div
                                        key={idx}
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            fontSize: '0.875rem',
                                            color: '#166534',
                                        }}
                                    >
                                        <span style={{ color: method.color }}>✓</span>
                                        {benefit}
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA to proceed to map */}
                <div style={{
                    textAlign: 'center',
                    marginTop: '2rem',
                    paddingTop: '2rem',
                    borderTop: '2px solid #bbf7d0',
                }}>
                    <p style={{
                        fontSize: '1.1rem',
                        color: '#166534',
                        marginBottom: '1rem',
                        fontWeight: '500',
                    }}>
                        Ready to start planting?
                    </p>
                    <button
                        onClick={onProceedToMap}
                        style={{
                            padding: '1rem 2.5rem',
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            color: 'white',
                            backgroundColor: '#22c55e',
                            border: 'none',
                            borderRadius: '50px',
                            cursor: 'pointer',
                            boxShadow: '0 4px 12px rgba(34, 197, 94, 0.3)',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#16a34a';
                            e.currentTarget.style.transform = 'scale(1.05)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(34, 197, 94, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#22c55e';
                            e.currentTarget.style.transform = 'scale(1)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(34, 197, 94, 0.3)';
                        }}
                    >
                        🗺️ Go to Interactive Map
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RenewableMethods;
