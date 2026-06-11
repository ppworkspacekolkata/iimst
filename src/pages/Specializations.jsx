import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Breadcrumb from '../components/Breadcrumb';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);

const Specializations = () => {
    const [selectedSpec, setSelectedSpec] = useState(null);
    const [activeTab, setActiveTab] = useState('mba');

    const specsRef = useRef(null);
    const careerRef = useRef(null);
    const demandRef = useRef(null);

    const mbaSpecs = [
        { name: 'Marketing Management', icon: 'fas fa-chart-line', color: 'amber', desc: 'Learn marketing strategies, consumer behavior and brand management to lead in a competitive market.', career: ['Brand Manager', 'Marketing Head', 'Digital Marketing Director', 'Product Manager'], avgPackage: '8-15 LPA', demand: 'Very High' },
        { name: 'Financial Management', icon: 'fas fa-chart-pie', color: 'blue', desc: 'Gain expertise in finance, investment, banking and financial planning for strategic decision-making.', career: ['Financial Analyst', 'Investment Banker', 'CFO', 'Portfolio Manager'], avgPackage: '9-18 LPA', demand: 'Very High' },
        { name: 'Human Resource Management', icon: 'fas fa-users', color: 'purple', desc: 'Build skills in talent management, organizational behavior and leadership to manage people effectively.', career: ['HR Manager', 'Talent Acquisition Head', 'CHRO', 'Learning & Development Head'], avgPackage: '7-14 LPA', demand: 'High' },
        { name: 'Business Analytics', icon: 'fas fa-chart-line', color: 'green', desc: 'Use data analysis and business intelligence tools to drive insights and support data-driven decisions.', career: ['Data Analyst', 'Business Intelligence Manager', 'Analytics Consultant', 'Data Scientist'], avgPackage: '8-16 LPA', demand: 'Very High' },
        { name: 'Operations Management', icon: 'fas fa-cogs', color: 'slate', desc: 'Optimize processes, improve efficiency and manage operations to deliver excellent business outcomes.', career: ['Operations Manager', 'Supply Chain Manager', 'Plant Head', 'Process Excellence Lead'], avgPackage: '8-14 LPA', demand: 'High' },
        { name: 'International Business', icon: 'fas fa-globe', color: 'cyan', desc: 'Understand global markets, international trade and cross-cultural management to grow globally.', career: ['International Business Manager', 'Trade Specialist', 'Global Brand Manager', 'Export Manager'], avgPackage: '10-20 LPA', demand: 'High' },
        { name: 'Entrepreneurship & Innovation', icon: 'fas fa-lightbulb', color: 'orange', desc: 'Develop entrepreneurial mindset, innovation skills and build successful ventures.', career: ['Startup Founder', 'Innovation Manager', 'Venture Capitalist', 'Business Consultant'], avgPackage: 'Variable', demand: 'Growing' },
        { name: 'Supply Chain Management', icon: 'fas fa-truck', color: 'indigo', desc: 'Manage procurement, logistics and supply chain operations to create value across industries.', career: ['Logistics Manager', 'Supply Chain Director', 'Procurement Head', 'Warehouse Manager'], avgPackage: '8-15 LPA', demand: 'High' }
    ];

    const pgdmSpecs = [
        { name: 'Marketing Management', icon: 'fas fa-chart-line', color: 'amber', desc: 'Advanced marketing strategies, digital marketing, and brand management for leadership roles.', career: ['Brand Strategist', 'Marketing Director', 'Digital Marketing Head', 'CMO'], avgPackage: '9-16 LPA', demand: 'Very High' },
        { name: 'Financial Management', icon: 'fas fa-chart-pie', color: 'blue', desc: 'Corporate finance, investment banking, and financial risk management for strategic roles.', career: ['Finance Controller', 'Investment Banker', 'Risk Manager', 'CFO'], avgPackage: '10-20 LPA', demand: 'Very High' },
        { name: 'Human Resource Management', icon: 'fas fa-users', color: 'purple', desc: 'Strategic HR, organizational development, and talent analytics for business success.', career: ['HR Business Partner', 'Talent Director', 'Compensation Head', 'CHRO'], avgPackage: '8-15 LPA', demand: 'High' },
        { name: 'Business Analytics', icon: 'fas fa-chart-line', color: 'green', desc: 'Advanced data analytics, predictive modeling, and business intelligence for insights.', career: ['Analytics Manager', 'Data Science Lead', 'BI Consultant', 'Chief Data Officer'], avgPackage: '9-18 LPA', demand: 'Very High' },
        { name: 'Operations Management', icon: 'fas fa-cogs', color: 'slate', desc: 'Process optimization, quality management, and lean operations for efficiency.', career: ['Operations Director', 'Quality Head', 'Process Excellence Manager', 'COO'], avgPackage: '9-16 LPA', demand: 'High' },
        { name: 'International Business', icon: 'fas fa-globe', color: 'cyan', desc: 'Global strategy, international trade, and cross-border operations for global roles.', career: ['Global Business Head', 'International Trade Specialist', 'Export-Import Manager', 'VP International'], avgPackage: '11-22 LPA', demand: 'High' }
    ];

    const bbaSpecs = [
        { name: 'Business Management', icon: 'fas fa-building', color: 'amber', desc: 'Core management principles and leadership skills for corporate success.', career: ['Business Manager', 'Team Lead', 'Operations Executive'], avgPackage: '4-7 LPA', demand: 'High' },
        { name: 'Business Analytics', icon: 'fas fa-chart-line', color: 'green', desc: 'Data-driven decision making for modern business challenges.', career: ['Business Analyst', 'Data Analyst', 'Market Research Analyst'], avgPackage: '4.5-8 LPA', demand: 'Very High' },
        { name: 'Global Business', icon: 'fas fa-globe', color: 'cyan', desc: 'International trade, global markets, and cross-cultural business management.', career: ['Global Business Coordinator', 'Trade Analyst', 'International Marketing Executive'], avgPackage: '5-9 LPA', demand: 'High' },
        { name: 'Fintech', icon: 'fas fa-coins', color: 'blue', desc: 'Digital banking, blockchain, and financial technology innovations.', career: ['Fintech Analyst', 'Digital Banking Executive', 'Payment Solutions Manager'], avgPackage: '5-8 LPA', demand: 'Very High' },
        { name: 'Entrepreneurship', icon: 'fas fa-lightbulb', color: 'orange', desc: 'Startup development, venture creation, and business innovation.', career: ['Startup Founder', 'Business Development Executive', 'Innovation Consultant'], avgPackage: 'Variable', demand: 'Growing' },
        { name: 'Computer Application', icon: 'fas fa-laptop-code', color: 'purple', desc: 'Business software, IT applications, and digital tools for business.', career: ['IT Business Analyst', 'System Analyst', 'ERP Consultant'], avgPackage: '4-7 LPA', demand: 'High' }
    ];

    const bcaSpecs = [
        { name: 'Data Science', icon: 'fas fa-chart-line', color: 'green', desc: 'Data analysis, machine learning, and predictive modeling for insights.', career: ['Data Scientist', 'Data Analyst', 'ML Engineer'], avgPackage: '5-12 LPA', demand: 'Very High' },
        { name: 'Artificial Intelligence', icon: 'fas fa-robot', color: 'amber', desc: 'AI technologies, neural networks, and intelligent system development.', career: ['AI Engineer', 'ML Specialist', 'NLP Engineer'], avgPackage: '6-14 LPA', demand: 'Very High' },
        { name: 'Cyber Security', icon: 'fas fa-shield-alt', color: 'red', desc: 'Network security, ethical hacking, and cybersecurity management.', career: ['Security Analyst', 'Ethical Hacker', 'Security Consultant'], avgPackage: '5-10 LPA', demand: 'Very High' },
        { name: 'Cloud Computing', icon: 'fas fa-cloud', color: 'blue', desc: 'AWS, Azure, GCP, and cloud infrastructure management.', career: ['Cloud Engineer', 'DevOps Engineer', 'Cloud Architect'], avgPackage: '6-12 LPA', demand: 'Very High' },
        { name: 'Full Stack Development', icon: 'fas fa-layer-group', color: 'purple', desc: 'Frontend and backend development with modern frameworks.', career: ['Full Stack Developer', 'Web Developer', 'Software Engineer'], avgPackage: '4-9 LPA', demand: 'High' },
        { name: 'Mobile App Development', icon: 'fas fa-mobile-alt', color: 'orange', desc: 'iOS and Android app development using latest technologies.', career: ['Mobile App Developer', 'iOS Developer', 'Android Developer'], avgPackage: '4-8 LPA', demand: 'High' }
    ];

    const currentSpecs = activeTab === 'mba' ? mbaSpecs : activeTab === 'pgdm' ? pgdmSpecs : activeTab === 'bba' ? bbaSpecs : bcaSpecs;
    const tabTitle = activeTab === 'mba' ? 'MBA Specializations' : activeTab === 'pgdm' ? 'PGDM Specializations' : activeTab === 'bba' ? 'BBA Specializations' : 'BCA Specializations';

    // GSAP Animations
    useEffect(() => {
        gsap.fromTo('.spec-card',
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.08,
                scrollTrigger: {
                    trigger: specsRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        gsap.fromTo('.career-guide-card',
            { opacity: 0, y: 40, scale: 0.95 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.5,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: careerRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        gsap.fromTo('.demand-bar',
            { opacity: 0, x: -30 },
            {
                opacity: 1,
                x: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: demandRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, [activeTab]);

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section with Breadcrumb */}
            <Breadcrumb
                pages={[{ name: 'Specializations' }]}
                title="Specializations"
                subtitle="Choose your path to success with our diverse specializations across programs"
            />

            {/* Tab Navigation - Sticky */}
            <section className="py-6 bg-white sticky top-[72px] z-20 border-b border-gray-100 shadow-sm">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-3">
                        {[
                            { id: 'mba', label: 'MBA', icon: 'fas fa-chart-line', color: 'amber' },
                            { id: 'pgdm', label: 'PGDM', icon: 'fas fa-certificate', color: 'blue' },
                            { id: 'bba', label: 'BBA', icon: 'fas fa-building', color: 'green' },
                            { id: 'bca', label: 'BCA', icon: 'fas fa-laptop-code', color: 'purple' }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${activeTab === tab.id
                                    ? `bg-${tab.color}-600 text-white shadow-lg`
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                <i className={`${tab.icon} text-sm`}></i>
                                <span>{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specializations Grid */}
            <section ref={specsRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-layer-group text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Choose Your Path</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">{tabTitle}</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">
                            {activeTab === 'mba' || activeTab === 'pgdm'
                                ? 'Select from our industry-focused management specializations'
                                : 'Choose your specialization based on your career goals and interests'}
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {currentSpecs.map((spec, idx) => (
                            <div
                                key={idx}
                                className="spec-card group bg-white rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 cursor-pointer"
                                onMouseEnter={() => setSelectedSpec(idx)}
                                onMouseLeave={() => setSelectedSpec(null)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-14 h-14 rounded-xl bg-${spec.color}-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                                        <i className={`${spec.icon} text-${spec.color}-600 text-xl`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap justify-between items-start gap-2">
                                            <h3 className="text-lg font-bold text-gray-900">{spec.name}</h3>
                                            {spec.avgPackage && (
                                                <span className={`text-sm font-semibold text-${spec.color}-600 bg-${spec.color}-50 px-2 py-0.5 rounded-full`}>
                                                    {spec.avgPackage}
                                                </span>
                                            )}
                                            {spec.demand && (
                                                <span className={`text-xs px-2 py-0.5 rounded-full ${spec.demand === 'Very High' ? 'bg-green-100 text-green-700' :
                                                    spec.demand === 'High' ? 'bg-blue-100 text-blue-700' :
                                                        spec.demand === 'Growing' ? 'bg-yellow-100 text-yellow-700' :
                                                            'bg-gray-100 text-gray-700'
                                                    }`}>
                                                    {spec.demand} Demand
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-gray-600 text-sm mt-2 leading-relaxed">{spec.desc}</p>
                                        {spec.career && selectedSpec === idx && (
                                            <div className="mt-4 pt-3 border-t border-gray-100 animate-fadeIn">
                                                <p className="text-xs text-gray-500">
                                                    <span className="font-semibold text-gray-900">Career Paths:</span> {spec.career.join(' • ')}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-xl"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Career Path Guide */}
            <section ref={careerRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-briefcase text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Career Guide</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Choose Your Career Path</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Based on your specialization, here are the career opportunities</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        {[
                            { title: 'Marketing', icon: 'fas fa-chart-line', careers: 'Brand Manager, Marketing Head', salary: '₹8-15 LPA', color: 'amber' },
                            { title: 'Finance', icon: 'fas fa-chart-pie', careers: 'Investment Banker, Financial Analyst', salary: '₹9-18 LPA', color: 'blue' },
                            { title: 'Human Resources', icon: 'fas fa-users', careers: 'HR Manager, Talent Acquisition', salary: '₹7-14 LPA', color: 'purple' },
                            { title: 'Business Analytics', icon: 'fas fa-chart-line', careers: 'Data Scientist, Analytics Manager', salary: '₹8-16 LPA', color: 'green' }
                        ].map((path, idx) => (
                            <div key={idx} className="career-guide-card group bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-16 h-16 mx-auto rounded-full bg-${path.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <i className={`${path.icon} text-${path.color}-600 text-2xl`}></i>
                                </div>
                                <h3 className="font-bold text-gray-900 text-lg">{path.title}</h3>
                                <p className="text-xs text-gray-500 mt-2">{path.careers}</p>
                                <div className={`mt-3 text-${path.color}-600 text-sm font-semibold`}>{path.salary}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industry Demand Section */}
            <section ref={demandRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-chart-line text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Market Trends</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Industry Demand by Specialization</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Current market demand for different specializations</p>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-6">
                        {[
                            { name: 'Business Analytics / Data Science', demand: 95, color: 'amber' },
                            { name: 'Digital Marketing', demand: 90, color: 'blue' },
                            { name: 'Finance & Investment', demand: 85, color: 'green' },
                            { name: 'Supply Chain Management', demand: 80, color: 'purple' },
                            { name: 'Human Resources', demand: 75, color: 'orange' }
                        ].map((item, idx) => (
                            <div key={idx} className="demand-bar group">
                                <div className="flex justify-between mb-2">
                                    <span className="font-semibold text-gray-900">{item.name}</span>
                                    <span className={`text-${item.color}-600 font-bold`}>{item.demand}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-3">
                                    <div
                                        className={`bg-${item.color}-500 h-3 rounded-full transition-all duration-1000 group-hover:opacity-80`}
                                        style={{ width: `${item.demand}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <p className="text-sm text-gray-500">
                            <i className="fas fa-chart-line text-amber-500 mr-1"></i>
                            Data based on 2024-25 industry hiring trends
                        </p>
                    </div>
                </div>
            </section>

            {/* How to Choose Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-question-circle text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Guidance</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">How to Choose the Right Specialization?</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Factors to consider when selecting your specialization</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {[
                            { num: '01', title: 'Interest & Passion', desc: 'Choose what excites you and aligns with your personal interests and strengths', icon: 'fas fa-heart', color: 'amber' },
                            { num: '02', title: 'Career Goals', desc: 'Consider your long-term career aspirations and where you see yourself in 5-10 years', icon: 'fas fa-bullseye', color: 'blue' },
                            { num: '03', title: 'Market Demand', desc: 'Research industry trends and job opportunities for each specialization', icon: 'fas fa-chart-line', color: 'green' }
                        ].map((item, idx) => (
                            <div key={idx} className="group bg-gray-50 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-16 h-16 mx-auto rounded-full bg-${item.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <i className={`${item.icon} text-${item.color}-600 text-2xl`}></i>
                                </div>
                                <div className={`text-${item.color}-500 text-sm font-bold mb-2`}>{item.num}</div>
                                <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                                <p className="text-sm text-gray-500 mt-2 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specialization Comparison Table */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-table-list text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Compare</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Specialization at a Glance</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Compare different specializations based on key parameters</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full max-w-5xl mx-auto bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                            <thead className="bg-amber-50">
                                <tr>
                                    <th className="p-4 text-left text-gray-900 font-semibold">Specialization</th>
                                    <th className="p-4 text-left text-gray-900 font-semibold">Avg Package</th>
                                    <th className="p-4 text-left text-gray-900 font-semibold">Demand</th>
                                    <th className="p-4 text-left text-gray-900 font-semibold">Growth Rate</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b border-gray-100 hover:bg-amber-50/30 transition">
                                    <td className="p-4 font-medium text-gray-800">Marketing</td>
                                    <td className="p-4 text-gray-600">8-15 LPA</td>
                                    <td className="p-4"><span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Very High</span></td>
                                    <td className="p-4 text-green-600">+25%</td>
                                </tr>
                                <tr className="border-b border-gray-100 hover:bg-amber-50/30 transition">
                                    <td className="p-4 font-medium text-gray-800">Finance</td>
                                    <td className="p-4 text-gray-600">9-18 LPA</td>
                                    <td className="p-4"><span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Very High</span></td>
                                    <td className="p-4 text-green-600">+22%</td>
                                </tr>
                                <tr className="border-b border-gray-100 hover:bg-amber-50/30 transition">
                                    <td className="p-4 font-medium text-gray-800">Business Analytics</td>
                                    <td className="p-4 text-gray-600">8-16 LPA</td>
                                    <td className="p-4"><span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Very High</span></td>
                                    <td className="p-4 text-green-600">+35%</td>
                                </tr>
                                <tr className="border-b border-gray-100 hover:bg-amber-50/30 transition">
                                    <td className="p-4 font-medium text-gray-800">HRM</td>
                                    <td className="p-4 text-gray-600">7-14 LPA</td>
                                    <td className="p-4"><span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">High</span></td>
                                    <td className="p-4 text-blue-600">+15%</td>
                                </tr>
                                <tr className="hover:bg-amber-50/30 transition">
                                    <td className="p-4 font-medium text-gray-800">Operations & SCM</td>
                                    <td className="p-4 text-gray-600">8-15 LPA</td>
                                    <td className="p-4"><span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">High</span></td>
                                    <td className="p-4 text-blue-600">+18%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Ready to Choose Your Specialization?"
                subtitle="Talk to our career counselors for personalized guidance and make the right choice for your future"
                buttonText="Contact Admissions Office"
                buttonLink="/contact"
                dark={true}
            />

            <style>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default Specializations;