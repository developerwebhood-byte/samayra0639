import React from 'react';

const industries = [
    {
        icon: 'fa-solid fa-building',
        title: 'Commercial Real Estate',
        description: 'Office complexes, shopping malls, mixed-use developments with comprehensive security infrastructure',
    },
    {
        icon: 'fa-solid fa-industry',
        title: 'Manufacturing & Industrial',
        description: 'Production facilities, warehouses, and industrial plants requiring robust safety systems',
    },
    {
        icon: 'fa-solid fa-hospital',
        title: 'Healthcare',
        description: 'Hospitals, diagnostic centers, and medical facilities with life-critical safety requirements',
    },
    {
        icon: 'fa-solid fa-server',
        title: 'Data Centers',
        description: 'Mission-critical facilities requiring 24/7 monitoring and advanced fire suppression',
    },
    {
        icon: 'fa-solid fa-landmark',
        title: 'Banking & Finance',
        description: 'Banks, financial institutions, and corporate offices with stringent security protocols',
    },
    {
        icon: 'fa-solid fa-plane-departure',
        title: 'Transport & Logistics',
        description: 'Airports, ports, logistics hubs, and transportation infrastructure',
    },
    {
        icon: 'fa-solid fa-concierge-bell',
        title: 'Hospitality',
        description: 'Hotels, resorts, and hospitality venues with guest safety as top priority',
    },
    {
        icon: 'fa-solid fa-university',
        title: 'Government & Institutions',
        description: 'Public sector buildings, educational campuses, and government facilities',
    },
];

const IndustriesWeServe = () => {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-teal-500 font-semibold tracking-widest uppercase text-sm block mb-3">
                        Sectors We Serve
                    </span>
                    <h2 className="font-heading font-bold text-4xl text-gray-900 mb-4">
                        Industries We Serve
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-base">
                        Delivering tailored security and automation solutions across diverse enterprise sectors
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 overflow-hidden">
                    {industries.map((item, i) => (
                        <div
                            key={i}
                            className="group bg-white hover:bg-teal-50 shadow-sm rounded-xl border border-gray-200 transition-colors duration-300 p-8 flex flex-col items-center text-center"
                        >
                            <div className="w-14 h-14 bg-[#00B3A41A] group-hover:bg-teal-100 border border-gray-200 group-hover:border-teal-200 rounded-full flex items-center justify-center mb-4 transition-colors duration-300">
                                <i className={`${item.icon} text-xl text-teal-500`}></i>
                            </div>
                            <h3 className="font-heading font-bold text-gray-900 text-sm mb-2 leading-tight">
                                {item.title}
                            </h3>
                            <p className="text-gray-500 text-xs leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustriesWeServe;
