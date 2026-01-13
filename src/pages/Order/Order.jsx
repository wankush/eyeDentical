import React, { useState, useEffect } from 'react';
import './Order.css';
import { SERVICES } from '../../utils/constants';
import { ordersAPI } from '../../services/api';
import Swal from 'sweetalert2';

const Order = () => {
    const [step, setStep] = useState(1);
    const [selectedService, setSelectedService] = useState('');
    const [appointmentDate, setAppointmentDate] = useState('');
    const [promoCode, setPromoCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const [promoApplied, setPromoApplied] = useState(false);
    const [promoError, setPromoError] = useState('');

    // Calendar state
    const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

    // Form data state
    const [formData, setFormData] = useState({
        customerName: '',
        mobile: '',
        email: '',
        address: '',
        city: '',
        pincode: '',
        specialInstructions: '',
        handPreference: 'right', // Add hand preference field
        coupleNames: '' // For couple hand casting
    });

    // Valid promo codes with discount percentages
    const validPromoCodes = {
        'EYE3D10': 10,    // 10% discount
        'WELCOME15': 15,  // 15% discount for first order
        'GOLDEN20': 20,   // 20% discount special offer
        'FAMILY25': 25,   // 25% discount for family bookings
    };

    // Months array for display
    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    // Calculate total amount
    const calculateTotal = () => {
        const service = SERVICES.find(s => s.id === parseInt(selectedService));
        const basePrice = service ? service.basePrice : 0;

        // Apply discount if any
        const discountAmount = (basePrice * discount) / 100;
        return {
            basePrice,
            discountAmount,
            finalPrice: basePrice - discountAmount
        };
    };

    // Handle promo code application
    const handleApplyPromo = () => {
        if (!promoCode.trim()) {
            setPromoError('Please enter a promo code');
            return;
        }

        const code = promoCode.trim().toUpperCase();

        if (validPromoCodes[code]) {
            const discountPercentage = validPromoCodes[code];
            setDiscount(discountPercentage);
            setPromoApplied(true);
            setPromoError('');

            Swal.fire({
                title: 'Promo Code Applied!',
                text: `You got ${discountPercentage}% discount`,
                icon: 'success',
                timer: 1500,
                showConfirmButton: false
            });
        } else {
            setPromoError('Invalid promo code');
            setDiscount(0);
            setPromoApplied(false);

            Swal.fire({
                title: 'Invalid Code',
                text: 'The promo code you entered is invalid or expired',
                icon: 'error',
                timer: 1500
            });
        }
    };

    // Handle promo code removal
    const handleRemovePromo = () => {
        setPromoCode('');
        setDiscount(0);
        setPromoApplied(false);
        setPromoError('');

        Swal.fire({
            title: 'Promo Code Removed',
            text: 'Discount has been removed from your order',
            icon: 'info',
            timer: 1500,
            showConfirmButton: false
        });
    };

    // Calendar navigation functions
    const nextMonth = () => {
        if (currentMonth === 11) {
            setCurrentMonth(0);
            setCurrentYear(currentYear + 1);
        } else {
            setCurrentMonth(currentMonth + 1);
        }
    };

    const prevMonth = () => {
        if (currentMonth === 0) {
            setCurrentMonth(11);
            setCurrentYear(currentYear - 1);
        } else {
            setCurrentMonth(currentMonth - 1);
        }
    };

    // Get days in month
    const getDaysInMonth = (year, month) => {
        return new Date(year, month + 1, 0).getDate();
    };

    // Get first day of month
    const getFirstDayOfMonth = (year, month) => {
        return new Date(year, month, 1).getDay();
    };

    // Check if date is in the past
    const isDateInPast = (year, month, day) => {
        const today = new Date();
        const date = new Date(year, month, day);
        date.setHours(0, 0, 0, 0);
        today.setHours(0, 0, 0, 0);
        return date < today;
    };

    // Check if date is booked (simulated - replace with actual API call)
    const isDateBooked = (year, month, day) => {
        // Simulate some booked dates for demo
        const bookedDates = [
            `${year}-${month + 1}-15`, // 15th of current month
            `${year}-${month + 1}-20`, // 20th of current month
            `${year}-${month + 1}-25`, // 25th of current month
        ];
        return bookedDates.includes(`${year}-${month + 1}-${day}`);
    };

    // Check if date is today
    const isDateToday = (year, month, day) => {
        const today = new Date();
        return (
            year === today.getFullYear() &&
            month === today.getMonth() &&
            day === today.getDate()
        );
    };

    // Handle date selection
    const handleDateSelect = (year, month, day) => {
        const selectedDate = new Date(year, month, day);
        const formattedDate = selectedDate.toISOString().split('T')[0];
        setAppointmentDate(formattedDate);

        // Show confirmation alert
        Swal.fire({
            title: 'Date Selected!',
            text: `You've selected ${selectedDate.toLocaleDateString('en-IN', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            })}`,
            icon: 'success',
            timer: 1500,
            showConfirmButton: false
        });
    };

    // Render calendar days
    const renderCalendarDays = () => {
        const daysInMonth = getDaysInMonth(currentYear, currentMonth);
        const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
        const days = [];

        // Add empty cells for days before first day of month
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const isPast = isDateInPast(currentYear, currentMonth, day);
            const isBooked = isDateBooked(currentYear, currentMonth, day);
            const isToday = isDateToday(currentYear, currentMonth, day);
            const isSelected = appointmentDate === `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

            let dayClass = 'calendar-day';
            if (isPast) dayClass += ' past';
            if (isBooked) dayClass += ' booked';
            if (isToday) dayClass += ' today';
            if (isSelected) dayClass += ' selected';

            days.push(
                <div
                    key={`day-${day}`}
                    className={dayClass}
                    onClick={() => {
                        if (!isPast && !isBooked && !isToday) {
                            handleDateSelect(currentYear, currentMonth, day);
                        }
                    }}
                    title={isPast ? "Cannot select past dates" : isBooked ? "Already booked" : isToday ? "Today - Please select future date" : "Click to select"}
                >
                    <span className="day-number">{day}</span>
                    {isBooked && <span className="booked-badge">Booked</span>}
                    {isToday && <span className="today-badge">Today</span>}
                </div>
            );
        }

        return days;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleServiceSelect = (e) => {
        setSelectedService(e.target.value);
    };

    const nextStep = () => {
        if (step < 4) {
            setStep(step + 1);
        }
    };

    const prevStep = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };

    const validateStep = () => {
        switch (step) {
            case 1:
                if (!selectedService) {
                    Swal.fire({
                        title: 'Select Service',
                        text: 'Please select a service to proceed',
                        icon: 'warning'
                    });
                    return false;
                }
                return true;
            case 2:
                if (!appointmentDate) {
                    Swal.fire({
                        title: 'Select Date',
                        text: 'Please select an appointment date',
                        icon: 'warning'
                    });
                    return false;
                }
                return true;
            case 3:
                if (!formData.customerName || !formData.mobile || !formData.address || !formData.city || !formData.pincode) {
                    Swal.fire({
                        title: 'Missing Information',
                        text: 'Please fill all required fields',
                        icon: 'warning'
                    });
                    return false;
                }
                return true;
            default:
                return true;
        }
    };

    const handleStepContinue = () => {
        if (validateStep()) {
            nextStep();
        }
    };

    const handleSubmitOrder = async () => {
        try {
            const service = SERVICES.find(s => s.id === parseInt(selectedService));
            const { basePrice, discountAmount, finalPrice } = calculateTotal();

            const orderPayload = {
                customerName: formData.customerName,
                mobile: formData.mobile,
                serviceId: parseInt(selectedService),
                serviceName: service?.name,
                totalAmount: finalPrice,
                advanceAmount: finalPrice * 0.5, // 50% advance
                appointmentDate: appointmentDate,
                shippingAddress: `${formData.address}, ${formData.city}, ${formData.pincode}`,
                email: formData.email,
                specialInstructions: formData.specialInstructions,
                handPreference: formData.handPreference,
                coupleNames: formData.coupleNames,
                promoCode: promoApplied ? promoCode : null,
                discount: discountAmount,
                originalPrice: basePrice
            };

            // Show loading
            Swal.fire({
                title: 'Booking Appointment...',
                text: 'Please wait while we confirm your booking',
                allowOutsideClick: false,
                didOpen: () => {
                    Swal.showLoading();
                }
            });

            // Simulate API call
            setTimeout(async () => {
                try {
                    // Uncomment when API is ready
                    // const response = await ordersAPI.createOrder(orderPayload);
                    // const orderId = response.data.orderId;

                    // For demo purposes
                    const orderId = 'EYE-' + Date.now().toString().slice(-6);

                    Swal.fire({
                        title: 'Booking Confirmed!',
                        html: `
                            <div style="text-align: center;">
                                <div style="font-size: 48px; color: #D4AF37; margin-bottom: 20px;">✓</div>
                                <h3>Thank You for Your Booking!</h3>
                                <p style="margin: 10px 0;">Your Booking ID: <strong>${orderId}</strong></p>
                                <p style="margin: 10px 0;">Appointment Date: <strong>${new Date(appointmentDate).toLocaleDateString()}</strong></p>
                                <p style="margin: 10px 0;">Time Slot: <strong>10:00 AM - 6:00 PM</strong></p>
                                <p style="margin: 10px 0;">Service: <strong>${service?.name}</strong></p>
                                ${formData.handPreference && `
                                    <p style="margin: 10px 0;">Hand: <strong>${formData.handPreference === 'right' ? 'Right Hand' : 'Left Hand'}</strong></p>
                                `}
                                ${formData.coupleNames && `
                                    <p style="margin: 10px 0;">Couple Names: <strong>${formData.coupleNames}</strong></p>
                                `}
                                ${discount > 0 ? `
                                    <div style="background: rgba(212, 175, 55, 0.1); padding: 10px; border-radius: 8px; margin: 15px 0;">
                                        <p style="margin: 5px 0;">Original Price: <del>₹${basePrice}</del></p>
                                        <p style="margin: 5px 0; color: #4CAF50;">Discount Applied: ₹${discountAmount} (${discount}%)</p>
                                        <p style="margin: 5px 0; font-size: 1.2rem;">Final Price: <strong>₹${finalPrice}</strong></p>
                                    </div>
                                ` : `
                                    <p style="margin: 10px 0;">Total Amount: <strong>₹${finalPrice}</strong></p>
                                `}
                                <hr style="margin: 20px 0; border-color: rgba(212, 175, 55, 0.3);" />
                                <div style="text-align: left; background: rgba(212, 175, 55, 0.05); padding: 15px; border-radius: 8px; margin: 20px 0;">
                                    <h4 style="color: #D4AF37; margin-bottom: 10px;">📋 Appointment Details</h4>
                                    <p style="margin: 8px 0;"><strong>📍 Location:</strong> Our Studio, Akola</p>
                                    <p style="margin: 8px 0;"><strong>⏰ Timing:</strong> 10:00 AM - 6:00 PM</p>
                                    <p style="margin: 8px 0;"><strong>⏱️ Duration:</strong> 1-2 hours</p>
                                </div>
                                <div style="text-align: left; background: rgba(76, 175, 80, 0.05); padding: 15px; border-radius: 8px;">
                                    <h4 style="color: #4CAF50; margin-bottom: 10px;">💳 Payment Instructions</h4>
                                    <p style="margin: 5px 0;">1. 50% advance (₹${finalPrice * 0.5}) to be paid at the studio</p>
                                    <p style="margin: 5px 0;">2. Remaining 50% after completion of casting</p>
                                    <p style="margin: 5px 0;">3. Please bring your Booking ID for reference</p>
                                </div>
                            </div>
                        `,
                        icon: 'success',
                        confirmButtonText: 'Continue',
                        confirmButtonColor: '#D4AF37',
                        width: 600
                    }).then((result) => {
                        if (result.isConfirmed) {
                            window.location.href = '/';
                        }
                    });

                } catch (error) {
                    Swal.fire({
                        title: 'Booking Failed',
                        text: 'There was an error processing your booking. Please try again.',
                        icon: 'error'
                    });
                }
            }, 1500);

        } catch (error) {
            console.error('Error submitting order:', error);
            Swal.fire({
                title: 'Error',
                text: 'Failed to process booking. Please try again.',
                icon: 'error'
            });
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="order-step">
                        <div className="step-header">
                            <div className="step-number">1</div>
                            <h3>Select Your Service</h3>
                        </div>
                        <p className="step-description">Choose the type of 3D hand casting you want</p>

                        <div className="services-grid">
                            {SERVICES.map(service => (
                                <div
                                    key={service.id}
                                    className={`service-card ${selectedService === service.id.toString() ? 'selected' : ''}`}
                                    onClick={() => setSelectedService(service.id.toString())}
                                >
                                    <div className="service-icon">{service.icon}</div>
                                    <h4>{service.name}</h4>
                                    <p className="service-price">₹{service.basePrice}</p>
                                    <p className="service-desc">{service.description}</p>
                                    <div className="service-features">
                                        {service.features?.map((feature, index) => (
                                            <span key={index} className="feature-tag">✓ {feature}</span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {selectedService && (
                            <div className="selected-service-details">
                                <h4>Selected Service Details</h4>
                                <div className="service-detail-card">
                                    <h5>{SERVICES.find(s => s.id === parseInt(selectedService))?.name}</h5>
                                    <p><strong>Price:</strong> ₹{SERVICES.find(s => s.id === parseInt(selectedService))?.basePrice}</p>
                                    <p><strong>Duration:</strong> {SERVICES.find(s => s.id === parseInt(selectedService))?.duration}</p>
                                    <p><strong>What's Included:</strong></p>
                                    <ul>
                                        {SERVICES.find(s => s.id === parseInt(selectedService))?.features?.map((feature, index) => (
                                            <li key={index}>{feature}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}
                    </div>
                );

            case 2:
                return (
                    <div className="order-step">
                        <div className="step-header">
                            <div className="step-number">2</div>
                            <h3>Select Appointment Date</h3>
                        </div>
                        <p className="step-description">Choose your preferred date for the hand casting session</p>

                        <div className="appointment-section">
                            <div className="calendar-container">
                                <div className="calendar-header">
                                    <h4>Select Available Date</h4>
                                    <p className="calendar-note">Only future dates are available for booking</p>
                                </div>

                                {/* Custom Calendar */}
                                <div className="custom-calendar">
                                    <div className="calendar-navigation">
                                        <button
                                            className="nav-btn prev-month"
                                            onClick={prevMonth}
                                        >
                                            ←
                                        </button>
                                        <h5 className="current-month">
                                            {months[currentMonth]} {currentYear}
                                        </h5>
                                        <button
                                            className="nav-btn next-month"
                                            onClick={nextMonth}
                                        >
                                            →
                                        </button>
                                    </div>

                                    {/* Week Days Header */}
                                    <div className="week-days">
                                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                                            <div key={day} className="week-day">{day}</div>
                                        ))}
                                    </div>

                                    {/* Calendar Days Grid */}
                                    <div className="calendar-days">
                                        {renderCalendarDays()}
                                    </div>
                                </div>

                                {/* Selected Date Info */}
                                {appointmentDate && (
                                    <div className="selected-date-info">
                                        <h5>Selected Appointment</h5>
                                        <div className="date-details">
                                            <div className="date-icon">📅</div>
                                            <div className="date-text">
                                                <p className="selected-date">
                                                    {new Date(appointmentDate).toLocaleDateString('en-IN', {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </p>
                                                <p className="time-slot">⏰ Preferred Time: 10:00 AM - 6:00 PM</p>
                                            </div>
                                        </div>
                                        <button
                                            className="btn-change-date"
                                            onClick={() => setAppointmentDate('')}
                                        >
                                            Change Date
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Appointment Instructions */}
                            <div className="appointment-instructions">
                                <h4>📋 What to Expect</h4>
                                <ul>
                                    <li><strong>Duration:</strong> 1-2 hours per session</li>
                                    <li><strong>Timing:</strong> 10:00 AM to 6:00 PM</li>
                                    <li><strong>Location:</strong> Our studio in Akola</li>
                                    <li><strong>Process:</strong>
                                        <ol style={{ marginLeft: '20px', marginTop: '10px' }}>
                                            <li>Hand positioning consultation</li>
                                            <li>Alginate molding (painless)</li>
                                            <li>Plaster casting</li>
                                            <li>Finishing & polishing</li>
                                        </ol>
                                    </li>
                                    <li><strong>Preparation:</strong> No special requirements</li>
                                    <li><strong>Cancellation:</strong> Free up to 24 hours before</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                );

            case 3:
                const isCoupleService = selectedService === '2' || selectedService === '3'; // Assuming couple services have IDs 2 and 3

                return (
                    <div className="order-step">
                        <div className="step-header">
                            <div className="step-number">3</div>
                            <h3>Your Details</h3>
                        </div>
                        <p className="step-description">Enter your contact information and preferences</p>

                        <div className="details-form">
                            <div className="form-grid">
                                <div className="form-group">
                                    <label htmlFor="customerName">Full Name *</label>
                                    <input
                                        type="text"
                                        id="customerName"
                                        name="customerName"
                                        value={formData.customerName}
                                        onChange={handleInputChange}
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="mobile">Mobile Number *</label>
                                    <input
                                        type="tel"
                                        id="mobile"
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleInputChange}
                                        placeholder="Enter 10-digit mobile number"
                                        required
                                        pattern="[0-9]{10}"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Enter your email"
                                    />
                                </div>

                                {isCoupleService && (
                                    <div className="form-group">
                                        <label htmlFor="coupleNames">Couple Names (Optional)</label>
                                        <input
                                            type="text"
                                            id="coupleNames"
                                            name="coupleNames"
                                            value={formData.coupleNames}
                                            onChange={handleInputChange}
                                            placeholder="e.g., John & Jane"
                                        />
                                    </div>
                                )}

                                {!isCoupleService && (
                                    <div className="form-group">
                                        <label htmlFor="handPreference">Hand Preference *</label>
                                        <select
                                            id="handPreference"
                                            name="handPreference"
                                            value={formData.handPreference}
                                            onChange={handleInputChange}
                                        >
                                            <option value="right">Right Hand</option>
                                            <option value="left">Left Hand</option>
                                            <option value="both">Both Hands (Additional Charges)</option>
                                        </select>
                                    </div>
                                )}

                                <div className="form-group full-width">
                                    <label htmlFor="address">Full Address *</label>
                                    <textarea
                                        id="address"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        placeholder="House no, Street, Area"
                                        rows="3"
                                        required
                                    ></textarea>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="city">City *</label>
                                    <input
                                        type="text"
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        placeholder="Enter city"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="pincode">Pincode *</label>
                                    <input
                                        type="text"
                                        id="pincode"
                                        name="pincode"
                                        value={formData.pincode}
                                        onChange={handleInputChange}
                                        placeholder="Enter 6-digit pincode"
                                        required
                                        pattern="[0-9]{6}"
                                    />
                                </div>

                                <div className="form-group full-width">
                                    <label htmlFor="specialInstructions">Special Instructions (Optional)</label>
                                    <textarea
                                        id="specialInstructions"
                                        name="specialInstructions"
                                        value={formData.specialInstructions}
                                        onChange={handleInputChange}
                                        placeholder="Any special requests, pose preferences, or notes..."
                                        rows="3"
                                    ></textarea>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 4:
                const service = SERVICES.find(s => s.id === parseInt(selectedService));
                const { basePrice, discountAmount, finalPrice } = calculateTotal();

                return (
                    <div className="order-step">
                        <div className="step-header">
                            <div className="step-number">4</div>
                            <h3>Review & Confirm</h3>
                        </div>
                        <p className="step-description">Review your booking details before confirming</p>

                        <div className="review-summary">
                            <div className="summary-card">
                                <h4>Booking Summary</h4>

                                <div className="summary-section">
                                    <h5>Service Details</h5>
                                    <div className="summary-item">
                                        <span>Service:</span>
                                        <span className="summary-value">{service?.name}</span>
                                    </div>
                                    {formData.handPreference && (
                                        <div className="summary-item">
                                            <span>Hand Preference:</span>
                                            <span className="summary-value">
                                                {formData.handPreference === 'right' ? 'Right Hand' :
                                                    formData.handPreference === 'left' ? 'Left Hand' :
                                                        'Both Hands'}
                                            </span>
                                        </div>
                                    )}
                                    {formData.coupleNames && (
                                        <div className="summary-item">
                                            <span>Couple Names:</span>
                                            <span className="summary-value">{formData.coupleNames}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="summary-section">
                                    <h5>Appointment Details</h5>
                                    <div className="summary-item">
                                        <span>Date:</span>
                                        <span className="summary-value">
                                            {new Date(appointmentDate).toLocaleDateString('en-IN', {
                                                weekday: 'long',
                                                day: 'numeric',
                                                month: 'long',
                                                year: 'numeric'
                                            })}
                                        </span>
                                    </div>
                                    <div className="summary-item">
                                        <span>Time:</span>
                                        <span className="summary-value">10:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="summary-item">
                                        <span>Location:</span>
                                        <span className="summary-value">Our Studio, Akola</span>
                                    </div>
                                </div>

                                <div className="summary-section">
                                    <h5>Customer Details</h5>
                                    <div className="summary-item">
                                        <span>Name:</span>
                                        <span className="summary-value">{formData.customerName}</span>
                                    </div>
                                    <div className="summary-item">
                                        <span>Mobile:</span>
                                        <span className="summary-value">{formData.mobile}</span>
                                    </div>
                                    <div className="summary-item">
                                        <span>Address:</span>
                                        <span className="summary-value">{formData.address}, {formData.city} - {formData.pincode}</span>
                                    </div>
                                </div>

                                {/* Price Summary */}
                                <div className="summary-section">
                                    <h5>Price Summary</h5>
                                    <div className="price-summary">
                                        <div className="price-item">
                                            <span>Original Price:</span>
                                            <span className="price-value">₹{basePrice}</span>
                                        </div>

                                        {discount > 0 && (
                                            <div className="price-item discount">
                                                <span>Discount ({discount}%):</span>
                                                <span className="price-value discount">-₹{discountAmount}</span>
                                            </div>
                                        )}

                                        <div className="price-item total">
                                            <span>Final Amount:</span>
                                            <span className="price-value total">₹{finalPrice}</span>
                                        </div>

                                        <div className="price-item advance">
                                            <span>Advance (50% at studio):</span>
                                            <span className="price-value advance">₹{finalPrice * 0.5}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Promo Code Section */}
                                <div className="summary-section">
                                    <h5>Promo Code</h5>
                                    {!promoApplied ? (
                                        <div className="promo-input-group">
                                            <input
                                                type="text"
                                                placeholder="Enter promo code"
                                                value={promoCode}
                                                onChange={(e) => setPromoCode(e.target.value)}
                                                className="promo-input"
                                            />
                                            <button
                                                type="button"
                                                className="btn-apply-promo"
                                                onClick={handleApplyPromo}
                                            >
                                                Apply
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="promo-applied">
                                            <div className="promo-success">
                                                <span className="promo-code">Promo Code: {promoCode}</span>
                                                <span className="promo-discount">-{discount}% OFF</span>
                                            </div>
                                            <button
                                                type="button"
                                                className="btn-remove-promo"
                                                onClick={handleRemovePromo}
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    )}
                                    {promoError && <p className="promo-error">{promoError}</p>}

                                    <div className="promo-hints">
                                        <p><strong>Available Promo Codes:</strong></p>
                                        <div className="promo-list">
                                            <span className="promo-hint">EYE3D10 - 10% OFF</span>
                                            <span className="promo-hint">WELCOME15 - 15% OFF</span>
                                            <span className="promo-hint">GOLDEN20 - 20% OFF</span>
                                            <span className="promo-hint">FAMILY25 - 25% OFF</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="summary-section">
                                    <h5>💳 Payment Information</h5>
                                    <div className="payment-info">
                                        <p>50% advance payment to be made at our studio during your appointment. Remaining 50% after completion of casting.</p>
                                        <div className="payment-steps">
                                            <div className="payment-step">
                                                <div className="step-number">1</div>
                                                <div className="step-content">
                                                    <strong>At Appointment:</strong> Pay 50% advance (₹{finalPrice * 0.5})
                                                </div>
                                            </div>
                                            <div className="payment-step">
                                                <div className="step-number">2</div>
                                                <div className="step-content">
                                                    <strong>After Casting:</strong> Pay remaining 50% (₹{finalPrice * 0.5})
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="terms-agreement">
                                    <label>
                                        <input type="checkbox" required />
                                        <span>I agree to the Terms & Conditions and confirm my booking for the 3D hand casting session</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="order-page">
            <div className="container">
                {/* Progress Indicator - Now 4 steps */}
                <div className="progress-indicator">
                    <div className="progress-steps">
                        {['Service', 'Date', 'Details', 'Confirm'].map((label, index) => (
                            <div
                                key={index}
                                className={`progress-step ${step > index + 1 ? 'completed' : ''} ${step === index + 1 ? 'active' : ''}`}
                            >
                                <div className="step-circle">{index + 1}</div>
                                <span className="step-label">{label}</span>
                            </div>
                        ))}
                        <div className="progress-bar">
                            <div
                                className="progress-fill"
                                style={{ width: `${(step - 1) * 33.33}%` }}
                            ></div>
                        </div>
                    </div>
                </div>

                {/* Order Form */}
                <div className="order-form-container">
                    <form className="order-form" onSubmit={(e) => e.preventDefault()}>
                        {renderStep()}

                        {/* Navigation Buttons */}
                        <div className="form-navigation">
                            {step > 1 && (
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={prevStep}
                                >
                                    ← Back
                                </button>
                            )}

                            {step < 4 ? (
                                <button
                                    type="button"
                                    className="btn-primary"
                                    onClick={handleStepContinue}
                                >
                                    Continue →
                                </button>
                            ) : (
                                <button
                                    type="button"
                                    className="btn-confirm"
                                    onClick={handleSubmitOrder}
                                >
                                    Confirm Booking
                                </button>
                            )}
                        </div>
                    </form>

                    {/* Order Summary Sidebar */}
                    {selectedService && (
                        <div className="order-summary-sidebar">
                            <h3>Your Booking</h3>
                            <div className="summary-content">
                                <div className="selected-service">
                                    <h4>Selected Service</h4>
                                    <p className="service-name">{SERVICES.find(s => s.id === parseInt(selectedService))?.name}</p>
                                    <p className="service-price">₹{SERVICES.find(s => s.id === parseInt(selectedService))?.basePrice}</p>
                                </div>

                                {appointmentDate && (
                                    <div className="appointment-info">
                                        <h4>Appointment</h4>
                                        <p className="appointment-date">
                                            {new Date(appointmentDate).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short'
                                            })}
                                        </p>
                                        <p className="appointment-time">10:00 AM - 6:00 PM</p>
                                    </div>
                                )}

                                {/* Discount in sidebar */}
                                {discount > 0 && (
                                    <div className="discount-info">
                                        <h4>Discount Applied</h4>
                                        <p className="discount-amount">-{discount}% OFF</p>
                                        <p className="discount-code">Code: {promoCode}</p>
                                    </div>
                                )}
                            </div>

                            <div className="final-summary">
                                <div className="total-section">
                                    <span>Final Amount:</span>
                                    <span className="total-price">
                                        ₹{calculateTotal().finalPrice}
                                    </span>
                                </div>
                                <div className="advance-section">
                                    <span>Advance (50%):</span>
                                    <span className="advance-price">
                                        ₹{calculateTotal().finalPrice * 0.5}
                                    </span>
                                </div>
                                <p className="advance-note">* Pay at studio during appointment</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Order;