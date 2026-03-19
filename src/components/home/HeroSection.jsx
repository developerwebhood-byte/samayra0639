import React from 'react';

const HeroSection = () => {
    return (
        <section id="hero" className="relative min-h-screen flex items-center pt-40 pb-40 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-navy-900/80 z-10 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-transparent z-10"></div>
                <img
                    className="w-full h-full object-cover"
                    src="https://storage.googleapis.com/uxpilot-auth.appspot.com/20840ee92c-5cb56f370a25ca98d2e8.png"
                    alt="modern corporate glass building skyscraper low angle view cinematic lighting corporate security theme blue tones"
                />
            </div>

            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-7 space-y-8">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-teal-500/30 bg-teal-500/10 backdrop-blur-sm">
                            <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span>
                            <span className="text-xs font-medium text-teal-400 uppercase tracking-widest">Engineering Trust</span>
                        </div>

                        <h1 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-tight text-white">
                            INTEGRATED <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">SMART SECURITY</span> <br />
                            INFRASTRUCTURE
                        </h1>

                        <p className="text-lg sm:text-xl text-gray-300 max-w-2xl font-light border-l-2 border-teal-500 pl-6">
                            Delivering enterprise-grade safety, surveillance, and building automation solutions for India's most critical infrastructures.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 bg-teal-500 text-white font-semibold rounded hover:bg-teal-600 transition-colors group">
                                Request Consultation
                                <i className="fa-solid fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform"></i>
                            </a>
                            <a href="#services" className="inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white font-semibold rounded hover:bg-white/10 transition-colors backdrop-blur-sm">
                                Explore Services
                            </a>
                        </div>
                    </div>

                    {/* Hero Visual Element */}
                    <div className="lg:col-span-5 hidden lg:block relative">
                        <div className="relative rounded-lg overflow-hidden border border-white/10 shadow-2xl shadow-teal-900/20">
                            <div className="absolute top-0 right-0 p-4 z-20">
                                <div className="bg-navy-900/90 backdrop-blur border border-white/10 p-4 rounded shadow-lg max-w-[200px]">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                                            <i className="fa-solid fa-check text-xs"></i>
                                        </div>
                                        <span className="text-xs font-bold text-white uppercase">System Active</span>
                                    </div>
                                    <div className="h-1 w-full bg-gray-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-green-500 w-[98%]"></div>
                                    </div>
                                </div>
                            </div>
                            <img
                                className="w-full h-[500px] object-cover"
                                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/0a42a87c96-887b8f1f4d30d2c75972.png"
                                alt="futuristic security control room interface dashboard data visualization holographic style"
                            />
                        </div>
                        {/* Decorative Elements */}
                        <div className="absolute -bottom-6 -left-6 w-24 h-24 border-l-2 border-b-2 border-teal-500/30"></div>
                        <div className="absolute -top-6 -right-6 w-24 h-24 border-r-2 border-t-2 border-teal-500/30"></div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
                <a href="#trust-bar" className="text-gray-400 hover:text-white transition-colors">
                    <i className="fa-solid fa-arrow-down"></i>
                </a>
            </div>
        </section>
    );
};

export default HeroSection;
