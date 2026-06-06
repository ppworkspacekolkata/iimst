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
        { name: 'Business Analytics', icon: 'fas fa-chart-bar', desc: 'Use data analysis and business intelligence tools to drive insights and support data-driven decisions.', career: ['Data Analyst', 'Business Intelligence Manager', 'Analytics Consultant'], avgPackage: '8-16 LPA' },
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
            {/* Specializations Section - Premium Design with Visible Icons */}
            <section ref={specializationsRef} className="py-20 relative overflow-hidden bg-gradient-to-br from-white to-gray-50">
                {/* Animated Background */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-gray-200/20 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-gray-100/30 rounded-full blur-3xl animate-float-slow [animation-delay:3s]"></div>

                <div className="container mx-auto px-4 relative z-10">
                    {/* Section Header - Enhanced */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-layer-group text-gray-600 text-xs"></i>
                            <span className="text-gray-600 text-xs font-medium tracking-wide">Choose Your Path</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Specializations Offered</h2>
                        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">Select from 8 industry-focused specializations</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {specializations.map((spec, idx) => (
                            <div
                                key={idx}
                                className="group relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer overflow-hidden"
                                onMouseEnter={() => setSelectedSpec(idx)}
                                onMouseLeave={() => setSelectedSpec(null)}
                            >
                                {/* Hover Gradient Border */}
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>

                                <div className="flex items-start gap-5">
                                    {/* Icon Container - Always Visible with Premium Design */}
                                    <div className="relative">
                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center shadow-md group-hover:scale-110 transition-all duration-300">
                                            <i className={`${spec.icon} text-white text-2xl`}></i>
                                        </div>
                                        {/* Icon Glow Effect */}
                                        <div className="absolute -inset-1 bg-gray-400/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    </div>

                                    <div className="flex-1">
                                        {/* Title Row with Package Badge */}
                                        <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
                                            <h3 className="text-lg font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                                                MBA in {spec.name}
                                            </h3>
                                            <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded-full group-hover:bg-gray-200 transition-all duration-300">
                                                {spec.avgPackage}
                                            </span>
                                        </div>

                                        {/* Description */}
                                        <p className={`text-sm text-gray-500 leading-relaxed transition-all duration-300 ${selectedSpec === idx ? 'opacity-100' : 'opacity-80'}`}>
                                            {spec.desc}
                                        </p>

                                        {/* Career Paths - Shows on Hover */}
                                        <div className={`mt-4 overflow-hidden transition-all duration-500 ${selectedSpec === idx ? 'max-h-32 opacity-100' : 'max-h-0 opacity-0'}`}>
                                            <div className="pt-3 border-t border-gray-100">
                                                <div className="flex flex-wrap gap-2">
                                                    <span className="text-xs font-semibold text-gray-700">Career Paths:</span>
                                                    {spec.career.map((path, i) => (
                                                        <span key={i} className="text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded-full">
                                                            {path}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Bottom Indicator Line */}
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gray-700 to-gray-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            </div>
                        ))}
                    </div>

                    {/* View All Link */}
                    <div className="text-center mt-10">
                        <Link to="/specializations" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm font-medium transition-all duration-300 hover:gap-3">
                            Explore All Specializations
                            <i className="fas fa-arrow-right text-xs"></i>
                        </Link>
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
            {/* Curriculum Structure Section - Clean Modern Design */}
            <section ref={curriculumRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Left Side - Program Structure */}
                        <div className="curriculum-left flex-1">
                            {/* Section Header */}
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 bg-gray-200/50 px-3 py-1.5 rounded-full mb-3">
                                    <i className="fas fa-graduation-cap text-gray-500 text-xs"></i>
                                    <span className="text-gray-500 text-xs font-medium">Curriculum</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Program Structure</h2>
                                <p className="text-gray-500 text-sm mt-2">A comprehensive 2-year program divided into 4 semesters</p>
                            </div>

                            {/* Semester Timeline */}
                            <div className="relative">
                                {/* Vertical Line */}
                                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200 hidden md:block"></div>

                                <div className="space-y-6">
                                    {[
                                        { sem: 'Semester 1', title: 'Management Fundamentals & Communication', icon: 'fas fa-seedling', duration: '16 Weeks', courses: 6 },
                                        { sem: 'Semester 2', title: 'Functional Core & Analytics', icon: 'fas fa-chart-line', duration: '16 Weeks', courses: 6 },
                                        { sem: 'Semester 3', title: 'Specialization Electives & Summer Internship', icon: 'fas fa-briefcase', duration: '16 Weeks', courses: 5 },
                                        { sem: 'Semester 4', title: 'Capstone Project & Placement Preparation', icon: 'fas fa-rocket', duration: '16 Weeks', courses: 4 }
                                    ].map((item, idx) => (
                                        <div key={idx} className="relative flex gap-4 md:gap-5 group">
                                            {/* Icon Circle */}
                                            <div className="relative z-10">
                                                <div className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center group-hover:border-gray-400 transition-colors duration-300 shadow-sm">
                                                    <i className={`${item.icon} text-gray-600 text-base`}></i>
                                                </div>
                                            </div>

                                            {/* Content Card */}
                                            <div className="flex-1 bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                                                <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                                                    <h3 className="font-semibold text-gray-900">{item.sem}</h3>
                                                    <div className="flex gap-3">
                                                        <span className="text-xs text-gray-400">
                                                            <i className="far fa-clock mr-1"></i>{item.duration}
                                                        </span>
                                                        <span className="text-xs text-gray-400">
                                                            <i className="fas fa-book mr-1"></i>{item.courses} Courses
                                                        </span>
                                                    </div>
                                                </div>
                                                <p className="text-gray-600 text-sm">{item.title}</p>

                                                {/* Progress Indicator */}
                                                <div className="mt-3 flex items-center gap-2">
                                                    <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                                                        <div className="h-full bg-gray-400 rounded-full" style={{ width: `${(idx + 1) * 25}%` }}></div>
                                                    </div>
                                                    <span className="text-[10px] text-gray-400">{(idx + 1) * 25}%</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Learning Methodology */}
                        <div className="curriculum-right flex-1">
                            {/* Section Header */}
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 bg-gray-200/50 px-3 py-1.5 rounded-full mb-3">
                                    <i className="fas fa-lightbulb text-gray-500 text-xs"></i>
                                    <span className="text-gray-500 text-xs font-medium">How We Teach</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Learning Methodology</h2>
                                <p className="text-gray-500 text-sm mt-2">Industry-aligned teaching approach</p>
                            </div>

                            {/* Methods Grid */}
                            <div className="grid gap-3">
                                {[
                                    { icon: 'fas fa-chalkboard-user', title: 'Case Study Based Learning', desc: 'Real business scenarios' },
                                    { icon: 'fas fa-project-diagram', title: 'Live Industry Projects', desc: 'Hands-on experience' },
                                    { icon: 'fas fa-briefcase', title: 'Corporate Internships', desc: 'Paid opportunities' },
                                    { icon: 'fas fa-microphone-alt', title: 'Guest Lectures', desc: 'Industry experts' },
                                    { icon: 'fas fa-crown', title: 'Leadership Development', desc: 'Soft skills training' },
                                    { icon: 'fas fa-chart-line', title: 'Placement Bootcamp', desc: 'Mock interviews' }
                                ].map((method, idx) => (
                                    <div key={idx} className="flex items-center gap-4 p-3 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300 group">
                                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors duration-300">
                                            <i className={`${method.icon} text-gray-600 text-sm`}></i>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="font-medium text-gray-800 text-sm">{method.title}</h4>
                                            <p className="text-gray-400 text-xs">{method.desc}</p>
                                        </div>
                                        <i className="fas fa-arrow-right text-gray-300 text-xs group-hover:translate-x-1 transition-transform duration-300"></i>
                                    </div>
                                ))}
                            </div>

                            {/* Stats Bar */}
                            <div className="mt-6 p-4 bg-gray-100 rounded-xl">
                                <div className="flex justify-between items-center">
                                    <div className="text-center flex-1">
                                        <div className="text-lg font-bold text-gray-900">100+</div>
                                        <div className="text-[10px] text-gray-500">Case Studies</div>
                                    </div>
                                    <div className="w-px h-8 bg-gray-300"></div>
                                    <div className="text-center flex-1">
                                        <div className="text-lg font-bold text-gray-900">50+</div>
                                        <div className="text-[10px] text-gray-500">Guest Lectures</div>
                                    </div>
                                    <div className="w-px h-8 bg-gray-300"></div>
                                    <div className="text-center flex-1">
                                        <div className="text-lg font-bold text-gray-900">100%</div>
                                        <div className="text-[10px] text-gray-500">Placement Support</div>
                                    </div>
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
            {/* Eligibility & Admission Section - Premium Design */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-gray-200/50 px-3 py-1.5 rounded-full mb-3">
                            <i className="fas fa-clipboard-list text-gray-500 text-xs"></i>
                            <span className="text-gray-500 text-xs font-medium">Get Started</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Eligibility & Admission</h2>
                        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">Your path to joining IIMST begins here</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Left Card - Eligibility Criteria */}
                        <div className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-gray-100">
                            <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-gray-700 to-gray-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <i className="fas fa-check-circle text-gray-700 text-2xl"></i>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Eligibility Criteria</h3>
                                    <p className="text-gray-400 text-xs">Check if you qualify</p>
                                </div>
                            </div>

                            <ul className="space-y-4">
                                {[
                                    { text: "Bachelor's degree in any discipline (10+2+3 pattern)", icon: "fas fa-graduation-cap" },
                                    { text: "Minimum 50% aggregate marks (45% for reserved categories)", icon: "fas fa-percent" },
                                    { text: "Valid score in CAT/MAT/XAT/CMAT/IIMST Entrance Test", icon: "fas fa-file-alt" },
                                    { text: "Final year students can also apply", icon: "fas fa-calendar-check" }
                                ].map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-3 group/item">
                                        <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center mt-0.5 group-hover/item:bg-gray-200 transition-colors">
                                            <i className="fas fa-check text-gray-600 text-[10px]"></i>
                                        </div>
                                        <span className="text-gray-600 text-sm">{item.text}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-6 p-3 bg-gray-50 rounded-xl flex items-center gap-2">
                                <i className="fas fa-info-circle text-gray-400 text-xs"></i>
                                <span className="text-xs text-gray-500">International students also welcome to apply</span>
                            </div>
                        </div>

                        {/* Right Card - Admission Process */}
                        <div className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <i className="fas fa-calendar-alt text-white text-2xl"></i>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Admission Process</h3>
                                    <p className="text-white/40 text-xs">Simple 4-step process</p>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {[
                                    { step: 1, title: "Fill Application", desc: "Complete online application form", icon: "fas fa-file-signature" },
                                    { step: 2, title: "Entrance Test", desc: "Appear for entrance test / GD-PI", icon: "fas fa-pen-fancy" },
                                    { step: 3, title: "Personal Interview", desc: "Final round of selection", icon: "fas fa-user-tie" },
                                    { step: 4, title: "Admission Offer", desc: "Get selected & confirm seat", icon: "fas fa-envelope-open-text" }
                                ].map((item, idx) => (
                                    <div key={idx} className="relative flex items-start gap-4">
                                        <div className="relative z-10">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                                <span className="text-white font-bold text-sm">{item.step}</span>
                                            </div>
                                            {idx < 3 && (
                                                <div className="absolute top-10 left-1/2 w-0.5 h-8 bg-white/10 -translate-x-1/2"></div>
                                            )}
                                        </div>
                                        <div className="flex-1 pb-4">
                                            <div className="flex items-center gap-2 mb-1">
                                                <i className={`${item.icon} text-white/50 text-xs`}></i>
                                                <h4 className="text-white font-semibold text-sm">{item.title}</h4>
                                            </div>
                                            <p className="text-white/40 text-xs">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* ✅ Apply Now Button - Redirects to Contact Page */}
                            <Link to="/contact">
                                <button className="group/btn w-full mt-4 px-6 py-3 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                                    Apply Now
                                    <i className="fas fa-arrow-right text-sm group-hover/btn:translate-x-1 transition-transform duration-300"></i>
                                </button>
                            </Link>

                            <p className="text-center text-white/30 text-[10px] mt-4">
                                Need help? Call us at 9874672145
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
                            <i className="fas fa-clock text-gray-500 text-xs"></i>
                            <span className="text-gray-500 text-xs">Admissions Open for 2026-27 | Limited Seats Available</span>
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