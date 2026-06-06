import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Breadcrumb from '../components/Breadcrumb'
import CTA from '../components/CTA'

gsap.registerPlugin(ScrollTrigger)

const MBA = () => {
    const [selectedSpec, setSelectedSpec] = useState(null)
    const featuresRef = useRef(null)
    const specializationsRef = useRef(null)
    const careerRef = useRef(null)
    const curriculumRef = useRef(null)

    const specializations = [
        { name: 'Marketing Management', icon: 'fas fa-chart-line', desc: 'Learn marketing strategies, consumer behavior and brand management to lead in a competitive market.', career: ['Brand Manager', 'Marketing Head', 'Digital Marketing Director'], avgPackage: '8-15 LPA' },
        { name: 'Financial Management', icon: 'fas fa-chart-pie', desc: 'Gain expertise in finance, investment, banking and financial planning for strategic decision-making.', career: ['Financial Analyst', 'Investment Banker', 'CFO'], avgPackage: '9-18 LPA' },
        { name: 'Human Resource Management', icon: 'fas fa-users', desc: 'Build skills in talent management, organizational behavior and leadership to manage people effectively.', career: ['HR Manager', 'Talent Acquisition Head', 'CHRO'], avgPackage: '7-14 LPA' },
        { name: 'Business Analytics', icon: 'fas fa-chart-simple', desc: 'Use data analysis and business intelligence tools to drive insights and support data-driven decisions.', career: ['Data Analyst', 'Business Intelligence Manager', 'Analytics Consultant'], avgPackage: '8-16 LPA' },
        { name: 'Operations Management', icon: 'fas fa-gear', desc: 'Optimize processes, improve efficiency and manage operations to deliver excellent business outcomes.', career: ['Operations Manager', 'Supply Chain Manager', 'Plant Head'], avgPackage: '8-14 LPA' },
        { name: 'International Business', icon: 'fas fa-globe', desc: 'Understand global markets, international trade and cross-cultural management to grow globally.', career: ['International Business Manager', 'Trade Specialist', 'Global Brand Manager'], avgPackage: '10-20 LPA' },
        { name: 'Entrepreneurship & Innovation', icon: 'fas fa-lightbulb', desc: 'Develop entrepreneurial mindset, innovation skills and build successful ventures.', career: ['Startup Founder', 'Innovation Manager', 'Venture Capitalist'], avgPackage: 'Variable' },
        { name: 'Supply Chain Management', icon: 'fas fa-truck', desc: 'Manage procurement, logistics and supply chain operations to create value across industries.', career: ['Logistics Manager', 'Supply Chain Director', 'Procurement Head'], avgPackage: '8-15 LPA' },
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

    // GSAP Animations
    useEffect(() => {
        gsap.fromTo('.feature-card',
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: featuresRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.specialization-card',
            { opacity: 0, scale: 0.95 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                stagger: 0.08,
                scrollTrigger: {
                    trigger: specializationsRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.career-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.08,
                scrollTrigger: {
                    trigger: careerRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.curriculum-left',
            { opacity: 0, x: -40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: curriculumRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )
        gsap.fromTo('.curriculum-right',
            { opacity: 0, x: 40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: curriculumRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill())
        }
    }, [])

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section with Breadcrumb */}
            <Breadcrumb
                pages={[
                    { name: 'Programs' },
                    { name: 'MBA' }
                ]}
                title="MBA Program"
                subtitle="Master of Business Administration - Advanced management program to build strategic leaders for the corporate world."
            />

            {/* Program Highlights Stats */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {programHighlights.map((highlight, idx) => (
                            <div key={idx} className="glass-card-stat rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-10 h-10 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-2">
                                    <i className={`${highlight.icon} text-gray-700 text-lg`}></i>
                                </div>
                                <div className="text-base md:text-lg font-bold text-gray-900">{highlight.value}</div>
                                <div className="text-xs text-gray-500">{highlight.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section ref={featuresRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Why MBA at IIMST</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Program Highlights</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">What makes our MBA program stand out</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {keyFeatures.map((feature, idx) => (
                            <div key={idx} className="feature-card glass-card-feature rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                                    <i className={`${feature.icon} text-gray-700 text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specializations Section */}
            <section ref={specializationsRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Choose Your Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Specializations Offered</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Select from 8 industry-focused specializations</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {specializations.map((spec, idx) => (
                            <div
                                key={idx}
                                className="specialization-card glass-card-specialization rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                                onMouseEnter={() => setSelectedSpec(idx)}
                                onMouseLeave={() => setSelectedSpec(null)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                                        <i className={`${spec.icon} text-gray-700 text-xl`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start flex-wrap gap-2">
                                            <h3 className="text-lg font-bold text-gray-900">MBA in {spec.name}</h3>
                                            <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded-full">{spec.avgPackage}</span>
                                        </div>
                                        <p className={`text-sm text-gray-500 mt-2 transition-all duration-300 ${selectedSpec === idx ? 'opacity-100' : 'opacity-80'}`}>
                                            {spec.desc}
                                        </p>
                                        {selectedSpec === idx && (
                                            <div className="mt-3 pt-3 border-t border-gray-100">
                                                <p className="text-xs text-gray-500">
                                                    <span className="font-semibold text-gray-900">Career Paths:</span> {spec.career.join(' • ')}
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
            <section ref={careerRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Career Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Career Opportunities After MBA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Diverse career paths with excellent growth prospects</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="career-card glass-card-career rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <i className={`${career.icon} text-gray-700 text-xl`}></i>
                                </div>
                                <h3 className="text-base font-bold text-gray-900">{career.title}</h3>
                                <div className="text-gray-600 font-semibold text-sm mt-2">{career.salary}</div>
                                <div className="inline-block mt-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                                    {career.growth} Growth
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum Structure */}
            <section ref={curriculumRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="curriculum-left flex-1">
                            <span className="text-gray-500 text-sm uppercase tracking-wider">Curriculum</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">Program Structure</h2>
                            <p className="text-gray-600 mb-6">A comprehensive 2-year program divided into 4 semesters covering core management principles and specializations.</p>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 1</span>
                                    <span className="text-gray-500 text-sm">Management Fundamentals & Communication</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 2</span>
                                    <span className="text-gray-500 text-sm">Functional Core & Analytics</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 3</span>
                                    <span className="text-gray-500 text-sm">Specialization Electives & Summer Internship</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 4</span>
                                    <span className="text-gray-500 text-sm">Capstone Project & Placement Preparation</span>
                                </div>
                            </div>
                        </div>
                        <div className="curriculum-right flex-1">
                            <div className="glass-card-learning rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Learning Methodology</h3>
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
                                            <i className="fas fa-check-circle text-gray-600 text-sm"></i>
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
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Recruiters for MBA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Our MBA graduates are placed in leading companies across industries</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {topRecruiters.map((company, idx) => (
                            <span key={idx} className="px-4 py-2 bg-white rounded-full text-sm text-gray-700 hover:bg-gray-900 hover:text-white transition-all duration-300 shadow-sm">
                                {company}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eligibility & Admission Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="glass-card-eligibility rounded-2xl p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                                    <i className="fas fa-check-circle text-gray-700 text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Eligibility Criteria</h3>
                            </div>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Bachelor's degree in any discipline (10+2+3 pattern)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Minimum 50% aggregate marks (45% for reserved categories)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Valid score in CAT/MAT/XAT/CMAT/IIMST Entrance Test</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Final year students can also apply</li>
                            </ul>
                        </div>
                        <div className="glass-card-admission rounded-2xl p-8 text-white bg-gradient-to-br from-gray-900 to-gray-800">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <i className="fas fa-calendar-alt text-white text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-white">Admission Process</h3>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Fill online application form</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Appear for entrance test/GD-PI round</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Personal Interview</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Final selection & admission offer</li>
                            </ul>
                            <Link to="/contact">
                                <button className="mt-6 px-6 py-2 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg">
                                    Apply Now <i className="fas fa-arrow-right ml-2"></i>
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Take the Next Step in Your Career"
                subtitle="Join IIMST's MBA program and accelerate your professional growth"
                buttonText="Apply for MBA"
                buttonLink="/contact"
                dark={true}
            />

            <style>{`
                .glass-card-stat {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
                }
                
                .glass-card-stat:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-feature {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
                }
                
                .glass-card-feature:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 20px 35px rgba(0, 0, 0, 0.1);
                }
                
                .glass-card-specialization {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-specialization:hover {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-career {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-career:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-learning {
                    background: rgba(0, 0, 0, 0.02);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-eligibility {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-admission {
                    background: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }
            `}</style>
        </div>
    )
}

export default MBA