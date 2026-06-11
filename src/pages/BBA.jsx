import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Breadcrumb from '../components/Breadcrumb';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);

const BBA = () => {
    const [selectedSpecialization, setSelectedSpecialization] = useState(null);
    const featuresRef = useRef(null);
    const specializationsRef = useRef(null);
    const curriculumRef = useRef(null);
    const careerRef = useRef(null);

    // 12 Courses from the image
    const courses = [
        { name: 'Business Management', icon: 'fas fa-chart-line', color: 'amber', desc: 'Learn core management principles, organizational behavior, and strategic leadership skills for corporate success.' },
        { name: 'Business Analytics', icon: 'fas fa-chart-pie', color: 'blue', desc: 'Master data-driven decision making, analytics tools, and business intelligence for modern enterprises.' },
        { name: 'Global Business', icon: 'fas fa-globe', color: 'green', desc: 'Understand international trade, cross-cultural management, and global business strategies.' },
        { name: 'Fintech', icon: 'fas fa-coins', color: 'purple', desc: 'Explore digital banking, blockchain, cryptocurrency, and financial technology innovations.' },
        { name: 'Entrepreneurship', icon: 'fas fa-lightbulb', color: 'orange', desc: 'Develop startup mindset, business venture skills, and innovation strategies for new ventures.' },
        { name: 'Computer Application', icon: 'fas fa-laptop-code', color: 'indigo', desc: 'Learn business software, IT applications, and computer fundamentals for business operations.' },
        { name: 'Artificial Intelligence', icon: 'fas fa-robot', color: 'slate', desc: 'Understand AI applications in business, machine learning basics, and intelligent systems.' },
        { name: 'Data Science', icon: 'fas fa-database', color: 'cyan', desc: 'Master data analysis, predictive modeling, and statistical tools for business insights.' },
        { name: 'Cyber Security', icon: 'fas fa-shield-alt', color: 'red', desc: 'Learn digital security, risk management, and cyber threat protection for organizations.' },
        { name: 'Hospital Management', icon: 'fas fa-hospital', color: 'teal', desc: 'Specialize in healthcare administration, hospital operations, and medical facility management.' },
        { name: 'Hospitality & Hotel Administration', icon: 'fas fa-hotel', color: 'pink', desc: 'Master hotel operations, hospitality management, and customer service excellence.' },
        { name: 'Aviation Operations', icon: 'fas fa-plane', color: 'sky', desc: 'Learn airport management, airline operations, and aviation industry regulations.' },
    ];

    const keyFeatures = [
        { icon: 'fas fa-book', title: 'Business Fundamentals', desc: 'Strong foundation in core business principles and management concepts', color: 'amber' },
        { icon: 'fas fa-chart-line', title: 'Skill Development', desc: 'Practical business and analytical skills for real-world challenges', color: 'blue' },
        { icon: 'fas fa-comments', title: 'Communication & Soft Skills', desc: 'Professional communication training and personality development', color: 'green' },
        { icon: 'fas fa-building', title: 'Industry Exposure', desc: 'Regular industry visits, guest lectures, and corporate interactions', color: 'purple' },
        { icon: 'fas fa-briefcase', title: 'Career Guidance', desc: 'Personalized career counseling and placement preparation', color: 'orange' },
        { icon: 'fas fa-project-diagram', title: 'Live Projects', desc: 'Real-world business projects with industry partners', color: 'slate' },
        { icon: 'fas fa-handshake', title: 'Internship Opportunities', desc: 'Mandatory internships with top companies and startups', color: 'indigo' },
        { icon: 'fas fa-user-graduate', title: 'Personality Development', desc: 'Holistic personality enhancement and leadership training', color: 'teal' },
    ];

    const programHighlights = [
        { value: '3 Years', label: 'Program Duration', icon: 'fas fa-calendar-alt', color: 'amber' },
        { value: '6 Semesters', label: 'Academic Structure', icon: 'fas fa-layer-group', color: 'blue' },
        { value: '50+', label: 'Industry Partners', icon: 'fas fa-handshake', color: 'green' },
        { value: '92%', label: 'Placement Rate', icon: 'fas fa-chart-line', color: 'purple' },
        { value: '₹4.5L - ₹7.2L', label: 'Average Package', icon: 'fas fa-rupee-sign', color: 'orange' },
        { value: '2000+', label: 'Alumni Network', icon: 'fas fa-users', color: 'slate' },
    ];

    const careerOptions = [
        { title: 'Business Analyst', salary: '₹4-8 LPA', icon: 'fas fa-chart-line', growth: 'Excellent', color: 'amber' },
        { title: 'Marketing Manager', salary: '₹5-10 LPA', icon: 'fas fa-chart-line', growth: 'Excellent', color: 'orange' },
        { title: 'HR Executive', salary: '₹3-6 LPA', icon: 'fas fa-users', growth: 'Very Good', color: 'purple' },
        { title: 'Operations Manager', salary: '₹5-9 LPA', icon: 'fas fa-cogs', growth: 'Excellent', color: 'blue' },
        { title: 'Entrepreneur', salary: 'Variable', icon: 'fas fa-lightbulb', growth: 'High', color: 'green' },
        { title: 'Financial Analyst', salary: '₹4-8 LPA', icon: 'fas fa-chart-pie', growth: 'Excellent', color: 'slate' },
    ];

    const topRecruiters = [
        'ICICI Bank', 'HDFC Bank', 'Axis Bank', 'KPMG', 'Deloitte', 'Amazon', 'Flipkart',
        'TATA', 'Aditya Birla', 'Infosys BPM', 'Wipro', 'Accenture', 'Cognizant', 'Capgemini',
        'Marriott', 'ITC Hotels', 'IndiGo', 'SpiceJet', 'Apollo Hospitals', 'Fortis Healthcare'
    ];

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

        gsap.fromTo('.curriculum-left',
            { opacity: 0, x: -40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: curriculumRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
        gsap.fromTo('.curriculum-right',
            { opacity: 0, x: 40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: curriculumRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section with Breadcrumb */}
            <Breadcrumb
                pages={[
                    { name: 'Programs' },
                    { name: 'BBA' }
                ]}
                title="BBA Program"
                subtitle="Bachelor of Business Administration - Build your future with industry-oriented education, practical learning, and a bright career path."
            />

            {/* Program Highlights Stats */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {programHighlights.map((highlight, idx) => (
                            <div key={idx} className="group bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                                <div className={`w-12 h-12 mx-auto rounded-full bg-${highlight.color}-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                                    <i className={`${highlight.icon} text-${highlight.color}-600 text-lg`}></i>
                                </div>
                                <div className="text-base md:text-lg font-bold text-gray-900">{highlight.value}</div>
                                <div className="text-xs text-gray-500">{highlight.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section ref={featuresRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-star text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Why BBA at IIMST</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Key Features of BBA Program</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Comprehensive curriculum designed for holistic business education</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {keyFeatures.map((feature, idx) => (
                            <div key={idx} className="feature-card bg-white rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                                    <i className={`${feature.icon} text-${feature.color}-600 text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Course Specializations Section - 12 Courses from Image */}
            <section ref={specializationsRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-layer-group text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Choose Your Path</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">BBA Specializations</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">IIMST offers a wide range of BBA courses to match your career goals</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course, idx) => (
                            <div
                                key={idx}
                                className="specialization-card group bg-white rounded-xl p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 cursor-pointer"
                                onMouseEnter={() => setSelectedSpecialization(idx)}
                                onMouseLeave={() => setSelectedSpecialization(null)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-12 h-12 rounded-lg bg-${course.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                        <i className={`${course.icon} text-${course.color}-600 text-xl`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-gray-900 text-lg">{course.name}</h3>
                                        <p className={`text-sm text-gray-500 mt-2 leading-relaxed transition-all duration-300 ${selectedSpecialization === idx ? 'opacity-100' : 'opacity-80'}`}>
                                            {course.desc}
                                        </p>
                                        <div className={`mt-3 overflow-hidden transition-all duration-300 ${selectedSpecialization === idx ? 'max-h-10 opacity-100' : 'max-h-0 opacity-0'}`}>
                                            <span className={`text-xs text-${course.color}-600 font-medium`}>Industry-oriented specialization</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum Structure */}
            <section ref={curriculumRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="curriculum-left flex-1">
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 bg-amber-100 px-3 py-1.5 rounded-full mb-3">
                                    <i className="fas fa-graduation-cap text-amber-600 text-xs"></i>
                                    <span className="text-amber-600 text-xs font-medium">Curriculum</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Program Structure</h2>
                                <p className="text-gray-500 text-sm mt-2">A comprehensive 3-year program divided into 6 semesters</p>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { sem: 'Semester 1-2', title: 'Core Business Fundamentals', desc: 'Management Principles, Business Economics, Accounting', color: 'amber' },
                                    { sem: 'Semester 3-4', title: 'Functional Area Specialization', desc: 'Marketing, Finance, HR, Operations', color: 'blue' },
                                    { sem: 'Semester 5', title: 'Electives & Industry Projects', desc: 'Specialization electives and live projects', color: 'green' },
                                    { sem: 'Semester 6', title: 'Capstone Project & Internship', desc: 'Final year project and corporate internship', color: 'purple' }
                                ].map((item, idx) => (
                                    <div key={idx} className="group bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                                        <div className="flex flex-wrap justify-between items-center mb-2">
                                            <span className={`font-semibold text-${item.color}-600 text-sm`}>{item.sem}</span>
                                            <div className={`w-16 h-1 bg-${item.color}-100 rounded-full`}>
                                                <div className={`w-${(idx + 1) * 25} h-1 bg-${item.color}-500 rounded-full`}></div>
                                            </div>
                                        </div>
                                        <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                                        <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="curriculum-right flex-1">
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 bg-amber-100 px-3 py-1.5 rounded-full mb-3">
                                    <i className="fas fa-lightbulb text-amber-600 text-xs"></i>
                                    <span className="text-amber-600 text-xs font-medium">How We Teach</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Learning Methodology</h2>
                                <p className="text-gray-500 text-sm mt-2">Industry-aligned teaching approach</p>
                            </div>
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                                <div className="space-y-4">
                                    {[
                                        'Classroom Lectures & Case Studies',
                                        'Live Business Projects',
                                        'Industry Internships',
                                        'Guest Lectures from Industry Experts',
                                        'Business Simulation Games',
                                        'Personality Development Workshops',
                                        'Corporate Mentorship Program',
                                        'Entrepreneurship Cell Activities'
                                    ].map((method, idx) => (
                                        <div key={idx} className="flex items-center gap-3 group">
                                            <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                            </div>
                                            <span className="text-gray-600 text-sm group-hover:text-gray-900 transition-colors">{method}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-amber-100/50 rounded-xl">
                                <div className="flex justify-between items-center">
                                    <div className="text-center flex-1">
                                        <div className="text-lg font-bold text-gray-900">100+</div>
                                        <div className="text-[10px] text-gray-500">Case Studies</div>
                                    </div>
                                    <div className="w-px h-8 bg-amber-200"></div>
                                    <div className="text-center flex-1">
                                        <div className="text-lg font-bold text-gray-900">30+</div>
                                        <div className="text-[10px] text-gray-500">Guest Lectures</div>
                                    </div>
                                    <div className="w-px h-8 bg-amber-200"></div>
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

            {/* Career Opportunities Section */}
            <section ref={careerRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-briefcase text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Career Path</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Career Opportunities After BBA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Diverse career paths with excellent growth prospects</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="career-card bg-white rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-14 h-14 mx-auto rounded-full bg-${career.color}-100 flex items-center justify-center mb-4`}>
                                    <i className={`${career.icon} text-${career.color}-600 text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">{career.title}</h3>
                                <div className={`text-${career.color}-600 font-semibold text-sm mt-2`}>{career.salary}</div>
                                <div className={`inline-block mt-2 px-2 py-0.5 bg-${career.color}-100 text-${career.color}-700 text-xs rounded-full`}>
                                    {career.growth} Growth
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters for BBA */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-building text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Placement Partners</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Top Recruiters for BBA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Our BBA graduates are placed in leading companies across industries</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {topRecruiters.map((company, idx) => (
                            <span key={idx} className="px-4 py-2 bg-white rounded-full text-sm text-gray-700 hover:bg-amber-600 hover:text-white transition-all duration-300 shadow-sm border border-gray-100">
                                {company}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eligibility & Admission Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-3 py-1.5 rounded-full mb-3">
                            <i className="fas fa-clipboard-list text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium">Get Started</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Eligibility & Admission</h2>
                        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">Your path to joining IIMST begins here</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Eligibility Criteria */}
                        <div className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-gray-100">
                            <div className="absolute top-0 left-8 right-8 h-1 bg-amber-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <i className="fas fa-check-circle text-amber-600 text-2xl"></i>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Eligibility Criteria</h3>
                                    <p className="text-gray-400 text-xs">Check if you qualify</p>
                                </div>
                            </div>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
                                        <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                    </div>
                                    <span className="text-gray-600 text-sm">10+2 (Higher Secondary) from any recognized board</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
                                        <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                    </div>
                                    <span className="text-gray-600 text-sm">Minimum 50% aggregate marks (45% for reserved categories)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
                                        <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                    </div>
                                    <span className="text-gray-600 text-sm">Any stream - Arts, Commerce, or Science</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
                                        <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                    </div>
                                    <span className="text-gray-600 text-sm">Valid score in IIMST Entrance Test / MAT / CUET</span>
                                </li>
                            </ul>
                            <div className="mt-6 p-3 bg-amber-50 rounded-xl flex items-center gap-2">
                                <i className="fas fa-info-circle text-amber-400 text-xs"></i>
                                <span className="text-xs text-amber-600">International students also welcome to apply</span>
                            </div>
                        </div>

                        {/* Admission Process */}
                        <div className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-14 h-14 rounded-xl bg-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <i className="fas fa-calendar-alt text-amber-400 text-2xl"></i>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Admission Process</h3>
                                    <p className="text-white/40 text-xs">Simple 4-step process</p>
                                </div>
                            </div>
                            <div className="space-y-6">
                                {[
                                    { step: 1, title: "Fill Application", desc: "Complete online application form", icon: "fas fa-file-signature" },
                                    { step: 2, title: "Entrance Test", desc: "Appear for entrance test (if applicable)", icon: "fas fa-pen-fancy" },
                                    { step: 3, title: "Personal Interview", desc: "Final round of selection", icon: "fas fa-user-tie" },
                                    { step: 4, title: "Admission Offer", desc: "Get selected & confirm seat", icon: "fas fa-envelope-open-text" }
                                ].map((item, idx) => (
                                    <div key={idx} className="relative flex items-start gap-4">
                                        <div className="relative z-10">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                                <span className="text-white font-bold text-sm">{item.step}</span>
                                            </div>
                                            {idx < 3 && <div className="absolute top-10 left-1/2 w-0.5 h-8 bg-white/10 -translate-x-1/2"></div>}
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
                            <Link to="/contact">
                                <button className="group/btn w-full mt-4 px-6 py-3 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                                    Apply Now
                                    <i className="fas fa-arrow-right text-sm group-hover/btn:translate-x-1 transition-transform duration-300"></i>
                                </button>
                            </Link>
                            <p className="text-center text-white/30 text-[10px] mt-4">
                                Need help? Call us at 9903460558 | 9903489558
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <div className="inline-flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-full">
                            <i className="fas fa-clock text-amber-500 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium">Admissions Open for 2026-27 | Limited Seats Available</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Start Your BBA Journey Today"
                subtitle="Build a strong foundation for your business career with industry-oriented education"
                buttonText="Apply for BBA"
                buttonLink="/contact"
                dark={true}
            />
        </div>
    );
};

export default BBA;