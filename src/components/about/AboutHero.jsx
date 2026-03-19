import React from 'react';

const AboutHero = () => {
    return (
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-navy-900/90 z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-navy-900 via-navy-900/80 to-navy-900 z-10"></div>
                <img
                    className="w-full h-full object-cover opacity-30"
                    src="https://storage.googleapis.com/uxpilot-auth.appspot.com/9d6c71fef9-f69bcf1b58b2273fc451.png"
                    alt="engineering team background"
                />
            </div>

            {/* Decorative grid lines */}
            <div className="absolute inset-0 z-10 opacity-5"
                style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '60px 60px' }}>
            </div>

            <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16">
                {/* Breadcrumb */}
                <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-8">
                    <a href="/" className="hover:text-teal-400 transition-colors">Home</a>
                    <i className="fa-solid fa-chevron-right text-xs text-gray-600"></i>
                    <span className="text-teal-400">About</span>
                </div>

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 backdrop-blur-sm mb-6">
                    <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                    <span className="text-xs font-medium text-teal-400 uppercase tracking-widest">Who We Are</span>
                </div>

                <h1 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-tight text-white mb-6">
                    ENGINEERING TRUST.<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">DELIVERING SAFETY.</span>
                </h1>

                <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto font-light leading-relaxed">
                    Samayra 0639 Security Solutions is a leading provider of integrated safety, security, and smart infrastructure solutions for commercial, industrial, and institutional sectors across India.
                </p>

                {/* Scroll arrow */}
                <div className="mt-12 animate-bounce">
                    <a href="#overview" className="text-gray-500 hover:text-teal-400 transition-colors">
                        <i className="fa-solid fa-arrow-down text-xl"></i>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AboutHero;
