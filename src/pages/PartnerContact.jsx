import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const whyPartner = [
  {
    icon: "fa-solid fa-network-wired",
    title: "Enterprise Access",
    description: "Gain immediate access to large-scale enterprise infrastructure projects across India.",
  },
  {
    icon: "fa-solid fa-microchip",
    title: "Global Ecosystems",
    description: "Seamless integration with global technology ecosystems and OEM standards.",
  },
  {
    icon: "fa-solid fa-truck-fast",
    title: "Collaborative Delivery",
    description: "End-to-end collaborative project delivery models focused on excellence.",
  },
  {
    icon: "fa-solid fa-gears",
    title: "Engineering-Driven",
    description: "Technical execution backed by certified engineers and rigorous standards.",
  },
  {
    icon: "fa-solid fa-arrow-up-right-from-square",
    title: "Long-term Service",
    description: "Sustainability through long-term service partnerships and AMC support.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Compliant Solutions",
    description: "Assurance of regulatory compliance and safety norms in every deployment.",
  },
];

const PartnerContact = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col font-sans overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#0B1C2E] py-32 md:py-40 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <nav className="text-teal-500 text-xs uppercase tracking-widest mb-6">
            <span className="hover:text-teal-400 cursor-pointer transition-colors">Home</span>
            <span className="mx-2 text-gray-500">/</span>
            <span className="font-semibold">Partnership</span>
          </nav>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-extrabold text-white mb-8 tracking-tight leading-tight uppercase">
            B2B Partnership Enquiry
          </h1>

          <p className="text-gray-300 text-base md:text-lg mb-0 max-w-3xl mx-auto leading-relaxed">
            Samayra 0639 collaborates with technology partners, system integrators and OEM providers to deliver integrated infrastructure solutions.
          </p>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-500/5 -skew-x-12 transform origin-top-right pointer-events-none"></div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white text-center px-4">
        <div className="max-w-4xl mx-auto">
          <span className="text-teal-500 font-bold tracking-[0.2em] uppercase text-xs block mb-4">
            Collaboration
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-[#0B1C2E] mb-8 uppercase tracking-tight">
            Build Strategic Partnerships
          </h2>
          <div className="space-y-6 text-gray-500 text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            <p>
              We welcome collaboration with technology manufacturers, OEM providers, distributors, consultants and system integrators to deliver advanced safety, security and smart infrastructure solutions across multiple industries.
            </p>
            <p>
              Through strategic partnerships we aim to deliver innovative, compliant and scalable systems for enterprise clients.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 bg-gray-50 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.05)] p-8 md:p-12">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-5">
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-widest text-[#0B1C2E]">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-teal-500 transition-colors bg-transparent"
                  />
                </div>
                {/* Company Name */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-widest text-[#0B1C2E]">Company Name</label>
                  <input
                    type="text"
                    placeholder="Enter Company"
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-teal-500 transition-colors bg-transparent"
                  />
                </div>
                {/* Email Address */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-widest text-[#0B1C2E]">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@company.com"
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-teal-500 transition-colors bg-transparent"
                  />
                </div>
                {/* Phone Number */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-widest text-[#0B1C2E]">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-teal-500 transition-colors bg-transparent"
                  />
                </div>
                {/* Business Type */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-widest text-[#0B1C2E]">Business Type</label>
                  <select className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-teal-500 transition-colors bg-transparent appearance-none cursor-pointer">
                    <option value="">Select Type</option>
                    <option value="oem">OEM / Manufacturer</option>
                    <option value="distributor">Distributor</option>
                    <option value="consultant">Consultant</option>
                    <option value="integrator">System Integrator</option>
                  </select>
                </div>
                {/* Company Website */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-widest text-[#0B1C2E]">Company Website</label>
                  <input
                    type="url"
                    placeholder="https://www.example.com"
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-teal-500 transition-colors bg-transparent"
                  />
                </div>
                {/* Country/City */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-widest text-[#0B1C2E]">Country / City</label>
                  <input
                    type="text"
                    placeholder="New Delhi, India"
                    className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-teal-500 transition-colors bg-transparent"
                  />
                </div>
                {/* Areas of Collaboration */}
                <div className="space-y-2">
                  <label className="text-xs font-extrabold uppercase tracking-widest text-[#0B1C2E]">Areas of Collaboration</label>
                  <select className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:outline-none focus:border-teal-500 transition-colors bg-transparent appearance-none cursor-pointer">
                    <option value="">Select Area</option>
                    <option value="supply">Product Supply</option>
                    <option value="integration">Solution Integration</option>
                    <option value="service">Service Partnership</option>
                  </select>
                </div>
              </div>
              {/* Message */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-extrabold uppercase tracking-widest text-[#0B1C2E]">Message</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your company and partnership interest."
                  className="w-full border border-gray-200 rounded-lg p-5 text-sm focus:outline-none focus:border-teal-500 transition-colors resize-none"
                ></textarea>
              </div>
              {/* Checkbox */}
              <div className="flex items-center gap-3 py-1">
                <input
                  type="checkbox"
                  id="p-consent"
                  className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                />
                <label htmlFor="p-consent" className="text-xs text-gray-500 font-medium">
                  I agree to be contacted regarding partnership opportunities.
                </label>
              </div>
              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="bg-teal-500 text-white font-extrabold py-5 px-12 rounded-lg hover:bg-teal-600 transition-all shadow-xl active:scale-95 uppercase text-xs tracking-[0.15em]"
                >
                  Submit Partnership Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-teal-500 font-bold tracking-[0.2em] uppercase text-xs block mb-4">
              Value Proposition
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-[#0B1C2E] uppercase tracking-tight">
              Why Partner with Samayra
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyPartner.map((item, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl border border-gray-100 hover:shadow-2xl hover:border-teal-500/10 transition-all duration-500 group flex flex-col items-start text-left">
                <div className="w-14 h-14 rounded-full bg-teal-50 flex items-center justify-center mb-8 group-hover:bg-teal-500 transition-all duration-300">
                  <i className={`${item.icon} text-xl text-teal-500 group-hover:text-white transition-colors`}></i>
                </div>
                <h3 className="text-xl font-heading font-bold text-[#0B1C2E] mb-4 uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Contact Info Section */}
      <section className="py-24 bg-[#0B1C2E] px-4 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Column */}
            <div className="space-y-16">
              <h2 className="text-4xl font-heading font-extrabold uppercase tracking-tight">
                Get In Touch
              </h2>
              
              <div className="space-y-12">
                {/* Office */}
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-lg bg-teal-500 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-location-dot text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-teal-400 uppercase tracking-widest mb-3">Head Office</h3>
                    <p className="text-gray-300 text-sm leading-relaxed max-w-sm">
                      Samayra 0639 Security Solutions India Pvt Ltd<br />
                      685, 6th Floor, Vegas Commercial Tower<br />
                      Vegas Mall, Dwarka Sec-14, New Delhi – 110078, India
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-lg bg-teal-500 flex items-center justify-center flex-shrink-0">
                    <i className="fa-solid fa-envelope text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold text-teal-400 uppercase tracking-widest mb-3">Email Enquiry</h3>
                    <p className="text-white text-xl font-bold tracking-tight">
                      info@samayra0639.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Operating Hours */}
            <div className="lg:mt-0">
              <div className="bg-[#142A3D]/80 backdrop-blur-sm border border-gray-700/50 p-10 rounded-2xl shadow-2xl relative">
                <h3 className="text-xl font-heading font-extrabold text-white mb-8 uppercase tracking-widest border-b border-gray-700 pb-6">
                  Operating Hours
                </h3>
                
                <div className="space-y-6 mb-10">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-gray-400">Monday – Friday</span>
                    <span className="text-white">09:30 AM – 06:30 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span className="text-gray-400">Saturday</span>
                    <span className="text-white">10:00 AM – 04:00 PM</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-medium pt-2">
                    <span className="text-teal-500 font-bold">Sunday</span>
                    <span className="text-teal-500 font-extrabold">Closed</span>
                  </div>
                </div>
                
                {/* Social Icons */}
                <div className="flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-lg bg-[#FFFFFF1A] border border-gray-700 flex items-center justify-center text-white hover:text-white hover:border-teal-500 transition-all">
                    <i className="fa-brands fa-linkedin-in"></i>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-lg bg-[#FFFFFF1A] border border-gray-700 flex items-center justify-center text-white hover:text-white hover:border-teal-500 transition-all">
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-lg bg-[#FFFFFF1A] border border-gray-700 flex items-center justify-center text-white hover:text-white hover:border-teal-500 transition-all">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PartnerContact;