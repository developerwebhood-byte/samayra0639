import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import AboutHero from '../components/about/AboutHero';
import CompanyOverview from '../components/about/CompanyOverview';
import MissionVision from '../components/about/MissionVision';
import IndustriesWeServe from '../components/about/IndustriesWeServe';
import WhyChooseUs from '../components/about/WhyChooseUs';
import AboutFAQ from '../components/about/AboutFAQ';

const AboutUs = () => {
    return (
        <div className="bg-navy-900 text-white font-sans antialiased overflow-x-hidden">
            <Navbar />
            <AboutHero />
            <CompanyOverview />
            <MissionVision />
            <IndustriesWeServe />
            <WhyChooseUs />
            <AboutFAQ />
            <Footer />
        </div>
    );
};

export default AboutUs;