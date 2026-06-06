import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'

const Home = () => {
    const [counterStarted, setCounterStarted] = useState(false)
    const [activeTab, setActiveTab] = useState(0)
    const [counters, setCounters] = useState({
        recruiters: 0,
        placements: 0,
        alumni: 0,
        students: 0
    })
    const statsRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !counterStarted) {
                    setCounterStarted(true)
                    const animateCounter = (target, setter) => {
                        let start = 0
                        const increment = target / 50
                        const timer = setInterval(() => {
                            start += increment
                            if (start >= target) {
                                setter(target)
                                clearInterval(timer)
                            } else {
                                setter(Math.floor(start))
                            }
                        }, 20)
                    }
                    animateCounter(1200, (val) => setCounters(prev => ({ ...prev, recruiters: val })))
                    animateCounter(100, (val) => setCounters(prev => ({ ...prev, placements: val })))
                    animateCounter(8000, (val) => setCounters(prev => ({ ...prev, alumni: val })))
                    animateCounter(3500, (val) => setCounters(prev => ({ ...prev, students: val })))
                }
            },
            { threshold: 0.3 }
        )
        if (statsRef.current) observer.observe(statsRef.current)
        return () => observer.disconnect()
    }, [counterStarted])

    const features = [
        { icon: 'fas fa-rocket', title: 'Industry Ready Curriculum', desc: 'Programs designed with direct input from industry leaders', color: '#2c7da0' },
        { icon: 'fas fa-users', title: 'Expert Faculty', desc: 'Learn from experienced professionals and academic experts', color: '#61a5c2' },
        { icon: 'fas fa-chart-line', title: '100% Placement Track', desc: 'Strong placement record with top multinational companies', color: '#0B2B40' },
        { icon: 'fas fa-globe-asia', title: 'Global Opportunities', desc: 'International exposure and exchange programs', color: '#2c7da0' },
        { icon: 'fas fa-microchip', title: 'Smart Campus', desc: 'Tech-enabled learning with modern infrastructure', color: '#61a5c2' },
        { icon: 'fas fa-handshake', title: 'Corporate Connect', desc: 'Regular industry visits, guest lectures and workshops', color: '#0B2B40' },
    ]

    const programs = [
        { name: 'MBA', icon: 'fas fa-chart-line', path: '/mba', desc: 'Master of Business Administration', duration: '2 Years', fee: 'Affordable', placements: '98%' },
        { name: 'BBA', icon: 'fas fa-building', path: '/bba', desc: 'Bachelor of Business Administration', duration: '3 Years', fee: 'Affordable', placements: '92%' },
        { name: 'BCA', icon: 'fas fa-laptop-code', path: '/bca', desc: 'Bachelor of Computer Applications', duration: '3 Years', fee: 'Affordable', placements: '94%' },
        { name: 'PGDM', icon: 'fas fa-graduation-cap', path: '/pgdm', desc: 'Post Graduate Diploma in Management', duration: '2 Years', fee: 'Affordable', placements: '96%' }
    ]

    const testimonials = [
        { name: 'Dr. Sarah Johnson', role: 'Academic Director', text: 'IIMST has transformed the educational landscape with its innovative approach to learning and development.', image: 'https://randomuser.me/api/portraits/women/68.jpg' },
        { name: 'Prof. Michael Chen', role: 'Corporate Partner', text: 'The quality of graduates from IIMST is exceptional. They are well-prepared for industry challenges.', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
    ]

    const campusHighlights = [
        { icon: 'fas fa-wifi', title: 'High-Speed WiFi', desc: 'Campus-wide connectivity' },
        { icon: 'fas fa-book', title: 'Digital Library', desc: '50,000+ online resources' },
        { icon: 'fas fa-dumbbell', title: 'Sports Complex', desc: 'Indoor & outdoor facilities' },
        { icon: 'fas fa-bus', title: 'Transport Facility', desc: 'City-wide bus service' },
    ]

    return (
        <div className="bg-white">
            {/* Hero Section - Modern Split Layout */}
            <section className="relative min-h-screen flex items-center overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50/30"></div>
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent"></div>

                <div className="container mx-auto px-4 py-20 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        {/* Left Content */}
                        <div className="flex-1">
                            <div className="inline-flex items-center gap-3 bg-primary/10 px-4 py-2 rounded-full mb-6">
                                <span className="w-2 h-2 bg-secondary rounded-full animate-ping"></span>
                                <span className="text-secondary text-sm font-semibold">#1 Ranked Institute in Eastern India</span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold leading-tight mb-6">
                                <span className="text-primary">Shape Your</span>
                                <br />
                                <span className="bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent">Global Future</span>
                                <br />
                                <span className="text-primary">With IIMST</span>
                            </h1>

                            <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                                Join the premier institute that nurtures talent, inspires innovation, and creates industry-ready professionals for the global marketplace.
                            </p>

                            <div className="flex flex-wrap gap-4 mb-10">
                                <Link to="/contact">
                                    <button className="group px-8 py-3.5 bg-secondary text-white rounded-xl font-semibold hover:bg-primary transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2">
                                        Apply Now
                                        <i className="fas fa-arrow-right group-hover:translate-x-1 transition"></i>
                                    </button>
                                </Link>
                                <Link to="/about">
                                    <button className="px-8 py-3.5 border-2 border-secondary text-secondary rounded-xl font-semibold hover:bg-secondary hover:text-white transition-all duration-300">
                                        Explore Programs
                                    </button>
                                </Link>
                            </div>

                            {/* Accreditation Badges */}
                            <div className="flex flex-wrap gap-6 pt-6 border-t border-gray-200">
                                <div className="flex items-center gap-2">
                                    <i className="fas fa-check-circle text-secondary"></i>
                                    <span className="text-sm text-gray-600">AICTE Approved</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <i className="fas fa-check-circle text-secondary"></i>
                                    <span className="text-sm text-gray-600">MAKAUT Affiliated</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <i className="fas fa-star text-secondary"></i>
                                    <span className="text-sm text-gray-600">NAAC 'B+' Grade</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Image Box with Effects */}
                        <div className="flex-1 relative">
                            {/* Main Image Box */}
                            <div className="relative bg-gradient-to-br from-secondary to-primary rounded-3xl overflow-hidden shadow-2xl">
                                <div className="absolute inset-0 bg-black/20 z-10"></div>
                                <img
                                    src="https://placehold.co/600x500/2c7da0/white?text=IIMST+Campus+View"
                                    alt="IIMST Campus"
                                    className="w-full h-auto object-cover"
                                />

                                {/* Overlay Stats Card */}
                                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 z-20 shadow-lg">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <div className="text-2xl font-bold text-primary">5000+</div>
                                            <div className="text-xs text-gray-500">Active Students</div>
                                        </div>
                                        <div className="w-px h-10 bg-gray-200"></div>
                                        <div>
                                            <div className="text-2xl font-bold text-primary">98%</div>
                                            <div className="text-xs text-gray-500">Placement Rate</div>
                                        </div>
                                        <div className="w-px h-10 bg-gray-200"></div>
                                        <div>
                                            <div className="text-2xl font-bold text-primary">1200+</div>
                                            <div className="text-xs text-gray-500">Recruiters</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Element 1 */}
                            <div className="absolute -top-6 -left-6 bg-white rounded-2xl shadow-xl p-4 animate-float">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                                        <i className="fas fa-trophy text-secondary text-xl"></i>
                                    </div>
                                    <div>
                                        <div className="text-lg font-bold text-primary">Top Ranked</div>
                                        <div className="text-xs text-gray-500">Among Top 10 in India</div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Element 2 */}
                            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 animate-float-delayed">
                                <div className="flex items-center gap-3">
                                    <div className="flex gap-0.5">
                                        <i className="fas fa-star text-yellow-400 text-sm"></i>
                                        <i className="fas fa-star text-yellow-400 text-sm"></i>
                                        <i className="fas fa-star text-yellow-400 text-sm"></i>
                                        <i className="fas fa-star text-yellow-400 text-sm"></i>
                                        <i className="fas fa-star text-yellow-400 text-sm"></i>
                                    </div>
                                    <div>
                                        <div className="text-lg font-bold text-primary">4.9/5</div>
                                        <div className="text-xs text-gray-500">Student Satisfaction</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Marquee Stats Section */}
            <section ref={statsRef} className="py-12 bg-primary">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white">{counters.recruiters}+</div>
                            <div className="text-white/70 text-sm mt-1">Recruiters</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white">{counters.placements}%</div>
                            <div className="text-white/70 text-sm mt-1">Placement Rate</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white">{counters.alumni}+</div>
                            <div className="text-white/70 text-sm mt-1">Alumni Network</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl md:text-4xl font-bold text-white">{counters.students}+</div>
                            <div className="text-white/70 text-sm mt-1">Current Students</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section with Modern Cards */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">What Makes IIMST <span className="text-secondary">Different?</span></h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Discover the unique advantages that set us apart</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((feature, idx) => (
                            <div key={idx} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: `${feature.color}15` }}>
                                    <i className={`${feature.icon} text-2xl`} style={{ color: feature.color }}></i>
                                </div>
                                <h3 className="text-xl font-bold text-primary mb-2">{feature.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Programs Section with Modern Cards */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Academic Excellence</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Our Flagship Programs</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Choose from our industry-aligned programs designed for success</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {programs.map((program, idx) => (
                            <Link key={idx} to={program.path}>
                                <div className="group relative bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">
                                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-bl-3xl"></div>
                                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${program.color === '#2c7da0' ? '#2c7da0' : program.color === '#61a5c2' ? '#61a5c2' : '#0B2B40'}10` }}>
                                        <i className={`${program.icon} text-2xl`} style={{ color: program.color === '#2c7da0' ? '#2c7da0' : program.color === '#61a5c2' ? '#61a5c2' : '#0B2B40' }}></i>
                                    </div>
                                    <h3 className="text-2xl font-bold text-primary mb-1">{program.name}</h3>
                                    <p className="text-gray-500 text-sm mb-3">{program.desc}</p>
                                    <div className="flex justify-between items-center text-xs text-gray-400 mb-4">
                                        <span><i className="far fa-clock mr-1"></i>{program.duration}</span>
                                        <span><i className="fas fa-chart-line mr-1"></i>Placement: {program.placements}</span>
                                    </div>
                                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300">
                                        <span className="text-secondary text-sm font-semibold">Explore Program <i className="fas fa-arrow-right ml-1"></i></span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Placement Highlights Section with Modern Design */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Career Success</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">Outstanding Placement Records</h2>
                            <p className="text-gray-600 mb-6">Our students consistently achieve remarkable career outcomes with leading organizations.</p>

                            <div className="space-y-6">
                                <div className="bg-white rounded-xl p-5 shadow-sm">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-semibold text-primary">Highest CTC</span>
                                        <span className="text-2xl font-bold text-secondary">₹13 LPA</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-secondary h-2 rounded-full w-full"></div>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">Marketing Specialization</p>
                                </div>

                                <div className="bg-white rounded-xl p-5 shadow-sm">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-semibold text-primary">Average CTC</span>
                                        <span className="text-2xl font-bold text-secondary">₹6.68 LPA</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-secondary h-2 rounded-full w-3/4"></div>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">Across All Specializations</p>
                                </div>

                                <div className="bg-white rounded-xl p-5 shadow-sm">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-semibold text-primary">Top Recruiters</span>
                                        <span className="text-2xl font-bold text-secondary">1000+</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-secondary h-2 rounded-full w-full"></div>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2">National & International Companies</p>
                                </div>
                            </div>

                            <Link to="/placements">
                                <button className="mt-8 px-6 py-3 bg-secondary text-white rounded-xl font-semibold hover:bg-primary transition-all duration-300">
                                    View Placement Details <i className="fas fa-arrow-right ml-2"></i>
                                </button>
                            </Link>
                        </div>

                        <div className="flex-1">
                            <div className="bg-gradient-to-br from-secondary to-primary rounded-3xl p-8 text-white">
                                <div className="text-center mb-6">
                                    <i className="fas fa-building text-4xl mb-3 opacity-80"></i>
                                    <h3 className="text-2xl font-bold">Top Recruiting Partners</h3>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    {['TATA Consultancy', 'Infosys', 'Wipro', 'Accenture', 'Deloitte', 'ICICI Bank', 'HDFC Bank', 'Amazon', 'IBM', 'Cognizant', 'Capgemini', 'KPMG'].map((company, idx) => (
                                        <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-lg px-3 py-2 text-center text-sm font-medium">
                                            {company}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Campus Highlights Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Infrastructure</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">World-Class Campus Facilities</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Experience learning in a state-of-the-art environment</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {campusHighlights.map((highlight, idx) => (
                            <div key={idx} className="text-center p-6 bg-gray-50 rounded-2xl hover:shadow-lg transition-all duration-300">
                                <div className="w-16 h-16 mx-auto bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
                                    <i className={`${highlight.icon} text-2xl text-secondary`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-primary mb-1">{highlight.title}</h3>
                                <p className="text-gray-500 text-sm">{highlight.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Testimonials</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">What People Say About Us</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {testimonials.map((testimonial, idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all duration-300">
                                <i className="fas fa-quote-left text-3xl text-secondary/30 mb-4"></i>
                                <p className="text-gray-600 italic mb-6">{testimonial.text}</p>
                                <div className="flex items-center gap-4">
                                    <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                                    <div>
                                        <div className="font-bold text-primary">{testimonial.name}</div>
                                        <div className="text-sm text-gray-500">{testimonial.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="py-20 bg-gradient-to-r from-primary to-secondary">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Begin Your Journey Today</h2>
                    <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                        Take the first step towards a rewarding career. Admissions open for 2026-27 academic year.
                    </p>
                    <div className="flex flex-wrap gap-4 justify-center">
                        <Link to="/contact">
                            <button className="px-8 py-3 bg-white text-primary rounded-xl font-bold hover:shadow-xl transition-all duration-300 flex items-center gap-2">
                                Apply for Admission <i className="fas fa-arrow-right"></i>
                            </button>
                        </Link>
                        <Link to="/contact">
                            <button className="px-8 py-3 border-2 border-white text-white rounded-xl font-bold hover:bg-white hover:text-primary transition-all duration-300">
                                Request Brochure
                            </button>
                        </Link>
                    </div>
                </div>
            </section>

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                }
                @keyframes float-delayed {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                }
                .animate-float {
                    animation: float 4s ease-in-out infinite;
                }
                .animate-float-delayed {
                    animation: float-delayed 4s ease-in-out infinite 2s;
                }
                @keyframes ping {
                    75%, 100% { transform: scale(2); opacity: 0; }
                }
                .animate-ping {
                    animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
                }
            `}</style>
        </div>
    )
}

export default Home