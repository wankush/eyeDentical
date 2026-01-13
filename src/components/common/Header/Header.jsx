
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="header">
            <div className="container">
                <nav className="navbar">
                    <div className="logo">
                        <Link to="/">
                            <span className="logo-text">EYE Captical</span>
                        </Link>
                    </div>

                    <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
                        <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
                        <Link to="/services" onClick={() => setIsMenuOpen(false)}>Services</Link>
                        <Link to="/gallery" onClick={() => setIsMenuOpen(false)}>Gallery</Link>
                        <Link to="/order" onClick={() => setIsMenuOpen(false)}>Order Now</Link>
                        <Link to="/track-order" onClick={() => setIsMenuOpen(false)}>Track Order</Link>
                        <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
                    </div>

                    <div className="cta-button">
                        <Link to="/order" className="btn-primary">Book Now</Link>
                    </div>

                    <button className="menu-toggle" onClick={toggleMenu}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </nav>
            </div>
        </header>
    );
};

export default Header;
