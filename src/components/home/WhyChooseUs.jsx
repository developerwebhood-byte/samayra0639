import React from 'react';

const features = [
    {
        icon: 'fa-solid fa-certificate',
        title: 'Certified Expertise',
        description: 'Our team holds certifications from major global OEMs and safety boards.',
    },
    {
        icon: 'fa-solid fa-puzzle-piece',
        title: 'Custom Integration',
        description: 'Tailored solutions that fit your specific architectural and operational needs.',
    },
    {
        icon: 'fa-solid fa-clock-rotate-left',
        title: 'Lifecycle Support',
        description: 'From initial design to annual maintenance contracts, we are with you.',
    },
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 bg-navy-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-500/5 skew-x-12 transform origin-top-right"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-teal-500 font-medium tracking-widest uppercase mb-3 text-sm">Why Choose Us</h2>
                        <h3 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-6">
                            Engineering Excellence Meets Uncompromising Safety
                        </h3>
                        <p className="text-gray-300 mb-8 leading-relaxed">
                            At Samayra, we don't just install systems; we engineer peace of mind. Our integrated approach ensures that your infrastructure is intelligent, responsive, and secure against evolving threats.
                        </p>

                        <div className="space-y-6">
                            {features.map((feature, index) => (
                                <div key={index} className="flex gap-4">
                                    <div className="w-12 h-12 rounded bg-navy-900 flex items-center justify-center flex-shrink-0 border border-white/10">
                                        <i className={`${feature.icon} text-teal-500 text-lg`}></i>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-lg">{feature.title}</h4>
                                        <p className="text-sm text-gray-400 mt-1">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -inset-4 bg-teal-500/20 rounded-lg blur-lg"></div>
                        <img
                            className="relative rounded-lg shadow-2xl w-full h-auto border border-white/10"
                            src="https://storage.googleapis.com/uxpilot-auth.appspot.com/9d6c71fef9-f69bcf1b58b2273fc451.png"
                            alt="engineers in safety gear looking at blueprints on construction site corporate"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
