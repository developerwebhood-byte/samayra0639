import React from 'react';

const MissionVision = () => {
    return (
        <section className="py-24 bg-gray-50 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-14">
                    <span className="text-teal-500 font-semibold tracking-widest uppercase text-sm block mb-3">
                        Our Foundation
                    </span>
                    <h2 className="font-heading font-bold text-4xl text-gray-900">
                        Mission &amp; Vision
                    </h2>
                    <div className="mt-4 mx-auto w-16 h-1 bg-teal-500 rounded-full"></div>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Mission Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm hover:shadow-md transition-shadow duration-300">
                        {/* <div className='w-full h-2 bg-teal-500'></div> */}
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center">
                                <i className="fa-solid fa-bullseye text-xl text-teal-500"></i>
                            </div>
                            <h3 className="font-heading font-bold text-base tracking-widest uppercase text-gray-800">
                                Our Mission
                            </h3>
                        </div>
                        <div className="border-t border-gray-100 pt-6 space-y-4">
                            <p className="text-gray-600 text-sm leading-relaxed">
                                To deliver world-class integrated safety and security solutions that protect lives, assets, and operations through engineering excellence, innovation, and unwavering commitment to quality.
                            </p>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                We strive to be the trusted partner for enterprises seeking reliable, compliant, and future-ready infrastructure systems that enhance operational efficiency and ensure regulatory adherence.
                            </p>
                        </div>
                    </div>

                    {/* Vision Card */}
                    <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm hover:shadow-md transition-shadow duration-300">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-14 h-14 bg-[#0B1C2D1A] rounded-full flex items-center justify-center">
                                <i className="fa-solid fa-eye text-xl text-[#0B1C2D]"></i>
                            </div>
                            <h3 className="font-heading font-bold text-base tracking-widest uppercase text-gray-800">
                                Our Vision
                            </h3>
                        </div>
                        <div className="border-t border-gray-100 pt-6 space-y-4">
                            <p className="text-gray-600 text-sm leading-relaxed">
                                To be India's most trusted and innovative provider of integrated security and smart infrastructure solutions, setting benchmarks in engineering precision, customer satisfaction, and technological advancement.
                            </p>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                We envision a future where every enterprise operates in an environment of complete safety, optimized efficiency, and intelligent automation, powered by Samayra's engineering expertise.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MissionVision;
