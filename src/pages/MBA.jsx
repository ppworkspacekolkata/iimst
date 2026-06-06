import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const MBA = () => {
    const [selectedSpec, setSelectedSpec] = useState(null)
    const [animateFeatures, setAnimateFeatures] = useState(false)

    useEffect(() => {
        setAnimateFeatures(true)
    }, [])

    const specializations = [
        { name: 'Marketing Management', icon: 'fas fa-chart-line', color: '#2c7da0', desc: 'Learn marketing strategies, consumer behavior and brand management to lead in a competitive market.', career: ['Brand Manager', 'Marketing Head', 'Digital Marketing Director'], avgPackage: '8-15 LPA' },
        { name: 'Financial Management', icon: 'fas fa-chart-pie', color: '#61a5c2', desc: 'Gain expertise in finance, investment, banking and financial planning for strategic decision-making.', career: ['Financial Analyst', 'Investment Banker', 'CFO'], avgPackage: '9-18 LPA' },
        { name: 'Human Resource Management', icon: 'fas fa-users', color: '#0B2B40', desc: 'Build skills in talent management, organizational behavior and leadership to manage people effectively.', career: ['HR Manager', 'Talent Acquisition Head', 'CHRO'], avgPackage: '7-14 LPA' },
        { name: 'Business Analytics', icon: 'fas fa-chart-simple', color: '#2c7da0', desc: 'Use data analysis and business intelligence tools to drive insights and support data-driven decisions.', career: ['Data Analyst', 'Business Intelligence Manager', 'Analytics Consultant'], avgPackage: '8-16 LPA' },
        { name: 'Operations Management', icon: 'fas fa-gear', color: '#61a5c2', desc: 'Optimize processes, improve efficiency and manage operations to deliver excellent business outcomes.', career: ['Operations Manager', 'Supply Chain Manager', 'Plant Head'], avgPackage: '8-14 LPA' },
        { name: 'International Business', icon: 'fas fa-globe', color: '#0B2B40', desc: 'Understand global markets, international trade and cross-cultural management to grow globally.', career: ['International Business Manager', 'Trade Specialist', 'Global Brand Manager'], avgPackage: '10-20 LPA' },
        { name: 'Entrepreneurship & Innovation', icon: 'fas fa-lightbulb', color: '#2c7da0', desc: 'Develop entrepreneurial mindset, innovation skills and build successful ventures.', career: ['Startup Founder', 'Innovation Manager', 'Venture Capitalist'], avgPackage: 'Variable' },
        { name: 'Supply Chain Management', icon: 'fas fa-truck', color: '#61a5c2', desc: 'Manage procurement, logistics and supply chain operations to create value across industries.', career: ['Logistics Manager', 'Supply Chain Director', 'Procurement Head'], avgPackage: '8-15 LPA' },
    ]

    const programHighlights = [
        { value: '2 Years', label: 'Program Duration', icon: 'fas fa-calendar-alt' },
        { value: '4 Semesters', label: 'Academic Structure', icon: 'fas fa-layer-group' },
        { value: '100+', label: 'Case Studies', icon: 'fas fa-book' },
        { value: '96%', label: 'Placement Rate', icon: 'fas fa-chart-line' },
        { value: '₹6.68L - ₹13L', label: 'Average Package', icon: 'fas fa-rupee-sign' },
        { value: '50+', label: 'Corporate Partners', icon: 'fas fa-handshake' },
    ]

    const keyFeatures = [
        { icon: 'fas fa-chalkboard-user', title: 'Industry-Oriented Curriculum', desc: 'Curriculum designed with input from industry leaders and updated regularly' },
        { icon: 'fas fa-project-diagram', title: 'Live Projects & Case Studies', desc: 'Work on real business problems from leading companies' },
        { icon: 'fas fa-briefcase', title: 'Internship & Placement Support', desc: 'Dedicated placement cell with 100% placement assistance' },
        { icon: 'fas fa-crown', title: 'Leadership Development', desc: 'Special modules focused on building leadership qualities' },
        { icon: 'fas fa-chalkboard', title: 'Corporate Mentorship', desc: 'One-on-one mentorship from industry experts' },
        { icon: 'fas fa-microphone-alt', title: 'Guest Lectures', desc: 'Regular sessions from CXOs and business leaders' },
        { icon: 'fas fa-user-graduate', title: 'Personality Development', desc: 'Soft skills, communication, and personality enhancement' },
        { icon: 'fas fa-handshake', title: 'Industry Network', desc: 'Access to strong alumni and corporate network' },
    ]

    const careerOptions = [
        { title: 'Business Analyst', salary: '₹6-12 LPA', icon: 'fas fa-chart-line', growth: 'Excellent' },
        { title: 'Marketing Manager', salary: '₹7-15 LPA', icon: 'fas fa-chart-line', growth: 'Excellent' },
        { title: 'Finance Manager', salary: '₹8-16 LPA', icon: 'fas fa-chart-pie', growth: 'Excellent' },
        { title: 'HR Manager', salary: '₹6-12 LPA', icon: 'fas fa-users', growth: 'Very Good' },
        { title: 'Operations Manager', salary: '₹7-14 LPA', icon: 'fas fa-cogs', growth: 'Excellent' },
        { title: 'Management Consultant', salary: '₹10-20 LPA', icon: 'fas fa-briefcase', growth: 'Excellent' },
        { title: 'Product Manager', salary: '₹12-25 LPA', icon: 'fas fa-cube', growth: 'Very High' },
        { title: 'Entrepreneur', salary: 'Variable', icon: 'fas fa-lightbulb', growth: 'High' },
    ]

    const topRecruiters = ['Deloitte', 'KPMG', 'EY', 'PwC', 'Amazon', 'Flipkart', 'ICICI Bank', 'HDFC Bank', 'Axis Bank', 'TATA', 'Reliance', 'Aditya Birla', 'ITC', 'HUL', 'P&G', 'Nestle']

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="flex-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1 mb-6">
                                <i className="fas fa-graduation-cap text-sm"></i>
                                <span className="text-sm">Post Graduate Program | AICTE Approved</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp">MBA Program</h1>
                            <p className="text-lg opacity-90 max-w-lg animate-fadeInUp animation-delay-200">
                                Master of Business Administration - Advanced management program to build strategic leaders for the corporate world.
                            </p>
                            <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start">
                                <Link to="/contact">
                                    <button className="px-8 py-3 bg-white text-primary rounded-xl font-semibold hover:shadow-xl transition-all duration-300">
                                        Apply Now <i className="fas fa-arrow-right ml-2"></i>
                                    </button>
                                </Link>
                                <button className="px-8 py-3 border-2 border-white rounded-xl font-semibold hover:bg-white hover:text-primary transition-all duration-300">
                                    Download Brochure
                                </button>
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                <div className="grid grid-cols-2 gap-4">
                                    {programHighlights.slice(0, 4).map((highlight, idx) => (
                                        <div key={idx} className="text-center">
                                            <div className="w-12 h-12 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-2">
                                                <i className={`${highlight.icon} text-white text-xl`}></i>
                                            </div>
                                            <div className="text-xl font-bold">{highlight.value}</div>
                                            <div className="text-xs opacity-80">{highlight.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Program Highlights Stats */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {programHighlights.map((highlight, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                                <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <i className={`${highlight.icon} text-secondary`}></i>
                                </div>
                                <div className="text-lg font-bold text-primary">{highlight.value}</div>
                                <div className="text-xs text-gray-500">{highlight.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Why MBA at IIMST</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Program Highlights</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">What makes our MBA program stand out</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {keyFeatures.map((feature, idx) => (
                            <div key={idx} className={`group bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${animateFeatures ? 'animate-fadeIn' : ''}`} style={{ animationDelay: `${idx * 0.05}s` }}>
                                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                    <i className={`${feature.icon} text-secondary text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-primary mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specializations Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Choose Your Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Specializations Offered</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Select from 8 industry-focused specializations</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {specializations.map((spec, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                                onMouseEnter={() => setSelectedSpec(idx)}
                                onMouseLeave={() => setSelectedSpec(null)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${spec.color}15` }}>
                                        <i className={`${spec.icon} text-xl`} style={{ color: spec.color }}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h3 className="text-lg font-bold text-primary">MBA in {spec.name}</h3>
                                            <span className="text-sm font-semibold text-secondary">{spec.avgPackage}</span>
                                        </div>
                                        <p className={`text-sm text-gray-500 mt-2 transition-all duration-300 ${selectedSpec === idx ? 'opacity-100' : 'opacity-80'}`}>
                                            {spec.desc}
                                        </p>
                                        {selectedSpec === idx && (
                                            <div className="mt-3 pt-3 border-t border-gray-100 animate-fadeIn">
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

            {/* Career Opportunities Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Career Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Career Opportunities After MBA</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Diverse career paths with excellent growth prospects</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="bg-gray-50 rounded-xl p-5 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className={`${career.icon} text-secondary text-xl`}></i>
                                </div>
                                <h3 className="text-base font-bold text-primary">{career.title}</h3>
                                <div className="text-secondary font-semibold text-sm mt-2">{career.salary}</div>
                                <div className="inline-block mt-2 px-2 py-0.5 bg-green-100 text-green-600 text-xs rounded-full">
                                    {career.growth} Growth
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum Structure */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Curriculum</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">Program Structure</h2>
                            <p className="text-gray-600 mb-6">A comprehensive 2-year program divided into 4 semesters covering core management principles and specializations.</p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 1</span>
                                    <span className="text-gray-500">Management Fundamentals & Communication</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 2</span>
                                    <span className="text-gray-500">Functional Core & Analytics</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 3</span>
                                    <span className="text-gray-500">Specialization Electives & Summer Internship</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 4</span>
                                    <span className="text-gray-500">Capstone Project & Placement Preparation</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-primary mb-4">Learning Methodology</h3>
                                <div className="space-y-3">
                                    {[
                                        'Case Study Based Learning',
                                        'Live Industry Projects',
                                        'Corporate Internships',
                                        'Guest Lectures from CXOs',
                                        'Leadership Development Programs',
                                        'Placement Bootcamp & Mock Interviews'
                                    ].map((method, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <i className="fas fa-check-circle text-secondary text-sm"></i>
                                            <span className="text-gray-600 text-sm">{method}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Top Recruiters Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Top Recruiters for MBA</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Our MBA graduates are placed in leading companies across industries</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {topRecruiters.map((company, idx) => (
                            <span key={idx} className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-secondary hover:text-white transition-all duration-300">
                                {company}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eligibility & Admission Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white rounded-2xl p-8 shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                                    <i className="fas fa-check-circle text-secondary text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-primary">Eligibility Criteria</h3>
                            </div>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Bachelor's degree in any discipline (10+2+3 pattern)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Minimum 50% aggregate marks (45% for reserved categories)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Valid score in CAT/MAT/XAT/CMAT/IIMST Entrance Test</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Final year students can also apply</li>
                            </ul>
                        </div>
                        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <i className="fas fa-calendar-alt text-white text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold">Admission Process</h3>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Fill online application form</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Appear for entrance test/GD-PI round</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Personal Interview</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Final selection & admission offer</li>
                            </ul>
                            <Link to="/contact">
                                <button className="mt-6 px-6 py-2 bg-white text-primary rounded-lg font-semibold hover:shadow-xl transition-all duration-300">
                                    Apply Now <i className="fas fa-arrow-right ml-2"></i>
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-white border-t border-gray-100">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">Take the Next Step in Your Career</h2>
                    <p className="text-gray-600 mb-6">Join IIMST's MBA program and accelerate your professional growth</p>
                    <Link to="/contact">
                        <button className="px-8 py-3 bg-secondary text-white rounded-xl font-semibold hover:bg-primary transition-all duration-300">
                            Request Information <i className="fas fa-arrow-right ml-2"></i>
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
                    animation: fadeInIn 0.3s ease-out forwards;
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

export default MBA