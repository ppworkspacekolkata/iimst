import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Header = () => {
    const location = useLocation()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const [openDropdown, setOpenDropdown] = useState(null)

    // Scroll effect for header background
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { path: '/', name: 'HOME', icon: 'fas fa-home' },
        { path: '/about', name: 'ABOUT', icon: 'fas fa-info-circle' },
        {
            name: 'PROGRAMS',
            icon: 'fas fa-graduation-cap',
            dropdown: true,
            items: [
                { path: '/mba', name: 'MBA', desc: 'Master of Business Administration' },
                { path: '/bba', name: 'BBA', desc: 'Bachelor of Business Administration' },
                { path: '/bca', name: 'BCA', desc: 'Bachelor of Computer Applications' },
                { path: '/pgdm', name: 'PGDM', desc: 'Post Graduate Diploma in Management' }
            ]
        },
        { path: '/placements', name: 'PLACEMENTS', icon: 'fas fa-briefcase' },
        {
            name: 'RESOURCES',
            icon: 'fas fa-folder-open',
            dropdown: true,
            items: [
                { path: '/specializations', name: 'Specializations', desc: 'All specializations offered' },
                { path: '/alumni', name: 'Alumni', desc: 'Our successful graduates' }
            ]
        },
        { path: '/contact', name: 'CONTACT', icon: 'fas fa-envelope' }
    ]

    const handleDropdownToggle = (index) => {
        setOpenDropdown(openDropdown === index ? null : index)
    }

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-2'
            : 'bg-gradient-to-r from-primary/95 to-secondary/95 backdrop-blur-sm py-4'
            }`}>
            <nav className="container mx-auto px-4 md:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo with animation */}
                    <Link
                        to="/"
                        className="group relative overflow-hidden"
                    >
                        <div className="text-2xl md:text-3xl font-bold">
                            <span className={`${isScrolled ? 'text-primary' : 'text-white'} transition-colors duration-300`}>
                                IIMST
                            </span>
                            <span className={`${isScrolled ? 'text-secondary' : 'text-accent'} transition-colors duration-300`}>
                                {" "}Kolkata
                            </span>
                        </div>
                        <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-500"></div>
                        <p className={`text-xs ${isScrolled ? 'text-gray-500' : 'text-white/80'} mt-1`}>
                            Unit of AGPC Foundation
                        </p>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navLinks.map((link, idx) => (
                            <div key={idx} className="relative group">
                                {link.dropdown ? (
                                    <button
                                        onClick={() => handleDropdownToggle(idx)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${isScrolled
                                            ? 'text-gray-700 hover:text-secondary hover:bg-gray-100'
                                            : 'text-white/90 hover:text-white hover:bg-white/10'
                                            }`}
                                    >
                                        <i className={`${link.icon} text-sm`}></i>
                                        <span className="text-sm font-medium">{link.name}</span>
                                        <i className={`fas fa-chevron-down text-xs transition-transform duration-300 ${openDropdown === idx ? 'rotate-180' : ''}`}></i>
                                    </button>
                                ) : (
                                    <Link
                                        to={link.path}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 relative ${isScrolled
                                            ? 'text-gray-700 hover:text-secondary hover:bg-gray-100'
                                            : 'text-white/90 hover:text-white hover:bg-white/10'
                                            } ${location.pathname === link.path ? (isScrolled ? 'text-secondary bg-gray-100' : 'text-white bg-white/20') : ''}`}
                                    >
                                        <i className={`${link.icon} text-sm`}></i>
                                        <span className="text-sm font-medium">{link.name}</span>
                                        {location.pathname === link.path && (
                                            <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent rounded-full"></span>
                                        )}
                                    </Link>
                                )}

                                {/* Dropdown Menu */}
                                {link.dropdown && openDropdown === idx && (
                                    <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-2xl opacity-0 animate-fadeIn overflow-hidden">
                                        {link.items.map((item, itemIdx) => (
                                            <Link
                                                key={itemIdx}
                                                to={item.path}
                                                onClick={() => setOpenDropdown(null)}
                                                className="block px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                                            >
                                                <div className="font-semibold text-primary">{item.name}</div>
                                                <div className="text-xs text-gray-500 mt-0.5">{item.desc}</div>
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Apply Now Button */}
                        <Link to="/contact">
                            <button className="ml-4 px-6 py-2.5 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl overflow-hidden relative group">
                                <span className={`absolute inset-0 ${isScrolled ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-white'}`}></span>
                                <span className={`relative z-10 flex items-center gap-2 ${isScrolled ? 'text-white' : 'text-primary'}`}>
                                    <i className="fas fa-arrow-right text-sm"></i>
                                    Apply Now
                                </span>
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 rounded-lg transition-all duration-300 hover:bg-gray-100"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <div className="space-y-1.5">
                            <span className={`block w-6 h-0.5 transition-all duration-300 ${isScrolled ? 'bg-primary' : 'bg-white'} ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                            <span className={`block w-6 h-0.5 transition-all duration-300 ${isScrolled ? 'bg-primary' : 'bg-white'} ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`block w-6 h-0.5 transition-all duration-300 ${isScrolled ? 'bg-primary' : 'bg-white'} ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className={`lg:hidden transition-all duration-500 overflow-hidden ${isMobileMenuOpen ? 'max-h-[600px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                    <div className="space-y-1 pb-6">
                        {navLinks.map((link, idx) => (
                            <div key={idx}>
                                {link.dropdown ? (
                                    <>
                                        <button
                                            onClick={() => handleDropdownToggle(idx)}
                                            className="flex justify-between items-center w-full px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg transition"
                                        >
                                            <div className="flex items-center gap-3">
                                                <i className={link.icon}></i>
                                                <span>{link.name}</span>
                                            </div>
                                            <i className={`fas fa-chevron-down transition-transform duration-300 ${openDropdown === idx ? 'rotate-180' : ''}`}></i>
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
                                                        className="block px-4 py-2 text-gray-600 hover:text-secondary hover:bg-gray-50 rounded-lg transition"
                                                    >
                                                        <div>{item.name}</div>
                                                        <div className="text-xs text-gray-400">{item.desc}</div>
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
                                            ? 'bg-secondary/10 text-secondary'
                                            : 'text-gray-700 hover:bg-gray-50'
                                            }`}
                                    >
                                        <i className={link.icon}></i>
                                        <span>{link.name}</span>
                                    </Link>
                                )}
                            </div>
                        ))}
                        <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                            <button className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-semibold flex items-center justify-center gap-2">
                                <i className="fas fa-arrow-right"></i>
                                Apply Now
                            </button>
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Add this style for animations */}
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
                    animation: fadeIn 0.2s ease-out forwards;
                }
            `}</style>
        </header>
    )
}

export default Header