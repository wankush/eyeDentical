import React, { useState, useEffect } from 'react';
import './Services.css';
import { SERVICES } from '../../utils/constants';
import { servicesAPI } from '../../services/api';

const Services = () => {
    const [services, setServices] = useState(SERVICES);
    const [loading, setLoading] = useState(false);

    // Add GIF paths to services
    const servicesWithGifs = SERVICES.map(service => {
        let gifPath = '';

        switch (service.id) {
            case 1: // Single Hand
                gifPath = '/images/services/single-hand/Handcastgif.gif';
                break;
            case 2: // Couple Hand
                gifPath = '/images/services/couple-hand/couplegif.gif';
                break;
            case 3: // Family Hand
                gifPath = '/images/services/family-hand/Familygif.gif';
                break;
            case 4: // Baby Hand & Feet
                gifPath = '/images/services/baby-hand-feet/babyhandgif.gif';
                break;
            default:
                gifPath = '';
        }

        return {
            ...service,
            gif: gifPath
        };
    });

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            setLoading(true);
            // Uncomment when API is ready
            // const response = await servicesAPI.getAllServices();
            // setServices(response.data);
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="services-page">
            {/* Hero Banner */}
            <section className="services-hero">
                <div className="container">
                    <h1>Our Premium 3D Casting Services</h1>
                    <p>Luxury hand castings preserved forever in stunning detail</p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="services-grid-section section">
                <div className="container">
                    <h2 className="section-title">Choose Your Service</h2>
                    {loading ? (
                        <div className="loading">Loading services...</div>
                    ) : (
                        <div className="services-grid">
                            {servicesWithGifs.map((service) => (
                                <div key={service.id} className="service-card-detailed">
                                    <div className="service-gif-container">
                                        <img
                                            src={service.gif}
                                            alt={`${service.name} Animation`}
                                            className="service-gif"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = 'https://via.placeholder.com/200x300/1a1a1a/D4AF37?text=' + encodeURIComponent(service.name);
                                            }}
                                        />
                                    </div>
                                    <div className="service-info">
                                        <h3>{service.name}</h3>
                                        <p className="service-description">{service.description}</p>
                                        <div className="service-features">
                                            <h4>Features:</h4>
                                            <ul>
                                                {service.features.map((feature, index) => (
                                                    <li key={index}>{feature}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* <button className="btn-primary">Book This Service</button> */}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Services;