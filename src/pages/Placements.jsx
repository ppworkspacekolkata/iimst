import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Placements = () => {
    const [animateStats, setAnimateStats] = useState(false)
    const [selectedYear, setSelectedYear] = useState('2024')

    useEffect(() => {
        setAnimateStats(true)
    }, [])

    const placementStats = {
        '2024': {
            highest: { value: '13.2 LPA', specialization: 'Marketing', company: 'Amazon' },
            average: { value: '6.68 LPA', specialization: 'Overall' },
            offers: { value: '450+', companies: '100+ companies' },
            topRecruiters: ['Deloitte', 'KPMG', 'Amazon', 'ICICI Bank', 'TCS', 'Infosys', 'Accenture', 'HDFC Bank']
        },
        '2023': {
            highest: { value: '12.8 LPA', specialization: 'Finance', company: 'Deloitte' },
            average: { value: '6.2 LPA', specialization: 'Overall' },
            offers: { value: '420+', companies: '95+ companies' },
            topRecruiters: ['PwC', 'EY', 'Microsoft', 'Axis Bank', 'Wipro', 'Cognizant', 'IBM', 'Capgemini']
        }
    }

    const specializationPackages = [
        { name: 'Marketing', package: '12.32 LPA', icon: 'fas fa-chart-line', color: '#2c7da0', growth: '+25%' },
        { name: 'Finance', package: '8.92 LPA', icon: 'fas fa-chart-pie', color: '#61a5c2', growth: '+18%' },
        { name: 'HRM', package: '6.18 LPA', icon: 'fas fa-users', color: '#0B2B40', growth: '+12%' },
        { name: 'Business Analytics', package: '9.5 LPA', icon: 'fas fa-chart-simple', color: '#2c7da0', growth: '+30%' },
        { name: 'Operations', package: '7.8 LPA', icon: 'fas fa-cogs', color: '#61a5c2', growth: '+15%' },
        { name: 'International Business', package: '10.2 LPA', icon: 'fas fa-globe', color: '#0B2B40', growth: '+22%' },
    ]

    const placementSupport = [
        { icon: 'fas fa-chalkboard-user', title: 'Training & Skill Development', desc: 'Industry-specific training programs' },
        { icon: 'fas fa-file-alt', title: 'Resume Building', desc: 'Professional resume writing workshops' },
        { icon: 'fas fa-comments', title: 'Mock Interviews', desc: 'Practice interviews with experts' },
        { icon: 'fas fa-laptop-code', title: 'Technical Training', desc: 'Domain-specific technical skills' },
        { icon: 'fas fa-brain', title: 'Aptitude Preparation', desc: 'Quantitative and logical reasoning' },
        { icon: 'fas fa-handshake', title: 'Career Guidance', desc: 'Personalized career counseling' },
        { icon: 'fas fa-microphone-alt', title: 'Soft Skills Training', desc: 'Communication and presentation skills' },
        { icon: 'fas fa-briefcase', title: 'Placement Drives', desc: 'Regular campus recruitment drives' },
    ]

    const departmentStats = [
        { dept: 'MBA', students: 180, placed: 175, rate: 97.2, avgPackage: '7.2 LPA' },
        { dept: 'PGDM', students: 120, placed: 118, rate: 98.3, avgPackage: '7.5 LPA' },
        { dept: 'BCA', students: 150, placed: 141, rate: 94.0, avgPackage: '4.8 LPA' },
        { dept: 'BBA', students: 120, placed: 110, rate: 91.7, avgPackage: '4.5 LPA' },
    ]

    const topCompanies = [
        'Deloitte', 'KPMG', 'EY', 'PwC', 'Amazon', 'Microsoft', 'Google', 'TCS', 'Infosys', 'Wipro',
        'Accenture', 'IBM', 'Cognizant', 'Capgemini', 'ICICI Bank', 'HDFC Bank', 'Axis Bank', 'Flipkart',
        'TATA', 'Reliance', 'Aditya Birla', 'ITC', 'HUL', 'Nestle', 'Asian Paints', 'Airtel'
    ]

    const alumniTestimonials = [
        { name: 'Rahul Sharma', batch: 'MBA 2024', company: 'Amazon', package: '13.2 LPA', quote: 'The placement cell at IIMST is exceptional. They prepared me thoroughly for every interview.' },
        { name: 'Priya Patel', batch: 'PGDM 2024', company: 'Deloitte', package: '11.5 LPA', quote: 'Thanks to IIMST\'s industry connect, I got placed in my dream company.' },
        { name: 'Amit Kumar', batch: 'MBA 2023', company: 'ICICI Bank', package: '8.5 LPA', quote: 'The mock interviews and resume workshops were extremely helpful.' },
    ]

    const currentStats = placementStats[selectedYear]

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center">
                        <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1 mb-6">
                            <i className="fas fa-briefcase text-sm"></i>
                            <span className="text-sm">100% Placement Support | Record Breaking Placements</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp">Placement Highlights</h1>
                        <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 animate-fadeInUp animation-delay-200">
                            Record-breaking placements with top MNCs and attractive salary packages
                        </p>
                    </div>
                </div>
            </section>

            {/* Year Selector & Stats Cards */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex justify-center gap-4 mb-10">
                        <button
                            onClick={() => setSelectedYear('2024')}
                            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${selectedYear === '2024'
                                ? 'bg-secondary text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Placement 2024
                        </button>
                        <button
                            onClick={() => setSelectedYear('2023')}
                            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${selectedYear === '2023'
                                ? 'bg-secondary text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Placement 2023
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        <div className="group bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="text-4xl font-bold text-secondary mb-2">{currentStats.highest.value}</div>
                            <div className="text-gray-700 font-semibold">Highest CTC</div>
                            <div className="text-sm text-gray-500 mt-1">{currentStats.highest.specialization} Specialization</div>
                            <div className="text-xs text-secondary mt-2">Offered by {currentStats.highest.company}</div>
                        </div>
                        <div className="group bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="text-4xl font-bold text-secondary mb-2">{currentStats.average.value}</div>
                            <div className="text-gray-700 font-semibold">Average CTC</div>
                            <div className="text-sm text-gray-500 mt-1">{currentStats.average.specialization}</div>
                            <div className="text-xs text-secondary mt-2">Across All Programs</div>
                        </div>
                        <div className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <div className="text-4xl font-bold text-secondary mb-2">{currentStats.offers.value}</div>
                            <div className="text-gray-700 font-semibold">Job Offers</div>
                            <div className="text-sm text-gray-500 mt-1">{currentStats.offers.companies}</div>
                            <div className="text-xs text-secondary mt-2">Multiple Offers per Student</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specialization Wise Packages */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Program Wise</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Specialization Wise Packages</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Highest packages by specialization</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specializationPackages.map((spec, idx) => (
                            <div key={idx} className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${spec.color}15` }}>
                                            <i className={`${spec.icon} text-xl`} style={{ color: spec.color }}></i>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-primary">{spec.name}</h3>
                                            <span className="text-xs text-green-600 bg-green-100 px-2 py-0.5 rounded-full">{spec.growth}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xl font-bold text-secondary">{spec.package}</div>
                                        <div className="text-xs text-gray-400">Highest Package</div>
                                    </div>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-secondary h-2 rounded-full transition-all duration-1000"
                                        style={{ width: animateStats ? `${(parseFloat(spec.package) / 13.2) * 100}%` : '0%' }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Department Wise Stats */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Program Performance</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Department Wise Placement Stats</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Placement record across all programs</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full max-w-4xl mx-auto">
                            <thead>
                                <tr className="bg-gray-100 rounded-xl">
                                    <th className="p-4 text-left text-primary">Program</th>
                                    <th className="p-4 text-left text-primary">Students</th>
                                    <th className="p-4 text-left text-primary">Placed</th>
                                    <th className="p-4 text-left text-primary">Placement %</th>
                                    <th className="p-4 text-left text-primary">Avg Package</th>
                                </tr>
                            </thead>
                            <tbody>
                                {departmentStats.map((dept, idx) => (
                                    <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50 transition">
                                        <td className="p-4 font-semibold text-primary">{dept.dept}</td>
                                        <td className="p-4 text-gray-600">{dept.students}</td>
                                        <td className="p-4 text-gray-600">{dept.placed}</td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                                    <div className="bg-secondary h-2 rounded-full" style={{ width: `${dept.rate}%` }}></div>
                                                </div>
                                                <span className="text-sm font-semibold text-secondary">{dept.rate}%</span>
                                            </div>
                                        </td>
                                        <td className="p-4 font-semibold text-secondary">{dept.avgPackage}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Placement Support Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Student Support</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Placement Support Includes</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Comprehensive support system for career success</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {placementSupport.map((support, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className={`${support.icon} text-secondary text-xl`}></i>
                                </div>
                                <h3 className="text-base font-bold text-primary">{support.title}</h3>
                                <p className="text-gray-500 text-xs mt-2">{support.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Top Recruiters</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Leading companies that trust IIMST graduates</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {topCompanies.map((company, idx) => (
                            <span key={idx} className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-secondary hover:text-white transition-all duration-300 cursor-pointer">
                                {company}
                            </span>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <p className="text-gray-500 text-sm">
                            <i className="fas fa-plus-circle text-secondary mr-1"></i>
                            And 200+ more companies...
                        </p>
                    </div>
                </div>
            </section>

            {/* Alumni Testimonials */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Success Stories</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Placement Success Stories</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Hear from our successfully placed students</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {alumniTestimonials.map((alumni, idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">
                                <i className="fas fa-quote-left text-2xl text-secondary/30 mb-3"></i>
                                <p className="text-gray-600 text-sm italic mb-4">"{alumni.quote}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                                        <i className="fas fa-user-graduate text-secondary"></i>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-primary text-sm">{alumni.name}</h4>
                                        <p className="text-xs text-gray-500">{alumni.batch} | {alumni.company}</p>
                                        <p className="text-xs text-secondary font-semibold">{alumni.package}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Placement Process */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Placement Process</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Step-by-step placement process at IIMST</p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-2xl font-bold text-secondary">1</span>
                            </div>
                            <h3 className="font-semibold text-primary">Registration</h3>
                            <p className="text-xs text-gray-500">Student registration for placements</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-2xl font-bold text-secondary">2</span>
                            </div>
                            <h3 className="font-semibold text-primary">Pre-Placement Talks</h3>
                            <p className="text-xs text-gray-500">Company presentations & interactions</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-2xl font-bold text-secondary">3</span>
                            </div>
                            <h3 className="font-semibold text-primary">Selection Process</h3>
                            <p className="text-xs text-gray-500">Aptitude tests, GD, interviews</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                <span className="text-2xl font-bold text-secondary">4</span>
                            </div>
                            <h3 className="font-semibold text-primary">Job Offer</h3>
                            <p className="text-xs text-gray-500">Offer letter & onboarding</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-primary to-secondary">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Ready to Start Your Career Journey?</h2>
                    <p className="text-white/80 mb-6">Join IIMST and get placed in top companies</p>
                    <Link to="/contact">
                        <button className="px-8 py-3 bg-white text-primary rounded-xl font-semibold hover:shadow-xl transition-all duration-300">
                            Apply for Admission <i className="fas fa-arrow-right ml-2"></i>
                        </button>
                    </Link>
                </div>
            </section>

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
                .animation-delay-200 {
                    animation-delay: 0.2s;
                    opacity: 0;
                    animation-fill-mode: forwards;
                }
            `}</style>
        </div>
    )
}

export default Placements