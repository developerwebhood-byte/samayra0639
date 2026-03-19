import React from 'react';
import LogoImg from '../../assets/logo.png';

const quickLinks = [
    { label: 'Home', href: '#' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Industries', href: '#industries' },
    { label: 'Partners', href: '#partners' },
    { label: 'Blog', href: '#blog' },
    { label: 'Contact', href: '#contact' },
];

const serviceLinks = [
    'Fire Alarm Systems',
    'CCTV Surveillance',
    'Access Control',
    'Building Automation',
    'Public Address Systems',
    'Maintenance Contracts',
];

const socialLinks = [
    { icon: 'fa-brands fa-linkedin-in', href: '#' },
    { icon: 'fa-brands fa-twitter', href: '#' },
    { icon: 'fa-brands fa-facebook-f', href: '#' },
];

const Footer = () => {
    return (
        <footer id="footer" className="bg-navy-900 border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand */}
                    <div>
                        <a href="/" className="flex items-center gap-2 mb-6">
                            <img src={LogoImg} style={{ width: '67px' }} alt="Samayra Logo" />
                            <span className="font-heading font-bold text-white text-lg tracking-wide">SAMAYRA 0639</span>
                        </a>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Premier provider of integrated security and smart infrastructure solutions for enterprise clients across India.
                        </p>
                        <div className="flex gap-4">
                            {socialLinks.map((social, index) => (
                                <a key={index} href={social.href} className="w-8 h-8 rounded bg-white/5 flex items-center justify-center text-gray-400 hover:bg-teal-500 hover:text-white transition-all">
                                    <i className={social.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href} className="text-gray-400 hover:text-teal-500 text-sm transition-colors">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Services</h4>
                        <ul className="space-y-3">
                            {serviceLinks.map((service, index) => (
                                <li key={index}>
                                    <a href="#" className="text-gray-400 hover:text-teal-500 text-sm transition-colors">{service}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Stay Updated</h4>
                        <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for the latest in security technology.</p>
                        <form className="flex flex-col gap-3">
                            <input type="email" placeholder="Your Email Address" className="bg-navy-800 border border-white/10 rounded px-4 py-2 text-sm text-white focus:outline-none focus:border-teal-500" />
                            <button type="submit" className="bg-teal-500 text-white font-bold py-2 rounded text-sm hover:bg-teal-600 transition-colors">Subscribe</button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-xs">© 2024 Samayra 0639 Security Solutions India Pvt Ltd. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Privacy Policy</a>
                        <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Terms of Service</a>
                        <a href="#" className="text-gray-500 hover:text-white text-xs transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
