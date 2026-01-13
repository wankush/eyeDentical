import React, { useState } from 'react';
import './Contact.css';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            setSubmitSuccess(true);
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
            });

            // Reset success message after 5 seconds
            setTimeout(() => {
                setSubmitSuccess(false);
            }, 5000);
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactInfo = [
        {
            icon: <FaMapMarkerAlt />,
            title: 'Visit Our Studio',
            details: ['123 Art Street, Design District', 'Mumbai, Maharashtra 400001', 'India'],
            color: '#D4AF37',
        },
        {
            icon: <FaPhone />,
            title: 'Call Us',
            details: ['+91 98765 43210', '+91 98765 43211'],
            color: '#F5D76E',
        },
        {
            icon: <FaEnvelope />,
            title: 'Email Us',
            details: ['info@3dhandcasting.com', 'support@3dhandcasting.com'],
            color: '#D4AF37',
        },
        {
            icon: <FaClock />,
            title: 'Working Hours',
            details: ['Monday - Friday: 10AM - 7PM', 'Saturday: 10AM - 5PM', 'Sunday: By Appointment'],
            color: '#F5D76E',
        },
    ];

    return (
        <div className="contact-page">
            {/* Hero Section */}
            <section className="contact-hero">
                <div className="container">
                    <h1>Get in Touch</h1>
                    <p>Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
                </div>
            </section>

            <div className="container">
                <div className="contact-content">
                    {/* Contact Information */}
                    <div className="contact-info-section">
                        <h2 className="section-title">Contact Information</h2>
                        <div className="info-grid">
                            {contactInfo.map((info, index) => (
                                <div key={index} className="info-card">
                                    <div className="info-icon" style={{ backgroundColor: info.color }}>
                                        {info.icon}
                                    </div>
                                    <h3>{info.title}</h3>
                                    <div className="info-details">
                                        {info.details.map((detail, idx) => (
                                            <p key={idx}>{detail}</p>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Map Section */}
                        <div className="map-section">
                            <h3>Find Us Here</h3>
                            <div className="map-placeholder">
                                <div className="map-overlay">
                                    <h4>Our Studio Location</h4>
                                    <p>123 Art Street, Design District, Mumbai</p>
                                    <button className="btn-primary">Get Directions</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact-form-section">
                        <h2 className="section-title">Send Us a Message</h2>

                        {submitSuccess && (
                            <div className="success-message">
                                <div className="success-icon">✓</div>
                                <h4>Message Sent Successfully!</h4>
                                <p>Thank you for contacting us. We'll get back to you within 24 hours.</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name">Full Name *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email Address *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        placeholder="Enter your email address"
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subject">Subject *</label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleInputChange}
                                        required
                                    >
                                        <option value="">Select a subject</option>
                                        <option value="consultation">Free Consultation</option>
                                        <option value="order">Order Inquiry</option>
                                        <option value="custom">Custom Order Request</option>
                                        <option value="support">Technical Support</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Your Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Please describe your requirements in detail..."
                                    rows={6}
                                />
                            </div>

                            <div className="form-actions">
                                <button
                                    type="submit"
                                    className="submit-btn"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </div>
                        </form>

                        {/* FAQ Quick Links */}
                        <div className="faq-quick-links">
                            <h3>Quick Questions</h3>
                            <div className="faq-items">
                                <div className="faq-item">
                                    <h4>How long does production take?</h4>
                                    <p>Typically 4-6 weeks depending on the service type.</p>
                                </div>
                                <div className="faq-item">
                                    <h4>Do you offer international shipping?</h4>
                                    <p>Yes, we ship worldwide with insurance coverage.</p>
                                </div>
                                <div className="faq-item">
                                    <h4>Can I visit your studio?</h4>
                                    <p>Yes, by appointment only. Book a consultation above.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
