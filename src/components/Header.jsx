import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Header = () => {
    const location = useLocation()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const [openDropdown, setOpenDropdown] = useState(null)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { path: '/', name: 'Home', icon: 'fas fa-home' },
        { path: '/about', name: 'About', icon: 'fas fa-info-circle' },
        {
            name: 'Programs',
            icon: 'fas fa-graduation-cap',
            dropdown: true,
            items: [
                { path: '/mba', name: 'MBA', desc: 'Master of Business Administration' },
                { path: '/bba', name: 'BBA', desc: 'Bachelor of Business Administration' },
                { path: '/bca', name: 'BCA', desc: 'Bachelor of Computer Applications' },
                { path: '/pgdm', name: 'PGDM', desc: 'Post Graduate Diploma in Management' }
            ]
        },
        { path: '/placements', name: 'Placements', icon: 'fas fa-briefcase' },
        {
            name: 'Resources',
            icon: 'fas fa-folder-open',
            dropdown: true,
            items: [
                { path: '/specializations', name: 'Specializations', desc: 'All specializations offered' },
                { path: '/alumni', name: 'Alumni', desc: 'Our successful graduates' }
            ]
        },
        { path: '/contact', name: 'Contact', icon: 'fas fa-envelope' }
    ]

    const handleDropdownToggle = (index) => {
        setOpenDropdown(openDropdown === index ? null : index)
    }

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled
            ? 'bg-[#111827] shadow-lg py-3'
            : 'bg-[#111827] py-5'
            }`}>
            <nav className="container mx-auto px-4 md:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="group">
                        <div className="text-xl md:text-2xl font-bold tracking-tight">
                            <span className="text-white">IIMST</span>
                            <span className="text-gray-400"> Kolkata</span>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-0.5 tracking-wide">
                            Unit of AGPC Foundation
                        </p>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navLinks.map((link, idx) => (
                            <div key={idx} className="relative">
                                {link.dropdown ? (
                                    <button
                                        onClick={() => handleDropdownToggle(idx)}
                                        className="flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 text-gray-300 hover:text-white hover:bg-gray-800"
                                    >
                                        <i className={`${link.icon} text-sm`}></i>
                                        <span className="text-sm font-medium">{link.name}</span>
                                        <i className={`fas fa-chevron-down text-[10px] transition-transform duration-200 ${openDropdown === idx ? 'rotate-180' : ''}`}></i>
                                    </button>
                                ) : (
                                    <Link
                                        to={link.path}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 ${location.pathname === link.path
                                            ? 'text-white bg-gray-800'
                                            : 'text-gray-300 hover:text-white hover:bg-gray-800'
                                            }`}
                                    >
                                        <i className={`${link.icon} text-sm`}></i>
                                        <span className="text-sm font-medium">{link.name}</span>
                                    </Link>
                                )}

                                {/* Dropdown Menu */}
                                {link.dropdown && openDropdown === idx && (
                                    <div className="absolute top-full left-0 mt-2 w-64 bg-[#1F2937] rounded-xl shadow-xl overflow-hidden border border-gray-700">
                                        {link.items.map((item, itemIdx) => (
                                            <Link
                                                key={itemIdx}
                                                to={item.path}
                                                onClick={() => setOpenDropdown(null)}
                                                className="block px-4 py-3 hover:bg-gray-800 transition-colors border-b border-gray-700 last:border-0"
                                            >
                                                <div className="font-medium text-white text-sm">{item.name}</div>
                                                <div className="text-xs text-gray-400 mt-0.5">{item.desc}</div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Apply Now Button */}
                        <Link to="/contact">
                            <button className="ml-4 px-5 py-2 bg-white text-gray-900 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-gray-100 hover:shadow-md">
                                Apply Now
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 rounded-lg transition-all duration-200 hover:bg-gray-800"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <div className="space-y-1.5">
                            <span className={`block w-5 h-0.5 transition-all duration-200 bg-white ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                            <span className={`block w-5 h-0.5 transition-all duration-200 bg-white ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`block w-5 h-0.5 transition-all duration-200 bg-white ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className={`lg:hidden transition-all duration-300 overflow-hidden ${isMobileMenuOpen ? 'max-h-[500px] opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                    <div className="space-y-1 pb-5">
                        {navLinks.map((link, idx) => (
                            <div key={idx}>
                                {link.dropdown ? (
                                    <>
                                        <button
                                            onClick={() => handleDropdownToggle(idx)}
                                            className="flex justify-between items-center w-full px-4 py-3 text-gray-300 hover:text-white hover:bg-gray-800 rounded-lg transition"
                                        >
                                            <div className="flex items-center gap-3">
                                                <i className={link.icon}></i>
                                                <span>{link.name}</span>
                                            </div>
                                            <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${openDropdown === idx ? 'rotate-180' : ''}`}></i>
                                        </button>
                                        {openDropdown === idx && (
                                            <div className="ml-8 space-y-1 mt-1">
                                                {link.items.map((item, itemIdx) => (
                                                    <Link
                                                        key={itemIdx}
                                                        to={item.path}
                                                        onClick={() => {
                                                            setOpenDropdown(null)
                                                            setIsMobileMenuOpen(false)
                                                        }}
                                                        className="block px-4 py-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition"
                                                    >
                                                        <div className="text-sm">{item.name}</div>
                                                        <div className="text-xs text-gray-500">{item.desc}</div>
                                                    </Link>
                                                ))}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <Link
                                        to={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition ${location.pathname === link.path
                                            ? 'bg-gray-800 text-white'
                                            : 'text-gray-300 hover:text-white hover:bg-gray-800'
                                            }`}
                                    >
                                        <i className={link.icon}></i>
                                        <span>{link.name}</span>
                                    </Link>
                                )}
                            </div>
                        ))}
                        <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                            <button className="w-full mt-4 px-6 py-3 bg-white text-gray-900 rounded-lg font-medium flex items-center justify-center gap-2">
                                Apply Now
                                <i className="fas fa-arrow-right text-sm"></i>
                            </button>
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header