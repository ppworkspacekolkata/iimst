const Footer = () => {
    return (
        <footer className="bg-primary text-white pt-12 pb-6 mt-16">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">IIMST Kolkata</h3>
                        <p className="text-sm opacity-90">Unit of AGPC Foundation</p>
                        <p className="text-sm mt-2">AICTE Approved</p>
                        <p className="text-sm">Affiliated to MAKAUT University</p>
                        <p className="text-sm">NAAC Accredited 'B+' Grade</p>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm opacity-90">
                            <li><a href="/" className="hover:underline">Home</a></li>
                            <li><a href="/about" className="hover:underline">About Us</a></li>
                            <li><a href="/placements" className="hover:underline">Placements</a></li>
                            <li><a href="/contact" className="hover:underline">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Programs</h4>
                        <ul className="space-y-2 text-sm opacity-90">
                            <li><a href="/mba" className="hover:underline">MBA</a></li>
                            <li><a href="/bba" className="hover:underline">BBA</a></li>
                            <li><a href="/bca" className="hover:underline">BCA</a></li>
                            <li><a href="/pgdm" className="hover:underline">PGDM</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4">Contact Info</h4>
                        <p className="text-sm flex items-start gap-2 mb-2">
                            <i className="fas fa-map-marker-alt mt-1"></i>
                            <span>Kolkata, West Bengal, India</span>
                        </p>
                        <p className="text-sm flex items-center gap-2 mb-2">
                            <i className="fas fa-phone"></i>
                            <span>9874672145 | 8240390821</span>
                        </p>
                        <p className="text-sm flex items-center gap-2">
                            <i className="fas fa-envelope"></i>
                            <span>admissions@iimstkolkata.edu.in</span>
                        </p>
                    </div>
                </div>

                <div className="border-t border-white/20 pt-6 text-center text-xs opacity-75">
                    <p>&copy; 2026 IIMST Kolkata | Shaping Future Leaders for a Global Tomorrow</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer