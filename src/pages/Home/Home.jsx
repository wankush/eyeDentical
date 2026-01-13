import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
    const services = [
        {
            id: 1,
            name: 'Baby Casting',
            image: '/images/services/baby-hand-feet/3dbaby1.png',
            alt: '3D Baby Hand and Feet Casting',
            description: 'Preserve your baby\'s precious hands and feet in stunning 3D detail'
        },
        {
            id: 2,
            name: 'Couple Casting',
            image: '/images/services/couple-hand/3dCouple.png',
            alt: '3D Couple Hand Casting',
            description: 'Capture the love between couples forever in beautiful 3D art'
        },
        {
            id: 3,
            name: 'Family Casting',
            image: '/images/services/family-hand/3dFamily.png',
            alt: '3D Family Hand Casting',
            description: 'Family memories preserved together in exquisite 3D casting'
        },
        {
            id: 4,
            name: 'Pet Casting',
            image: '/images/services/pet-hand/3dpethand.png',
            alt: '3D Pet Hand/Paw Casting',
            description: 'Cherish your pet\'s memory forever with beautiful paw casting'
        }
    ];

    const processSteps = [
        { number: 1, title: 'Consultation', description: 'Discuss your vision and requirements' },
        { number: 2, title: '3D Scanning', description: 'High-precision digital capture' },
        { number: 3, title: 'Design Review', description: 'Approval of 3D model' },
        { number: 4, title: 'Casting', description: 'Creating the physical model' },
        { number: 5, title: 'Finishing', description: 'Polishing and detailing' },
        { number: 6, title: 'Engraving', description: 'Adding personal touches' },
        { number: 7, title: 'Quality Check', description: 'Final inspection' },
        { number: 8, title: 'Delivery', description: 'Secure shipping to your doorstep' }
    ];

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Preserve Your Precious Moments in <span className="golden-text">3D Gold</span>
                        </h1>
                        <p className="hero-subtitle">
                            Luxury hand castings that capture the beauty of your loved ones forever.
                            Artistry meets technology in every piece.
                        </p>
                        <div className="hero-buttons">
                            <Link to="/order" className="btn-primary">Order Now</Link>
                            <Link to="/gallery" className="btn-secondary">View Gallery</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Preview */}
            <section className="services-preview section">
                <div className="container">
                    <h2 className="section-title">Our Premium Services</h2>
                    <div className="services-grid">
                        {services.map((service) => (
                            <div key={service.id} className="service-card">
                                <div className="service-image">
                                    <img
                                        src={service.image}
                                        alt={service.alt}
                                        className="service-img"
                                        onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = 'https://via.placeholder.com/400x250/1a1a1a/D4AF37?text=' + encodeURIComponent(service.name);
                                        }}
                                    />
                                </div>
                                <div className="service-content">
                                    <h3>{service.name}</h3>
                                    <p className="service-description">{service.description}</p>
                                    <Link to="/services" className="btn-outline">Learn More</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Steps */}
            <section className="process-section section">
                <div className="container">
                    <h2 className="section-title">Our Process</h2>
                    <div className="process-steps">
                        {processSteps.map((step) => (
                            <div key={step.number} className="process-step">
                                <div className="step-number">{step.number}</div>
                                <div className="step-content">
                                    <h4>{step.title}</h4>
                                    <p>{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Create Your Memory?</h2>
                        <p>Book a free consultation today and start your journey</p>
                        <Link to="/contact" className="btn-primary">Get Started</Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;