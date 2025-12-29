import React from 'react';
import PageHeader from '../components/PageHeader';
import About from '../components/About';
import Team from '../components/Team';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials'; // Use light one for variety or dark? Reference likely has stats or different.
import WhyChooseUs from '../components/WhyChooseUs';

const AboutUs = () => {
    return (
        <>
            <PageHeader title="About Us" breadcrumb="About" />
            <About />
            <WhyChooseUs />
            <Team />
            <Gallery />
        </>
    );
};

export default AboutUs;
