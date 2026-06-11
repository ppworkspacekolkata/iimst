import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [subscribed, setSubscribed] = useState(false);
    const [showBackToTop, setShowBackToTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowBackToTop(window.scrollY > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            setSubscribed(true);
            setTimeout(() => setSubscribed(false), 3000);
            setEmail('');
        }
    };

    const socialLinks = [
        { icon: 'fab fa-facebook-f', url: '#', color: '#1877f2', name: 'Facebook' },
        { icon: 'fab fa-twitter', url: '#', color: '#1da1f2', name: 'Twitter' },
        { icon: 'fab fa-instagram', url: '#', color: '#e4405f', name: 'Instagram' },
        { icon: 'fab fa-linkedin-in', url: '#', color: '#0077b5', name: 'LinkedIn' },
        { icon: 'fab fa-youtube', url: '#', color: '#ff0000', name: 'YouTube' },
    ];

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Placements', path: '/placements' },
        { name: 'Fees Structure', path: '/fees-structure' },
        { name: 'Contact Us', path: '/contact' },
    ];

    const programs = [
        { name: 'Master of Business Administration (MBA)', path: '/mba', duration: '2 Years' },
        { name: 'Bachelor of Business Administration (BBA)', path: '/bba', duration: '3 Years' },
        { name: 'Bachelor of Computer Applications (BCA)', path: '/bca', duration: '3 Years' },
        { name: 'PGDM', path: '/pgdm', duration: '2 Years' },
    ];

    const contactInfo = [
        { icon: 'fas fa-map-marker-alt', text: 'Ghola, Sodepur', detail: 'Main Campus' },
        { icon: 'fas fa-building', text: 'Newtown', detail: 'City Campus' },
        { icon: 'fas fa-city', text: 'Moulali, Kolkata', detail: 'City Office' },
        { icon: 'fas fa-phone-alt', text: '+91 9903460558', detail: '+91 9903489558' },
        { icon: 'fas fa-envelope', text: 'agpcfoundation@gmail.com', detail: 'www.iimstkolkata.edu.in' },
    ];

    return (
        <footer className="relative bg-[#0F172A] text-white mt-16">
            {/* Top Decorative Border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500"></div>

            {/* Main Footer Content */}
            <div className="relative container mx-auto px-4 py-12 z-10">
                {/* Newsletter Section */}
                <div className="bg-gradient-to-r from-amber-600/10 to-amber-500/5 rounded-2xl p-6 mb-10 border border-amber-500/20">
                    <div className="grid md:grid-cols-2 gap-6 items-center">
                        <div>
                            <h3 className="text-xl font-semibold text-white mb-1">Subscribe to Newsletter</h3>
                            <p className="text-gray-400 text-sm">Get latest updates about admissions, events, and placements.</p>
                        </div>
                        <div>
                            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                                <input
                                    type="email"
                                    placeholder="Your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="flex-1 px-4 py-3 rounded-lg bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:bg-gray-800 transition-all"
                                    required
                                />
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-amber-600 text-white rounded-lg font-medium hover:bg-amber-700 transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    <span>Subscribe</span>
                                    <i className="fas fa-paper-plane text-xs"></i>
                                </button>
                            </form>
                            {subscribed && (
                                <p className="text-green-400 text-sm mt-2">
                                    <i className="fas fa-check-circle mr-1"></i> Thank you for subscribing!
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Columns */}
                <div className="grid md:grid-cols-4 gap-8 mb-10">
                    {/* Brand Column with Logo */}
                    <div>
                        <div className="mb-4 flex items-center gap-3">
                            {/* Logo Image */}
                            <img
                                src="/logo.png"
                                alt="IIMST Logo"
                                className="h-16 w-auto object-contain"
                                loading="eager"      // ✅ যোগ করুন
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                            {/* Fallback Text Logo */}
                            <div className="hidden flex-col items-start">
                                <h2 className="text-2xl font-bold text-white">
                                    IIMST <span className="text-amber-400">Kolkata</span>
                                </h2>
                                <div className="w-12 h-0.5 bg-amber-500 mt-2"></div>
                            </div>
                        </div>
                        {/* Fallback Text Logo (if image fails) */}
                        <div className="flex-col items-start hidden" id="footer-text-logo">
                            <h2 className="text-2xl font-bold text-white">
                                IIMST <span className="text-amber-400">Kolkata</span>
                            </h2>
                            <div className="w-12 h-0.5 bg-amber-500 mt-2"></div>
                        </div>

                        <p className="text-gray-400 text-sm leading-relaxed mb-4 mt-3">
                            Shaping future leaders for a global tomorrow through quality education, innovation, and holistic development.
                        </p>
                        <p className="text-gray-500 text-xs mb-4">
                            Unit of AGPC Foundation
                        </p>
                        {/* Social Links */}
                        <div className="flex gap-3">
                            {socialLinks.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.url}
                                    className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center transition-all duration-300 hover:-translate-y-1"
                                    style={{ backgroundColor: social.color }}
                                >
                                    <i className={`${social.icon} text-sm text-white`}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={link.path}
                                        className="text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm flex items-center gap-2"
                                    >
                                        <i className="fas fa-chevron-right text-[10px] text-amber-500"></i>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Our Programs</h4>
                        <ul className="space-y-2">
                            {programs.map((program, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={program.path}
                                        className="text-gray-400 hover:text-amber-400 transition-colors duration-200 text-sm flex items-center gap-2"
                                    >
                                        <i className="fas fa-graduation-cap text-[10px] text-amber-500"></i>
                                        <span>{program.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            {contactInfo.map((info, idx) => (
                                <li key={idx} className="flex gap-3 group">
                                    <i className={`${info.icon} text-amber-500 text-sm mt-0.5 group-hover:text-amber-400 transition-colors`}></i>
                                    <div>
                                        <p className="text-gray-300 text-sm group-hover:text-white transition-colors">{info.text}</p>
                                        <p className="text-gray-500 text-xs">{info.detail}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-3">
                        <p className="text-gray-500 text-xs">
                            © {new Date().getFullYear()} IIMST Kolkata. All rights reserved.
                        </p>
                        <div className="flex gap-5 text-xs">
                            <a href="#" className="text-gray-500 hover:text-amber-400 transition-colors">Privacy Policy</a>
                            <a href="#" className="text-gray-500 hover:text-amber-400 transition-colors">Terms & Conditions</a>
                            <a href="#" className="text-gray-500 hover:text-amber-400 transition-colors">Refund Policy</a>
                        </div>
                    </div>
                    {/* Accreditations */}
                    <div className="flex flex-wrap justify-center gap-4 mt-4 pt-4 text-xs">
                        <span className="text-gray-500">AICTE Approved</span>
                        <span className="text-gray-600">|</span>
                        <span className="text-gray-500">Affiliated to MAKAUT University</span>
                        <span className="text-gray-600">|</span>
                        <span className="text-gray-500">NAAC 'B+' Grade Accredited</span>
                    </div>
                </div>
            </div>

            {/* Back to Top Button */}
            {showBackToTop && (
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="fixed right-6 bottom-6 w-11 h-11 rounded-full bg-amber-600 text-white flex items-center justify-center transition-all duration-300 hover:bg-amber-700 shadow-lg z-40 hover:-translate-y-1"
                >
                    <i className="fas fa-arrow-up text-sm"></i>
                </button>
            )}
        </footer>
    );
};

export default Footer;