import React from 'react';
import { GiCupcake } from 'react-icons/gi';
import { FaInstagram, FaFacebookF, FaDribbble, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container-wide">

                <div className="footer-top-grid">

                    {/* Left Column: Brand & Info */}
                    <div className="footer-brand-col">
                        <div className="f-logo">
                            <div className="f-logo-icon"><GiCupcake /></div>
                            <span className="f-logo-text">Backeri</span>
                        </div>

                        <ul className="f-nav-links">
                            <li><a href="#">Home</a></li>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Services</a></li>
                            <li><a href="#">Gallery</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>

                        <div className="f-contact-info">
                            <h4 className="f-phone">(+123) 456-789</h4>
                            <p className="f-address">4517 Washington Ave. Manchester, Kentucky 39495</p>
                        </div>
                    </div>

                    {/* Right Column: Newsletter */}
                    <div className="footer-subscribe-col">
                        <h3 className="f-sub-title">Subscribe To Our Newsletter!</h3>
                        <p className="f-sub-desc">Freshly baked goodness crafted with love in every single bite</p>

                        <form className="f-sub-form">
                            <input type="email" placeholder="Enter Your Email Address" required />
                            <button type="submit">Subscribe</button>
                        </form>

                        <div className="f-socials">
                            <span>Follow Us On Socials:</span>
                            <div className="social-icons-row">
                                <a href="#"><FaInstagram /></a>
                                <a href="#"><FaFacebookF /></a>
                                <a href="#"><FaDribbble /></a>
                                <a href="#"><FaLinkedinIn /></a>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="footer-bottom-row">
                    <p className="copyright">Copyright © 2024 All Rights Reserved.</p>
                    <div className="legal-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Legal Information</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
