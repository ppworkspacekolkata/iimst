import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Breadcrumb from '../components/Breadcrumb';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);

const PGDM = () => {
    const [selectedSpec, setSelectedSpec] = useState(null);
    const featuresRef = useRef(null);
    const specializationsRef = useRef(null);
    const whyChooseRef = useRef(null);
    const careerRef = useRef(null);
    const curriculumRef = useRef(null);

    // 8 Specializations from the image
    const specializations = [
        { name: 'Marketing Management', icon: 'fas fa-chart-line', color: 'amber', desc: 'Develop strategic marketing skills, understand consumer behavior and build strong brand management expertise.', career: ['Brand Manager', 'Marketing Head', 'Digital Marketing Director'], avgPackage: '8-15 LPA' },
        { name: 'Financial Management', icon: 'fas fa-chart-pie', color: 'blue', desc: 'Gain in-depth knowledge of finance, investment, banking and financial strategy for effective decision-making.', career: ['Financial Analyst', 'Investment Banker', 'CFO'], avgPackage: '9-18 LPA' },
        { name: 'Human Resource Management', icon: 'fas fa-users', color: 'purple', desc: 'Master people management, organizational behavior, leadership and talent development to drive business success.', career: ['HR Manager', 'Talent Acquisition Head', 'CHRO'], avgPackage: '7-14 LPA' },
        { name: 'Business Analytics', icon: 'fas fa-chart-bar', color: 'green', desc: 'Leverage data analysis, visualization and predictive tools to make data-driven business decisions.', career: ['Data Analyst', 'Business Intelligence Manager', 'Analytics Consultant'], avgPackage: '8-16 LPA' },
        { name: 'Operations Management', icon: 'fas fa-cogs', color: 'slate', desc: 'Optimize business processes, improve operational efficiency and manage resources for superior performance.', career: ['Operations Manager', 'Supply Chain Manager', 'Plant Head'], avgPackage: '8-14 LPA' },
        { name: 'International Business', icon: 'fas fa-globe', color: 'cyan', desc: 'Understand global business, international trade and cross-cultural management to lead in global markets.', career: ['International Business Manager', 'Trade Specialist', 'Global Brand Manager'], avgPackage: '10-20 LPA' },
        { name: 'Entrepreneurship & Innovation', icon: 'fas fa-lightbulb', color: 'orange', desc: 'Build entrepreneurial mindset, foster innovation and create sustainable business ventures.', career: ['Startup Founder', 'Innovation Manager', 'Venture Capitalist'], avgPackage: 'Variable' },
        { name: 'Supply Chain Management', icon: 'fas fa-truck', color: 'indigo', desc: 'Learn end-to-end supply chain strategies, logistics and procurement to create value across industries.', career: ['Logistics Manager', 'Supply Chain Director', 'Procurement Head'], avgPackage: '8-15 LPA' },
    ];

    const programHighlights = [
        { value: '2 Years', label: 'Program Duration', icon: 'fas fa-calendar-alt', color: 'amber' },
        { value: 'AICTE', label: 'Approved', icon: 'fas fa-certificate', color: 'blue' },
        { value: '100%', label: 'Placement Support', icon: 'fas fa-briefcase', color: 'green' },
        { value: '98%', label: 'Placement Rate', icon: 'fas fa-chart-line', color: 'purple' },
        { value: '₹6.5L - ₹14L', label: 'Average Package', icon: 'fas fa-rupee-sign', color: 'orange' },
        { value: '200+', label: 'Recruiters', icon: 'fas fa-building', color: 'slate' },
    ];

    const keyFeatures = [
        { icon: 'fas fa-chalkboard-user', title: 'Industry-Focused Learning', desc: 'Curriculum designed with industry input and corporate partnerships', color: 'amber' },
        { icon: 'fas fa-layer-group', title: 'Multiple Specializations', desc: '8 specializations in Marketing, Finance, HR, Analytics, Operations, International Business, Entrepreneurship, and SCM', color: 'blue' },
        { icon: 'fas fa-project-diagram', title: 'Live Projects & Internships', desc: 'Hands-on experience with real corporate projects and case studies', color: 'green' },
        { icon: 'fas fa-building', title: 'Corporate Exposure', desc: 'Regular industry visits and guest lectures from CXOs and business leaders', color: 'purple' },
        { icon: 'fas fa-briefcase', title: '100% Placement Support', desc: 'Dedicated placement cell with proven track record of excellent placements', color: 'orange' },
        { icon: 'fas fa-crown', title: 'Leadership Development', desc: 'Special modules for leadership and management skills enhancement', color: 'slate' },
        { icon: 'fas fa-book', title: 'Case Study Methodology', desc: 'Learn through real-world business case studies and simulations', color: 'cyan' },
        { icon: 'fas fa-chalkboard', title: 'Industry Visits', desc: 'Regular exposure to corporate environments and business operations', color: 'indigo' },
    ];

    const whyChoose = [
        { icon: 'fas fa-certificate', title: 'AICTE Approved', desc: 'Diploma recognized globally by corporate and academic institutions', color: 'amber' },
        { icon: 'fas fa-chalkboard-user', title: 'Industry-Integrated Curriculum', desc: 'Regular curriculum updates based on industry requirements', color: 'blue' },
        { icon: 'fas fa-handshake', title: 'Strong Corporate Connections', desc: 'Extensive network of corporate partners for placements and internships', color: 'green' },
        { icon: 'fas fa-chart-line', title: 'Higher ROI', desc: 'Excellent return on investment with competitive salary packages', color: 'purple' },
        { icon: 'fas fa-sync-alt', title: 'Regular Curriculum Updates', desc: 'Curriculum revised every year to match industry trends', color: 'orange' },
        { icon: 'fas fa-user-graduate', title: 'Experienced Faculty', desc: 'Learn from industry experts and academic leaders', color: 'slate' },
    ];

    const careerOptions = [
        { title: 'Business Consultant', salary: '₹8-18 LPA', icon: 'fas fa-briefcase', growth: 'Excellent', color: 'amber' },
        { title: 'Marketing Director', salary: '₹10-22 LPA', icon: 'fas fa-chart-line', growth: 'Excellent', color: 'orange' },
        { title: 'Finance Controller', salary: '₹12-25 LPA', icon: 'fas fa-chart-pie', growth: 'Excellent', color: 'blue' },
        { title: 'HR Business Partner', salary: '₹8-16 LPA', icon: 'fas fa-users', growth: 'Very Good', color: 'purple' },
        { title: 'Operations Director', salary: '₹10-20 LPA', icon: 'fas fa-cogs', growth: 'Excellent', color: 'slate' },
        { title: 'Supply Chain Manager', salary: '₹9-18 LPA', icon: 'fas fa-truck', growth: 'Excellent', color: 'green' },
        { title: 'Product Manager', salary: '₹12-28 LPA', icon: 'fas fa-cube', growth: 'Very High', color: 'cyan' },
        { title: 'Entrepreneur', salary: 'Variable', icon: 'fas fa-lightbulb', growth: 'High', color: 'indigo' },
    ];

    const topRecruiters = [
        'Deloitte', 'KPMG', 'EY', 'PwC', 'Amazon', 'Microsoft', 'Google', 'ICICI Bank',
        'HDFC Bank', 'Axis Bank', 'TATA', 'Reliance', 'Aditya Birla', 'HUL', 'ITC',
        'Flipkart', 'Accenture', 'Cognizant', 'Capgemini', 'Infosys', 'Wipro', 'TCS'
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
                stagger: 0.08,
                scrollTrigger: {
                    trigger: specializationsRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        gsap.fromTo('.why-choose-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.08,
                scrollTrigger: {
                    trigger: whyChooseRef.current,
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
                stagger: 0.08,
                scrollTrigger: {
                    trigger: careerRef.current,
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
                    { name: 'PGDM' }
                ]}
                title="PGDM Program"
                subtitle="Post Graduate Diploma in Management - Industry-focused 2-year program approved by AICTE for future business leaders."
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

            {/* About PGDM Section - From Image */}
            <section className="py-20 bg-gradient-to-br from-amber-50/20 to-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-info-circle text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">About PGDM</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Post Graduate Diploma in Management</h2>
                        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                            <p className="text-gray-600 leading-relaxed">
                                PGDM (Post Graduate Diploma in Management) is a <span className="font-semibold text-amber-600">two-year, industry-focused postgraduate management program</span> designed to develop future business leaders through practical learning, industry exposure, case studies, live projects, internships and corporate interactions.
                            </p>
                            <p className="text-gray-600 leading-relaxed mt-4">
                                <span className="font-semibold text-amber-600">Approved by AICTE</span> and offered by autonomous institutions, PGDM is awarded as a diploma rather than a degree, yet it is highly equivalent to an MBA in the corporate sector and opens <span className="font-semibold text-amber-600">excellent career and leadership opportunities</span> across industries.
                            </p>
                            <div className="mt-6 flex flex-wrap justify-center gap-3">
                                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">AICTE Approved</span>
                                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">Industry-Focused</span>
                                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">Equivalent to MBA</span>
                                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">Leadership Opportunities</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section ref={featuresRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-star text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Why PGDM at IIMST</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Program Highlights</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">What makes our AICTE-approved PGDM program exceptional</p>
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

            {/* Specializations Section - 8 Specializations from Image */}
            <section ref={specializationsRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-layer-group text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Choose Your Path</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">PGDM Specializations</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">IIMST offers a wide range of PGDM specializations to match your career goals</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {specializations.map((spec, idx) => (
                            <div
                                key={idx}
                                className="specialization-card group bg-white rounded-xl p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 cursor-pointer"
                                onMouseEnter={() => setSelectedSpec(idx)}
                                onMouseLeave={() => setSelectedSpec(null)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-12 h-12 rounded-lg bg-${spec.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                        <i className={`${spec.icon} text-${spec.color}-600 text-xl`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap justify-between items-center gap-2 mb-1">
                                            <h3 className="font-bold text-gray-900 text-lg">PGDM in {spec.name}</h3>
                                            <span className={`text-xs font-semibold text-${spec.color}-600 bg-${spec.color}-50 px-2 py-0.5 rounded-full`}>
                                                {spec.avgPackage}
                                            </span>
                                        </div>
                                        <p className={`text-sm text-gray-500 leading-relaxed transition-all duration-300 ${selectedSpec === idx ? 'opacity-100' : 'opacity-80'}`}>
                                            {spec.desc}
                                        </p>
                                        {/* Career Paths - Shows on Hover */}
                                        <div className={`mt-3 overflow-hidden transition-all duration-500 ${selectedSpec === idx ? 'max-h-16 opacity-100' : 'max-h-0 opacity-0'}`}>
                                            <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-100">
                                                <span className="text-xs font-semibold text-gray-600">Career Paths:</span>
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
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose PGDM Section */}
            <section ref={whyChooseRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-question-circle text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Unique Advantages</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Why Choose IIMST PGDM Programs?</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Discover the unique benefits of our AICTE-approved program</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whyChoose.map((item, idx) => (
                            <div key={idx} className="why-choose-card flex items-start gap-4 p-5 bg-gray-50 rounded-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-md border border-gray-100">
                                <div className={`w-12 h-12 rounded-lg bg-${item.color}-100 flex items-center justify-center flex-shrink-0`}>
                                    <i className={`${item.icon} text-${item.color}-600 text-xl`}></i>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                                    <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Career Opportunities Section */}
            <section ref={careerRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-briefcase text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Career Path</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Career Opportunities After PGDM</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Excellent career prospects with leadership roles across industries</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="career-card bg-white rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-14 h-14 mx-auto rounded-full bg-${career.color}-100 flex items-center justify-center mb-4`}>
                                    <i className={`${career.icon} text-${career.color}-600 text-xl`}></i>
                                </div>
                                <h3 className="text-base font-bold text-gray-900">{career.title}</h3>
                                <div className={`text-${career.color}-600 font-semibold text-sm mt-2`}>{career.salary}</div>
                                <div className={`inline-block mt-2 px-2 py-0.5 bg-${career.color}-100 text-${career.color}-700 text-xs rounded-full`}>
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
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="curriculum-left flex-1">
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 bg-amber-100 px-3 py-1.5 rounded-full mb-3">
                                    <i className="fas fa-graduation-cap text-amber-600 text-xs"></i>
                                    <span className="text-amber-600 text-xs font-medium">Curriculum</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Program Structure</h2>
                                <p className="text-gray-500 text-sm mt-2">A comprehensive 2-year program divided into 4 trimesters</p>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { sem: 'Trimester 1', title: 'Management Fundamentals & Communication', desc: 'Business Communication, Managerial Economics, Organizational Behavior', color: 'amber' },
                                    { sem: 'Trimester 2', title: 'Functional Core & Business Analytics', desc: 'Marketing Management, Financial Accounting, Business Analytics', color: 'blue' },
                                    { sem: 'Trimester 3', title: 'Specialization Electives & Summer Internship', desc: 'Major specializations, live projects, and corporate internship', color: 'green' },
                                    { sem: 'Trimester 4', title: 'Capstone Project & Placement Preparation', desc: 'Strategic Management, Capstone project, placement bootcamp', color: 'purple' }
                                ].map((item, idx) => (
                                    <div key={idx} className="group bg-gray-50 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                                        <div className="flex flex-wrap justify-between items-center mb-2">
                                            <span className={`font-semibold text-${item.color}-600 text-sm`}>{item.sem}</span>
                                            <div className="w-16 h-1 bg-gray-200 rounded-full">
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
                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                <div className="space-y-4">
                                    {[
                                        'Case Study Based Learning',
                                        'Live Industry Projects',
                                        'Corporate Internships',
                                        'Guest Lectures from Industry Leaders',
                                        'Leadership Development Programs',
                                        'Placement Bootcamp & Mock Interviews',
                                        'Business Simulation Games',
                                        'Corporate Mentorship Program'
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
                                        <div className="text-lg font-bold text-gray-900">50+</div>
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

            {/* PGDM vs MBA Comparison */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-chart-simple text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Why PGDM?</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">PGDM vs MBA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Understanding the unique advantages of PGDM program</p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                                <div className="text-center mb-4">
                                    <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-3">
                                        <i className="fas fa-star text-amber-600 text-2xl"></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900">PGDM at IIMST</h3>
                                </div>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-2"><i className="fas fa-check-circle text-amber-500 text-sm"></i> <span className="text-gray-600 text-sm">AICTE Approved Diploma</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check-circle text-amber-500 text-sm"></i> <span className="text-gray-600 text-sm">Industry-Oriented Curriculum</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check-circle text-amber-500 text-sm"></i> <span className="text-gray-600 text-sm">Regular Curriculum Updates</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check-circle text-amber-500 text-sm"></i> <span className="text-gray-600 text-sm">Focus on Practical Learning</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check-circle text-amber-500 text-sm"></i> <span className="text-gray-600 text-sm">Strong Corporate Network</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check-circle text-amber-500 text-sm"></i> <span className="text-gray-600 text-sm">Higher Industry Acceptance</span></li>
                                </ul>
                            </div>
                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                <div className="text-center mb-4">
                                    <div className="w-16 h-16 mx-auto rounded-full bg-gray-200 flex items-center justify-center mb-3">
                                        <i className="fas fa-university text-gray-500 text-2xl"></i>
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-500">Traditional MBA</h3>
                                </div>
                                <ul className="space-y-3">
                                    <li className="flex items-center gap-2"><i className="fas fa-circle text-gray-300 text-[8px]"></i> <span className="text-gray-400 text-sm">University Degree</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-circle text-gray-300 text-[8px]"></i> <span className="text-gray-400 text-sm">Theory-Heavy Curriculum</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-circle text-gray-300 text-[8px]"></i> <span className="text-gray-400 text-sm">Less Frequent Updates</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-circle text-gray-300 text-[8px]"></i> <span className="text-gray-400 text-sm">Academic Focus</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-circle text-gray-300 text-[8px]"></i> <span className="text-gray-400 text-sm">Limited Industry Interface</span></li>
                                    <li className="flex items-center gap-2"><i className="fas fa-circle text-gray-300 text-[8px]"></i> <span className="text-gray-400 text-sm">University Regulations</span></li>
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
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-building text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Placement Partners</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Top Recruiters for PGDM</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Our PGDM graduates are placed in leading companies across industries</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {topRecruiters.map((company, idx) => (
                            <span key={idx} className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-amber-600 hover:text-white transition-all duration-300 shadow-sm">
                                {company}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eligibility & Admission Section */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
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
                                    <span className="text-gray-600 text-sm">Bachelor's degree in any discipline (10+2+3 pattern)</span>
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
                                    <span className="text-gray-600 text-sm">Valid score in CAT/MAT/XAT/CMAT/IIMST Entrance Test</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
                                        <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                    </div>
                                    <span className="text-gray-600 text-sm">Final year students can also apply provisionally</span>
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
                                    { step: 2, title: "Entrance Test", desc: "Appear for entrance test / GD-PI round", icon: "fas fa-pen-fancy" },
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
                title="Take the Next Step in Your Career"
                subtitle="Join IIMST's AICTE-approved PGDM program and accelerate your professional growth"
                buttonText="Apply for PGDM"
                buttonLink="/contact"
                dark={true}
            />
        </div>
    );
};

export default PGDM;