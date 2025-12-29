import React from 'react';
import { FaPlay, FaCheckCircle } from 'react-icons/fa';
import { BsStars } from 'react-icons/bs';
import heroBg from '../assets/hero_bg.png';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-grid container-wide">

                {/* Left Column: Dark Card */}
                <div className="hero-text-card">
                    <div className="hero-badge">
                        <BsStars className="sparkle-icon" />
                        <span>Welcome your neighborhood</span>
                    </div>

                    <h1 className="hero-title">
                        Handcrafted pastries, breads and cakes made daily with love
                    </h1>

                    <p className="hero-subtitle">
                        We're here to flip the scripts on traditional baking. Think bold flavor combos, Insta-worthy pastries, and a rotating menu.
                    </p>

                    <div className="hero-actions">
                        <button className="btn-shop-hero">
                            Shop Now <span>↗</span>
                        </button>
                        <button className="btn-video">
                            Watch Video <div className="play-circle"><FaPlay /></div>
                        </button>
                    </div>

                    <div className="hero-features">
                        <span className="h-feature"><FaCheckCircle className="check-icon" /> Freshly Baked</span>
                        <span className="h-feature"><FaCheckCircle className="check-icon" /> Cookies & Bars</span>
                        <span className="h-feature"><FaCheckCircle className="check-icon" /> Seasonal Treats</span>
                    </div>
                </div>

                {/* Right Column: Image Card */}
                <div className="hero-image-card" style={{ backgroundImage: `url(${heroBg})` }}>
                    {/* Floating Info Card */}
                    <div className="floating-info-card">
                        <h3 className="info-count">200+</h3>
                        <p className="info-text">Packed with wholesome ingredients to nourish.</p>
                        <div className="info-avatars">
                            {/* Simple placeholder avatars circles */}
                            <div className="avatar a1"></div>
                            <div className="avatar a2"></div>
                            <div className="avatar a3">+</div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
