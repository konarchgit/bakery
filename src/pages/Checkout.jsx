import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { FaChevronDown, FaExclamationCircle } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import './Checkout.css';

const Checkout = () => {
    const { cartItems, cartTotal } = useCart();
    const [formData, setFormData] = useState({
        email: '',
        country: 'United States (US)',
        firstName: '',
        lastName: '',
        address: '',
        apartment: '',
        city: '',
        state: 'California',
        zip: '',
        phone: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("This is a demo checkout. Order placement logic would go here.");
    };

    return (
        <>
            <PageHeader title="Checkout" breadcrumb="Checkout" />

            <section className="checkout-section section-padding">
                <div className="container">
                    <form className="checkout-grid" onSubmit={handleSubmit}>

                        {/* Left Column: Form */}
                        <div className="checkout-form-col">

                            {/* Contact Info */}
                            <div className="checkout-group">
                                <h2 className="ck-title">Contact information</h2>
                                <div className="form-field full-width">
                                    <label>Email address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="Enter your email"
                                        required
                                    />
                                    <span className="guest-note">You are currently checking out as a guest.</span>
                                </div>
                            </div>

                            {/* Billing Address */}
                            <div className="checkout-group">
                                <h2 className="ck-title">Billing address</h2>

                                <div className="form-field full-width">
                                    <label>Country/Region</label>
                                    <div className="select-wrapper">
                                        <select name="country" value={formData.country} onChange={handleInputChange}>
                                            <option>United States (US)</option>
                                            <option>United Kingdom (UK)</option>
                                            <option>Canada</option>
                                        </select>
                                        <FaChevronDown className="sel-icon" />
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-field">
                                        <label>First name</label>
                                        <input type="text" name="firstName" required onChange={handleInputChange} />
                                    </div>
                                    <div className="form-field">
                                        <label>Last name</label>
                                        <input type="text" name="lastName" required onChange={handleInputChange} />
                                    </div>
                                </div>

                                <div className="form-field full-width">
                                    <label>Address</label>
                                    <input type="text" name="address" required onChange={handleInputChange} />
                                </div>

                                <div className="form-field full-width">
                                    <button type="button" className="btn-link-sm">+ Add apartment, suite, etc.</button>
                                </div>

                                <div className="form-row">
                                    <div className="form-field">
                                        <label>City</label>
                                        <input type="text" name="city" required onChange={handleInputChange} />
                                    </div>
                                    <div className="form-field">
                                        <label>State</label>
                                        <div className="select-wrapper">
                                            <select name="state" value={formData.state} onChange={handleInputChange}>
                                                <option>California</option>
                                                <option>New York</option>
                                                <option>Texas</option>
                                            </select>
                                            <FaChevronDown className="sel-icon" />
                                        </div>
                                    </div>
                                </div>

                                <div className="form-row">
                                    <div className="form-field">
                                        <label>ZIP Code</label>
                                        <input type="text" name="zip" required onChange={handleInputChange} />
                                    </div>
                                    <div className="form-field">
                                        <label>Phone (optional)</label>
                                        <input type="tel" name="phone" onChange={handleInputChange} />
                                    </div>
                                </div>
                            </div>

                            {/* Payment Options */}
                            <div className="checkout-group">
                                <h2 className="ck-title">Payment options</h2>
                                <div className="payment-warning">
                                    <FaExclamationCircle />
                                    <span>There are no payment methods available. Please contact us for help placing your order.</span>
                                </div>
                            </div>

                            <div className="checkout-notes">
                                <label className="checkbox-label">
                                    <input type="checkbox" />
                                    Add a note to your order
                                </label>
                            </div>

                            <p className="terms-text">
                                By proceeding with your purchase you agree to our Terms and Conditions and Privacy Policy
                            </p>

                            {/* Since no payment methods, we might just simulate a 'Place Order' for demo purposes if enabled, 
                      but per screenshot strictly it shows warning. I'll add a disabled button or simulate a check. */}
                            {/* <button type="submit" className="btn-place-order">Place Order</button> */}

                        </div>

                        {/* Right Column: Order Summary */}
                        <div className="checkout-summary-col">
                            <div className="order-summary-box">
                                <h3 className="summary-title">Order summary</h3>

                                <div className="summary-items">
                                    {cartItems.map(item => (
                                        <div key={item.id} className="summary-item">
                                            <div className="sum-img-badge">
                                                <img src={item.img} alt={item.name} />
                                                <span className="badge-qty">{item.quantity}</span>
                                            </div>
                                            <div className="sum-info">
                                                <h4>{item.name}</h4>
                                                <p className="sum-desc">{item.desc && item.desc.substring(0, 50)}...</p>
                                            </div>
                                            <div className="sum-price">${(item.price * item.quantity).toFixed(2)}</div>
                                        </div>
                                    ))}
                                    {cartItems.length === 0 && <p>Your cart is empty.</p>}
                                </div>

                                <div className="coupon-row">
                                    <span>Add coupons</span>
                                    <FaChevronDown />
                                </div>

                                <div className="totals-row">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>

                                <div className="totals-row final-total">
                                    <span>Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>

                            </div>
                        </div>

                    </form>
                </div>
            </section>
        </>
    );
};

export default Checkout;
