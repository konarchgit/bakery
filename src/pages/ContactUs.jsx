import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';
import PageHeader from '../components/PageHeader';
import './ContactUs.css';

const ContactUs = () => {
    return (
        <>
            <PageHeader title="Contact Us" breadcrumb="Contact" />

            {/* Contact Info Cards */}
            <section className="contact-info-section section-padding">
                <div className="container">
                    <div className="contact-cards-grid">

                        <div className="contact-card">
                            <div className="icon-box">
                                <FaMapMarkerAlt />
                            </div>
                            <h3>Office Address</h3>
                            <p>123 Bakery Street, Sweet City,<br />London, UK SW1A 1AA</p>
                        </div>

                        <div className="contact-card">
                            <div className="icon-box">
                                <FaEnvelope />
                            </div>
                            <h3>Email Us</h3>
                            <p>hello@backeri.com<br />support@backeri.com</p>
                        </div>

                        <div className="contact-card">
                            <div className="icon-box">
                                <FaPhoneAlt />
                            </div>
                            <h3>Call Us</h3>
                            <p>+1 800 123 4567<br />+1 800 987 6543</p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Contact Form & Map Section */}
            <section className="contact-form-section">
                <div className="container">
                    <div className="contact-layout">

                        {/* Form Side */}
                        <div className="contact-form-wrapper">
                            <span className="sub-title">Get in Touch</span>
                            <h2 className="section-title">Send us a message</h2>
                            <p className="form-desc">Have a question about our products or services? We're here to help! Fill out the form below.</p>

                            <form className="contact-form">
                                <div className="form-row">
                                    <input type="text" placeholder="Your Name" required />
                                    <input type="email" placeholder="Your Email" required />
                                </div>
                                <div className="form-row">
                                    <input type="text" placeholder="Phone Number" />
                                    <input type="text" placeholder="Subject" />
                                </div>
                                <textarea placeholder="Your Message" rows="5" required></textarea>
                                <button type="submit" className="btn-submit">Send Message</button>
                            </form>
                        </div>

                        {/* Map/Image Side */}
                        <div className="contact-map-wrapper">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.540423056448!2d-0.12189928407519398!3d51.50329727963451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2sLondon%20Eye!5e0!3m2!1sen!2sus!4v1652433246328!5m2!1sen!2sus"
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: '400px' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Google Map"
                            ></iframe>
                        </div>

                    </div>
                </div>
            </section>
        </>
    );
};

export default ContactUs;
