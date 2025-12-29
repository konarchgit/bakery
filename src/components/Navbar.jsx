import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaDribbble, FaChevronDown, FaShoppingCart, FaTimes, FaTrashAlt } from 'react-icons/fa';
import { GiCupcake } from 'react-icons/gi';
import { useCart } from '../context/CartContext';
import './Navbar.css';

const Navbar = () => {
  const { cartItems, cartCount, cartTotal, removeFromCart } = useCart();
  const [isMiniCartOpen, setIsMiniCartOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMiniCart = () => setIsMiniCartOpen(!isMiniCartOpen);

  const handleCheckout = () => {
    setIsMiniCartOpen(false);
    navigate('/checkout');
  };

  const handleViewCart = () => {
    setIsMiniCartOpen(false);
    navigate('/cart');
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar-container">
        {/* Logo Section */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon-circle">
            <GiCupcake />
          </div>
          <span className="logo-text">Backeri</span>
        </Link>

        {/* Center Navigation */}
        <ul className="navbar-menu">
          <li className="menu-item"><NavLink to="/" className={({ isActive }) => isActive ? "active-link" : ""}>Home <FaChevronDown className="chevron-icon" /></NavLink></li>
          <li className="menu-item"><NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : ""}>About Us</NavLink></li>
          <li className="menu-item"><NavLink to="/shop" className={({ isActive }) => isActive ? "active-link" : ""}>Shop <FaChevronDown className="chevron-icon" /></NavLink></li>
          <li className="menu-item"><a href="#pages">Pages <FaChevronDown className="chevron-icon" /></a></li>
          <li className="menu-item"><NavLink to="/contact" className={({ isActive }) => isActive ? "active-link" : ""}>Contact Us</NavLink></li>
        </ul>

        {/* Right Actions */}
        <div className="navbar-actions">
          <div className="social-icons">
            <a href="#"><FaDribbble /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebookF /></a>
          </div>

          <div className="cart-container">
            <button className="cart-icon-btn" onClick={toggleMiniCart} aria-label="Open Cart">
              <FaShoppingCart />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>

            {isMiniCartOpen && (
              <div className="mini-cart-dropdown">
                <div className="mini-cart-header">
                  <h3>Your Cart ({cartCount})</h3>
                  <button className="close-mini-cart" onClick={toggleMiniCart}><FaTimes /></button>
                </div>

                <div className="mini-cart-items">
                  {cartItems.length === 0 ? (
                    <div className="empty-mini-cart">
                      <p>Your cart is empty</p>
                      <Link to="/shop" className="btn-shop-now" onClick={toggleMiniCart}>Shop Now</Link>
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <div key={item.id} className="mini-cart-item">
                        <div className="mini-cart-item-img">
                          <img src={item.img} alt={item.name} />
                        </div>
                        <div className="mini-cart-item-info">
                          <h4>{item.name}</h4>
                          <p>{item.quantity} x ${item.price.toFixed(2)}</p>
                        </div>
                        <button className="remove-item" onClick={() => removeFromCart(item.id)}>
                          <FaTrashAlt />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {cartItems.length > 0 && (
                  <div className="mini-cart-footer">
                    <div className="mini-cart-total">
                      <span>Total:</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="mini-cart-btns">
                      <button className="btn-view-cart" onClick={handleViewCart}>View Cart</button>
                      <button className="btn-checkout" onClick={handleCheckout}>Checkout</button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <button className="btn-shop">
            Shop Now <span>↗</span>
          </button>
        </div>
      </nav>
      {/* Backdrop for mini cart */}
      {isMiniCartOpen && <div className="mini-cart-backdrop" onClick={toggleMiniCart}></div>}
    </div>
  );
};

export default Navbar;
