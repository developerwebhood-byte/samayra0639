import React from 'react';

const steps = [
    { icon: 'fa-solid fa-comments', label: 'Consultation', description: 'Requirement analysis & risk assessment', active: true },
    { icon: 'fa-solid fa-compass-drafting', label: 'Design', description: 'Custom engineering & solution mapping' },
    { icon: 'fa-solid fa-truck-fast', label: 'Procurement', description: 'Sourcing from top global OEMs' },
    { icon: 'fa-solid fa-screwdriver-wrench', label: 'Installation', description: 'Professional execution & integration' },
    { icon: 'fa-solid fa-clipboard-check', label: 'Testing', description: 'Rigorous quality checks & handover' },
    { icon: 'fa-solid fa-headset', label: 'Support', description: '24/7 AMC & maintenance services' },
];

const LifecycleSection = () => {
    return (
        <section className="py-24 bg-navy-800 border-y border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-teal-500 font-medium tracking-widest uppercase mb-3 text-sm">Our Process</h2>
                    <h3 className="font-heading font-bold text-3xl lg:text-4xl text-white">Project Lifecycle</h3>
                </div>

                <div className="relative">
                    {/* Connector Line */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 hidden lg:block -translate-y-1/2"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
                        {steps.map((step, index) => (
                            <div key={index} className="flex flex-col items-center text-center group">
                                <div
                                    className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-300 shadow-lg ${
                                        step.active
                                            ? 'bg-navy-900 border-2 border-teal-500 text-teal-500 group-hover:bg-teal-500 group-hover:text-white shadow-teal-500/20'
                                            : 'bg-navy-900 border-2 border-gray-700 text-gray-400 group-hover:border-teal-500 group-hover:text-teal-500'
                                    }`}
                                >
                                    <i className={`${step.icon} text-xl`}></i>
                                </div>
                                <h4 className="font-bold text-white mb-2">{step.label}</h4>
                                <p className="text-xs text-gray-400">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LifecycleSection;
