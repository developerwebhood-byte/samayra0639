import React from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const featuredPost = {
  category: "INDUSTRY INSIGHT",
  title: "How Integrated Fire Safety Systems Improve Building Compliance",
  excerpt: "Modern commercial buildings require advanced fire safety systems that go beyond basic detection. Integrated fire protection infrastructure ensures compliance, safety and faster response in emergency situations.",
  author: "Engineering Team",
  date: "March 08, 2024",
  readTime: "5 min read",
  image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000",
};

const latestArticles = [
  {
    category: "ELECTRONIC SECURITY",
    title: "The Importance of CCTV Surveillance in Commercial Buildings",
    excerpt: "Enhancing security protocols with high-definition surveillance and AI-powered monitoring systems.",
    date: "March 05, 2024",
    image: "https://images.unsplash.com/photo-1557597774-9d2739f86a76?auto=format&fit=crop&q=80&w=600",
  },
  {
    category: "TECHNOLOGY",
    title: "Smart Building Automation: The Future of Infrastructure",
    excerpt: "How IoT and integrated building management systems are optimizing energy and security.",
    date: "Feb 28, 2024",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600",
  },
  {
    category: "COMPLIANCE",
    title: "Fire Safety Compliance for Industrial Facilities",
    excerpt: "Navigating the complex landscape of industrial safety regulations and fire prevention standards.",
    date: "Feb 15, 2024",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=600",
  },
];

const technicalResources = [
  {
    icon: "fa-solid fa-file-pdf",
    title: "Fire Safety Compliance Guide",
    description: "Complete checklist for commercial building safety regulations in India.",
    borderColor: "border-teal-500",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Security Systems Checklist",
    description: "Implementation guide for enterprise-grade access control systems.",
    borderColor: "border-[#0B1C2E]",
  },
  {
    icon: "fa-solid fa-microchip",
    title: "Automation Overview",
    description: "Technical whitepaper on smart building system integration.",
    borderColor: "border-teal-500",
  },
];

const Blogs = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#0B1C2E] py-40 mb-40 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <nav className="text-gray-400 text-xs uppercase tracking-widest mb-6">
            <span className="hover:text-white cursor-pointer transition-colors">Home</span>
            <span className="mx-2">&gt;</span>
            <span className="text-white font-semibold">Blog</span>
          </nav>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-white mb-6 tracking-tight leading-tight">
            INSIGHTS & <span className="text-teal-400">INDUSTRY UPDATES</span>
          </h1>
          
          <p className="text-gray-300 text-base md:text-lg mb-10 max-w-2xl mx-auto">
            Expert perspectives on safety systems, security technologies and smart infrastructure solutions.
          </p>

          <div className="relative max-w-xl mx-auto group">
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full bg-[#1A2E44] border border-gray-700 text-white pl-12 pr-4 py-4 rounded-full focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all shadow-lg"
            />
            <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-teal-400 transition-colors"></i>
          </div>
        </div>

        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-500/5 -skew-x-12 transform origin-top-right pointer-events-none"></div>
      </section>

      {/* Featured Post Card - Overlapping onto the next section */}
      <section className="relative -mt-16 z-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col lg:flex-row transition-transform hover:translate-y-[-4px] duration-300">
            <div className="lg:w-1/2 relative min-h-[300px] overflow-hidden">
               <img 
                 src={featuredPost.image} 
                 alt={featuredPost.title} 
                 className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
               />
               <div className="absolute top-6 left-6">
                 <span className="bg-teal-500 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded shadow-lg">
                   {featuredPost.category}
                 </span>
               </div>
            </div>
            
            <div className="lg:w-1/2 p-10 flex flex-col justify-center">
              <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0B1C2E] mb-5 leading-tight hover:text-teal-600 transition-colors cursor-pointer">
                {featuredPost.title}
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                {featuredPost.excerpt}
              </p>
              
              <div className="flex flex-wrap items-center gap-6 text-xs text-gray-500 mb-10 border-t border-gray-100 pt-8">
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-user text-teal-500/70"></i>
                  <span>{featuredPost.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-calendar-days text-teal-500/70"></i>
                  <span>{featuredPost.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fa-solid fa-clock text-teal-500/70"></i>
                  <span>{featuredPost.readTime}</span>
                </div>
              </div>

              <button className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#0B1C2E] hover:text-teal-600 transition-colors group">
                READ ARTICLE 
                <i className="fa-solid fa-arrow-right ml-2 transform group-hover:translate-x-1 transition-transform"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-24 bg-[#F8F9FA] mt-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h2 className="text-2xl font-heading font-extrabold text-[#0B1C2E] inline-block relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-1 after:bg-teal-500">
              LATEST ARTICLES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestArticles.map((article, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                </div>
                
                <div className="p-7 flex flex-col flex-grow">
                  <span className="text-teal-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-3 block">
                    {article.category}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-[#0B1C2E] mb-4 group-hover:text-teal-600 transition-colors leading-snug flex-grow">
                    {article.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-2">
                    {article.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                    <span className="text-[11px] text-gray-400 font-medium">{article.date}</span>
                    <button className="text-[11px] font-bold uppercase tracking-widest text-[#0B1C2E] group-hover:text-teal-600 flex items-center gap-1.5 transition-colors">
                      Read More <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Resources */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-heading font-bold text-[#0B1C2E] tracking-tight">
              TECHNICAL RESOURCES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {technicalResources.map((resource, i) => (
              <div 
                key={i} 
                className={`flex flex-col p-8 bg-gray-50 rounded-xl border-l-[6px] ${resource.borderColor} transition-all duration-300 hover:shadow-md hover:translate-x-1`}
              >
                <div className="w-12 h-12 flex items-center justify-center mb-6">
                  <i className={`${resource.icon} text-3xl text-teal-500`}></i>
                </div>
                <h3 className="text-lg font-heading font-bold text-[#0B1C2E] mb-3 leading-tight">
                  {resource.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-grow">
                  {resource.description}
                </p>
                <button className=" w-[120px] text-[11px] font-extrabold uppercase tracking-widest text-teal-600 hover:text-teal-700 transition-colors flex items-center gap-2">
                  DOWNLOAD PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter & Side CTA Section */}
      <section className="py-24 bg-[#0B1C2E] px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Newsletter */}
            <div>
              <h2 className="text-3xl font-heading font-extrabold text-white mb-4">
                STAY UPDATED
              </h2>
              <p className="text-gray-400 text-lg mb-10 max-w-md">
                Receive expert articles and safety updates directly in your inbox.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-grow bg-[#1A2E44] border border-gray-700 text-white px-6 py-4 rounded focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all font-medium"
                />
                <button className="bg-teal-500 text-[#0B1C2E] font-bold px-10 py-4 rounded hover:bg-teal-400 transition-all shadow-lg active:scale-95 uppercase text-sm tracking-widest whitespace-nowrap">
                  SUBSCRIBE
                </button>
              </div>
              <p className="text-gray-500 text-[10px] mt-4 italic opacity-70">
                We respect your privacy. No spam. Unsubscribe at any time.
              </p>
            </div>

            {/* Right: Expertise Card */}
            <div className="bg-[#142A3D]/80 backdrop-blur-sm border border-gray-700/50 p-10 rounded-2xl shadow-2xl relative">
              {/* Highlight bar top left */}
              {/* <div className="absolute top-0 left-6 w-12 h-1 bg-teal-500"></div> */}
              
              <div className="text-center">
                <h3 className="text-xl font-heading font-extrabold text-white mb-4 uppercase tracking-widest">
                  NEED EXPERT GUIDANCE?
                </h3>
                <p className="text-gray-400 text-sm mb-10 leading-relaxed max-w-lg mx-auto">
                  Speak with our engineering team for tailored safety and security solutions.
                </p>
                
                <div className="space-y-4">
                  <button className="w-full bg-white text-[#0B1C2E] font-bold py-4 rounded hover:bg-gray-100 transition-all shadow-lg uppercase text-xs tracking-widest active:scale-[0.98]">
                    REQUEST CONSULTATION
                  </button>
                  <button className="w-full border border-gray-700 text-white font-bold py-4 rounded hover:bg-white/5 transition-all uppercase text-xs tracking-widest">
                    EXPLORE SERVICES
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Decorative background element */}
        <div className="absolute bottom-[-100px] left-[-100px] w-64 h-64 bg-teal-500/5 rounded-full blur-[100px] pointer-events-none"></div>
      </section>

      <Footer />
    </div>
  );
};

export default Blogs;
