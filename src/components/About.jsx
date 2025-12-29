import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import bakerImg from '../assets/about_baker_vertical.png';
import pastryImg from '../assets/about_pastry_vertical.png';
import { BsBoxSeam, BsShop, BsCake } from 'react-icons/bs';
import './About.css';

const About = () => {
    return (
        <section id="about" className="section-padding about-section-white">
            <div className="container-wide">

                {/* Main Split Layout */}
                <div className="about-split-layout">

                    {/* Left: Content */}
                    <div className="about-text-content">
                        <span className="sub-tag">✦ About Us</span>
                        <h2 className="about-main-title">
                            Baking with heart, heritage, and a whole <em>lot of butter</em>
                        </h2>
                        <p className="about-description">
                            At our bakery, every recipe tells a story – rooted in tradition perfected with passion,
                            and baked with love. We blend time-honored techniques with high-quality ingredients.
                        </p>
                        <p className="about-description sm-text">
                            We're here to flip the script on traditional baking. Think bold flavor combos,
                            insta-worthy pastries, and a rotating menu.
                        </p>

                        <div className="about-checks">
                            <div className="check-item"><FaCheckCircle className="check-icon-brown" /> Freshly Baked with Care</div>
                            <div className="check-item"><FaCheckCircle className="check-icon-brown" /> 100% Quality You Can Taste</div>
                        </div>

                        <button className="btn-brown-arrow">
                            More Contact Us <span>↗</span>
                        </button>
                    </div>

                    {/* Right: Images Grid */}
                    <div className="about-images-composition">
                        <div className="img-col-1">
                            <img src={bakerImg} alt="Baker" className="about-img-vertical" />
                        </div>
                        <div className="img-col-2">
                            <img src={pastryImg} alt="Pastries" className="about-img-vertical" />
                        </div>

                        {/* Center Badge */}
                        <div className="center-badge-circle">
                            <div className="badge-text">
                                <span className="years">25+</span>
                                <span className="label">Year Experience</span>
                            </div>
                            {/* SVG Text Curve could go here, simplified for now */}
                        </div>
                    </div>
                </div>

                {/* Bottom Icons Row */}
                <div className="about-features-row">
                    <div className="feature-row-item">
                        <div className="f-icon"><BsBoxSeam /></div>
                        <div className="f-text">
                            <h4>Wide Variety of Baked Goods</h4>
                            <p>From breads to cakes</p>
                        </div>
                    </div>

                    <div className="feature-row-item">
                        <div className="f-icon"><BsShop /></div>
                        <div className="f-text">
                            <h4>Locally Sourced Ingredients</h4>
                            <p>Supporting local farmers</p>
                        </div>
                    </div>

                    <div className="feature-row-item">
                        <div className="f-icon"><BsCake /></div>
                        <div className="f-text">
                            <h4>Custom Cakes & Orders</h4>
                            <p>Personalized cakes and desserts</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default About;
