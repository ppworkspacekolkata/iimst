import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Header = () => {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [openDropdown, setOpenDropdown] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { path: '/', name: 'Home' },
        { path: '/about', name: 'About' },
        {
            name: 'Programs',
            dropdown: true,
            items: [
                { path: '/mba', name: 'MBA', desc: 'Master of Business Administration' },
                { path: '/bba', name: 'BBA', desc: 'Bachelor of Business Administration' },
                { path: '/bca', name: 'BCA', desc: 'Bachelor of Computer Applications' },
                { path: '/pgdm', name: 'PGDM', desc: 'Post Graduate Diploma in Management' }
            ]
        },
        { path: '/placements', name: 'Placements' },
        { path: '/fees-structure', name: 'Fees Structure' },
        {
            name: 'Resources',
            dropdown: true,
            items: [
                { path: '/specializations', name: 'Specializations', desc: 'All specializations offered' },
                { path: '/alumni', name: 'Alumni', desc: 'Our successful graduates' }
            ]
        },
        { path: '/contact', name: 'Contact' }
    ];

    const handleDropdownToggle = (index) => {
        setOpenDropdown(openDropdown === index ? null : index);
    };

    return (
        <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2'
            : 'bg-white py-3'
            }`}>
            <nav className="container mx-auto px-4 md:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo Section with Image */}
                    <Link to="/" className="group relative z-10 flex items-center gap-3">
                        {/* Logo Image */}
                        <img
                            src="/logo.png"
                            alt="IIMST Logo"
                            className="h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                            onError={(e) => {
                                e.target.style.display = 'none';
                                e.target.nextSibling.style.display = 'flex';
                            }}
                        />
                        {/* Fallback Text Logo (if image fails to load) */}
                        <div className="hidden flex-col items-start">
                            <div className="text-xl md:text-2xl font-bold tracking-tight">
                                <span className="text-amber-700">IIMST</span>
                                <span className="text-gray-600"> Kolkata</span>
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                                <div className="w-6 h-px bg-amber-400"></div>
                                <p className="text-[10px] text-gray-500 tracking-wide uppercase">
                                    Unit of AGPC Foundation
                                </p>
                                <div className="w-6 h-px bg-amber-400"></div>
                            </div>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-1">
                        {navLinks.map((link, idx) => (
                            <div key={idx} className="relative">
                                {link.dropdown ? (
                                    <button
                                        onClick={() => handleDropdownToggle(idx)}
                                        className={`px-4 py-2.5 text-sm font-medium transition-all duration-300 rounded-lg flex items-center gap-1 ${openDropdown === idx
                                            ? 'text-amber-600 bg-amber-50'
                                            : 'text-gray-600 hover:text-amber-600 hover:bg-amber-50/50'
                                            }`}
                                    >
                                        {link.name}
                                        <svg className={`w-3 h-3 transition-transform duration-300 ${openDropdown === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                ) : (
                                    <Link
                                        to={link.path}
                                        className={`px-4 py-2.5 text-sm font-medium transition-all duration-300 rounded-lg relative ${location.pathname === link.path
                                            ? 'text-amber-600 bg-amber-50'
                                            : 'text-gray-600 hover:text-amber-600 hover:bg-amber-50/50'
                                            }`}
                                    >
                                        {link.name}
                                        {location.pathname === link.path && (
                                            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-amber-500 rounded-full"></span>
                                        )}
                                    </Link>
                                )}

                                {/* Dropdown Menu */}
                                {link.dropdown && openDropdown === idx && (
                                    <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden animate-fadeInDown z-50">
                                        <div className="py-2">
                                            {link.items.map((item, itemIdx) => (
                                                <Link
                                                    key={itemIdx}
                                                    to={item.path}
                                                    onClick={() => setOpenDropdown(null)}
                                                    className="block px-5 py-3 hover:bg-amber-50 transition-all duration-200 border-b border-gray-50 last:border-0 group"
                                                >
                                                    <div className="font-semibold text-gray-800 text-sm group-hover:text-amber-600 group-hover:translate-x-1 transition-all duration-200">
                                                        {item.name}
                                                    </div>
                                                    <div className="text-xs text-gray-400 mt-0.5 group-hover:text-gray-500">
                                                        {item.desc}
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Apply Now Button */}
                        <Link to="/contact">
                            <button className="ml-4 px-6 py-2.5 bg-amber-600 text-white rounded-lg text-sm font-semibold transition-all duration-300 hover:bg-amber-700 hover:shadow-lg transform hover:-translate-y-0.5">
                                Apply Now
                                <svg className="inline-block ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7-7" />
                                </svg>
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2 rounded-lg transition-all duration-200 hover:bg-amber-50"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <div className="space-y-1.5">
                            <span className={`block w-6 h-0.5 transition-all duration-300 bg-gray-600 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                            <span className={`block w-6 h-0.5 transition-all duration-300 bg-gray-600 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`block w-6 h-0.5 transition-all duration-300 bg-gray-600 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className={`lg:hidden transition-all duration-500 overflow-hidden ${isMobileMenuOpen ? 'max-h-[700px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                    <div className="space-y-1 pb-5 bg-white rounded-xl shadow-lg border border-gray-100 p-4">
                        {navLinks.map((link, idx) => (
                            <div key={idx}>
                                {link.dropdown ? (
                                    <>
                                        <button
                                            onClick={() => handleDropdownToggle(idx)}
                                            className="flex justify-between items-center w-full px-4 py-3 text-gray-600 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all duration-200"
                                        >
                                            <span className="text-sm font-medium">{link.name}</span>
                                            <svg className={`w-3 h-3 transition-transform duration-300 ${openDropdown === idx ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        {openDropdown === idx && (
                                            <div className="ml-4 space-y-1 mt-1 animate-fadeIn">
                                                {link.items.map((item, itemIdx) => (
                                                    <Link
                                                        key={itemIdx}
                                                        to={item.path}
                                                        onClick={() => {
                                                            setOpenDropdown(null);
                                                            setIsMobileMenuOpen(false);
                                                        }}
                                                        className="block px-4 py-2 text-gray-500 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all duration-200"
                                                    >
                                                        <div className="text-sm font-medium">{item.name}</div>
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
                                        className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${location.pathname === link.path
                                            ? 'bg-amber-50 text-amber-600'
                                            : 'text-gray-600 hover:text-amber-600 hover:bg-amber-50'
                                            }`}
                                    >
                                        {link.name}
                                    </Link>
                                )}
                            </div>
                        ))}
                        <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                            <button className="w-full mt-4 px-6 py-3 bg-amber-600 text-white rounded-lg font-semibold transition-all duration-300 hover:bg-amber-700">
                                Apply Now
                            </button>
                        </Link>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;