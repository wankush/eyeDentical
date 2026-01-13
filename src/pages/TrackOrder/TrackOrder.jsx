import React, { useState, useEffect } from 'react';
import './TrackOrder.css';
import { ordersAPI } from '../../services/api';

const TrackOrder = () => {
    const [orderId, setOrderId] = useState('');
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const orderStatus = [
        { id: 1, status: 'order_placed', label: 'Order Placed', description: 'Your order has been received', date: '2024-01-10', completed: true },
        { id: 2, status: 'payment_received', label: 'Payment Received', description: 'Advance payment confirmed', date: '2024-01-10', completed: true },
        { id: 3, status: 'design_approved', label: 'Design Approved', description: '3D model design approved', date: '2024-01-12', completed: true },
        { id: 4, status: 'production_started', label: 'Production Started', description: 'Casting process initiated', date: '2024-01-15', completed: true },
        { id: 5, status: 'casting_completed', label: 'Casting Completed', description: '3D casting finished', date: '2024-01-25', completed: false },
        { id: 6, status: 'finishing', label: 'Finishing', description: 'Polishing and detailing', date: '2024-01-30', completed: false },
        { id: 7, status: 'quality_check', label: 'Quality Check', description: 'Final inspection', date: '2024-02-02', completed: false },
        { id: 8, status: 'shipped', label: 'Shipped', description: 'Order dispatched', date: '2024-02-05', completed: false },
        { id: 9, status: 'delivered', label: 'Delivered', description: 'Order delivered to you', date: '2024-02-08', completed: false },
    ];

    const handleTrackOrder = async (e) => {
        e.preventDefault();
        if (!orderId.trim()) {
            setError('Please enter an Order ID');
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Uncomment when API is ready
            // const response = await ordersAPI.trackOrder(orderId);
            // setOrder(response.data);

            // For demo purposes
            setTimeout(() => {
                setOrder({
                    orderId: orderId,
                    customerName: 'John Doe',
                    serviceName: 'Single Hand 3D Casting',
                    orderDate: '2024-01-10',
                    estimatedDelivery: '2024-02-08',
                    status: 'production_started',
                    totalAmount: 2999,
                    advancePaid: 1500,
                    balanceDue: 1499,
                    shippingAddress: '123 Main Street, Mumbai, India',
                    contactNumber: '+91 9876543210',
                });
                setLoading(false);
            }, 1000);
        } catch (err) {
            setError('Order not found. Please check your Order ID.');
            setLoading(false);
        }
    };

    const getCurrentStatusIndex = () => {
        if (!order) return -1;
        return orderStatus.findIndex(status => status.status === order.status);
    };

    return (
        <div className="track-order-page">
            <div className="container">
                {/* Hero Section */}
                <section className="track-hero">
                    <h1>Track Your Order</h1>
                    <p>Enter your Order ID to track the status of your 3D casting</p>
                </section>

                {/* Search Form */}
                <section className="search-section section">
                    <div className="search-container">
                        <form onSubmit={handleTrackOrder} className="track-form">
                            <div className="form-group">
                                <input
                                    type="text"
                                    placeholder="Enter your Order ID (e.g., ORD-2024-001)"
                                    value={orderId}
                                    onChange={(e) => setOrderId(e.target.value)}
                                    className="order-input"
                                />
                                <button type="submit" className="track-btn" disabled={loading}>
                                    {loading ? 'Tracking...' : 'Track Order'}
                                </button>
                            </div>
                            {error && <div className="error-message">{error}</div>}
                        </form>
                    </div>
                </section>

                {/* Order Details */}
                {order && (
                    <div className="order-details-section">
                        {/* Order Summary */}
                        <div className="order-summary-card">
                            <h2>Order Summary</h2>
                            <div className="summary-grid">
                                <div className="summary-item">
                                    <span className="label">Order ID:</span>
                                    <span className="value">{order.orderId}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="label">Customer Name:</span>
                                    <span className="value">{order.customerName}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="label">Service:</span>
                                    <span className="value">{order.serviceName}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="label">Order Date:</span>
                                    <span className="value">{order.orderDate}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="label">Estimated Delivery:</span>
                                    <span className="value highlight">{order.estimatedDelivery}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="label">Total Amount:</span>
                                    <span className="value">₹{order.totalAmount}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="label">Advance Paid:</span>
                                    <span className="value">₹{order.advancePaid}</span>
                                </div>
                                <div className="summary-item">
                                    <span className="label">Balance Due:</span>
                                    <span className="value">₹{order.balanceDue}</span>
                                </div>
                            </div>
                        </div>

                        {/* Progress Tracker */}
                        <div className="progress-tracker">
                            <h2>Order Status</h2>
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${(getCurrentStatusIndex() + 1) * (100 / orderStatus.length)}%` }}
                                ></div>
                            </div>

                            <div className="status-timeline">
                                {orderStatus.map((status, index) => {
                                    const isCompleted = index <= getCurrentStatusIndex();
                                    const isCurrent = index === getCurrentStatusIndex() + 1;

                                    return (
                                        <div
                                            key={status.id}
                                            className={`status-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
                                        >
                                            <div className="step-marker">
                                                {isCompleted ? '✓' : index + 1}
                                            </div>
                                            <div className="step-info">
                                                <h4>{status.label}</h4>
                                                <p className="step-description">{status.description}</p>
                                                <p className="step-date">{status.date}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Shipping Information */}
                        <div className="shipping-info">
                            <h3>Shipping Information</h3>
                            <div className="shipping-details">
                                <div className="shipping-item">
                                    <span className="label">Shipping Address:</span>
                                    <span className="value">{order.shippingAddress}</span>
                                </div>
                                <div className="shipping-item">
                                    <span className="label">Contact Number:</span>
                                    <span className="value">{order.contactNumber}</span>
                                </div>
                                <div className="shipping-item">
                                    <span className="label">Current Status:</span>
                                    <span className="status-badge">
                                        {orderStatus.find(s => s.status === order.status)?.label || 'Processing'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="action-buttons">
                            <button className="btn-primary">Download Invoice</button>
                            <button className="btn-secondary">Contact Support</button>
                            <button className="btn-outline">Request Update</button>
                        </div>
                    </div>
                )}

                {/* FAQ Section */}
                {!order && (
                    <section className="faq-section section">
                        <h2 className="section-title">Frequently Asked Questions</h2>
                        <div className="faq-grid">
                            <div className="faq-item">
                                <h4>Where can I find my Order ID?</h4>
                                <p>Your Order ID was sent to your email and SMS after order confirmation. It typically looks like ORD-2024-001.</p>
                            </div>
                            <div className="faq-item">
                                <h4>How long does production take?</h4>
                                <p>Production typically takes 4-6 weeks depending on the service. You'll receive updates at each stage.</p>
                            </div>
                            <div className="faq-item">
                                <h4>Can I make changes to my order?</h4>
                                <p>Changes can be made within 24 hours of order placement. Contact our support team for assistance.</p>
                            </div>
                            <div className="faq-item">
                                <h4>What if I don't receive updates?</h4>
                                <p>If you don't receive updates, please contact our customer support with your Order ID.</p>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default TrackOrder;
