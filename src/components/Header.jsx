import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'  // ← React.useState এর পরিবর্তে সরাসরি useState ইমপোর্ট করুন

const Header = () => {
    const location = useLocation()
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)  // ← এখানে পরিবর্তন

    const navLinks = [
        { path: '/', name: 'HOME' },
        { path: '/about', name: 'ABOUT' },
        { path: '/mba', name: 'MBA' },
        { path: '/bba', name: 'BBA' },
        { path: '/bca', name: 'BCA' },
        { path: '/pgdm', name: 'PGDM' },
        { path: '/placements', name: 'PLACEMENTS' },
        { path: '/specializations', name: 'SPECIALIZATIONS' },
        { path: '/alumni', name: 'ALUMNI' },
        { path: '/contact', name: 'CONTACT' }
    ]

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <nav className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-bold text-primary">
                        IIMST<span className="text-secondary"> Kolkata</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`text-gray-700 hover:text-secondary transition text-sm font-medium ${location.pathname === link.path ? 'text-secondary border-b-2 border-secondary' : ''
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-700"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <i className="fas fa-bars text-xl"></i>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`block py-2 text-gray-700 hover:text-secondary transition ${location.pathname === link.path ? 'text-secondary' : ''
                                    }`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Header