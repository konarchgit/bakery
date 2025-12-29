import React from 'react';
import { FaPlay, FaArrowRight, FaGoogle, FaStar } from 'react-icons/fa';
import infoImg1 from '../assets/info_croissant_shelf.png';
import infoImg2 from '../assets/info_pastry_display.png';
import './InfoGrid.css';

const InfoGrid = () => {
    return (
        <section className="info-grid-section">
            <div className="container-wide info-grid-container">

                {/* Card 1: Video/Product */}
                <div className="info-card image-card" style={{ backgroundImage: `url(${infoImg1})` }}>
                    <div className="info-overlay">
                        <button className="btn-glass">
                            View Video
                        </button>
                        <div className="card-bottom">
                            <div className="arrow-circle">
                                <FaArrowRight />
                            </div>
                            <h3>Classic Butter Croissant</h3>
                        </div>
                    </div>
                </div>

                {/* Card 2: Testimonial/Google */}
                <div className="info-card image-card" style={{ backgroundImage: `url(${infoImg2})` }}>
                    <div className="info-overlay">
                        <div className="testimonial-quote">
                            "The best croissants I've ever tasted! Fresh, flaky & buttery – I can't start my mornings."
                        </div>

                        <div className="card-bottom-row">
                            <div className="google-rating">
                                <div className="g-icon"><FaGoogle /> Google Rating</div>
                                <div className="stars">
                                    <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
                                </div>
                            </div>
                            <div className="review-avatars">
                                {/* Placeholders for avatars */}
                                <div className="sm-avatar"></div>
                                <div className="sm-avatar"></div>
                                <div className="sm-avatar"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Card 3: Working Hours */}
                <div className="info-card hours-card">
                    <h3 className="hours-title">Working Hours</h3>
                    <div className="clock-icon">🕒</div>

                    <ul className="hours-list">
                        <li>
                            <span>Monday - Friday</span>
                            <span>8:00 AM - 8:00 PM</span>
                        </li>
                        <li>
                            <span>Saturday</span>
                            <span>9:00 AM - 6:00 PM</span>
                        </li>
                        <li>
                            <span>Sunday</span>
                            <span className="closed">Closed</span>
                        </li>
                    </ul>

                    <button className="btn-full-width">
                        Get Started Now!
                    </button>
                </div>

            </div>
        </section>
    );
};

export default InfoGrid;
