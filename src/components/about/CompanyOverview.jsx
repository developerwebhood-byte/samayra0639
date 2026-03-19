import React from 'react';

const stats = [
    { value: '100+', label: 'Projects Completed' },
    { value: '15+', label: 'Years Experience' },
    { value: '50+', label: 'Expert Engineers' },
];

const CompanyOverview = () => {
    return (
        <section id="overview" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Left: Image */}
                    <div className="relative">
                        <div className="relative rounded-xl overflow-hidden shadow-2xl">
                            <img
                                className="w-full h-[480px] object-cover"
                                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/9d6c71fef9-f69bcf1b58b2273fc451.png"
                                alt="Samayra engineering team reviewing blueprints on site"
                            />
                            {/* Floating badge */}
                            <div className="absolute bottom-6 left-6 bg-white rounded-lg shadow-xl px-6 py-4 flex items-center gap-4">
                                <div className="w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center flex-shrink-0">
                                    <i className="fa-solid fa-shield-halved text-white"></i>
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-gray-900">ISO Certified</div>
                                    <div className="text-xs text-gray-500">Safety &amp; Quality Standards</div>
                                </div>
                            </div>
                        </div>
                        {/* Decorative corners */}
                        <div className="absolute -bottom-4 -left-4 w-20 h-20 border-l-2 border-b-2 border-teal-500/40 rounded-bl-lg pointer-events-none"></div>
                        <div className="absolute -top-4 -right-4 w-20 h-20 border-r-2 border-t-2 border-teal-500/40 rounded-tr-lg pointer-events-none"></div>
                    </div>

                    {/* Right: Content */}
                    <div>
                        <span className="text-teal-600 font-semibold text-sm uppercase tracking-widest mb-3 block">About The Company</span>
                        <h2 className="font-heading font-bold text-3xl lg:text-4xl text-gray-900 mb-6 leading-tight">
                            Precision Engineering for a Safer Tomorrow
                        </h2>
                        <p className="text-gray-600 text-base leading-relaxed mb-5">
                            Samayra 0639 Security Solutions India Pvt Ltd is an engineering-driven organization specializing in the design, supply, installation, testing, and commissioning of integrated safety and security systems. We serve enterprise clients who demand reliability, compliance, and operational excellence.
                        </p>
                        <p className="text-gray-600 text-base leading-relaxed mb-10">
                            Our expertise spans fire alarm systems, electronic surveillance, access control, building automation, and smart infrastructure integration. We partner with global OEMs to deliver cutting-edge solutions tailored to India's diverse industrial landscape.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4">
                            {stats.map((stat, i) => (
                                <div key={i} className="bg-gray-50 border border-gray-100 rounded-xl p-5 text-center shadow-sm">
                                    <div className="text-3xl font-heading font-extrabold text-teal-600 mb-1">{stat.value}</div>
                                    <div className="text-xs text-gray-500 font-medium leading-tight">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CompanyOverview;
