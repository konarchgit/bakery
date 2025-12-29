import React from 'react';
import Hero from '../components/Hero';
import InfoGrid from '../components/InfoGrid';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import HowItWorks from '../components/HowItWorks';
import SpecialOffers from '../components/SpecialOffers';
import Gallery from '../components/Gallery';
import Products from '../components/Products';
import TestimonialDark from '../components/TestimonialDark';
import Blog from '../components/Blog';

const Home = () => {
    return (
        <>
            <Hero />
            <InfoGrid />
            <About />
            <WhyChooseUs />
            <HowItWorks />
            <SpecialOffers />
            <Gallery />
            <Products />
            <TestimonialDark />
            <Blog />
        </>
    );
};

export default Home;
