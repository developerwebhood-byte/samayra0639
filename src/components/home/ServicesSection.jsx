import React from 'react';

const services = [
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/f6989908f7-1b9a390b41577d1f61a0.png',
        imageAlt: 'fire safety system industrial sprinklers red pipes engineering',
        iconBg: 'bg-red-600',
        icon: 'fa-solid fa-fire-extinguisher',
        title: 'Fire & Life Safety',
        description: 'End-to-end fire detection and suppression systems compliant with NBC and NFPA standards.',
        features: ['Fire Alarm Systems', 'Hydrant & Sprinklers', 'Public Address (PA)'],
    },
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/83ca43a55a-0203b50bd36a91586e8d.png',
        imageAlt: 'cctv surveillance camera monitoring room technology blue light',
        iconBg: 'bg-teal-600',
        icon: 'fa-solid fa-video',
        title: 'Electronic Security',
        description: 'Advanced surveillance and access control solutions for perimeter and internal security.',
        features: ['IP CCTV Surveillance', 'Access Control', 'Intrusion Detection'],
    },
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/d6b58aad3a-0c0f9efab8b8d84f9d94.png',
        imageAlt: 'smart building automation iot sensors dashboard abstract',
        iconBg: 'bg-blue-600',
        icon: 'fa-solid fa-network-wired',
        title: 'Smart Integration',
        description: 'Unified building management systems (BMS) for efficiency, comfort, and control.',
        features: ['Building Management', 'Parking Management', 'Visitor Management'],
    },
];

const ServiceCard = ({ image, imageAlt, iconBg, icon, title, description, features }) => (
    <div className="group relative bg-navy-800 border border-white/5 rounded-xl overflow-hidden hover-lift h-full">
        <div className="h-64 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent z-10 opacity-80"></div>
            <img
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                src={image}
                alt={imageAlt}
            />
            <div className={`absolute top-4 left-4 z-20 w-12 h-12 ${iconBg} rounded flex items-center justify-center text-white shadow-lg`}>
                <i className={`${icon} text-xl`}></i>
            </div>
        </div>
        <div className="p-8 relative z-20 -mt-12">
            <div className="bg-navy-800 p-6 rounded-lg border border-white/5 shadow-xl">
                <h4 className="text-xl font-bold font-heading mb-3 text-white">{title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{description}</p>
                <ul className="space-y-2 mb-6">
                    {features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm text-gray-300">
                            <i className="fa-solid fa-check text-teal-500 text-xs mr-2"></i>
                            {feature}
                        </li>
                    ))}
                </ul>
                <a href="#" className="inline-flex items-center text-sm font-semibold text-teal-500 hover:text-teal-400 transition-colors">
                    Learn More <i className="fa-solid fa-chevron-right text-xs ml-1"></i>
                </a>
            </div>
        </div>
    </div>
);

const ServicesSection = () => {
    return (
        <section id="services" className="py-24 bg-navy-900 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div className="max-w-2xl">
                        <h2 className="text-teal-500 font-medium tracking-widest uppercase mb-3 text-sm">Our Expertise</h2>
                        <h3 className="font-heading font-bold text-4xl lg:text-5xl text-white leading-tight">
                            Comprehensive <br />Security Ecosystems
                        </h3>
                    </div>
                    <a href="#" className="group flex items-center gap-2 text-white border-b border-teal-500 pb-1 hover:text-teal-400 transition-colors">
                        View All Services <i className="fa-solid fa-arrow-right text-xs transform group-hover:translate-x-1 transition-transform"></i>
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;
