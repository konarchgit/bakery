import React from 'react';
import { BsStars, BsCheckCircleFill } from 'react-icons/bs';
import { FaArrowRight } from 'react-icons/fa';
import step1 from '../assets/process_step_1.png';
import step2 from '../assets/process_step_2.png';
import step3 from '../assets/process_step_3.png';
import './HowItWorks.css';

const steps = [
    {
        id: 1,
        num: "01",
        title: "Pick Your Treats",
        desc: "Explore our menu filled with delicious pastries.",
        img: step1
    },
    {
        id: 2,
        num: "02",
        title: "Confirm Your Order",
        desc: "Choose your pickup or delivery place.",
        img: step2
    },
    {
        id: 3,
        num: "03",
        title: "Enjoy the Freshness",
        desc: "Savor every bite made with fresh ingredients.",
        img: step3
    }
];

const HowItWorks = () => {
    return (
        <section className="how-it-works-section">
            <div className="container-wide">

                {/* Header Content */}
                <div className="hiw-header text-center">
                    <span className="hiw-tag"><BsStars /> How it works</span>
                    <h2 className="hiw-title">
                        Fresh bakes made simple – from our <br />
                        oven to <em>your doorstep</em>
                    </h2>
                </div>

                {/* Main Grid: Left Text + 3 Image Cards */}
                <div className="hiw-grid">

                    {/* Left Text Block */}
                    <div className="hiw-text-block">
                        <h3>Getting fresh baked goods is easier</h3>
                        <p>We've made it simple for you to enjoy bakery-fresh delights.</p>

                        <ul className="hiw-list">
                            <li><BsCheckCircleFill className="check-white" /> Explore our menu filled</li>
                            <li><BsCheckCircleFill className="check-white" /> Daily Fresh Production</li>
                        </ul>

                        <button className="btn-brown-solid">
                            Contact Us <FaArrowRight className="arrow-sm" />
                        </button>
                    </div>

                    {/* Steps Cards */}
                    {steps.map((step) => (
                        <div key={step.id} className="hiw-card" style={{ backgroundImage: `url(${step.img})` }}>
                            <div className="step-num-badge">{step.num}</div>
                            <div className="hiw-overlay-gradient">
                                <h4>{step.title}</h4>
                                <p>{step.desc}</p>
                            </div>
                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
};

export default HowItWorks;
