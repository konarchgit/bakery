import React from 'react';
import { FaBreadSlice, FaLeaf, FaShippingFast, FaAward } from 'react-icons/fa';
import './Features.css';
import { motion } from 'framer-motion';

const featuresData = [
    {
        icon: <FaBreadSlice />,
        title: "Daily Fresh",
        description: "We start baking at 3am every morning to ensure the freshest goods."
    },
    {
        icon: <FaLeaf />,
        title: "Organic Ingredients",
        description: "We source 100% organic flour and dairy from local farmers."
    },
    {
        icon: <FaAward />,
        title: "Award Winning",
        description: "Voted best bakery in the city for 3 years in a row."
    },
    {
        icon: <FaShippingFast />,
        title: "Fast Delivery",
        description: "Order online and get fresh pastries delivered to your door."
    }
];

const Features = () => {
    return (
        <section className="section-padding features-section">
            <div className="container">
                <div className="features-grid">
                    {featuresData.map((feature, index) => (
                        <motion.div
                            className="feature-card"
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-desc">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
