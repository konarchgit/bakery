import React from 'react';
import { BsStars, BsHeartFill, BsBasket3Fill, BsShopWindow } from 'react-icons/bs';
import { FaPhoneAlt } from 'react-icons/fa';
import bakerImg from '../assets/choose_baker.png';
import pastryImg from '../assets/choose_pastry_tall.png';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
    return (
        <section className="section-padding why-choose-section">
            <div className="container-wide split-layout">

                {/* Left Content */}
                <div className="why-content">
                    <span className="sub-tag"><BsStars className="sparkle-icon" /> Why choose us</span>
                    <h2 className="section-title-large">
                        Baking freshness & flavor <em>you can trust</em>
                    </h2>
                    <p className="section-description">
                        We blend time-honored techniques with the finest ingredients to create elegant pastries and breads that delight the senses.
                    </p>

                    <div className="features-list">

                        <div className="feature-item">
                            <div className="f-icon-circle">
                                <BsHeartFill />
                            </div>
                            <div className="f-content">
                                <h3>Passion and Care in Every Batch</h3>
                                <p>Baking isn't just a job for us – it's a craft. We pour love, attention, and expertise into every pastry, bread, and cake.</p>
                            </div>
                        </div>

                        <div className="feature-item">
                            <div className="f-icon-circle">
                                <BsBasket3Fill />
                            </div>
                            <div className="f-content">
                                <h3>Custom Orders for Every Occasion</h3>
                                <p>From birthdays to weddings, we create custom treats that are as unique as your celebration.</p>
                            </div>
                        </div>

                        <div className="feature-item">
                            <div className="f-icon-circle">
                                <BsShopWindow />
                            </div>
                            <div className="f-content">
                                <h3>Traditional Recipes with a Modern Twist</h3>
                                <p>We honor the classics while embracing innovation to bring you the best of both worlds.</p>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Right Images Composition */}
                <div className="why-images-grid">

                    {/* Column 1 */}
                    <div className="why-col-1">
                        <div className="img-card-top" style={{ backgroundImage: `url(${bakerImg})` }}>
                            <div className="float-q-card">
                                <span className="smile-icon">☺</span>
                                <div className="q-text">
                                    <small>Got questions?</small>
                                    <strong>we're here to help!</strong>
                                </div>
                            </div>
                        </div>

                        <div className="stat-card-brown">
                            <div className="stars-white">★★★★★</div>
                            <h3>More Than 1K+ Trusted Clients</h3>
                            <div className="avatars-row">
                                <div className="avatar-sm"></div>
                                <div className="avatar-sm"></div>
                                <div className="avatar-sm"></div>
                                <div className="avatar-plus">+</div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2 */}
                    <div className="why-col-2">
                        <div className="circle-contact-badge">
                            <svg viewBox="0 0 100 100" width="100" height="100">
                                <path id="curve" d="M 50 50 m -37 0 a 37 37 0 1 1 74 0 a 37 37 0 1 1 -74 0" fill="transparent" />
                                <text>
                                    <textPath xlinkHref="#curve" startOffset="0%" textAnchor="middle" fill="white" fontSize="12" letterSpacing="2">
                                        • Contact us • Contact us • Contact us •
                                    </textPath>
                                </text>
                            </svg>
                            <div className="inner-icon"><FaPhoneAlt /></div>
                        </div>

                        <div className="img-card-tall" style={{ backgroundImage: `url(${pastryImg})` }}></div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default WhyChooseUs;
