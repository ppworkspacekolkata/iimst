import { Link } from 'react-router-dom'
import { useState } from 'react'

const Footer = () => {
    const [email, setEmail] = useState('')
    const [subscribed, setSubscribed] = useState(false)

    const handleSubscribe = (e) => {
        e.preventDefault()
        if (email) {
            setSubscribed(true)
            setTimeout(() => setSubscribed(false), 3000)
            setEmail('')
        }
    }

    const socialLinks = [
        { icon: 'fab fa-facebook-f', url: '#', color: 'hover:bg-[#1877f2]' },
        { icon: 'fab fa-twitter', url: '#', color: 'hover:bg-[#1da1f2]' },
        { icon: 'fab fa-instagram', url: '#', color: 'hover:bg-[#e4405f]' },
        { icon: 'fab fa-linkedin-in', url: '#', color: 'hover:bg-[#0077b5]' },
        { icon: 'fab fa-youtube', url: '#', color: 'hover:bg-[#ff0000]' },
    ]

    const quickLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Placements', path: '/placements' },
        { name: 'Contact Us', path: '/contact' },
        { name: 'Admissions', path: '/contact' },
        { name: 'Scholarships', path: '/contact' },
    ]

    const programs = [
        { name: 'MBA', path: '/mba', desc: 'Master of Business Administration' },
        { name: 'BBA', path: '/bba', desc: 'Bachelor of Business Administration' },
        { name: 'BCA', path: '/bca', desc: 'Bachelor of Computer Applications' },
        { name: 'PGDM', path: '/pgdm', desc: 'Post Graduate Diploma in Management' },
    ]

    const contactInfo = [
        { icon: 'fas fa-map-marker-alt', text: 'Kolkata, West Bengal, India', detail: 'Ghola, Sodepur | Newtown | Moulali' },
        { icon: 'fas fa-phone-alt', text: '9874672145 | 8240390821', detail: '9903460558 | 9903489558' },
        { icon: 'fas fa-envelope', text: 'admissions@iimstkolkata.edu.in', detail: 'agpcfoundation@gmail.com' },
        { icon: 'fas fa-globe', text: 'www.iimstkolkata.edu.in', detail: '24/7 Online Support' },
    ]

    return (
        <footer className="relative bg-gradient-to-br from-primary via-primary to-dark text-white mt-20 overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-0 left-0 w-64 h-64 bg-secondary rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse delay-1000"></div>
            </div>

            {/* Main Footer Content */}
            <div className="relative container mx-auto px-4 py-12">
                {/* Top Section with Newsletter */}
                <div className="border-b border-white/20 pb-12 mb-12">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Subscribe to Our Newsletter</h3>
                            <p className="text-white/70">Get the latest updates about admissions, events, and placements directly in your inbox.</p>
                        </div>
                        <div>
                            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                                <div className="flex-1 relative">
                                    <i className="fas fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                                    <input
                                        type="email"
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-accent transition"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="px-6 py-3 bg-gradient-to-r from-secondary to-accent rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
                                >
                                    <i className="fas fa-paper-plane"></i>
                                    Subscribe
                                </button>
                            </form>
                            {subscribed && (
                                <p className="text-green-400 text-sm mt-2 animate-fadeIn">
                                    <i className="fas fa-check-circle mr-1"></i>
                                    Thank you for subscribing!
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Columns */}
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <div>
                            <h2 className="text-2xl font-bold">
                                IIMST<span className="text-accent"> Kolkata</span>
                            </h2>
                            <p className="text-sm text-white/60 mt-1">Unit of AGPC Foundation</p>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed">
                            Shaping future leaders for a global tomorrow through quality education, innovation, and holistic development.
                        </p>
                        <div className="flex gap-3">
                            {socialLinks.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.url}
                                    className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 ${social.color} hover:scale-110 hover:shadow-lg`}
                                >
                                    <i className={social.icon}></i>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 relative inline-block">
                            Quick Links
                            <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-accent rounded-full"></span>
                        </h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={link.path}
                                        className="text-white/70 hover:text-white transition-all duration-300 flex items-center gap-2 group"
                                    >
                                        <i className="fas fa-chevron-right text-xs text-accent group-hover:translate-x-1 transition"></i>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 relative inline-block">
                            Our Programs
                            <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-accent rounded-full"></span>
                        </h4>
                        <ul className="space-y-3">
                            {programs.map((program, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={program.path}
                                        className="block group"
                                    >
                                        <div className="text-white/90 hover:text-accent transition font-medium">
                                            {program.name}
                                        </div>
                                        <div className="text-white/50 text-xs group-hover:text-white/70 transition">
                                            {program.desc}
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4 relative inline-block">
                            Contact Info
                            <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-accent rounded-full"></span>
                        </h4>
                        <div className="space-y-4">
                            {contactInfo.map((info, idx) => (
                                <div key={idx} className="flex items-start gap-3 group">
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-accent transition-all duration-300">
                                        <i className={`${info.icon} text-sm`}></i>
                                    </div>
                                    <div>
                                        <p className="text-white/80 text-sm">{info.text}</p>
                                        <p className="text-white/50 text-xs">{info.detail}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/20 pt-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-center md:text-left">
                            <p className="text-xs text-white/60">
                                &copy; {new Date().getFullYear()} IIMST Kolkata. All rights reserved.
                            </p>
                            <p className="text-xs text-white/40 mt-1">
                                AICTE Approved | Affiliated to MAKAUT University | NAAC Accredited 'B+' Grade
                            </p>
                        </div>
                        <div className="flex gap-6 text-xs text-white/50">
                            <a href="#" className="hover:text-white transition">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition">Terms & Conditions</a>
                            <a href="#" className="hover:text-white transition">Refund Policy</a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Back to Top Button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="absolute right-6 bottom-6 w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center shadow-lg hover:bg-secondary transition-all duration-300 hover:scale-110 group"
            >
                <i className="fas fa-arrow-up group-hover:-translate-y-1 transition"></i>
            </button>
        </footer>
    )
}

export default Footer