import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Breadcrumb from '../components/Breadcrumb'
import CTA from '../components/CTA'

gsap.registerPlugin(ScrollTrigger)

const PGDM = () => {
    const featuresRef = useRef(null)
    const specializationsRef = useRef(null)
    const whyChooseRef = useRef(null)
    const careerRef = useRef(null)
    const curriculumRef = useRef(null)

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
        { name: 'Marketing Management', icon: 'fas fa-chart-line', desc: 'Master brand management, digital marketing, and consumer behavior' },
        { name: 'Financial Management', icon: 'fas fa-chart-pie', desc: 'Expertise in investment banking, corporate finance, and wealth management' },
        { name: 'Human Resource Management', icon: 'fas fa-users', desc: 'Talent acquisition, performance management, and organizational development' },
        { name: 'Business Analytics', icon: 'fas fa-chart-simple', desc: 'Data-driven decision making and business intelligence' },
        { name: 'Operations Management', icon: 'fas fa-cogs', desc: 'Supply chain optimization and process improvement' },
        { name: 'International Business', icon: 'fas fa-globe', desc: 'Global trade strategies and cross-cultural management' },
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
                stagger: 0.1,
                scrollTrigger: {
                    trigger: specializationsRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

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
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Why PGDM at IIMST</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Program Highlights</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">What makes our AICTE-approved PGDM program exceptional</p>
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
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Select from 6 industry-focused specializations</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specializations.map((spec, idx) => (
                            <div key={idx} className="specialization-card glass-card-specialization rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                                <div className="flex items-start gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                                        <i className={`${spec.icon} text-gray-700 text-xl`}></i>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-900">PGDM in {spec.name}</h3>
                                        <p className="text-sm text-gray-500 mt-1">{spec.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose PGDM Section */}
            <section ref={whyChooseRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Unique Advantages</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Why Choose PGDM at IIMST?</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Discover the unique benefits of our AICTE-approved program</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {whyChoose.map((item, idx) => (
                            <div key={idx} className="why-choose-card flex items-start gap-4 p-5 glass-card-why rounded-xl transition-all duration-300 hover:-translate-y-1">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <i className={`${item.icon} text-gray-700 text-xl`}></i>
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
            <section ref={careerRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Career Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Career Opportunities After PGDM</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Excellent career prospects with leadership roles</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
            <section ref={curriculumRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="curriculum-left flex-1">
                            <span className="text-gray-500 text-sm uppercase tracking-wider">Curriculum</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">Program Structure</h2>
                            <p className="text-gray-600 mb-6">A comprehensive 2-year program divided into 4 trimesters with balanced theory and practical learning.</p>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Trimester 1</span>
                                    <span className="text-gray-500 text-sm">Management Fundamentals & Communication</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Trimester 2</span>
                                    <span className="text-gray-500 text-sm">Functional Core & Business Analytics</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Trimester 3</span>
                                    <span className="text-gray-500 text-sm">Specialization Electives & Summer Internship</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Trimester 4</span>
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
                                        'Guest Lectures from Industry Leaders',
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

            {/* PGDM vs MBA Comparison */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Why PGDM?</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">PGDM vs MBA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Understanding the unique advantages of PGDM program</p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="glass-card-comparison rounded-2xl p-6 text-center">
                                <div className="text-gray-900 font-bold text-xl mb-3">PGDM at IIMST</div>
                                <ul className="space-y-2 text-left">
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-700 text-sm"></i> AICTE Approved Diploma</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-700 text-sm"></i> Industry-Oriented Curriculum</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-700 text-sm"></i> Regular Curriculum Updates</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-700 text-sm"></i> Focus on Practical Learning</li>
                                    <li className="flex items-center gap-2"><i className="fas fa-check text-gray-700 text-sm"></i> Strong Corporate Network</li>
                                </ul>
                            </div>
                            <div className="glass-card-comparison rounded-2xl p-6 text-center">
                                <div className="text-gray-900 font-bold text-xl mb-3">Traditional MBA</div>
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
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Recruiters for PGDM</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Our PGDM graduates are placed in leading companies across industries</p>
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
                subtitle="Join IIMST's AICTE-approved PGDM program and accelerate your professional growth"
                buttonText="Apply for PGDM"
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
                
                .glass-card-why {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-why:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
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
                
                .glass-card-comparison {
                    background: rgba(255, 255, 255, 0.9);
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

export default PGDM