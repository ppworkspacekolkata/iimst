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
    ]

    const programs = [
        { name: 'MBA', path: '/mba', desc: 'Master of Business Administration' },
        { name: 'BBA', path: '/bba', desc: 'Bachelor of Business Administration' },
        { name: 'BCA', path: '/bca', desc: 'Bachelor of Computer Applications' },
        { name: 'PGDM', path: '/pgdm', desc: 'Post Graduate Diploma in Management' },
    ]

    const contactInfo = [
        { icon: 'fas fa-map-marker-alt', text: 'Kolkata, West Bengal', detail: 'Ghola, Sodepur | Newtown | Moulali' },
        { icon: 'fas fa-phone-alt', text: '9874672145 | 8240390821', detail: '9903460558 | 9903489558' },
        { icon: 'fas fa-envelope', text: 'admissions@iimstkolkata.edu.in', detail: 'agpcfoundation@gmail.com' },
        { icon: 'fas fa-globe', text: 'www.iimstkolkata.edu.in', detail: '24/7 Online Support' },
    ]

    return (
        <footer className="bg-[#0F172A] text-white mt-16">
            {/* Main Footer Content */}
            <div className="container mx-auto px-4 py-12">
                {/* Top Section with Newsletter */}
                <div className="border-b border-gray-800 pb-10 mb-10">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h3 className="text-xl font-semibold mb-2">Subscribe to Newsletter</h3>
                            <p className="text-gray-400 text-sm">Get latest updates about admissions, events, and placements.</p>
                        </div>
                        <div>
                            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                                <div className="flex-1 relative">
                                    <i className="fas fa-envelope absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-gray-600 transition"
                                        required
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="px-5 py-2.5 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-2"
                                >
                                    <i className="fas fa-paper-plane text-sm"></i>
                                    Subscribe
                                </button>
                            </form>
                            {subscribed && (
                                <p className="text-green-400 text-sm mt-2">
                                    <i className="fas fa-check-circle mr-1"></i>
                                    Thank you for subscribing!
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Columns */}
                <div className="grid md:grid-cols-4 gap-8 mb-10">
                    {/* Brand Column */}
                    <div>
                        <h2 className="text-xl font-bold mb-2">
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
                                    className={`w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center transition-all duration-300 hover:scale-110 ${social.color.replace('hover:bg', 'hover:bg-opacity-100 hover:bg')}`}
                                >
                                    <i className={`${social.icon} text-sm text-gray-400 hover:text-white`}></i>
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
                                        className="text-gray-400 hover:text-white transition-all duration-200 flex items-center gap-2 text-sm"
                                    >
                                        <i className="fas fa-chevron-right text-[10px] text-gray-500"></i>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Programs</h4>
                        <ul className="space-y-2">
                            {programs.map((program, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={program.path}
                                        className="block group"
                                    >
                                        <div className="text-gray-400 hover:text-white transition text-sm">
                                            {program.name}
                                        </div>
                                        <div className="text-gray-600 text-xs">
                                            {program.desc}
                                        </div>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">Contact</h4>
                        <div className="space-y-3">
                            {contactInfo.map((info, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <i className={`${info.icon} text-gray-500 text-sm mt-0.5`}></i>
                                    <div>
                                        <p className="text-gray-400 text-sm">{info.text}</p>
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
                        <p className="text-gray-500 text-xs">
                            &copy; {new Date().getFullYear()} IIMST Kolkata. All rights reserved.
                        </p>
                        <div className="flex gap-5 text-xs text-gray-500">
                            <a href="#" className="hover:text-white transition">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition">Terms & Conditions</a>
                            <a href="#" className="hover:text-white transition">Refund Policy</a>
                        </div>
                    </div>
                    <p className="text-center text-gray-600 text-[10px] mt-3">
                        AICTE Approved | Affiliated to MAKAUT University | NAAC Accredited 'B+' Grade
                    </p>
                </div>
            </div>

            {/* Back to Top Button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="fixed right-6 bottom-6 w-10 h-10 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:scale-110 shadow-lg z-40"
            >
                <i className="fas fa-arrow-up text-sm"></i>
            </button>
        </footer>
    )
}

export default Footer