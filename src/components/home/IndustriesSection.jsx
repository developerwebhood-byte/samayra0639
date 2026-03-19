import React from 'react';

const industries = [
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/c249928257-d5ce70a8fd8a63aada0c.png',
        imageAlt: 'modern hospital building healthcare exterior',
        icon: 'fa-solid fa-hospital',
        label: 'Healthcare',
    },
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/7b76fa92ab-90ea5925f7f26c3b4240.png',
        imageAlt: 'corporate office building glass facade retail real estate',
        icon: 'fa-solid fa-building',
        label: 'Retail',
    },
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/8687cd8888-f14e8e5a3f4d42a5faf6.png',
        imageAlt: 'industrial factory manufacturing plant interior',
        icon: 'fa-solid fa-industry',
        label: 'Manufacturing',
    },
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/738983da11-8c316d215dbc244df4ee.png',
        imageAlt: 'government building architecture pillars official',
        icon: 'fa-solid fa-landmark',
        label: 'Government',
    },
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/23d8aae358-3df434f370d222650cbf.png',
        imageAlt: 'data center server room racks technology',
        icon: 'fa-solid fa-server',
        label: 'Data Centers',
    },
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/457eaa5d85-fa800d7147bef820dabc.png',
        imageAlt: 'luxury hotel lobby hospitality interior',
        icon: 'fa-solid fa-hotel',
        label: 'Hospitality',
    },
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/09ab5eb5b5-1d51f235475283d9ed8f.png',
        imageAlt: 'university campus education building',
        icon: 'fa-solid fa-graduation-cap',
        label: 'Education',
    },
    {
        image: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/84f75758cc-a876ee107b0447dd64e0.png',
        imageAlt: 'bank financial district skyscraper bfsi',
        icon: 'fa-solid fa-building-columns',
        label: 'BFSI',
    },
];

const IndustryCard = ({ image, imageAlt, icon, label }) => (
    <a href="#" className="group relative aspect-square overflow-hidden rounded-lg bg-navy-800 border border-white/5">
        <img
            className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity duration-500"
            src={image}
            alt={imageAlt}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 w-full">
            <i className={`${icon} text-2xl text-teal-500 mb-3 block transform group-hover:-translate-y-2 transition-transform duration-300`}></i>
            <h4 className="text-lg font-bold text-white">{label}</h4>
        </div>
    </a>
);

const IndustriesSection = () => {
    return (
        <section id="industries" className="py-24 bg-navy-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                    <h2 className="text-teal-500 font-medium tracking-widest uppercase mb-3 text-sm">Industries</h2>
                    <h3 className="font-heading font-bold text-3xl lg:text-4xl text-white">Sectors We Protect</h3>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {industries.map((industry, index) => (
                        <IndustryCard key={index} {...industry} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default IndustriesSection;
