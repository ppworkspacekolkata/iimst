import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Alumni = () => {
    const [activeFilter, setActiveFilter] = useState('all')
    const [animateCards, setAnimateCards] = useState(false)

    useEffect(() => {
        setAnimateCards(true)
    }, [])

    const topRecruiters = [
        { name: 'TATA Consultancy Services', category: 'IT', logo: 'fas fa-building', color: '#003366' },
        { name: 'Infosys', category: 'IT', logo: 'fas fa-building', color: '#0077b5' },
        { name: 'Wipro', category: 'IT', logo: 'fas fa-building', color: '#3D8C40' },
        { name: 'Accenture', category: 'Consulting', logo: 'fas fa-chart-line', color: '#A10022' },
        { name: 'Deloitte', category: 'Consulting', logo: 'fas fa-chart-line', color: '#003366' },
        { name: 'ICICI Bank', category: 'Banking', logo: 'fas fa-university', color: '#004C8C' },
        { name: 'HDFC Bank', category: 'Banking', logo: 'fas fa-university', color: '#004C8C' },
        { name: 'AXIS Bank', category: 'Banking', logo: 'fas fa-university', color: '#800000' },
        { name: 'KPMG', category: 'Consulting', logo: 'fas fa-chart-line', color: '#003366' },
        { name: 'Amazon', category: 'E-commerce', logo: 'fas fa-shopping-cart', color: '#FF9900' },
        { name: 'IBM', category: 'IT', logo: 'fas fa-building', color: '#006699' },
        { name: 'Cognizant', category: 'IT', logo: 'fas fa-building', color: '#003399' },
        { name: 'Capgemini', category: 'IT', logo: 'fas fa-building', color: '#003366' },
        { name: 'Asian Paints', category: 'Manufacturing', logo: 'fas fa-industry', color: '#E32636' },
        { name: 'Airtel', category: 'Telecom', logo: 'fas fa-tower-cell', color: '#FF6600' },
        { name: 'IndiGo', category: 'Aviation', logo: 'fas fa-plane', color: '#0066CC' },
        { name: 'Microsoft', category: 'IT', logo: 'fas fa-building', color: '#F25022' },
        { name: 'Google', category: 'IT', logo: 'fas fa-building', color: '#4285F4' },
        { name: 'PwC', category: 'Consulting', logo: 'fas fa-chart-line', color: '#E32636' },
        { name: 'EY', category: 'Consulting', logo: 'fas fa-chart-line', color: '#FFD700' },
    ]

    const categories = ['all', 'IT', 'Consulting', 'Banking', 'E-commerce', 'Manufacturing', 'Telecom', 'Aviation']

    const filteredRecruiters = activeFilter === 'all'
        ? topRecruiters
        : topRecruiters.filter(r => r.category === activeFilter)

    const alumniStories = [
        {
            name: 'Rahul Sharma',
            batch: 'MBA 2022',
            company: 'Amazon',
            role: 'Senior Product Manager',
            package: '18 LPA',
            story: 'IIMST gave me the perfect platform to launch my career. The practical learning approach and industry exposure helped me crack Amazon placement.',
            image: 'https://randomuser.me/api/portraits/men/32.jpg'
        },
        {
            name: 'Priya Patel',
            batch: 'BCA 2023',
            company: 'TCS',
            role: 'Software Engineer',
            package: '8.5 LPA',
            story: 'The coding labs and expert faculty at IIMST prepared me for real-world challenges. I got placed at TCS through campus placement.',
            image: 'https://randomuser.me/api/portraits/women/44.jpg'
        },
        {
            name: 'Amit Kumar',
            batch: 'BBA 2022',
            company: 'ICICI Bank',
            role: 'Management Trainee',
            package: '7.2 LPA',
            story: 'The soft skills training and corporate exposure at IIMST were exceptional. I secured a position at ICICI Bank right after graduation.',
            image: 'https://randomuser.me/api/portraits/men/67.jpg'
        },
        {
            name: 'Sneha Roy',
            batch: 'MBA 2023',
            company: 'Deloitte',
            role: 'Business Analyst',
            package: '12 LPA',
            story: 'My journey at IIMST was transformative. The case studies and live projects gave me practical insights that helped me excel at Deloitte.',
            image: 'https://randomuser.me/api/portraits/women/68.jpg'
        },
    ]

    const stats = [
        { value: '5000+', label: 'Alumni Network', icon: 'fas fa-users' },
        { value: '98%', label: 'Placement Rate', icon: 'fas fa-chart-line' },
        { value: '1000+', label: 'Recruiters', icon: 'fas fa-building' },
        { value: '25+', label: 'Countries', icon: 'fas fa-globe' },
    ]

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-10 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="flex justify-center mb-6">
                        <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                            <i className="fas fa-user-graduate text-5xl"></i>
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp">Our Alumni</h1>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 animate-fadeInUp animation-delay-200">
                        Our Alumni. Our Pride. Shaping the world with excellence.
                    </p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <i className={`${stat.icon} text-secondary text-xl`}></i>
                                </div>
                                <div className="text-2xl md:text-3xl font-bold text-primary">{stat.value}</div>
                                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Alumni Success Stories */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Success Stories</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Alumni Success Stories</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Inspiring journeys of our distinguished graduates</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {alumniStories.map((alumni, idx) => (
                            <div key={idx} className={`bg-gray-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${animateCards ? 'animate-fadeIn' : ''}`} style={{ animationDelay: `${idx * 0.1}s` }}>
                                <div className="flex items-start gap-4">
                                    <img src={alumni.image} alt={alumni.name} className="w-16 h-16 rounded-full object-cover border-2 border-secondary" />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-lg font-bold text-primary">{alumni.name}</h3>
                                                <p className="text-sm text-gray-500">{alumni.batch}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-xs text-gray-400">Package</div>
                                                <div className="text-lg font-bold text-secondary">{alumni.package}</div>
                                            </div>
                                        </div>
                                        <div className="mt-2">
                                            <span className="inline-flex items-center gap-1 text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full">
                                                <i className="fas fa-building text-xs"></i>
                                                {alumni.company}
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded-full ml-2">
                                                <i className="fas fa-briefcase text-xs"></i>
                                                {alumni.role}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-sm mt-3 italic">"{alumni.story}"</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters Section with Filter */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Our Partners</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Top Recruiters</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Our alumni are placed in leading organizations across India and globally</p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveFilter(category)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === category
                                    ? 'bg-secondary text-white shadow-lg'
                                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                                    }`}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Recruiters Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredRecruiters.map((recruiter, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-xl p-4 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                                style={{ animationDelay: `${idx * 0.02}s` }}
                            >
                                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition">
                                    <i className={`${recruiter.logo} text-secondary`}></i>
                                </div>
                                <h3 className="font-semibold text-primary text-sm">{recruiter.name}</h3>
                                <span className="text-xs text-gray-400">{recruiter.category}</span>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <p className="text-gray-500 text-sm">
                            <i className="fas fa-plus-circle text-secondary mr-1"></i>
                            And 200+ more companies...
                        </p>
                    </div>
                </div>
            </section>

            {/* Alumni Testimonials Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <i className="fas fa-quote-right text-3xl text-secondary/30 mb-3"></i>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">What Our Alumni Say</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Real experiences from our proud graduates</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
                            <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="Alumni" className="w-16 h-16 rounded-full mx-auto mb-4 border-2 border-secondary" />
                            <p className="text-gray-600 text-sm italic">"The faculty at IIMST is incredibly supportive. They helped me find my passion and guided me throughout."</p>
                            <h4 className="font-bold text-primary mt-3">Vikram Singh</h4>
                            <p className="text-xs text-gray-400">MBA 2021 | Google</p>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
                            <img src="https://randomuser.me/api/portraits/women/33.jpg" alt="Alumni" className="w-16 h-16 rounded-full mx-auto mb-4 border-2 border-secondary" />
                            <p className="text-gray-600 text-sm italic">"Best decision I ever made. The placement support and industry exposure are unmatched."</p>
                            <h4 className="font-bold text-primary mt-3">Neha Gupta</h4>
                            <p className="text-xs text-gray-400">BCA 2022 | Microsoft</p>
                        </div>
                        <div className="bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
                            <img src="https://randomuser.me/api/portraits/men/52.jpg" alt="Alumni" className="w-16 h-16 rounded-full mx-auto mb-4 border-2 border-secondary" />
                            <p className="text-gray-600 text-sm italic">"The infrastructure, faculty, and opportunities at IIMST are world-class. Proud to be an alumnus."</p>
                            <h4 className="font-bold text-primary mt-3">Rohit Mehta</h4>
                            <p className="text-xs text-gray-400">BBA 2022 | Deloitte</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Alumni Association Section */}
            <section className="py-20 bg-gradient-to-r from-primary to-secondary">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-white">
                            <h2 className="text-2xl md:text-3xl font-bold mb-2">Join Our Alumni Association</h2>
                            <p className="text-white/80">Connect with 5000+ alumni across the globe</p>
                        </div>
                        <div className="flex gap-4">
                            <button className="px-6 py-2.5 bg-white text-primary rounded-lg font-semibold hover:shadow-xl transition-all duration-300">
                                <i className="fab fa-linkedin mr-2"></i>Connect on LinkedIn
                            </button>
                            <button className="px-6 py-2.5 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-300">
                                Alumni Portal
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">Want to Join Our Success Story?</h2>
                    <p className="text-gray-600 mb-6">Take the first step towards a bright future</p>
                    <Link to="/contact">
                        <button className="px-8 py-3 bg-secondary text-white rounded-xl font-semibold hover:bg-primary transition-all duration-300">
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
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
                .animate-fadeIn {
                    animation: fadeIn 0.5s ease-out forwards;
                    opacity: 0;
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

export default Alumni