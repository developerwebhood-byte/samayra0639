import React from 'react';
import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/home/HeroSection';
import TrustBar from '../components/home/TrustBar';
import ServicesSection from '../components/home/ServicesSection';
import LifecycleSection from '../components/home/LifecycleSection';
import IndustriesSection from '../components/home/IndustriesSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import ContactSection from '../components/home/ContactSection';
import Footer from '../components/layout/Footer';

const Home = () => {
    return (
        <div className="bg-navy-900 text-white font-sans antialiased overflow-x-hidden">
            <Navbar />
            <HeroSection />
            <TrustBar />
            <ServicesSection />
            <LifecycleSection />
            <IndustriesSection />
            <WhyChooseUs />
            <ContactSection />
            <Footer />
        </div>
    );
};

export default Home;
