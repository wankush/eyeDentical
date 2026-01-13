import React, { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [selectedImage, setSelectedImage] = useState(null);

    const categories = [
        { id: 'all', name: 'All Works' },
        { id: 'single', name: 'Single Hand' },
        { id: 'couple', name: 'Couple Hands' },
        { id: 'family', name: 'Family Castings' },
        { id: 'baby', name: 'Baby Hands & Feet' },
        { id: 'process', name: 'Our Process' },
        { id: 'materials', name: 'Materials' },
    ];

    const galleryItems = Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        category: ['single', 'couple', 'family', 'baby', 'process', 'materials'][i % 6],
        title: `Gallery Item ${i + 1}`,
        description: 'Beautiful EYE Captical artwork',
    }));

    const filteredItems = activeCategory === 'all'
        ? galleryItems
        : galleryItems.filter(item => item.category === activeCategory);

    return (
        <div className="gallery-page">
            {/* Hero Section */}
            <section className="gallery-hero">
                <div className="container">
                    <h1>Our Gallery of Memories</h1>
                    <p>Explore our collection of exquisite EYE Captical</p>
                </div>
            </section>

            {/* Category Filters */}
            <section className="gallery-filters section">
                <div className="container">
                    <div className="filter-buttons">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                                onClick={() => setActiveCategory(category.id)}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="gallery-grid-section section">
                <div className="container">
                    <div className="gallery-grid">
                        {filteredItems.map((item) => (
                            <div
                                key={item.id}
                                className="gallery-item"
                                onClick={() => setSelectedImage(item)}
                            >
                                <div className="gallery-image">
                                    <div className="image-placeholder">
                                        {item.title}
                                    </div>
                                    <div className="gallery-overlay">
                                        <div className="overlay-content">
                                            <h4>{item.title}</h4>
                                            <p>{item.description}</p>
                                            <button className="view-btn">View Details</button>
                                        </div>
                                    </div>
                                </div>
                                <div className="gallery-info">
                                    <h4>{item.title}</h4>
                                    <span className="category-badge">{item.category}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div className="lightbox" onClick={() => setSelectedImage(null)}>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setSelectedImage(null)}>×</button>
                        <div className="lightbox-image">
                            <div className="image-placeholder-large">
                                {selectedImage.title}
                            </div>
                        </div>
                        <div className="lightbox-info">
                            <h3>{selectedImage.title}</h3>
                            <p>{selectedImage.description}</p>
                            <div className="lightbox-details">
                                <div className="detail">
                                    <span className="label">Category:</span>
                                    <span className="value">{selectedImage.category}</span>
                                </div>
                                <div className="detail">
                                    <span className="label">Material:</span>
                                    <span className="value">24K Gold Plated</span>
                                </div>
                                <div className="detail">
                                    <span className="label">Size:</span>
                                    <span className="value">Medium</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Gallery;
