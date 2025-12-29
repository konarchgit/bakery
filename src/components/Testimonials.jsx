import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import './Testimonials.css';

const testimonials = [
    {
        name: "Sarah Jenkins",
        role: "Food Blogger",
        text: "The sourdough here is simply unmatched. The crust is perfect and the interior is so airy and light.",
        rating: 5
    },
    {
        name: "Michael Chen",
        role: "Regular Customer",
        text: "I come here every morning for my coffee and croissant. The atmosphere is warm and the staff is lovely.",
        rating: 5
    },
    {
        name: "Emily Davis",
        role: "Event Planner",
        text: "Ordered a custom cake for my wedding and it was stunning! Tasted even better than it looked.",
        rating: 5
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="section-padding testimonials-section">
            <div className="container">
                <div className="text-center mb-lg">
                    <h4 className="section-subtitle">Testimonials</h4>
                    <h2 className="section-title">What Our Customers Say</h2>
                </div>

                <div className="testimonials-grid">
                    {testimonials.map((item, index) => (
                        <div key={index} className="testimonial-card">
                            <div className="quote-icon"><FaQuoteLeft /></div>
                            <p className="testimonial-text">"{item.text}"</p>
                            <div className="testimonial-rating">
                                {[...Array(item.rating)].map((_, i) => <FaStar key={i} />)}
                            </div>
                            <h3 className="testimonial-name">{item.name}</h3>
                            <span className="testimonial-role">{item.role}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
