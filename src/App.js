
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/global.css';

// Import Pages
import Home from './pages/Home/Home';
import Services from './pages/Services/Services';
import Gallery from './pages/Gallery/Gallery';
import Order from './pages/Order/Order';
import TrackOrder from './pages/TrackOrder/TrackOrder';
import Contact from './pages/Contact/Contact';

// Import Components
import Header from './components/common/Header/Header';
import Footer from './components/common/Footer/Footer';

function App() {
    return (
        <Router>
            <div className="App">
                <Header />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/gallery" element={<Gallery />} />
                        <Route path="/order" element={<Order />} />
                        <Route path="/track-order" element={<TrackOrder />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
