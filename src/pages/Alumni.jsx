import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Breadcrumb from '../components/Breadcrumb'
import CTA from '../components/CTA'

gsap.registerPlugin(ScrollTrigger)

const Alumni = () => {
    const [activeFilter, setActiveFilter] = useState('all')
    const statsRef = useRef(null)
    const storiesRef = useRef(null)
    const recruitersRef = useRef(null)
    const testimonialsRef = useRef(null)

    useEffect(() => {
        // GSAP Animations
        gsap.fromTo('.stat-card',
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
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

        gsap.fromTo('.story-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: storiesRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.recruiter-card',
            { opacity: 0, scale: 0.9 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                stagger: 0.05,
                scrollTrigger: {
                    trigger: recruitersRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.testimonial-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: testimonialsRef.current,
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

    const topRecruiters = [
        { name: 'TATA Consultancy Services', category: 'IT', logo: 'fas fa-building' },
        { name: 'Infosys', category: 'IT', logo: 'fas fa-building' },
        { name: 'Wipro', category: 'IT', logo: 'fas fa-building' },
        { name: 'Accenture', category: 'Consulting', logo: 'fas fa-chart-line' },
        { name: 'Deloitte', category: 'Consulting', logo: 'fas fa-chart-line' },
        { name: 'ICICI Bank', category: 'Banking', logo: 'fas fa-university' },
        { name: 'HDFC Bank', category: 'Banking', logo: 'fas fa-university' },
        { name: 'AXIS Bank', category: 'Banking', logo: 'fas fa-university' },
        { name: 'KPMG', category: 'Consulting', logo: 'fas fa-chart-line' },
        { name: 'Amazon', category: 'E-commerce', logo: 'fas fa-shopping-cart' },
        { name: 'IBM', category: 'IT', logo: 'fas fa-building' },
        { name: 'Cognizant', category: 'IT', logo: 'fas fa-building' },
        { name: 'Capgemini', category: 'IT', logo: 'fas fa-building' },
        { name: 'Microsoft', category: 'IT', logo: 'fas fa-building' },
        { name: 'Google', category: 'IT', logo: 'fas fa-building' },
        { name: 'PwC', category: 'Consulting', logo: 'fas fa-chart-line' },
    ]

    const categories = ['all', 'IT', 'Consulting', 'Banking', 'E-commerce']

    const filteredRecruiters = activeFilter === 'all'
        ? topRecruiters
        : topRecruiters.filter(r => r.category === activeFilter)

    const alumniStories = [
        {
            name: 'Rahul Sharma',
            batch: 'MBA 2022',
            company: 'Amazon',
            role: 'Senior Product Manager',
            package: '18 LPA',
            story: 'IIMST gave me the perfect platform to launch my career. The practical learning approach and industry exposure helped me crack Amazon placement.'
        },
        {
            name: 'Priya Patel',
            batch: 'BCA 2023',
            company: 'TCS',
            role: 'Software Engineer',
            package: '8.5 LPA',
            story: 'The coding labs and expert faculty at IIMST prepared me for real-world challenges. I got placed at TCS through campus placement.'
        },
        {
            name: 'Amit Kumar',
            batch: 'BBA 2022',
            company: 'ICICI Bank',
            role: 'Management Trainee',
            package: '7.2 LPA',
            story: 'The soft skills training and corporate exposure at IIMST were exceptional. I secured a position at ICICI Bank right after graduation.'
        },
        {
            name: 'Sneha Roy',
            batch: 'MBA 2023',
            company: 'Deloitte',
            role: 'Business Analyst',
            package: '12 LPA',
            story: 'My journey at IIMST was transformative. The case studies and live projects gave me practical insights that helped me excel at Deloitte.'
        },
    ]

    const stats = [
        { value: '5000+', label: 'Alumni Network', icon: 'fas fa-users' },
        { value: '98%', label: 'Placement Rate', icon: 'fas fa-chart-line' },
        { value: '1000+', label: 'Recruiters', icon: 'fas fa-building' },
        { value: '25+', label: 'Countries', icon: 'fas fa-globe' },
    ]

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section with Breadcrumb */}
            <Breadcrumb
                pages={[
                    { name: 'Alumni' }
                ]}
                title="Our Alumni"
                subtitle="Our Alumni. Our Pride. Shaping the world with excellence."
            />

            {/* Stats Section */}
            <section ref={statsRef} className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="stat-card glass-card-stat text-center p-6 rounded-xl">
                                <div className="w-12 h-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-3">
                                    <i className={`${stat.icon} text-gray-700 text-xl`}></i>
                                </div>
                                <div className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</div>
                                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Alumni Success Stories */}
            <section ref={storiesRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Success Stories</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Alumni Success Stories</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Inspiring journeys of our distinguished graduates</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {alumniStories.map((alumni, idx) => (
                            <div key={idx} className="story-card glass-card-story rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                                <div className="flex items-start gap-4">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center flex-shrink-0">
                                        <i className="fas fa-user-graduate text-white text-2xl"></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start flex-wrap gap-2">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900">{alumni.name}</h3>
                                                <p className="text-sm text-gray-500">{alumni.batch}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-xs text-gray-400">Package</div>
                                                <div className="text-lg font-bold text-gray-800">{alumni.package}</div>
                                            </div>
                                        </div>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            <span className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                                                <i className="fas fa-building text-xs"></i>
                                                {alumni.company}
                                            </span>
                                            <span className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
                                                <i className="fas fa-briefcase text-xs"></i>
                                                {alumni.role}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-sm mt-3 italic">"{alumni.story}"</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters Section with Filter */}
            <section ref={recruitersRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Our Partners</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Top Recruiters</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Our alumni are placed in leading organizations across India and globally</p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveFilter(category)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === category
                                    ? 'bg-gray-900 text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Recruiters Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {filteredRecruiters.map((recruiter, idx) => (
                            <div
                                key={idx}
                                className="recruiter-card glass-card-recruiter rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="w-12 h-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition">
                                    <i className={`${recruiter.logo} text-gray-700 text-xl`}></i>
                                </div>
                                <h3 className="font-semibold text-gray-800 text-sm">{recruiter.name}</h3>
                                <span className="text-xs text-gray-400">{recruiter.category}</span>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <p className="text-gray-500 text-sm">
                            <i className="fas fa-plus-circle text-gray-600 mr-1"></i>
                            And 100+ more companies...
                        </p>
                    </div>
                </div>
            </section>

            {/* Alumni Testimonials Section */}
            <section ref={testimonialsRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <i className="fas fa-quote-right text-3xl text-gray-300 mb-3"></i>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">What Our Alumni Say</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Real experiences from our proud graduates</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        <div className="testimonial-card glass-card-testimonial rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-gray-800 to-gray-700 rounded-full flex items-center justify-center mb-4">
                                <i className="fas fa-user text-white text-2xl"></i>
                            </div>
                            <p className="text-gray-600 text-sm italic">"The faculty at IIMST is incredibly supportive. They helped me find my passion and guided me throughout."</p>
                            <h4 className="font-bold text-gray-900 mt-3">Vikram Singh</h4>
                            <p className="text-xs text-gray-400">MBA 2021 | Google</p>
                        </div>
                        <div className="testimonial-card glass-card-testimonial rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-gray-800 to-gray-700 rounded-full flex items-center justify-center mb-4">
                                <i className="fas fa-user text-white text-2xl"></i>
                            </div>
                            <p className="text-gray-600 text-sm italic">"Best decision I ever made. The placement support and industry exposure are unmatched."</p>
                            <h4 className="font-bold text-gray-900 mt-3">Neha Gupta</h4>
                            <p className="text-xs text-gray-400">BCA 2022 | Microsoft</p>
                        </div>
                        <div className="testimonial-card glass-card-testimonial rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 mx-auto bg-gradient-to-br from-gray-800 to-gray-700 rounded-full flex items-center justify-center mb-4">
                                <i className="fas fa-user text-white text-2xl"></i>
                            </div>
                            <p className="text-gray-600 text-sm italic">"The infrastructure, faculty, and opportunities at IIMST are world-class. Proud to be an alumnus."</p>
                            <h4 className="font-bold text-gray-900 mt-3">Rohit Mehta</h4>
                            <p className="text-xs text-gray-400">BBA 2022 | Deloitte</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Alumni Association Section */}
            <section className="py-20 bg-gray-900">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-white text-center md:text-left">
                            <h2 className="text-2xl md:text-3xl font-bold mb-2">Join Our Alumni Association</h2>
                            <p className="text-gray-400">Connect with 5000+ alumni across the globe</p>
                        </div>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <button className="px-6 py-2.5 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg">
                                <i className="fab fa-linkedin mr-2"></i>Connect on LinkedIn
                            </button>
                            <button className="px-6 py-2.5 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300">
                                Alumni Portal
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Want to Join Our Success Story?"
                subtitle="Take the first step towards a bright future"
                buttonText="Apply for Admission"
                buttonLink="/contact"
                dark={false}
            />

            <style>{`
                .glass-card-stat {
                    background: rgba(0, 0, 0, 0.02);
                    backdrop-filter: blur(4px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-story {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
                }
                
                .glass-card-story:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 20px 35px rgba(0, 0, 0, 0.1);
                }
                
                .glass-card-recruiter {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-recruiter:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
                    transform: translateY(-5px);
                }
                
                .glass-card-testimonial {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-testimonial:hover {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
            `}</style>
        </div>
    )
}

export default Alumni