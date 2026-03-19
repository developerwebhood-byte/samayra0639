import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const Contact = () => {
    return (
        <div className="bg-white min-h-screen flex flex-col font-sans overflow-x-hidden">
            <Navbar />

            {/* Header / Hero Section */}
            <section className="bg-[#0B1C2E] py-40 mb-20 text-center relative overflow-hidden">
                <div className="max-w-4xl mx-auto px-4 relative z-10">
                    <nav className="text-gray-400 text-xs uppercase tracking-widest mb-6">
                        <span className="text-teal-500 hover:text-teal-700 cursor-pointer transition-colors">Home</span>
                        <span className="mx-2">&gt;</span>
                        <span className="text-teal-500 hover:text-teal-700 font-semibold">Business Enquiry</span>
                    </nav>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white mb-6 tracking-tight leading-tight uppercase">
                        Business Enquiry
                    </h1>

                    <p className="text-gray-300 text-base md:text-lg mb-0 max-w-2xl mx-auto">
                        Tell us about your project requirements and our engineering team will assist you with the right safety, security and infrastructure solutions.
                    </p>
                </div>

                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-500/5 -skew-x-12 transform origin-top-right pointer-events-none"></div>
            </section>

            {/* Form Section */}
            <section className="relative -mt-12 z-20 px-4 pb-24">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-white p-8 md:p-12">
                        <div className="text-center mb-12">
                            <h2 className="text-2xl font-heading font-extrabold text-[#0B1C2E] mb-4 uppercase tracking-tight">
                                Submit Your Project Enquiry
                            </h2>
                            <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
                                Please provide basic project details so our technical team can respond effectively.
                            </p>
                        </div>

                        <form className="max-w-4xl mx-auto p-8 md:p-12 space-y-6 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Full Name */}
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">
                                        Full Name *
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                                        required
                                    />
                                </div>

                                {/* Company Name */}
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">
                                        Company Name *
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Your Organization"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                                        required
                                    />
                                </div>

                                {/* Email Address */}
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">
                                        Email Address *
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="john@company.com"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                                        required
                                    />
                                </div>

                                {/* Phone Number */}
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">
                                        Phone Number *
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="+91 00000 00000"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                                        required
                                    />
                                </div>

                                {/* Project Location */}
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">
                                        Project Location
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="City, State"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
                                    />
                                </div>

                                {/* Industry Type */}
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">
                                        Industry Type
                                    </label>
                                    <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all appearance-none cursor-pointer">
                                        <option value="">Select Industry</option>
                                        <option value="commercial">Commercial</option>
                                        <option value="industrial">Industrial</option>
                                        <option value="healthcare">Healthcare</option>
                                        <option value="residential">Residential</option>
                                    </select>
                                </div>

                                {/* Service Required */}
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">
                                        Service Required
                                    </label>
                                    <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all appearance-none cursor-pointer">
                                        <option value="">Select Service</option>
                                        <option value="fire-safety">Fire & Life Safety</option>
                                        <option value="security">Electronic Security</option>
                                        <option value="automation">Smart Building Automation</option>
                                    </select>
                                </div>

                                {/* Estimated Project Size */}
                                <div className="space-y-2">
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">
                                        Estimated Project Size
                                    </label>
                                    <select className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all appearance-none cursor-pointer">
                                        <option value="">Select Size (Optional)</option>
                                        <option value="small">Small (&lt; 5000 sq ft)</option>
                                        <option value="medium">Medium (5000 - 20000 sq ft)</option>
                                        <option value="large">Large (&gt; 20000 sq ft)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Message */}
                            <div className="space-y-2">
                                <label className="text-[11px] font-bold uppercase tracking-wider text-gray-700 block">
                                    Message / Project Details
                                </label>
                                <textarea
                                    rows="5"
                                    placeholder="Tell us more about your requirements..."
                                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all resize-none"
                                ></textarea>
                            </div>

                            {/* Checkbox */}
                            <div className="flex items-start gap-3 py-4">
                                <input
                                    type="checkbox"
                                    id="consent"
                                    className="mt-1 w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500 transition-all cursor-pointer"
                                />
                                <label htmlFor="consent" className="text-xs text-gray-500 cursor-pointer">
                                    I agree to be contacted regarding this enquiry.
                                </label>
                            </div>

                            {/* Submit Button */}
                            <div className="text-left pt-2">
                                <button
                                    type="submit"
                                    className="bg-teal-500 text-white font-bold py-4 px-10 rounded-lg hover:bg-teal-600 transition-all shadow-lg active:scale-95 uppercase text-xs tracking-widest whitespace-nowrap"
                                >
                                    Submit Business Enquiry
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* Contact Information Section */}
            <section className="py-24 bg-gray-50 border-t border-gray-100 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        
                        {/* Left: Contact Details */}
                        <div className="space-y-12">
                            <div>
                                <h2 className="text-3xl font-heading font-extrabold text-[#0B1C2E] uppercase tracking-tight mb-8">
                                    Contact Information
                                </h2>
                                
                                <div className="space-y-10">
                                    {/* Office Address */}
                                    <div className="flex items-start gap-6 group">
                                        <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                                            <i className="fa-solid fa-location-dot text-sm text-teal-600 group-hover:text-white transition-colors"></i>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-gray-900 mb-1">Office Address</h3>
                                            <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
                                                Samayra 0639 Security Solutions India Pvt Ltd<br />
                                                685, 6th Floor, Vegas Commercial Tower<br />
                                                Vegas Mall, Dwarka Sec-14<br />
                                                New Delhi – 110078, India
                                            </p>
                                        </div>
                                    </div>

                                    {/* Email Support */}
                                    <div className="flex items-start gap-6 group">
                                        <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                                            <i className="fa-solid fa-envelope text-sm text-teal-600 group-hover:text-white transition-colors"></i>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-gray-900 mb-1">Email Support</h3>
                                            <a href="mailto:info@samayra0639.com" className="text-teal-600 text-sm font-medium hover:underline">
                                                info@samayra0639.com
                                            </a>
                                        </div>
                                    </div>

                                    {/* Office Hours */}
                                    <div className="flex items-start gap-6 group">
                                        <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500 group-hover:text-white transition-all duration-300">
                                            <i className="fa-solid fa-clock text-sm text-teal-600 group-hover:text-white transition-colors"></i>
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-bold text-gray-900 mb-1">Office Hours</h3>
                                            <p className="text-gray-500 text-sm">
                                                Monday – Saturday<br />
                                                9:30 AM – 6:30 PM
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Map */}
                        <div className="relative">
                            <div className="bg-white p-2 rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
                                <div className="relative rounded-xl overflow-hidden grayscale-[0.5] contrast-[1.2] hover:grayscale-0 transition-all duration-500">
                                    <iframe 
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28023.74116987274!2d77.01015751347336!3d28.600747399999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1dd61eb460af%3A0xe89377d97456bc5e!2sVegas%20Mall!5e0!3m2!1sen!2sin!4v1773829592439!5m2!1sen!2sin" 
                                        width="100%" 
                                        height="450" 
                                        style={{ border: 0 }} 
                                        allowFullScreen="" 
                                        loading="lazy" 
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Vegas Mall Office Location"
                                    ></iframe>
                                    
                                    {/* Custom Map Pointer (Floating Overlay) */}
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                                        <div className="relative flex items-center justify-center">
                                            <div className="absolute w-20 h-20 bg-teal-500/20 rounded-full animate-ping"></div>
                                            <div className="w-3 h-3 bg-teal-500 rounded-full border-2 border-white shadow-lg relative z-10"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Bottom CTA / Consultation Section */}
            <section className="py-24 bg-[#0B1C2E] px-4 text-center">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-white mb-6 uppercase tracking-tight">
                        Need Technical Consultation?
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg mb-10 max-w-3xl mx-auto leading-relaxed">
                        Our experts can guide you through the right security and safety infrastructure solutions.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-teal-500 text-[#0B1C2E] font-bold py-4 px-10 rounded hover:bg-teal-400 transition-all shadow-lg text-xs uppercase tracking-widest active:scale-95">
                            Explore Our Services
                        </button>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Contact;
