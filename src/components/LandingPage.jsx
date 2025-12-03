import React from 'react';

function LandingPage({ onGetStarted }) {
    return (
        <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: 'clamp(1rem, 5vw, 2rem)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
        }}>
            {/* Decorative Background Elements */}
            <div style={{
                position: 'absolute',
                top: '-10%',
                right: '-5%',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                filter: 'blur(60px)',
            }} />
            <div style={{
                position: 'absolute',
                bottom: '-10%',
                left: '-5%',
                width: '400px',
                height: '400px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                filter: 'blur(80px)',
            }} />

            {/* Content */}
            <div style={{
                position: 'relative',
                zIndex: 1,
                maxWidth: '900px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
            }}>
                <div style={{
                    fontSize: 'clamp(3rem, 8vw, 4rem)',
                    marginBottom: 'clamp(0.5rem, 2vw, 1rem)',
                    animation: 'float 3s ease-in-out infinite',
                }}>
                    🌍
                </div>

                <h1 style={{
                    fontSize: 'clamp(1.75rem, 5vw, 3.5rem)',
                    fontWeight: 'bold',
                    color: 'white',
                    marginBottom: 'clamp(0.75rem, 2vw, 1rem)',
                    textShadow: '0 2px 20px rgba(0,0,0,0.2)',
                    lineHeight: '1.2',
                }}>
                    Welcome to Citizen Corrects
                </h1>

                <p style={{
                    fontSize: 'clamp(0.9rem, 2.5vw, 1.5rem)',
                    color: 'rgba(255, 255, 255, 0.95)',
                    marginBottom: 'clamp(1.5rem, 3vw, 2rem)',
                    lineHeight: '1.6',
                    maxWidth: '600px',
                    padding: '0 1rem',
                }}>
                    Join the green revolution! Explore renewable energy solutions,
                    plant virtual eco-friendly installations, and track your environmental impact.
                </p>

                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'clamp(0.75rem, 2vw, 1rem)',
                    alignItems: 'center',
                    marginTop: 'clamp(1rem, 3vw, 2.5rem)',
                }}>
                    <button
                        onClick={onGetStarted}
                        style={{
                            padding: 'clamp(0.75rem, 2vw, 1rem) clamp(2rem, 5vw, 3rem)',
                            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
                            fontWeight: 'bold',
                            color: '#667eea',
                            backgroundColor: 'white',
                            border: 'none',
                            borderRadius: '50px',
                            cursor: 'pointer',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                            transition: 'all 0.3s ease',
                            transform: 'scale(1)',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1) translateY(0)';
                            e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
                        }}
                    >
                        🚀 Get Started
                    </button>

                    <p style={{
                        fontSize: 'clamp(0.8rem, 2vw, 0.9rem)',
                        color: 'rgba(255, 255, 255, 0.8)',
                        marginTop: 'clamp(0.5rem, 1vw, 1rem)',
                    }}>
                        Discover renewable energy methods and make a difference
                    </p>
                </div>

                {/* Feature Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: 'clamp(1rem, 2vw, 1.5rem)',
                    marginTop: 'clamp(2rem, 4vw, 3rem)',
                    width: '100%',
                    maxWidth: '700px',
                }}>
                    {[
                        { icon: '🌱', title: 'Plant & Grow', desc: 'Add renewable sources' },
                        { icon: '📊', title: 'Track Impact', desc: 'Monitor CO₂ reduction' },
                        { icon: '💰', title: 'Calculate ROI', desc: 'See your savings' },
                    ].map((feature, idx) => (
                        <div
                            key={idx}
                            style={{
                                padding: 'clamp(1rem, 2vw, 1.5rem)',
                                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '16px',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                transition: 'all 0.3s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
                                e.currentTarget.style.transform = 'translateY(-5px)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                                e.currentTarget.style.transform = 'translateY(0)';
                            }}
                        >
                            <div style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', marginBottom: '0.5rem' }}>
                                {feature.icon}
                            </div>
                            <h3 style={{
                                fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
                                fontWeight: 'bold',
                                color: 'white',
                                marginBottom: '0.5rem',
                            }}>
                                {feature.title}
                            </h3>
                            <p style={{
                                fontSize: 'clamp(0.8rem, 1.5vw, 0.9rem)',
                                color: 'rgba(255, 255, 255, 0.8)',
                                margin: 0,
                            }}>
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
        </div>
    );
}

export default LandingPage;
