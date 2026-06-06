import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Breadcrumb from '../components/Breadcrumb'
import CTA from '../components/CTA'

gsap.registerPlugin(ScrollTrigger)

const BBA = () => {
    const [selectedSpecialization, setSelectedSpecialization] = useState(null)
    const featuresRef = useRef(null)
    const specializationsRef = useRef(null)
    const curriculumRef = useRef(null)
    const careerRef = useRef(null)

    const courses = [
        { name: 'Business Management', icon: 'fas fa-chart-line', desc: 'Learn core management principles and leadership skills' },
        { name: 'Business Analytics', icon: 'fas fa-chart-pie', desc: 'Master data-driven decision making and analytics tools' },
        { name: 'Global Business', icon: 'fas fa-globe', desc: 'Understand international trade and cross-cultural management' },
        { name: 'Fintech', icon: 'fas fa-coins', desc: 'Explore digital banking, blockchain and financial technology' },
        { name: 'Entrepreneurship', icon: 'fas fa-lightbulb', desc: 'Develop startup mindset and business venture skills' },
        { name: 'Computer Application', icon: 'fas fa-laptop-code', desc: 'Learn business software and IT applications' },
        { name: 'Artificial Intelligence', icon: 'fas fa-robot', desc: 'Understand AI applications in business' },
        { name: 'Data Science', icon: 'fas fa-database', desc: 'Master data analysis and predictive modeling' },
        { name: 'Cyber Security', icon: 'fas fa-shield-alt', desc: 'Learn digital security and risk management' },
        { name: 'Hospital Management', icon: 'fas fa-hospital', desc: 'Specialize in healthcare administration' },
        { name: 'Hospitality & Hotel Administration', icon: 'fas fa-hotel', desc: 'Master hotel and hospitality operations' },
        { name: 'Aviation Operations', icon: 'fas fa-plane', desc: 'Learn airport and airline management' },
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
                stagger: 0.05,
                scrollTrigger: {
                    trigger: specializationsRef.current,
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

        gsap.fromTo('.career-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: careerRef.current,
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
                    { name: 'BBA' }
                ]}
                title="BBA Program"
                subtitle="Bachelor of Business Administration - Building strong foundation in business and management for future leaders."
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
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Why BBA at IIMST</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Key Features of BBA Program</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Comprehensive curriculum designed for holistic business education</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {keyFeatures.map((feature, idx) => (
                            <div key={idx} className="feature-card glass-card-feature rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                    <i className={`${feature.icon} text-gray-700 text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Course Specializations Section */}
            <section ref={specializationsRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Specializations</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Course Specializations</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Choose your path from diverse specializations</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course, idx) => (
                            <div
                                key={idx}
                                className="specialization-card glass-card-specialization rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                                onMouseEnter={() => setSelectedSpecialization(idx)}
                                onMouseLeave={() => setSelectedSpecialization(null)}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                                        <i className={`${course.icon} text-gray-700 text-lg`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-900">{course.name}</h3>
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
            <section ref={curriculumRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="curriculum-left flex-1">
                            <span className="text-gray-500 text-sm uppercase tracking-wider">Curriculum</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">Program Structure</h2>
                            <p className="text-gray-600 mb-6">A comprehensive 3-year program divided into 6 semesters with balanced theory and practical learning.</p>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 1-2</span>
                                    <span className="text-gray-500 text-sm">Core Business Fundamentals</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 3-4</span>
                                    <span className="text-gray-500 text-sm">Functional Area Specialization</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 5</span>
                                    <span className="text-gray-500 text-sm">Electives & Industry Projects</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 6</span>
                                    <span className="text-gray-500 text-sm">Capstone Project & Internship</span>
                                </div>
                            </div>
                        </div>
                        <div className="curriculum-right flex-1">
                            <div className="glass-card-learning rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Learning Methodology</h3>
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

            {/* Career Opportunities Section */}
            <section ref={careerRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Career Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Career Opportunities After BBA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Diverse career paths with excellent growth prospects</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="career-card glass-card-career rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <i className={`${career.icon} text-gray-700 text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">{career.title}</h3>
                                <div className="text-gray-600 font-semibold text-sm mt-2">{career.salary}</div>
                                <p className="text-xs text-gray-400 mt-2">Expected Salary Range</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters for BBA */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Recruiters for BBA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Our BBA graduates are placed in leading companies</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {['ICICI Bank', 'HDFC Bank', 'KPMG', 'Deloitte', 'Amazon', 'Flipkart', 'TATA', 'Aditya Birla', 'Infosys BPM', 'Wipro'].map((company, idx) => (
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
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> 10+2 (Higher Secondary) from any recognized board</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Minimum 50% aggregate marks (45% for reserved categories)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Any stream - Arts, Commerce, or Science</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Valid score in IIMST Entrance Test / MAT / CUET</li>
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
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Appear for entrance test (if applicable)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Personal Interview round</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Final merit list & admission offer</li>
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
                title="Start Your BBA Journey Today"
                subtitle="Build a strong foundation for your business career"
                buttonText="Apply for BBA"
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
                
                .glass-card-learning {
                    background: rgba(0, 0, 0, 0.02);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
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

export default BBA