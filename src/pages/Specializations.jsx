import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Breadcrumb from '../components/Breadcrumb'
import CTA from '../components/CTA'

gsap.registerPlugin(ScrollTrigger)

const Specializations = () => {
    const [selectedSpec, setSelectedSpec] = useState(null)
    const [activeTab, setActiveTab] = useState('mba')

    const specsRef = useRef(null)
    const careerRef = useRef(null)
    const demandRef = useRef(null)

    const mbaSpecs = [
        {
            name: 'Marketing Management',
            icon: 'fa-chart-line',
            desc: 'Learn marketing strategies, consumer behavior and brand management to lead in a competitive market.',
            career: ['Brand Manager', 'Marketing Head', 'Digital Marketing Director', 'Product Manager'],
            avgPackage: '8-15 LPA',
            demand: 'Very High'
        },
        {
            name: 'Financial Management',
            icon: 'fa-chart-pie',
            desc: 'Gain expertise in finance, investment, banking and financial planning for strategic decision-making.',
            career: ['Financial Analyst', 'Investment Banker', 'CFO', 'Portfolio Manager'],
            avgPackage: '9-18 LPA',
            demand: 'Very High'
        },
        {
            name: 'Human Resource Management',
            icon: 'fa-users',
            desc: 'Build skills in talent management, organizational behavior and leadership to manage people effectively.',
            career: ['HR Manager', 'Talent Acquisition Head', 'CHRO', 'Learning & Development Head'],
            avgPackage: '7-14 LPA',
            demand: 'High'
        },
        {
            name: 'Business Analytics',
            icon: 'fa-chart-simple',
            desc: 'Use data analysis and business intelligence tools to drive insights and support data-driven decisions.',
            career: ['Data Analyst', 'Business Intelligence Manager', 'Analytics Consultant', 'Data Scientist'],
            avgPackage: '8-16 LPA',
            demand: 'Very High'
        },
        {
            name: 'Operations Management',
            icon: 'fa-gear',
            desc: 'Optimize processes, improve efficiency and manage operations to deliver excellent business outcomes.',
            career: ['Operations Manager', 'Supply Chain Manager', 'Plant Head', 'Process Excellence Lead'],
            avgPackage: '8-14 LPA',
            demand: 'High'
        },
        {
            name: 'International Business',
            icon: 'fa-globe',
            desc: 'Understand global markets, international trade and cross-cultural management to grow globally.',
            career: ['International Business Manager', 'Trade Specialist', 'Global Brand Manager', 'Export Manager'],
            avgPackage: '10-20 LPA',
            demand: 'High'
        },
        {
            name: 'Entrepreneurship & Innovation',
            icon: 'fa-lightbulb',
            desc: 'Develop entrepreneurial mindset, innovation skills and build successful ventures.',
            career: ['Startup Founder', 'Innovation Manager', 'Venture Capitalist', 'Business Consultant'],
            avgPackage: 'Variable',
            demand: 'Growing'
        },
        {
            name: 'Supply Chain Management',
            icon: 'fa-truck',
            desc: 'Manage procurement, logistics and supply chain operations to create value across industries.',
            career: ['Logistics Manager', 'Supply Chain Director', 'Procurement Head', 'Warehouse Manager'],
            avgPackage: '8-15 LPA',
            demand: 'High'
        }
    ]

    const pgdmSpecs = [
        { name: 'Marketing Management', icon: 'fa-chart-line', desc: 'Advanced marketing strategies, digital marketing, and brand management.', career: ['Brand Strategist', 'Marketing Director', 'Digital Marketing Head'], avgPackage: '9-16 LPA' },
        { name: 'Financial Management', icon: 'fa-chart-pie', desc: 'Corporate finance, investment banking, and financial risk management.', career: ['Finance Controller', 'Investment Banker', 'Risk Manager'], avgPackage: '10-20 LPA' },
        { name: 'Human Resource Management', icon: 'fa-users', desc: 'Strategic HR, organizational development, and talent analytics.', career: ['HR Business Partner', 'Talent Director', 'Compensation Head'], avgPackage: '8-15 LPA' },
        { name: 'Business Analytics', icon: 'fa-chart-simple', desc: 'Advanced data analytics, predictive modeling, and business intelligence.', career: ['Analytics Manager', 'Data Science Lead', 'BI Consultant'], avgPackage: '9-18 LPA' },
        { name: 'Operations Management', icon: 'fa-cogs', desc: 'Process optimization, quality management, and lean operations.', career: ['Operations Director', 'Quality Head', 'Process Excellence Manager'], avgPackage: '9-16 LPA' },
        { name: 'International Business', icon: 'fa-globe', desc: 'Global strategy, international trade, and cross-border operations.', career: ['Global Business Head', 'International Trade Specialist', 'Export-Import Manager'], avgPackage: '11-22 LPA' },
    ]

    const bbaSpecs = [
        { name: 'Business Management', icon: 'fa-building', desc: 'Core management principles and leadership skills' },
        { name: 'Business Analytics', icon: 'fa-chart-line', desc: 'Data-driven decision making for business' },
        { name: 'Global Business', icon: 'fa-globe', desc: 'International trade and global markets' },
        { name: 'Fintech', icon: 'fa-coins', desc: 'Digital banking and financial technology' },
        { name: 'Entrepreneurship', icon: 'fa-lightbulb', desc: 'Startup development and venture creation' },
        { name: 'Computer Application', icon: 'fa-laptop-code', desc: 'Business software and IT applications' },
    ]

    const bcaSpecs = [
        { name: 'Data Science', icon: 'fa-chart-line', desc: 'Data analysis and predictive modeling' },
        { name: 'Artificial Intelligence', icon: 'fa-robot', desc: 'Machine learning and AI technologies' },
        { name: 'Cyber Security', icon: 'fa-shield-alt', desc: 'Network security and ethical hacking' },
        { name: 'Cloud Computing', icon: 'fa-cloud', desc: 'AWS, Azure, and cloud infrastructure' },
        { name: 'Full Stack Development', icon: 'fa-layer-group', desc: 'Frontend and backend development' },
        { name: 'Mobile App Development', icon: 'fa-mobile-alt', desc: 'iOS and Android app development' },
    ]

    const currentSpecs = activeTab === 'mba' ? mbaSpecs : activeTab === 'pgdm' ? pgdmSpecs : activeTab === 'bba' ? bbaSpecs : bcaSpecs
    const tabTitle = activeTab === 'mba' ? 'MBA Specializations' : activeTab === 'pgdm' ? 'PGDM Specializations' : activeTab === 'bba' ? 'BBA Specializations' : 'BCA Specializations'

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
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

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
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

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
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill())
        }
    }, [activeTab])

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section with Breadcrumb */}
            <Breadcrumb
                pages={[
                    { name: 'Specializations' }
                ]}
                title="Specializations"
                subtitle="Choose your path to success with our diverse specializations across programs"
            />

            {/* Tab Navigation - Sticky */}
            <section className="py-6 bg-white sticky top-[72px] z-20 border-b border-gray-100">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-3">
                        {[
                            { id: 'mba', label: 'MBA', icon: 'fa-chart-line' },
                            { id: 'pgdm', label: 'PGDM', icon: 'fa-certificate' },
                            { id: 'bba', label: 'BBA', icon: 'fa-building' },
                            { id: 'bca', label: 'BCA', icon: 'fa-laptop-code' }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${activeTab === tab.id
                                    ? 'bg-gray-900 text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                <i className={`fas ${tab.icon} mr-2`}></i>{tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specializations Grid */}
            <section ref={specsRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">{tabTitle}</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">
                            {activeTab === 'mba' || activeTab === 'pgdm'
                                ? 'Select from our industry-focused management specializations'
                                : 'Choose your specialization based on your career goals'}
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {currentSpecs.map((spec, idx) => (
                            <div
                                key={idx}
                                className="spec-card glass-card-spec rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                                onMouseEnter={() => setSelectedSpec(idx)}
                                onMouseLeave={() => setSelectedSpec(null)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                                        <i className={`fas ${spec.icon} text-gray-700 text-xl`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap justify-between items-start gap-2">
                                            <h3 className="text-lg font-bold text-gray-900">{spec.name}</h3>
                                            {spec.avgPackage && (
                                                <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-2 py-0.5 rounded-full">
                                                    {spec.avgPackage}
                                                </span>
                                            )}
                                            {spec.demand && (
                                                <span className={`text-xs px-2 py-0.5 rounded-full ${spec.demand === 'Very High' ? 'bg-green-100 text-green-700' :
                                                    spec.demand === 'High' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-yellow-100 text-yellow-700'
                                                    }`}>
                                                    {spec.demand} Demand
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-gray-600 text-sm mt-2">{spec.desc}</p>
                                        {spec.career && selectedSpec === idx && (
                                            <div className="mt-4 pt-3 border-t border-gray-100">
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

            {/* Career Path Guide */}
            <section ref={careerRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Career Guide</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Choose Your Career Path</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Based on your specialization, here are the career opportunities</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        {[
                            { title: 'Marketing', icon: 'fa-chart-line', careers: 'Brand Manager, Marketing Head', salary: '₹8-15 LPA', color: 'blue' },
                            { title: 'Finance', icon: 'fa-chart-pie', careers: 'Investment Banker, Financial Analyst', salary: '₹9-18 LPA', color: 'green' },
                            { title: 'Human Resources', icon: 'fa-users', careers: 'HR Manager, Talent Acquisition', salary: '₹7-14 LPA', color: 'purple' },
                            { title: 'Business Analytics', icon: 'fa-chart-simple', careers: 'Data Scientist, Analytics Manager', salary: '₹8-16 LPA', color: 'orange' }
                        ].map((path, idx) => (
                            <div key={idx} className="career-guide-card glass-card-career rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <i className={`fas ${path.icon} text-gray-700 text-2xl`}></i>
                                </div>
                                <h3 className="font-bold text-gray-900">{path.title}</h3>
                                <p className="text-xs text-gray-500 mt-2">{path.careers}</p>
                                <div className="mt-3 text-gray-700 text-sm font-semibold">{path.salary}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industry Demand Section */}
            <section ref={demandRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Market Trends</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Industry Demand by Specialization</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Current market demand for different specializations</p>
                    </div>
                    <div className="max-w-3xl mx-auto space-y-6">
                        {[
                            { name: 'Business Analytics / Data Science', demand: 95 },
                            { name: 'Digital Marketing', demand: 90 },
                            { name: 'Finance & Investment', demand: 85 },
                            { name: 'Supply Chain Management', demand: 80 },
                            { name: 'Human Resources', demand: 75 }
                        ].map((item, idx) => (
                            <div key={idx} className="demand-bar">
                                <div className="flex justify-between mb-2">
                                    <span className="font-semibold text-gray-900">{item.name}</span>
                                    <span className="text-gray-700 font-bold">{item.demand}%</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div className="bg-gray-800 h-2 rounded-full" style={{ width: `${item.demand}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How to Choose Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How to Choose the Right Specialization?</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Factors to consider when selecting your specialization</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {[
                            { num: '1', title: 'Interest & Passion', desc: 'Choose what excites you and aligns with your interests' },
                            { num: '2', title: 'Career Goals', desc: 'Consider your long-term career aspirations' },
                            { num: '3', title: 'Market Demand', desc: 'Research industry trends and job opportunities' }
                        ].map((item, idx) => (
                            <div key={idx} className="glass-card-howto rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <span className="text-2xl font-bold text-gray-700">{item.num}</span>
                                </div>
                                <h3 className="font-bold text-gray-900">{item.title}</h3>
                                <p className="text-sm text-gray-500 mt-2">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Ready to Choose Your Specialization?"
                subtitle="Talk to our career counselors for personalized guidance"
                buttonText="Contact Admissions Office"
                buttonLink="/contact"
                dark={true}
            />

            <style>{`
                .glass-card-spec {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
                }
                
                .glass-card-spec:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 20px 35px rgba(0, 0, 0, 0.1);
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
                
                .glass-card-howto {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-howto:hover {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
            `}</style>
        </div>
    )
}

export default Specializations