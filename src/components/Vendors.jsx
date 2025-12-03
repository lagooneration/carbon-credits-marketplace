import React, { useState } from 'react';
import { getRelevantVendors } from '../utils/VendorsData';

function Vendors({ plantedItems = [] }) {
    const [selectedVendor, setSelectedVendor] = useState(null);
    const vendors = getRelevantVendors(plantedItems);

    const getCategoryColor = (category) => {
        const colors = {
            tree: '#22c55e',
            solar: '#f59e0b',
            wind: '#3b82f6',
            hydro: '#06b6d4',
        };
        return colors[category] || '#6b7280';
    };

    const getCategoryIcon = (category) => {
        const icons = {
            tree: '🌳',
            solar: '☀️',
            wind: '💨',
            hydro: '💧',
        };
        return icons[category] || '⚡';
    };

    return (
        <div style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#f9fafb',
            overflowY: 'auto',
            padding: 'clamp(1rem, 3vw, 2rem)',
        }}>
            <div style={{ maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: 'clamp(1.5rem, 3vw, 2rem)', textAlign: 'center' }}>
                    <h2 style={{
                        fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                        color: '#1f2937',
                        marginBottom: 'clamp(0.5rem, 1vw, 0.75rem)',
                        fontWeight: 'bold',
                    }}>
                        {plantedItems.length > 0 ? 'Recommended Vendors' : 'All Vendors'}
                    </h2>
                    <p style={{
                        fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                        color: '#6b7280',
                        maxWidth: '600px',
                        margin: '0 auto',
                    }}>
                        {plantedItems.length > 0
                            ? `Based on your ${plantedItems.length} planted item${plantedItems.length > 1 ? 's' : ''}`
                            : 'Browse all certified renewable energy vendors'}
                    </p>
                </div>

                {/* Vendor Grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: 'clamp(1rem, 2vw, 1.5rem)',
                }}>
                    {vendors.map((vendor) => (
                        <div
                            key={vendor.id}
                            onClick={() => setSelectedVendor(vendor)}
                            style={{
                                backgroundColor: 'white',
                                borderRadius: '12px',
                                padding: 'clamp(1rem, 2vw, 1.5rem)',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                border: '2px solid transparent',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
                                e.currentTarget.style.borderColor = getCategoryColor(vendor.category);
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                                e.currentTarget.style.borderColor = 'transparent';
                            }}
                        >
                            {/* Category Badge */}
                            <div style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.25rem 0.75rem',
                                backgroundColor: `${getCategoryColor(vendor.category)}20`,
                                color: getCategoryColor(vendor.category),
                                borderRadius: '20px',
                                fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)',
                                fontWeight: '600',
                                marginBottom: '0.75rem',
                            }}>
                                <span>{getCategoryIcon(vendor.category)}</span>
                                {vendor.category.charAt(0).toUpperCase() + vendor.category.slice(1)}
                            </div>

                            {/* Vendor Name */}
                            <h3 style={{
                                fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
                                fontWeight: 'bold',
                                color: '#1f2937',
                                marginBottom: '0.5rem',
                            }}>
                                {vendor.name}
                            </h3>

                            {/* Rating */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                marginBottom: '0.75rem',
                            }}>
                                <span style={{ color: '#fbbf24', fontSize: '1rem' }}>★</span>
                                <span style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1rem)', fontWeight: '600', color: '#1f2937' }}>
                                    {vendor.rating}
                                </span>
                                <span style={{ fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)', color: '#9ca3af' }}>
                                    ({vendor.projects} projects)
                                </span>
                            </div>

                            {/* Location & Experience */}
                            <div style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.25rem',
                                marginBottom: '0.75rem',
                                fontSize: 'clamp(0.8rem, 1.5vw, 0.875rem)',
                                color: '#6b7280',
                            }}>
                                <div>📍 {vendor.location}</div>
                                <div>🏆 {vendor.experience} experience</div>
                            </div>

                            {/* Description */}
                            <p style={{
                                fontSize: 'clamp(0.85rem, 1.5vw, 0.9rem)',
                                color: '#4b5563',
                                lineHeight: '1.5',
                                marginBottom: '0.75rem',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                            }}>
                                {vendor.description}
                            </p>

                            {/* Price Range */}
                            <div style={{
                                fontSize: 'clamp(0.85rem, 1.5vw, 0.95rem)',
                                fontWeight: '600',
                                color: getCategoryColor(vendor.category),
                            }}>
                                💰 {vendor.priceRange}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {vendors.length === 0 && (
                    <div style={{
                        textAlign: 'center',
                        padding: '3rem 1rem',
                        color: '#9ca3af',
                    }}>
                        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
                        <p style={{ fontSize: '1.2rem' }}>No vendors found for your selection</p>
                    </div>
                )}
            </div>

            {/* Vendor Detail Modal */}
            {selectedVendor && (
                <div
                    onClick={() => setSelectedVendor(null)}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 2000,
                        padding: '1rem',
                    }}
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        style={{
                            backgroundColor: 'white',
                            borderRadius: '16px',
                            padding: 'clamp(1.5rem, 3vw, 2rem)',
                            maxWidth: '600px',
                            width: '100%',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            position: 'relative',
                        }}
                    >
                        {/* Close Button */}
                        <button
                            onClick={() => setSelectedVendor(null)}
                            style={{
                                position: 'absolute',
                                top: '1rem',
                                right: '1rem',
                                width: '32px',
                                height: '32px',
                                borderRadius: '50%',
                                border: 'none',
                                backgroundColor: '#f3f4f6',
                                cursor: 'pointer',
                                fontSize: '1.25rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            ✕
                        </button>

                        {/* Category Badge */}
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            padding: '0.5rem 1rem',
                            backgroundColor: `${getCategoryColor(selectedVendor.category)}20`,
                            color: getCategoryColor(selectedVendor.category),
                            borderRadius: '20px',
                            fontSize: '0.875rem',
                            fontWeight: '600',
                            marginBottom: '1rem',
                        }}>
                            <span style={{ fontSize: '1.5rem' }}>{getCategoryIcon(selectedVendor.category)}</span>
                            {selectedVendor.category.charAt(0).toUpperCase() + selectedVendor.category.slice(1)}
                        </div>

                        {/* Vendor Name */}
                        <h2 style={{
                            fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                            fontWeight: 'bold',
                            color: '#1f2937',
                            marginBottom: '1rem',
                        }}>
                            {selectedVendor.name}
                        </h2>

                        {/* Rating & Stats */}
                        <div style={{
                            display: 'flex',
                            gap: '1.5rem',
                            marginBottom: '1.5rem',
                            flexWrap: 'wrap',
                        }}>
                            <div>
                                <span style={{ color: '#fbbf24', fontSize: '1.25rem' }}>★</span>
                                <span style={{ fontSize: '1.1rem', fontWeight: '600', marginLeft: '0.25rem' }}>
                                    {selectedVendor.rating}
                                </span>
                            </div>
                            <div style={{ color: '#6b7280' }}>📍 {selectedVendor.location}</div>
                            <div style={{ color: '#6b7280' }}>🏆 {selectedVendor.experience}</div>
                            <div style={{ color: '#6b7280' }}>📊 {selectedVendor.projects} projects</div>
                        </div>

                        {/* Description */}
                        <p style={{
                            fontSize: '1rem',
                            color: '#4b5563',
                            lineHeight: '1.6',
                            marginBottom: '1.5rem',
                        }}>
                            {selectedVendor.description}
                        </p>

                        {/* Services */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem', color: '#1f2937' }}>
                                Services
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {selectedVendor.services.map((service, idx) => (
                                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4b5563' }}>
                                        <span style={{ color: getCategoryColor(selectedVendor.category) }}>✓</span>
                                        {service}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Certifications */}
                        <div style={{ marginBottom: '1.5rem' }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem', color: '#1f2937' }}>
                                Certifications
                            </h3>
                            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                {selectedVendor.certifications.map((cert, idx) => (
                                    <span
                                        key={idx}
                                        style={{
                                            padding: '0.25rem 0.75rem',
                                            backgroundColor: '#f3f4f6',
                                            borderRadius: '12px',
                                            fontSize: '0.875rem',
                                            color: '#4b5563',
                                        }}
                                    >
                                        {cert}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Price Range */}
                        <div style={{
                            padding: '1rem',
                            backgroundColor: `${getCategoryColor(selectedVendor.category)}10`,
                            borderRadius: '8px',
                            marginBottom: '1.5rem',
                        }}>
                            <div style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>Price Range</div>
                            <div style={{ fontSize: '1.25rem', fontWeight: '700', color: getCategoryColor(selectedVendor.category) }}>
                                {selectedVendor.priceRange}
                            </div>
                        </div>

                        {/* Contact Info */}
                        <div style={{
                            padding: '1rem',
                            backgroundColor: '#f9fafb',
                            borderRadius: '8px',
                        }}>
                            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.75rem', color: '#1f2937' }}>
                                Contact Information
                            </h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem', color: '#4b5563' }}>
                                <div>📧 {selectedVendor.contactEmail}</div>
                                <div>📞 {selectedVendor.phone}</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Vendors;
