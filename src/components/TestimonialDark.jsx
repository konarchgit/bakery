import React from 'react';
import { BsStars, BsQuote } from 'react-icons/bs';
import { FaPhoneAlt, FaCookieBite, FaThumbsUp, FaUserPlus } from 'react-icons/fa';
import bakerImg from '../assets/testimonial_baker.png';
import avatarImg from '../assets/testimonial_avatar.png';
import './TestimonialDark.css';

const TestimonialDark = () => {
    return (
        <section className="testimonial-dark-section">
            <div className="container-wide t-dark-grid">

                {/* Left Content */}
                <div className="t-dark-content">
                    <span className="t-tag"><BsStars className="sparkle-icon" /> Our testimonials</span>
                    <h2 className="t-title">
                        Hear what our customers say <em>about us</em>
                    </h2>

                    <div className="t-quote-box">
                        <span className="quote-mark">“</span>
                        <p className="t-quote-text">
                            I attended the Rio Carnal last February and it was a life-changing experience.
                            The music, the energy, - everything was electric. I felt completely immersed in
                            Brazilian culture. I attended the Rio Carnival last February.
                        </p>
                    </div>

                    <div className="t-user-profile">
                        <img src={avatarImg} alt="User" className="t-avatar" />
                        <div className="t-user-info">
                            <h4>Regular Customer</h4>
                            <span>General Manager</span>
                        </div>
                    </div>

                    <div className="t-stats-row">
                        <div className="t-stat">
                            <FaCookieBite className="stat-icon" />
                            <h3>15 K+</h3>
                            <p>From breads to cakes From breads to cakes</p>
                        </div>
                        <div className="t-stat">
                            <FaThumbsUp className="stat-icon" />
                            <h3>98 %</h3>
                            <p>From breads to cakes From breads to cakes</p>
                        </div>
                        <div className="t-stat">
                            <FaUserPlus className="stat-icon" />
                            <h3>25 +</h3>
                            <p>From breads to cakes From breads to cakes</p>
                        </div>
                    </div>
                </div>

                {/* Right Image */}
                <div className="t-dark-image-col">
                    <div className="t-baker-img" style={{ backgroundImage: `url(${bakerImg})` }}>
                        <div className="t-floating-contact">
                            <div className="phone-icon-circle">
                                <FaPhoneAlt />
                            </div>
                            <div className="contact-text">
                                <small>Need Answers? Let's Clear Things Up For You!</small>
                                <strong>+(123) 465-789</strong>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default TestimonialDark;
