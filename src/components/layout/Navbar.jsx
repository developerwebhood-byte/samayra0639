import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import LogoImg from "../../assets/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (isMenuOpen) setIsServicesOpen(false); // Reset services accordion when closing menu
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Industries", path: "/#industries" },
    { name: "Partners", path: "/partner-contact" },
    { name: "Blogs", path: "/blogs" },
    { name: "Contact", path: "/contact" },
  ];

  const serviceLinks = [
    {
      name: "Fire & Life Safety",
      path: "/#fire-safety",
      icon: "fa-fire-extinguisher",
      bgColor: "bg-red-500/10",
      iconColor: "text-red-500",
    },
    {
      name: "Electronic Security",
      path: "/#security",
      icon: "fa-shield-halved",
      bgColor: "bg-teal-500/10",
      iconColor: "text-teal-500",
    },
    {
      name: "Smart Buildings",
      path: "/#smart-building",
      icon: "fa-building",
      bgColor: "bg-blue-500/10",
      iconColor: "text-blue-400",
    },
  ];

  const isActive = (path) => pathname === path;

  return (
    <header
      id="header"
      className={`fixed w-full z-[60] transition-all duration-300 border-b border-white/10 ${isScrolled ? "bg-[#0B1C2E] shadow-xl" : "bg-[#0B1C2E]/90 backdrop-blur-md"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <img src={LogoImg} style={{ width: "60px" }} alt="Samayra Logo" />
              <div className="flex flex-col">
                <span className="font-heading font-bold text-white text-lg tracking-wide leading-none">
                  SAMAYRA 0639
                </span>
                <span className="text-[10px] text-teal-500 font-bold uppercase tracking-[0.2em] mt-1">
                  Infrastructure
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex space-x-8 items-center">
            <Link
              to="/"
              className={`text-sm font-semibold transition-colors ${isActive("/") ? "text-teal-500" : "text-gray-300 hover:text-teal-500"}`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-sm font-semibold transition-colors ${isActive("/about") ? "text-teal-500" : "text-gray-300 hover:text-teal-500"}`}
            >
              About
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="text-sm font-semibold text-gray-300 hover:text-teal-500 flex items-center gap-1 transition-colors py-8">
                Services{" "}
                <i className="fa-solid fa-chevron-down text-[10px] ml-1 group-hover:rotate-180 transition-transform duration-300"></i>
              </button>
              <div className="absolute top-full -left-4 w-72 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                <div className="bg-[#142A3D] border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-2 backdrop-blur-xl">
                  <div className="px-4 py-2 border-b border-white/5 mb-2">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                      Our Expertise
                    </p>
                  </div>
                  {serviceLinks.map((service, idx) => (
                    <a
                      key={idx}
                      href={service.path}
                      className="flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-white/5 hover:text-teal-500 rounded-xl transition-all group/item"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl ${service.bgColor} flex items-center justify-center group-hover/item:scale-110 transition-transform duration-300`}
                      >
                        <i
                          className={`fa-solid ${service.icon} text-sm ${service.iconColor}`}
                        ></i>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold">{service.name}</span>
                        <span className="text-[10px] text-gray-500 group-hover/item:text-teal-500/70 transition-colors">
                          Professional Solutions
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="/#industries"
              className="text-sm font-semibold text-gray-300 hover:text-teal-500 transition-colors"
            >
              Industries
            </a>
            <Link
              to="/partner-contact"
              className={`text-sm font-semibold transition-colors ${isActive("/partner-contact") ? "text-teal-500" : "text-gray-300 hover:text-teal-500"}`}
            >
              Partners
            </Link>
            <Link
              to="/blogs"
              className={`text-sm font-semibold transition-colors ${isActive("/blogs") ? "text-teal-500" : "text-gray-300 hover:text-teal-500"}`}
            >
              Blogs
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-semibold transition-colors ${isActive("/contact") ? "text-teal-500" : "text-gray-300 hover:text-teal-500"}`}
            >
              Contact
            </Link>
          </nav>

          {/* CTA Button & Mobile Menu Toggle */}
          <div className="flex items-center gap-5">
            <Link
              to="/contact"
              className="hidden md:inline-flex items-center justify-center px-6 py-2.5 bg-[#0B1C2E] text-teal-500 border border-teal-500 text-xs font-extrabold rounded-sm hover:bg-teal-600 hover:text-white transition-all duration-300 shadow-lg shadow-teal-500/20 uppercase tracking-widest"
            >
              Request Consultation
            </Link>
            <button
              id="mobile-menu-btn"
              className="lg:hidden text-white w-10 h-10 flex items-center justify-center rounded-lg bg-white/5 hover:bg-white/10 transition-all border border-white/10"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
              aria-controls="mobile-menu"
              onClick={toggleMenu}
            >
              <i className="fa-solid fa-bars-staggered text-xl"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[70] lg:hidden transition-all duration-500 ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={toggleMenu}
      ></div>

      {/* Mobile Sidebar Content */}
      <div
        className={`fixed top-0 right-0 h-full w-[300px] bg-[#0B1C2E] border-l border-white/10 z-[80] lg:hidden transition-all duration-500 ease-in-out transform ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex flex-col h-full bg-[#0B1C2E]">
          {/* Header in Sidebar */}
          <div className="flex justify-between items-center p-6 border-b border-white/10">
            <div className="flex items-center gap-2">
              <img
                src={LogoImg}
                className="w-8 h-8 object-contain"
                alt="Logo"
              />
              <span className="font-heading font-extrabold text-white uppercase tracking-widest text-sm">
                Samayra
              </span>
            </div>
            <button
              onClick={toggleMenu}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:text-white transition-all"
            >
              <i className="fa-solid fa-xmark text-xl"></i>
            </button>
          </div>

          {/* Links */}
          <div className="flex-1 overflow-y-auto py-8 px-6 space-y-3 custom-scrollbar">
            {/* Static Links */}
            {navLinks.slice(0, 2).map((link, index) => (
              <Link
                key={index}
                to={link.path}
                className={`flex items-center justify-between p-4 rounded-2xl text-lg font-heading font-bold tracking-tight transition-all duration-300 ${isActive(link.path) ? "bg-teal-500 text-white shadow-lg shadow-teal-500/20" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
                onClick={toggleMenu}
              >
                <span>{link.name}</span>
                <i
                  className={`fa-solid fa-chevron-right text-[10px] ${isActive(link.path) ? "text-white" : "text-gray-600"}`}
                ></i>
              </Link>
            ))}

            {/* Services Accordion on Mobile */}
            <div className="space-y-2">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`w-full flex items-center justify-between p-4 rounded-2xl text-lg font-heading font-bold tracking-tight transition-all duration-300 ${isServicesOpen ? "bg-white/5 text-teal-500" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
              >
                <span>Services</span>
                <i
                  className={`fa-solid fa-chevron-down text-[10px] transition-transform duration-300 ${isServicesOpen ? "rotate-180" : ""}`}
                ></i>
              </button>

              <div
                className={`space-y-2 px-2 overflow-hidden transition-all duration-300 ${isServicesOpen ? "max-h-[400px] opacity-100 py-2" : "max-h-0 opacity-0"}`}
              >
                {serviceLinks.map((service, idx) => (
                  <a
                    key={idx}
                    href={service.path}
                    className="flex items-center gap-4 p-3 rounded-xl text-md font-semibold text-gray-400 hover:text-teal-400 hover:bg-white/5 transition-all"
                    onClick={toggleMenu}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg ${service.bgColor} flex items-center justify-center`}
                    >
                      <i
                        className={`fa-solid ${service.icon} text-xs ${service.iconColor}`}
                      ></i>
                    </div>
                    <span>{service.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Remaining Links */}
            {navLinks.slice(2).map((link, index) => (
              <Link
                key={index + 2}
                to={link.path}
                className={`flex items-center justify-between p-4 rounded-2xl text-lg font-heading font-bold tracking-tight transition-all duration-300 ${isActive(link.path) ? "bg-teal-500 text-white shadow-lg shadow-teal-500/20" : "text-gray-300 hover:text-white hover:bg-white/5"}`}
                onClick={toggleMenu}
              >
                <span>{link.name}</span>
                <i
                  className={`fa-solid fa-chevron-right text-[10px] ${isActive(link.path) ? "text-white" : "text-gray-600"}`}
                ></i>
              </Link>
            ))}
          </div>

          {/* Footer in Sidebar */}
          <div className="p-8 border-t border-white/10">
            <Link
              to="/contact"
              className="w-full py-4 bg-teal-500 text-white text-center rounded-2xl font-bold uppercase text-xs tracking-widest shadow-lg shadow-teal-500/20 block hover:bg-teal-600 transition-all font-heading"
              onClick={toggleMenu}
            >
              Consult Now
            </Link>
            <div className="mt-8 flex justify-center gap-6">
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a
                href="#"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <i className="fa-brands fa-twitter"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
