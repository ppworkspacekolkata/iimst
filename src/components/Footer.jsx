import { Link } from 'react-router-dom'
import { useState } from 'react'

const Footer = () => {
    const [email, setEmail] = useState('')
    const [subscribed, setSubscribed] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    const handleSubscribe = (e) => {
        e.preventDefault()
        if (email) {
            setSubscribed(true)
            setTimeout(() => setSubscribed(false), 3000)
            setEmail('')
        }
    }

    const socialLinks = [
        { icon: 'fab fa-facebook-f', url: '#', color: 'hover:bg-[#1877f2]', name: 'Facebook' },
        { icon: 'fab fa-twitter', url: '#', color: 'hover:bg-[#1da1f2]', name: 'Twitter' },
        { icon: 'fab fa-instagram', url: '#', color: 'hover:bg-[#e4405f]', name: 'Instagram' },
        { icon: 'fab fa-linkedin-in', url: '#', color: 'hover:bg-[#0077b5]', name: 'LinkedIn' },
        { icon: 'fab fa-youtube', url: '#', color: 'hover:bg-[#ff0000]', name: 'YouTube' },
    ]

    const quickLinks = [
        { name: 'Home', path: '/', icon: 'fas fa-home' },
        { name: 'About Us', path: '/about', icon: 'fas fa-info-circle' },
        { name: 'Placements', path: '/placements', icon: 'fas fa-briefcase' },
        { name: 'Contact Us', path: '/contact', icon: 'fas fa-envelope' },
        { name: 'Admissions', path: '/contact', icon: 'fas fa-graduation-cap' },
    ]

    const programs = [
        { name: 'MBA', path: '/mba', desc: 'Master of Business Administration', icon: 'fas fa-chart-line' },
        { name: 'BBA', path: '/bba', desc: 'Bachelor of Business Administration', icon: 'fas fa-building' },
        { name: 'BCA', path: '/bca', desc: 'Bachelor of Computer Applications', icon: 'fas fa-laptop-code' },
        { name: 'PGDM', path: '/pgdm', desc: 'Post Graduate Diploma in Management', icon: 'fas fa-graduation-cap' },
    ]

    const contactInfo = [
        { icon: 'fas fa-map-marker-alt', text: 'Kolkata, West Bengal', detail: 'Ghola, Sodepur | Newtown | Moulali', hover: 'text-white' },
        { icon: 'fas fa-phone-alt', text: '9874672145 | 8240390821', detail: '9903460558 | 9903489558', hover: 'text-white' },
        { icon: 'fas fa-envelope', text: 'admissions@iimstkolkata.edu.in', detail: 'agpcfoundation@gmail.com', hover: 'text-white' },
        { icon: 'fas fa-globe', text: 'www.iimstkolkata.edu.in', detail: '24/7 Online Support', hover: 'text-white' },
    ]

    return (
        <footer className="relative bg-[#0F172A] text-white mt-16 overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            {/* Main Footer Content */}
            <div className="relative container mx-auto px-4 py-12 z-10">
                {/* Top Section with Newsletter - Glass Effect */}
                <div className="glass-footer-section border-b border-white/10 pb-10 mb-10 rounded-2xl p-6">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <i className="fas fa-envelope text-gray-400 text-lg"></i>
                                <h3 className="text-xl font-semibold text-white">Subscribe to Newsletter</h3>
                            </div>
                            <p className="text-gray-400 text-sm">Get latest updates about admissions, events, and placements directly in your inbox.</p>
                        </div>
                        <div>
                            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                                <div className="flex-1 relative group">
                                    <i className="fas fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-white transition-colors duration-300"></i>
                                    <input
                                        type="email"
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:bg-gray-800/80 transition-all duration-300"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="group px-6 py-3 bg-white text-gray-900 rounded-xl font-medium hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-2 hover:shadow-lg hover:scale-105 transform"
                                >
                                    <span>Subscribe</span>
                                    <i className="fas fa-paper-plane text-sm group-hover:translate-x-1 transition-transform duration-300"></i>
                                </button>
                            </form>
                            {subscribed && (
                                <p className="text-green-400 text-sm mt-3 animate-fadeIn flex items-center gap-1">
                                    <i className="fas fa-check-circle"></i>
                                    Thank you for subscribing!
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Columns */}
                <div className="grid md:grid-cols-4 gap-8 mb-10">
                    {/* Brand Column */}
                    <div className="group">
                        <h2 className="text-2xl text-white font-bold mb-2 group-hover:scale-105 transition-transform duration-300 origin-left">
                            IIMST<span className="text-gray-400"> Kolkata</span>
                        </h2>
                        <p className="text-gray-500 text-sm mb-3">Unit of AGPC Foundation</p>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Shaping future leaders for a global tomorrow through quality education and innovation.
                        </p>
                        <div className="flex gap-3 mt-5">
                            {socialLinks.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.url}
                                    className={`group relative w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color}`}
                                    title={social.name}
                                >
                                    <i className={`${social.icon} text-sm text-gray-400 transition-all duration-300 group-hover:text-white`}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 relative inline-block">
                            Quick Links
                            <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gray-500 rounded-full group-hover:w-full transition-all duration-300"></span>
                        </h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={link.path}
                                        className="group flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-200 text-sm"
                                    >
                                        <i className={`${link.icon} text-xs text-gray-500 group-hover:text-white transition-colors duration-200`}></i>
                                        <span className="group-hover:translate-x-1 transition-transform duration-200">{link.name}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 relative inline-block">
                            Our Programs
                            <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gray-500 rounded-full group-hover:w-full transition-all duration-300"></span>
                        </h4>
                        <ul className="space-y-3">
                            {programs.map((program, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={program.path}
                                        className="group block transition-all duration-200 hover:translate-x-1"
                                    >
                                        <div className="flex items-center gap-2">
                                            <i className={`${program.icon} text-xs text-gray-500 group-hover:text-white transition-colors duration-200`}></i>
                                            <div className="text-gray-400 group-hover:text-white transition text-sm font-medium">
                                                {program.name}
                                            </div>
                                        </div>
                                        <div className="text-gray-600 text-xs mt-0.5 ml-5">
                                            {program.desc}
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-semibold mb-4 relative inline-block">
                            Get in Touch
                            <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gray-500 rounded-full group-hover:w-full transition-all duration-300"></span>
                        </h4>
                        <div className="space-y-4">
                            {contactInfo.map((info, idx) => (
                                <div key={idx} className="flex items-start gap-3 group cursor-pointer">
                                    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center group-hover:bg-gray-700 transition-all duration-300">
                                        <i className={`${info.icon} text-gray-400 text-sm group-hover:text-white transition-colors duration-300`}></i>
                                    </div>
                                    <div>
                                        <p className="text-gray-400 text-sm group-hover:text-white transition-colors duration-300">
                                            {info.text}
                                        </p>
                                        <p className="text-gray-600 text-xs">{info.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-3">
                        <p className="text-gray-500 text-xs flex items-center gap-2">
                            <i className="fas fa-copyright text-xs"></i>
                            {new Date().getFullYear()} IIMST Kolkata. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-xs">
                            <a href="#" className="text-gray-500 hover:text-white transition-all duration-200 hover:translate-y-[-1px] inline-block">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-gray-500 hover:text-white transition-all duration-200 hover:translate-y-[-1px] inline-block">
                                Terms & Conditions
                            </a>
                            <a href="#" className="text-gray-500 hover:text-white transition-all duration-200 hover:translate-y-[-1px] inline-block">
                                Refund Policy
                            </a>
                        </div>
                    </div>
                    <p className="text-center text-gray-600 text-[10px] mt-4 flex flex-wrap justify-center gap-3">
                        <span className="inline-flex items-center gap-1 "><i className="fas fa-check-circle text-gray-500 text-[18px]"></i> AICTE Approved</span>
                        <span className="inline-flex items-center gap-1 "><i className="fas fa-check-circle text-gray-500 text-[18px]"></i> Affiliated to MAKAUT University</span>
                        <span className="inline-flex items-center gap-1 "><i className="fas fa-star text-gray-500 text-[18px]"></i> NAAC Accredited 'B+' Grade</span>
                    </p>
                </div>
            </div>

            {/* Back to Top Button - Premium */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="fixed right-6 bottom-6 w-11 h-11 rounded-full bg-gray-800 text-white flex items-center justify-center transition-all duration-300 hover:bg-gray-700 shadow-lg z-40 group"
            >
                <i className={`fas fa-arrow-up text-sm transition-all duration-300 ${isHovered ? '-translate-y-1' : ''}`}></i>
            </button>

            <style>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out forwards;
                }
                
                .glass-footer-section {
                    background: rgba(255, 255, 255, 0.03);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                }
                
                @keyframes pulse {
                    0%, 100% {
                        opacity: 0.3;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 0.5;
                        transform: scale(1.1);
                    }
                }
                .animate-pulse {
                    animation: pulse 4s ease-in-out infinite;
                }
                .delay-1000 {
                    animation-delay: 2s;
                }
            `}</style>
        </footer>
    )
}

export default Footer