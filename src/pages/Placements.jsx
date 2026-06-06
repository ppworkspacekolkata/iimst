import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Breadcrumb from '../components/Breadcrumb'
import CTA from '../components/CTA'

gsap.registerPlugin(ScrollTrigger)

const Placements = () => {
    const [animateStats, setAnimateStats] = useState(false)
    const [selectedYear, setSelectedYear] = useState('2024')

    const statsRef = useRef(null)
    const packagesRef = useRef(null)
    const departmentRef = useRef(null)
    const supportRef = useRef(null)
    const recruitersRef = useRef(null)

    useEffect(() => {
        setAnimateStats(true)
    }, [])

    const placementStats = {
        '2024': {
            highest: { value: '13.2 LPA', specialization: 'Marketing', company: 'Amazon' },
            average: { value: '6.68 LPA', specialization: 'Overall' },
            offers: { value: '450+', companies: '100+ companies' },
            topRecruiters: ['Deloitte', 'KPMG', 'Amazon', 'ICICI Bank', 'TCS', 'Infosys', 'Accenture', 'HDFC Bank']
        },
        '2023': {
            highest: { value: '12.8 LPA', specialization: 'Finance', company: 'Deloitte' },
            average: { value: '6.2 LPA', specialization: 'Overall' },
            offers: { value: '420+', companies: '95+ companies' },
            topRecruiters: ['PwC', 'EY', 'Microsoft', 'Axis Bank', 'Wipro', 'Cognizant', 'IBM', 'Capgemini']
        }
    }

    const specializationPackages = [
        { name: 'Marketing', package: '12.32 LPA', icon: 'fas fa-chart-line', growth: '+25%' },
        { name: 'Finance', package: '8.92 LPA', icon: 'fas fa-chart-pie', growth: '+18%' },
        { name: 'HRM', package: '6.18 LPA', icon: 'fas fa-users', growth: '+12%' },
        { name: 'Business Analytics', package: '9.5 LPA', icon: 'fas fa-chart-simple', growth: '+30%' },
        { name: 'Operations', package: '7.8 LPA', icon: 'fas fa-cogs', growth: '+15%' },
        { name: 'International Business', package: '10.2 LPA', icon: 'fas fa-globe', growth: '+22%' },
    ]

    const placementSupport = [
        { icon: 'fas fa-chalkboard-user', title: 'Training & Skill Development', desc: 'Industry-specific training programs' },
        { icon: 'fas fa-file-alt', title: 'Resume Building', desc: 'Professional resume writing workshops' },
        { icon: 'fas fa-comments', title: 'Mock Interviews', desc: 'Practice interviews with experts' },
        { icon: 'fas fa-laptop-code', title: 'Technical Training', desc: 'Domain-specific technical skills' },
        { icon: 'fas fa-brain', title: 'Aptitude Preparation', desc: 'Quantitative and logical reasoning' },
        { icon: 'fas fa-handshake', title: 'Career Guidance', desc: 'Personalized career counseling' },
        { icon: 'fas fa-microphone-alt', title: 'Soft Skills Training', desc: 'Communication and presentation skills' },
        { icon: 'fas fa-briefcase', title: 'Placement Drives', desc: 'Regular campus recruitment drives' },
    ]

    const departmentStats = [
        { dept: 'MBA', students: 180, placed: 175, rate: 97.2, avgPackage: '7.2 LPA' },
        { dept: 'PGDM', students: 120, placed: 118, rate: 98.3, avgPackage: '7.5 LPA' },
        { dept: 'BCA', students: 150, placed: 141, rate: 94.0, avgPackage: '4.8 LPA' },
        { dept: 'BBA', students: 120, placed: 110, rate: 91.7, avgPackage: '4.5 LPA' },
    ]

    const topCompanies = [
        'Deloitte', 'KPMG', 'EY', 'PwC', 'Amazon', 'Microsoft', 'Google', 'TCS', 'Infosys', 'Wipro',
        'Accenture', 'IBM', 'Cognizant', 'Capgemini', 'ICICI Bank', 'HDFC Bank', 'Axis Bank', 'Flipkart',
        'TATA', 'Reliance', 'Aditya Birla', 'ITC', 'HUL', 'Nestle', 'Asian Paints', 'Airtel'
    ]

    const alumniTestimonials = [
        { name: 'Rahul Sharma', batch: 'MBA 2024', company: 'Amazon', package: '13.2 LPA', quote: 'The placement cell at IIMST is exceptional. They prepared me thoroughly for every interview.' },
        { name: 'Priya Patel', batch: 'PGDM 2024', company: 'Deloitte', package: '11.5 LPA', quote: 'Thanks to IIMST\'s industry connect, I got placed in my dream company.' },
        { name: 'Amit Kumar', batch: 'MBA 2023', company: 'ICICI Bank', package: '8.5 LPA', quote: 'The mock interviews and resume workshops were extremely helpful.' },
    ]

    const currentStats = placementStats[selectedYear]

    // GSAP Animations
    useEffect(() => {
        gsap.fromTo('.stats-card',
            { opacity: 0, y: 40, scale: 0.95 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: statsRef.current,
                    start: 'top 85%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.package-card',
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: packagesRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.department-row',
            { opacity: 0, x: -30 },
            {
                opacity: 1,
                x: 0,
                duration: 0.5,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: departmentRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.support-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.08,
                scrollTrigger: {
                    trigger: supportRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.recruiter-badge',
            { opacity: 0, scale: 0.9 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.4,
                stagger: 0.02,
                scrollTrigger: {
                    trigger: recruitersRef.current,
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
                    { name: 'Placements' }
                ]}
                title="Placement Highlights"
                subtitle="Record-breaking placements with top MNCs and attractive salary packages"
            />

            {/* Year Selector & Stats Cards */}
            <section ref={statsRef} className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex justify-center gap-4 mb-10">
                        <button
                            onClick={() => setSelectedYear('2024')}
                            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${selectedYear === '2024'
                                ? 'bg-gray-900 text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Placement 2024
                        </button>
                        <button
                            onClick={() => setSelectedYear('2023')}
                            className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${selectedYear === '2023'
                                ? 'bg-gray-900 text-white shadow-lg'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            Placement 2023
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        <div className="stats-card glass-card-stat rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                            <div className="text-4xl font-bold text-gray-900 mb-2">{currentStats.highest.value}</div>
                            <div className="text-gray-700 font-semibold">Highest CTC</div>
                            <div className="text-sm text-gray-500 mt-1">{currentStats.highest.specialization} Specialization</div>
                            <div className="text-xs text-gray-600 mt-2">Offered by {currentStats.highest.company}</div>
                        </div>
                        <div className="stats-card glass-card-stat rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                            <div className="text-4xl font-bold text-gray-900 mb-2">{currentStats.average.value}</div>
                            <div className="text-gray-700 font-semibold">Average CTC</div>
                            <div className="text-sm text-gray-500 mt-1">{currentStats.average.specialization}</div>
                            <div className="text-xs text-gray-600 mt-2">Across All Programs</div>
                        </div>
                        <div className="stats-card glass-card-stat rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                            <div className="text-4xl font-bold text-gray-900 mb-2">{currentStats.offers.value}</div>
                            <div className="text-gray-700 font-semibold">Job Offers</div>
                            <div className="text-sm text-gray-500 mt-1">{currentStats.offers.companies}</div>
                            <div className="text-xs text-gray-600 mt-2">Multiple Offers per Student</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specialization Wise Packages */}
            <section ref={packagesRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Program Wise</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Specialization Wise Packages</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Highest packages by specialization</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specializationPackages.map((spec, idx) => (
                            <div key={idx} className="package-card glass-card-package rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                                            <i className={`${spec.icon} text-gray-700 text-xl`}></i>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">{spec.name}</h3>
                                            <span className="text-xs text-green-700 bg-green-100 px-2 py-0.5 rounded-full">{spec.growth}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xl font-bold text-gray-900">{spec.package}</div>
                                        <div className="text-xs text-gray-400">Highest Package</div>
                                    </div>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-gray-800 h-2 rounded-full transition-all duration-1000"
                                        style={{ width: animateStats ? `${(parseFloat(spec.package) / 13.2) * 100}%` : '0%' }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Department Wise Stats */}
            <section ref={departmentRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Program Performance</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Department Wise Placement Stats</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Placement record across all programs</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full max-w-4xl mx-auto">
                            <thead>
                                <tr className="bg-gray-100 rounded-xl">
                                    <th className="p-4 text-left text-gray-900">Program</th>
                                    <th className="p-4 text-left text-gray-900">Students</th>
                                    <th className="p-4 text-left text-gray-900">Placed</th>
                                    <th className="p-4 text-left text-gray-900">Placement %</th>
                                    <th className="p-4 text-left text-gray-900">Avg Package</th>
                                </tr>
                            </thead>
                            <tbody>
                                {departmentStats.map((dept, idx) => (
                                    <tr key={idx} className="department-row border-b border-gray-200 hover:bg-gray-50 transition">
                                        <td className="p-4 font-semibold text-gray-900">{dept.dept}</td>
                                        <td className="p-4 text-gray-600">{dept.students}</td>
                                        <td className="p-4 text-gray-600">{dept.placed}</td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                                    <div className="bg-gray-800 h-2 rounded-full" style={{ width: `${dept.rate}%` }}></div>
                                                </div>
                                                <span className="text-sm font-semibold text-gray-800">{dept.rate}%</span>
                                            </div>
                                        </td>
                                        <td className="p-4 font-semibold text-gray-800">{dept.avgPackage}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Placement Support Section */}
            <section ref={supportRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Student Support</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Placement Support Includes</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Comprehensive support system for career success</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {placementSupport.map((support, idx) => (
                            <div key={idx} className="support-card glass-card-support rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <i className={`${support.icon} text-gray-700 text-xl`}></i>
                                </div>
                                <h3 className="text-base font-bold text-gray-900">{support.title}</h3>
                                <p className="text-gray-500 text-xs mt-2">{support.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters Section */}
            <section ref={recruitersRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Top Recruiters</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Leading companies that trust IIMST graduates</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {topCompanies.map((company, idx) => (
                            <span key={idx} className="recruiter-badge px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-900 hover:text-white transition-all duration-300 cursor-pointer">
                                {company}
                            </span>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <p className="text-gray-500 text-sm">
                            <i className="fas fa-plus-circle text-gray-600 mr-1"></i>
                            And 200+ more companies...
                        </p>
                    </div>
                </div>
            </section>

            {/* Alumni Testimonials */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Success Stories</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Placement Success Stories</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Hear from our successfully placed students</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {alumniTestimonials.map((alumni, idx) => (
                            <div key={idx} className="glass-card-testimonial rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                                <i className="fas fa-quote-left text-2xl text-gray-400 mb-3"></i>
                                <p className="text-gray-600 text-sm italic mb-4">"{alumni.quote}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                                        <i className="fas fa-user-graduate text-gray-700"></i>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{alumni.name}</h4>
                                        <p className="text-xs text-gray-500">{alumni.batch} | {alumni.company}</p>
                                        <p className="text-xs text-gray-700 font-semibold">{alumni.package}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Placement Process */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Placement Process</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Step-by-step placement process at IIMST</p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {['Registration', 'Pre-Placement Talks', 'Selection Process', 'Job Offer'].map((step, idx) => (
                            <div key={idx} className="text-center">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                    <span className="text-2xl font-bold text-gray-700">{idx + 1}</span>
                                </div>
                                <h3 className="font-semibold text-gray-900">{step}</h3>
                                <p className="text-xs text-gray-500">
                                    {idx === 0 && 'Student registration for placements'}
                                    {idx === 1 && 'Company presentations & interactions'}
                                    {idx === 2 && 'Aptitude tests, GD, interviews'}
                                    {idx === 3 && 'Offer letter & onboarding'}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Ready to Start Your Career Journey?"
                subtitle="Join IIMST and get placed in top companies"
                buttonText="Apply for Admission"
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
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-package {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-package:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-support {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-support:hover {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-testimonial {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-testimonial:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
            `}</style>
        </div>
    )
}

export default Placements