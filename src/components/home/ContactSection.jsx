import React from 'react';

const contactDetails = [
    {
        icon: 'fa-solid fa-location-dot',
        title: 'Head Office',
        value: '123 Corporate Park, Sector 62, Noida, UP - 201301',
    },
    {
        icon: 'fa-solid fa-envelope',
        title: 'Email Us',
        value: 'info@samayra0639.com',
    },
    {
        icon: 'fa-solid fa-phone',
        title: 'Call Us',
        value: '+91 98765 43210',
    },
];

const ContactSection = () => {
    return (
        <section id="contact" className="py-24 bg-navy-900 relative">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -right-40 -top-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
                <div className="absolute -left-40 -bottom-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="bg-navy-800 rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col lg:flex-row">

                    {/* Left: Contact Info */}
                    <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
                        <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-6">
                            Ready to Secure Your Infrastructure?
                        </h2>
                        <p className="text-gray-300 mb-8 text-lg">
                            Schedule a technical consultation with our experts to discuss your project requirements.
                        </p>

                        <div className="space-y-6 mb-8">
                            {contactDetails.map((item, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className="mt-1 w-8 h-8 rounded-full bg-teal-500/10 flex items-center justify-center text-teal-500">
                                        <i className={item.icon}></i>
                                    </div>
                                    <div>
                                        <h5 className="text-white font-semibold">{item.title}</h5>
                                        <p className="text-gray-400 text-sm">{item.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Contact Form */}
                    <div className="lg:w-1/2 bg-navy-900 p-10 lg:p-16 border-l border-white/5">
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 uppercase tracking-wider mb-2" htmlFor="name">Name</label>
                                    <input id="name" type="text" className="w-full bg-navy-800 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 uppercase tracking-wider mb-2" htmlFor="company">Company</label>
                                    <input id="company" type="text" className="w-full bg-navy-800 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors" placeholder="Company Name" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 uppercase tracking-wider mb-2" htmlFor="email">Email</label>
                                    <input id="email" type="email" className="w-full bg-navy-800 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors" placeholder="john@company.com" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 uppercase tracking-wider mb-2" htmlFor="phone">Phone</label>
                                    <input id="phone" type="tel" className="w-full bg-navy-800 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors" placeholder="+91 00000 00000" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 uppercase tracking-wider mb-2" htmlFor="service">Service Interest</label>
                                <select id="service" className="w-full bg-navy-800 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors">
                                    <option>Fire &amp; Life Safety Systems</option>
                                    <option>Electronic Security &amp; Surveillance</option>
                                    <option>Smart Building Integration</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 uppercase tracking-wider mb-2" htmlFor="message">Message</label>
                                <textarea id="message" rows="3" className="w-full bg-navy-800 border border-white/10 rounded px-4 py-3 text-white focus:outline-none focus:border-teal-500 transition-colors" placeholder="Brief details about your project..."></textarea>
                            </div>

                            <button type="submit" className="w-full bg-teal-500 text-white font-bold py-4 rounded hover:bg-teal-600 transition-colors shadow-lg shadow-teal-500/20">
                                Schedule Technical Consultation
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
