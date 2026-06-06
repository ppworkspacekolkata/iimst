import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const Specializations = () => {
    const [selectedSpec, setSelectedSpec] = useState(null)
    const [activeTab, setActiveTab] = useState('mba')

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fadeIn')
                }
            })
        }, { threshold: 0.1 })

        document.querySelectorAll('.spec-card').forEach(card => observer.observe(card))
        return () => observer.disconnect()
    }, [])

    const mbaSpecs = [
        {
            name: 'Marketing Management',
            icon: 'fa-chart-line',
            color: '#2c7da0',
            desc: 'Learn marketing strategies, consumer behavior and brand management to lead in a competitive market.',
            career: ['Brand Manager', 'Marketing Head', 'Digital Marketing Director', 'Product Manager'],
            avgPackage: '8-15 LPA',
            demand: 'Very High'
        },
        {
            name: 'Financial Management',
            icon: 'fa-chart-pie',
            color: '#61a5c2',
            desc: 'Gain expertise in finance, investment, banking and financial planning for strategic decision-making.',
            career: ['Financial Analyst', 'Investment Banker', 'CFO', 'Portfolio Manager'],
            avgPackage: '9-18 LPA',
            demand: 'Very High'
        },
        {
            name: 'Human Resource Management',
            icon: 'fa-users',
            color: '#0B2B40',
            desc: 'Build skills in talent management, organizational behavior and leadership to manage people effectively.',
            career: ['HR Manager', 'Talent Acquisition Head', 'CHRO', 'Learning & Development Head'],
            avgPackage: '7-14 LPA',
            demand: 'High'
        },
        {
            name: 'Business Analytics',
            icon: 'fa-chart-simple',
            color: '#2c7da0',
            desc: 'Use data analysis and business intelligence tools to drive insights and support data-driven decisions.',
            career: ['Data Analyst', 'Business Intelligence Manager', 'Analytics Consultant', 'Data Scientist'],
            avgPackage: '8-16 LPA',
            demand: 'Very High'
        },
        {
            name: 'Operations Management',
            icon: 'fa-gear',
            color: '#61a5c2',
            desc: 'Optimize processes, improve efficiency and manage operations to deliver excellent business outcomes.',
            career: ['Operations Manager', 'Supply Chain Manager', 'Plant Head', 'Process Excellence Lead'],
            avgPackage: '8-14 LPA',
            demand: 'High'
        },
        {
            name: 'International Business',
            icon: 'fa-globe',
            color: '#0B2B40',
            desc: 'Understand global markets, international trade and cross-cultural management to grow globally.',
            career: ['International Business Manager', 'Trade Specialist', 'Global Brand Manager', 'Export Manager'],
            avgPackage: '10-20 LPA',
            demand: 'High'
        },
        {
            name: 'Entrepreneurship & Innovation',
            icon: 'fa-lightbulb',
            color: '#2c7da0',
            desc: 'Develop entrepreneurial mindset, innovation skills and build successful ventures.',
            career: ['Startup Founder', 'Innovation Manager', 'Venture Capitalist', 'Business Consultant'],
            avgPackage: 'Variable',
            demand: 'Growing'
        },
        {
            name: 'Supply Chain Management',
            icon: 'fa-truck',
            color: '#61a5c2',
            desc: 'Manage procurement, logistics and supply chain operations to create value across industries.',
            career: ['Logistics Manager', 'Supply Chain Director', 'Procurement Head', 'Warehouse Manager'],
            avgPackage: '8-15 LPA',
            demand: 'High'
        }
    ]

    const pgdmSpecs = [
        {
            name: 'Marketing Management',
            icon: 'fa-chart-line',
            color: '#2c7da0',
            desc: 'Advanced marketing strategies, digital marketing, and brand management.',
            career: ['Brand Strategist', 'Marketing Director', 'Digital Marketing Head'],
            avgPackage: '9-16 LPA'
        },
        {
            name: 'Financial Management',
            icon: 'fa-chart-pie',
            color: '#61a5c2',
            desc: 'Corporate finance, investment banking, and financial risk management.',
            career: ['Finance Controller', 'Investment Banker', 'Risk Manager'],
            avgPackage: '10-20 LPA'
        },
        {
            name: 'Human Resource Management',
            icon: 'fa-users',
            color: '#0B2B40',
            desc: 'Strategic HR, organizational development, and talent analytics.',
            career: ['HR Business Partner', 'Talent Director', 'Compensation Head'],
            avgPackage: '8-15 LPA'
        },
        {
            name: 'Business Analytics',
            icon: 'fa-chart-simple',
            color: '#2c7da0',
            desc: 'Advanced data analytics, predictive modeling, and business intelligence.',
            career: ['Analytics Manager', 'Data Science Lead', 'BI Consultant'],
            avgPackage: '9-18 LPA'
        },
        {
            name: 'Operations Management',
            icon: 'fa-cogs',
            color: '#61a5c2',
            desc: 'Process optimization, quality management, and lean operations.',
            career: ['Operations Director', 'Quality Head', 'Process Excellence Manager'],
            avgPackage: '9-16 LPA'
        },
        {
            name: 'International Business',
            icon: 'fa-globe',
            color: '#0B2B40',
            desc: 'Global strategy, international trade, and cross-border operations.',
            career: ['Global Business Head', 'International Trade Specialist', 'Export-Import Manager'],
            avgPackage: '11-22 LPA'
        }
    ]

    const bbaSpecs = [
        { name: 'Business Management', icon: 'fa-building', color: '#2c7da0', desc: 'Core management principles and leadership skills' },
        { name: 'Business Analytics', icon: 'fa-chart-line', color: '#61a5c2', desc: 'Data-driven decision making for business' },
        { name: 'Global Business', icon: 'fa-globe', color: '#0B2B40', desc: 'International trade and global markets' },
        { name: 'Fintech', icon: 'fa-coins', color: '#2c7da0', desc: 'Digital banking and financial technology' },
        { name: 'Entrepreneurship', icon: 'fa-lightbulb', color: '#61a5c2', desc: 'Startup development and venture creation' },
        { name: 'Computer Application', icon: 'fa-laptop-code', color: '#0B2B40', desc: 'Business software and IT applications' },
    ]

    const bcaSpecs = [
        { name: 'Data Science', icon: 'fa-chart-line', color: '#2c7da0', desc: 'Data analysis and predictive modeling' },
        { name: 'Artificial Intelligence', icon: 'fa-robot', color: '#61a5c2', desc: 'Machine learning and AI technologies' },
        { name: 'Cyber Security', icon: 'fa-shield-alt', color: '#0B2B40', desc: 'Network security and ethical hacking' },
        { name: 'Cloud Computing', icon: 'fa-cloud', color: '#2c7da0', desc: 'AWS, Azure, and cloud infrastructure' },
        { name: 'Full Stack Development', icon: 'fa-layer-group', color: '#61a5c2', desc: 'Frontend and backend development' },
        { name: 'Mobile App Development', icon: 'fa-mobile-alt', color: '#0B2B40', desc: 'iOS and Android app development' },
    ]

    const currentSpecs = activeTab === 'mba' ? mbaSpecs : activeTab === 'pgdm' ? pgdmSpecs : activeTab === 'bba' ? bbaSpecs : bcaSpecs
    const tabTitle = activeTab === 'mba' ? 'MBA Specializations' : activeTab === 'pgdm' ? 'PGDM Specializations' : activeTab === 'bba' ? 'BBA Specializations' : 'BCA Specializations'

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
                            <i className="fas fa-layer-group text-sm"></i>
                            <span className="text-sm">Choose Your Path to Success</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp">Specializations</h1>
                        <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 animate-fadeInUp animation-delay-200">
                            Choose your path to success with our diverse specializations across programs
                        </p>
                    </div>
                </div>
            </section>

            {/* Tab Navigation */}
            <section className="py-8 bg-white sticky top-16 z-20 shadow-sm">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-3">
                        <button
                            onClick={() => setActiveTab('mba')}
                            className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${activeTab === 'mba'
                                ? 'bg-secondary text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            <i className="fas fa-chart-line mr-2"></i>MBA
                        </button>
                        <button
                            onClick={() => setActiveTab('pgdm')}
                            className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${activeTab === 'pgdm'
                                ? 'bg-secondary text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            <i className="fas fa-certificate mr-2"></i>PGDM
                        </button>
                        <button
                            onClick={() => setActiveTab('bba')}
                            className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${activeTab === 'bba'
                                ? 'bg-secondary text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            <i className="fas fa-building mr-2"></i>BBA
                        </button>
                        <button
                            onClick={() => setActiveTab('bca')}
                            className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${activeTab === 'bca'
                                ? 'bg-secondary text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            <i className="fas fa-laptop-code mr-2"></i>BCA
                        </button>
                    </div>
                </div>
            </section>

            {/* Specializations Grid */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">{tabTitle}</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">
                            {activeTab === 'mba' || activeTab === 'pgdm'
                                ? 'Select from our industry-focused management specializations'
                                : 'Choose your specialization based on your career goals'}
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {currentSpecs.map((spec, idx) => (
                            <div
                                key={idx}
                                className="spec-card bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer opacity-0"
                                style={{ animationDelay: `${idx * 0.05}s`, animationFillMode: 'forwards' }}
                                onMouseEnter={() => setSelectedSpec(idx)}
                                onMouseLeave={() => setSelectedSpec(null)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${spec.color}15` }}>
                                        <i className={`fas ${spec.icon} text-xl`} style={{ color: spec.color }}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap justify-between items-start gap-2">
                                            <h3 className="text-lg font-bold text-primary">{spec.name}</h3>
                                            {spec.avgPackage && (
                                                <span className="text-sm font-semibold text-secondary bg-secondary/10 px-2 py-0.5 rounded-full">
                                                    {spec.avgPackage}
                                                </span>
                                            )}
                                            {spec.demand && (
                                                <span className={`text-xs px-2 py-0.5 rounded-full ${spec.demand === 'Very High' ? 'bg-green-100 text-green-600' :
                                                    spec.demand === 'High' ? 'bg-blue-100 text-blue-600' :
                                                        'bg-yellow-100 text-yellow-600'
                                                    }`}>
                                                    {spec.demand} Demand
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-gray-600 text-sm mt-2">{spec.desc}</p>

                                        {spec.career && selectedSpec === idx && (
                                            <div className="mt-4 pt-3 border-t border-gray-100 animate-fadeIn">
                                                <p className="text-xs text-gray-500">
                                                    <span className="font-semibold text-primary">Career Paths:</span> {spec.career.join(' • ')}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Career Path Guide */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Career Guide</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Choose Your Career Path</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Based on your specialization, here are the career opportunities</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-chart-line text-2xl text-secondary"></i>
                            </div>
                            <h3 className="font-bold text-primary">Marketing</h3>
                            <p className="text-xs text-gray-500 mt-2">Brand Manager, Digital Marketing Head, Product Manager</p>
                            <div className="mt-3 text-secondary text-sm font-semibold">₹8-15 LPA</div>
                        </div>
                        <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-chart-pie text-2xl text-secondary"></i>
                            </div>
                            <h3 className="font-bold text-primary">Finance</h3>
                            <p className="text-xs text-gray-500 mt-2">Investment Banker, Financial Analyst, Portfolio Manager</p>
                            <div className="mt-3 text-secondary text-sm font-semibold">₹9-18 LPA</div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-users text-2xl text-secondary"></i>
                            </div>
                            <h3 className="font-bold text-primary">Human Resources</h3>
                            <p className="text-xs text-gray-500 mt-2">HR Manager, Talent Acquisition Head, CHRO</p>
                            <div className="mt-3 text-secondary text-sm font-semibold">₹7-14 LPA</div>
                        </div>
                        <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 text-center hover:shadow-lg transition-all duration-300">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i className="fas fa-chart-simple text-2xl text-secondary"></i>
                            </div>
                            <h3 className="font-bold text-primary">Business Analytics</h3>
                            <p className="text-xs text-gray-500 mt-2">Data Scientist, Analytics Manager, BI Consultant</p>
                            <div className="mt-3 text-secondary text-sm font-semibold">₹8-16 LPA</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Industry Demand Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Market Trends</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Industry Demand by Specialization</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Current market demand for different specializations</p>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-6">
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="font-semibold text-primary">Business Analytics / Data Science</span>
                                <span className="text-secondary font-bold">95%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-secondary h-3 rounded-full" style={{ width: '95%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="font-semibold text-primary">Digital Marketing</span>
                                <span className="text-secondary font-bold">90%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-secondary h-3 rounded-full" style={{ width: '90%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="font-semibold text-primary">Finance & Investment</span>
                                <span className="text-secondary font-bold">85%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-secondary h-3 rounded-full" style={{ width: '85%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="font-semibold text-primary">Supply Chain Management</span>
                                <span className="text-secondary font-bold">80%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-secondary h-3 rounded-full" style={{ width: '80%' }}></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between mb-2">
                                <span className="font-semibold text-primary">Human Resources</span>
                                <span className="text-secondary font-bold">75%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-3">
                                <div className="bg-secondary h-3 rounded-full" style={{ width: '75%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How to Choose Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">How to Choose the Right Specialization?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Factors to consider when selecting your specialization</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-secondary">1</span>
                            </div>
                            <h3 className="font-bold text-primary">Interest & Passion</h3>
                            <p className="text-sm text-gray-500 mt-2">Choose what excites you and aligns with your interests</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-secondary">2</span>
                            </div>
                            <h3 className="font-bold text-primary">Career Goals</h3>
                            <p className="text-sm text-gray-500 mt-2">Consider your long-term career aspirations</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-2xl font-bold text-secondary">3</span>
                            </div>
                            <h3 className="font-bold text-primary">Market Demand</h3>
                            <p className="text-sm text-gray-500 mt-2">Research industry trends and job opportunities</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-primary to-secondary">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Ready to Choose Your Specialization?</h2>
                    <p className="text-white/80 mb-6">Talk to our career counselors for personalized guidance</p>
                    <Link to="/contact">
                        <button className="px-8 py-3 bg-white text-primary rounded-xl font-semibold hover:shadow-xl transition-all duration-300">
                            Contact Admissions Office <i className="fas fa-arrow-right ml-2"></i>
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
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out forwards;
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

export default Specializations