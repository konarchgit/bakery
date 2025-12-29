/* No change to Cart.jsx content logic really, just replacing the button behavior */
import React from 'react';
import { FaTrash, FaChevronDown } from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom'; // Import useNavigate
import { useCart } from '../context/CartContext';
import PageHeader from '../components/PageHeader';
import './Cart.css';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();
    const navigate = useNavigate(); // Hook for navigation

    return (
        <>
            <PageHeader title="Cart" breadcrumb="Cart" />

            <section className="cart-section section-padding">
                <div className="container">

                    {cartItems.length === 0 ? (
                        <div className="empty-cart-msg text-center">
                            <h3>Your cart is currently empty.</h3>
                            <Link to="/shop" className="btn-shop-empty">Return to Shop</Link>
                        </div>
                    ) : (
                        <div className="cart-grid-layout">
                            {/* Left Column: Product List */}
                            <div className="cart-items-col">
                                <div className="cart-header-row">
                                    <span>Product</span>
                                    <span className="text-right">Total</span>
                                </div>

                                <div className="cart-list">
                                    {cartItems.map(item => (
                                        <div key={item.id} className="cart-item-row">
                                            <div className="c-img">
                                                <img src={item.img} alt={item.name} />
                                            </div>

                                            <div className="c-details">
                                                <div className="c-title-row">
                                                    <h3>{item.name}</h3>
                                                    <div className="c-item-total-mobile">${(item.price * item.quantity).toFixed(2)}</div>
                                                </div>

                                                <div className="c-price-row">
                                                    <span className="current-price">${item.price.toFixed(2)}</span>
                                                </div>

                                                <p className="c-desc">
                                                    {item.desc || "Rich, moist, and decadently indulgent — the quintessential dessert loved by people."}
                                                </p>

                                                <div className="c-actions-row">
                                                    <div className="qty-selector-sm">
                                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                                        <input type="text" value={item.quantity} readOnly />
                                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                                    </div>
                                                    <button className="btn-remove-link" onClick={() => removeFromCart(item.id)}>Remove Item</button>
                                                </div>
                                            </div>

                                            <div className="c-total-desktop">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Right Column: Totals */}
                            <div className="cart-totals-col">
                                <div className="cart-summary-box">
                                    <h3 className="summary-title">Cart Totals</h3>

                                    <div className="coupon-dropdown">
                                        <span>Add coupons</span>
                                        <FaChevronDown />
                                    </div>

                                    <div className="summary-row total-row">
                                        <span>Estimated total</span>
                                        <span className="total-val">${cartTotal.toFixed(2)}</span>
                                    </div>

                                    <button className="btn-checkout" onClick={() => navigate('/checkout')}>Proceed to Checkout</button>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </section>
        </>
    );
};

export default Cart;
