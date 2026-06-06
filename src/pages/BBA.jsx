import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const BBA = () => {
    const [selectedSpecialization, setSelectedSpecialization] = useState(null)
    const [animateFeatures, setAnimateFeatures] = useState(false)

    useEffect(() => {
        setAnimateFeatures(true)
    }, [])

    const courses = [
        { name: 'Business Management', icon: 'fas fa-chart-line', color: '#2c7da0', desc: 'Learn core management principles and leadership skills' },
        { name: 'Business Analytics', icon: 'fas fa-chart-pie', color: '#61a5c2', desc: 'Master data-driven decision making and analytics tools' },
        { name: 'Global Business', icon: 'fas fa-globe', color: '#0B2B40', desc: 'Understand international trade and cross-cultural management' },
        { name: 'Fintech', icon: 'fas fa-coins', color: '#2c7da0', desc: 'Explore digital banking, blockchain and financial technology' },
        { name: 'Entrepreneurship', icon: 'fas fa-lightbulb', color: '#61a5c2', desc: 'Develop startup mindset and business venture skills' },
        { name: 'Computer Application', icon: 'fas fa-laptop-code', color: '#0B2B40', desc: 'Learn business software and IT applications' },
        { name: 'Artificial Intelligence', icon: 'fas fa-robot', color: '#2c7da0', desc: 'Understand AI applications in business' },
        { name: 'Data Science', icon: 'fas fa-database', color: '#61a5c2', desc: 'Master data analysis and predictive modeling' },
        { name: 'Cyber Security', icon: 'fas fa-shield-alt', color: '#0B2B40', desc: 'Learn digital security and risk management' },
        { name: 'Hospital Management', icon: 'fas fa-hospital', color: '#2c7da0', desc: 'Specialize in healthcare administration' },
        { name: 'Hospitality & Hotel Administration', icon: 'fas fa-hotel', color: '#61a5c2', desc: 'Master hotel and hospitality operations' },
        { name: 'Aviation Operations', icon: 'fas fa-plane', color: '#0B2B40', desc: 'Learn airport and airline management' },
    ]

    const keyFeatures = [
        { icon: 'fas fa-book', title: 'Business Fundamentals', desc: 'Strong foundation in core business principles' },
        { icon: 'fas fa-chart-line', title: 'Skill Development', desc: 'Practical business and analytical skills' },
        { icon: 'fas fa-comments', title: 'Communication & Soft Skills', desc: 'Professional communication training' },
        { icon: 'fas fa-building', title: 'Industry Exposure', desc: 'Regular industry visits and guest lectures' },
        { icon: 'fas fa-briefcase', title: 'Career Guidance', desc: 'Personalized career counseling and support' },
        { icon: 'fas fa-project-diagram', title: 'Live Projects', desc: 'Real-world business projects' },
        { icon: 'fas fa-handshake', title: 'Internship Opportunities', desc: 'Mandatory internships with top companies' },
        { icon: 'fas fa-user-graduate', title: 'Personality Development', desc: 'Holistic personality enhancement' },
    ]

    const programHighlights = [
        { value: '3 Years', label: 'Program Duration', icon: 'fas fa-calendar-alt' },
        { value: '6 Semesters', label: 'Academic Structure', icon: 'fas fa-layer-group' },
        { value: '30+', label: 'Industry Partners', icon: 'fas fa-handshake' },
        { value: '92%', label: 'Placement Rate', icon: 'fas fa-chart-line' },
        { value: '₹4.5L - ₹7.2L', label: 'Average Package', icon: 'fas fa-rupee-sign' },
        { value: '1000+', label: 'Alumni Network', icon: 'fas fa-users' },
    ]

    const careerOptions = [
        { title: 'Business Analyst', salary: '₹4-8 LPA', icon: 'fas fa-chart-line' },
        { title: 'Marketing Manager', salary: '₹5-10 LPA', icon: 'fas fa-chart-line' },
        { title: 'HR Executive', salary: '₹3-6 LPA', icon: 'fas fa-users' },
        { title: 'Operations Manager', salary: '₹5-9 LPA', icon: 'fas fa-cogs' },
        { title: 'Entrepreneur', salary: 'Variable', icon: 'fas fa-lightbulb' },
        { title: 'Financial Analyst', salary: '₹4-8 LPA', icon: 'fas fa-chart-pie' },
    ]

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
                                <span className="text-sm">Undergraduate Program</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp">BBA Program</h1>
                            <p className="text-lg opacity-90 max-w-lg animate-fadeInUp animation-delay-200">
                                Bachelor of Business Administration - Building strong foundation in business and management for future leaders.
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
                            <div key={idx} className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-all duration-300">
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
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Why BBA at IIMST</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Key Features of BBA Program</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Comprehensive curriculum designed for holistic business education</p>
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

            {/* Course Specializations Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Specializations</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Course Specializations</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Choose your path from diverse specializations</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-xl p-5 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                                onMouseEnter={() => setSelectedSpecialization(idx)}
                                onMouseLeave={() => setSelectedSpecialization(null)}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${course.color}15` }}>
                                        <i className={`${course.icon} text-lg`} style={{ color: course.color }}></i>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-primary">{course.name}</h3>
                                        <p className={`text-xs text-gray-500 mt-1 transition-all duration-300 ${selectedSpecialization === idx ? 'opacity-100' : 'opacity-70'}`}>
                                            {course.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum Structure */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Curriculum</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">Program Structure</h2>
                            <p className="text-gray-600 mb-6">A comprehensive 3-year program divided into 6 semesters with balanced theory and practical learning.</p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 1-2</span>
                                    <span className="text-gray-500">Core Business Fundamentals</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 3-4</span>
                                    <span className="text-gray-500">Functional Area Specialization</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 5</span>
                                    <span className="text-gray-500">Electives & Industry Projects</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 6</span>
                                    <span className="text-gray-500">Capstone Project & Internship</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-primary mb-4">Learning Methodology</h3>
                                <div className="space-y-3">
                                    {[
                                        'Classroom Lectures & Case Studies',
                                        'Live Business Projects',
                                        'Industry Internships',
                                        'Guest Lectures from Industry Experts',
                                        'Business Simulation Games',
                                        'Personality Development Workshops'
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

            {/* Career Opportunities Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Career Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Career Opportunities After BBA</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Diverse career paths with excellent growth prospects</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className={`${career.icon} text-secondary text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-primary">{career.title}</h3>
                                <div className="text-secondary font-semibold text-sm mt-2">{career.salary}</div>
                                <p className="text-xs text-gray-500 mt-2">Expected Salary Range</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters for BBA */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Top Recruiters for BBA</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Our BBA graduates are placed in leading companies</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['ICICI Bank', 'HDFC Bank', 'KPMG', 'Deloitte', 'Amazon', 'Flipkart', 'TATA', 'Aditya Birla', 'Infosys BPM', 'Wipro'].map((company, idx) => (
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
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> 10+2 (Higher Secondary) from any recognized board</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Minimum 50% aggregate marks (45% for reserved categories)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Any stream - Arts, Commerce, or Science</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Valid score in IIMST Entrance Test / MAT / CUET</li>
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
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Appear for entrance test (if applicable)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Personal Interview round</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Final merit list & admission offer</li>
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
                    <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">Start Your BBA Journey Today</h2>
                    <p className="text-gray-600 mb-6">Build a strong foundation for your business career</p>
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

export default BBA