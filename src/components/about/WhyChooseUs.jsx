import React from 'react';

const advantages = [
    {
        icon: 'fa-solid fa-certificate',
        title: 'Certified Professionals',
        description: 'Our engineering team holds industry-recognized certifications and undergoes continuous training on latest safety standards.',
    },
    {
        icon: 'fa-solid fa-circle-check',
        title: 'Compliance Guaranteed',
        description: 'All installations meet NBC, NFPA, and local regulatory requirements with comprehensive documentation.',
    },
    {
        icon: 'fa-solid fa-clock',
        title: '24/7 Support',
        description: 'Round-the-clock technical support and emergency response teams ensure your systems operate without interruption.',
    },
    {
        icon: 'fa-solid fa-puzzle-piece',
        title: 'Integrated Solutions',
        description: 'We design holistic systems that integrate fire, security, and automation for seamless operation.',
    },
    {
        icon: 'fa-solid fa-handshake',
        title: 'Long-term Partnership',
        description: "From design to AMC, we're committed to being your trusted security partner for the lifecycle of your infrastructure.",
    },
    {
        icon: 'fa-solid fa-chart-line',
        title: 'Proven Track Record',
        description: '100+ successfully delivered projects across multiple sectors demonstrate our engineering excellence.',
    },
];

const WhyChooseUs = () => {
    return (
        <section className="py-24 bg-[#0B1C2E] text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-teal-400 font-semibold tracking-widest uppercase text-xs block mb-3">
                        Competitive Advantages
                    </span>
                    <h2 className="font-heading font-bold text-4xl text-white">
                        Why Choose Samayra
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {advantages.map((item, i) => (
                        <div
                            key={i}
                            className="bg-[#112538] border border-white/5 rounded-xl p-8 hover:border-teal-500/30 transition-all duration-300"
                        >
                            <div className="w-12 h-12 bg-teal-500/10 rounded-full flex items-center justify-center mb-6">
                                <i className={`${item.icon} text-xl text-teal-400`}></i>
                            </div>
                            <h3 className="font-heading font-bold text-white text-lg mb-4">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
