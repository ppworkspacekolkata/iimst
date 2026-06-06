import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const PGDM = () => {
    const [animateFeatures, setAnimateFeatures] = useState(false)

    useEffect(() => {
        setAnimateFeatures(true)
    }, [])

    const programHighlights = [
        { value: '2 Years', label: 'Program Duration', icon: 'fas fa-calendar-alt' },
        { value: 'AICTE', label: 'Approved', icon: 'fas fa-certificate' },
        { value: '100%', label: 'Placement Support', icon: 'fas fa-briefcase' },
        { value: '98%', label: 'Placement Rate', icon: 'fas fa-chart-line' },
        { value: '₹6.5L - ₹14L', label: 'Average Package', icon: 'fas fa-rupee-sign' },
        { value: '200+', label: 'Recruiters', icon: 'fas fa-building' },
    ]

    const keyFeatures = [
        { icon: 'fas fa-chalkboard-user', title: 'Industry-Focused Learning', desc: 'Curriculum designed with industry input and corporate partnerships' },
        { icon: 'fas fa-layer-group', title: 'Specializations', desc: 'Multiple specializations in Marketing, Finance, HR, and more' },
        { icon: 'fas fa-project-diagram', title: 'Live Projects & Internships', desc: 'Hands-on experience with real corporate projects' },
        { icon: 'fas fa-building', title: 'Corporate Exposure', desc: 'Regular industry visits and guest lectures from CXOs' },
        { icon: 'fas fa-briefcase', title: '100% Placement Support', desc: 'Dedicated placement cell with proven track record' },
        { icon: 'fas fa-crown', title: 'Leadership Development', desc: 'Special modules for leadership and management skills' },
        { icon: 'fas fa-book', title: 'Case Study Methodology', desc: 'Learn through real-world business case studies' },
        { icon: 'fas fa-chalkboard', title: 'Industry Visits', desc: 'Regular exposure to corporate environments' },
    ]

    const specializations = [
        { name: 'Marketing Management', icon: 'fas fa-chart-line', color: '#2c7da0', desc: 'Master brand management, digital marketing, and consumer behavior' },
        { name: 'Financial Management', icon: 'fas fa-chart-pie', color: '#61a5c2', desc: 'Expertise in investment banking, corporate finance, and wealth management' },
        { name: 'Human Resource Management', icon: 'fas fa-users', color: '#0B2B40', desc: 'Talent acquisition, performance management, and organizational development' },
        { name: 'Business Analytics', icon: 'fas fa-chart-simple', color: '#2c7da0', desc: 'Data-driven decision making and business intelligence' },
        { name: 'Operations Management', icon: 'fas fa-cogs', color: '#61a5c2', desc: 'Supply chain optimization and process improvement' },
        { name: 'International Business', icon: 'fas fa-globe', color: '#0B2B40', desc: 'Global trade strategies and cross-cultural management' },
    ]

    const careerOptions = [
        { title: 'Business Consultant', salary: '₹8-18 LPA', icon: 'fas fa-briefcase', growth: 'Excellent' },
        { title: 'Marketing Director', salary: '₹10-22 LPA', icon: 'fas fa-chart-line', growth: 'Excellent' },
        { title: 'Finance Controller', salary: '₹12-25 LPA', icon: 'fas fa-chart-pie', growth: 'Excellent' },
        { title: 'HR Business Partner', salary: '₹8-16 LPA', icon: 'fas fa-users', growth: 'Very Good' },
        { title: 'Operations Director', salary: '₹10-20 LPA', icon: 'fas fa-cogs', growth: 'Excellent' },
        { title: 'Product Manager', salary: '₹12-28 LPA', icon: 'fas fa-cube', growth: 'Very High' },
    ]

    const whyChoose = [
        { icon: 'fas fa-certificate', title: 'AICTE Approved', desc: 'Diploma recognized globally by corporate and academic institutions' },
        { icon: 'fas fa-chalkboard-user', title: 'Industry-Integrated Curriculum', desc: 'Regular curriculum updates based on industry requirements' },
        { icon: 'fas fa-handshake', title: 'Strong Corporate Connections', desc: 'Extensive network of corporate partners for placements and internships' },
        { icon: 'fas fa-chart-line', title: 'Higher ROI', desc: 'Excellent return on investment with competitive salary packages' },
        { icon: 'fas fa-sync-alt', title: 'Regular Curriculum Updates', desc: 'Curriculum revised every year to match industry trends' },
        { icon: 'fas fa-user-graduate', title: 'Experienced Faculty', desc: 'Learn from industry experts and academic leaders' },
    ]

    const topRecruiters = ['Deloitte', 'KPMG', 'EY', 'PwC', 'Amazon', 'Microsoft', 'Google', 'ICICI Bank', 'HDFC Bank', 'Axis Bank', 'TATA', 'Reliance', 'Aditya Birla', 'HUL', 'ITC', 'Flipkart', 'Accenture', 'Cognizant']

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
                                <i className="fas fa-certificate text-sm"></i>
                                <span className="text-sm">AICTE Approved | Post Graduate Program</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp">PGDM Program</h1>
                            <p className="text-lg opacity-90 max-w-lg animate-fadeInUp animation-delay-200">
                                Post Graduate Diploma in Management - Industry-focused 2-year program approved by AICTE for future business leaders.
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
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Why PGDM at IIMST</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Program Highlights</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">What makes our AICTE-approved PGDM program exceptional</p>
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
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Select from 6 industry-focused specializations</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specializations.map((spec, idx) => (
                            <div key={idx} className="group bg-white rounded-xl p-6 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                <div className="flex items-start gap-3">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${spec.color}15` }}>
                                        <i className={`${spec.icon} text-xl`} style={{ color: spec.color }}></i>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-primary">PGDM in {spec.name}</h3>
                                        <p className="text-sm text-gray-500 mt-1">{spec.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose PGDM Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Unique Advantages</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Why Choose PGDM at IIMST?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Discover the unique benefits of our AICTE-approved program</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whyChoose.map((item, idx) => (
                            <div key={idx} className="flex items-start gap-4 p-5 bg-gray-50 rounded-xl hover:shadow-md transition-all duration-300">
                                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <i className={`${item.icon} text-secondary text-xl`}></i>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-primary">{item.title}</h3>
                                    <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Career Opportunities Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Career Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Career Opportunities After PGDM</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Excellent career prospects with leadership roles</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-5 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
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
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Curriculum</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">Program Structure</h2>
                            <p className="text-gray-600 mb-6">A comprehensive 2-year program divided into 4 trimesters with balanced theory and practical learning.</p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Trimester 1</span>
                                    <span className="text-gray-500">Management Fundamentals & Communication</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Trimester 2</span>
                                    <span className="text-gray-500">Functional Core & Business Analytics</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Trimester 3</span>
                                    <span className="text-gray-500">Specialization Electives & Summer Internship</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Trimester 4</span>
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
                                        'Guest Lectures from Industry Leaders',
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

            {/* PGDM vs MBA Comparison */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Why PGDM?</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">PGDM vs MBA</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Understanding the unique advantages of PGDM program</p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
                                <div className="text-secondary font-bold text-xl mb-3">PGDM at IIMST</div>
                                <ul className="space-y-2 text-left">
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-secondary text-sm"></i> AICTE Approved Diploma</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-secondary text-sm"></i> Industry-Oriented Curriculum</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-secondary text-sm"></i> Regular Curriculum Updates</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-secondary text-sm"></i> Focus on Practical Learning</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-secondary text-sm"></i> Strong Corporate Network</li>
                                </ul>
                            </div>
                            <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
                                <div className="text-primary font-bold text-xl mb-3">Traditional MBA</div>
                                <ul className="space-y-2 text-left">
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-400 text-sm"></i> University Degree</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-400 text-sm"></i> Theory-Heavy Curriculum</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-400 text-sm"></i> Less Frequent Updates</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-400 text-sm"></i> Academic Focus</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-400 text-sm"></i> Limited Industry Interface</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Top Recruiters Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Top Recruiters for PGDM</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Our PGDM graduates are placed in leading companies across industries</p>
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
                    <p className="text-gray-600 mb-6">Join IIMST's AICTE-approved PGDM program and accelerate your professional growth</p>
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
                    animation: fadeIn 0.3s ease-out forwards;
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

export default PGDM