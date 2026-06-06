import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CTA from '../components/CTA'

gsap.registerPlugin(ScrollTrigger)

const Home = () => {
    const [counterStarted, setCounterStarted] = useState(false)
    const [counters, setCounters] = useState({
        recruiters: 0,
        placements: 0,
        alumni: 0,
        students: 0
    })

    const statsRef = useRef(null)
    const heroRef = useRef(null)
    const featuresRef = useRef(null)
    const programsRef = useRef(null)
    const placementRef = useRef(null)
    const campusRef = useRef(null)
    const testimonialRef = useRef(null)
    const integrationsRef = useRef(null)
    const collaborationRef = useRef(null)

    // Counter Animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !counterStarted) {
                    setCounterStarted(true)
                    const animateCounter = (target, setter) => {
                        let start = 0
                        const increment = target / 50
                        const timer = setInterval(() => {
                            start += increment
                            if (start >= target) {
                                setter(target)
                                clearInterval(timer)
                            } else {
                                setter(Math.floor(start))
                            }
                        }, 20)
                    }
                    animateCounter(1200, (val) => setCounters(prev => ({ ...prev, recruiters: val })))
                    animateCounter(98, (val) => setCounters(prev => ({ ...prev, placements: val })))
                    animateCounter(8000, (val) => setCounters(prev => ({ ...prev, alumni: val })))
                    animateCounter(3500, (val) => setCounters(prev => ({ ...prev, students: val })))
                }
            },
            { threshold: 0.3 }
        )
        if (statsRef.current) observer.observe(statsRef.current)
        return () => observer.disconnect()
    }, [counterStarted])

    // GSAP Animations
    useEffect(() => {
        // Hero Section Left Content Animation
        const heroTl = gsap.timeline()
        heroTl.fromTo('.hero-left-content',
            { opacity: 0, x: -50 },
            { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
        )
        heroTl.fromTo('.hero-badge',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, "-=0.8"
        )
        heroTl.fromTo('.hero-title',
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, "-=0.5"
        )
        heroTl.fromTo('.hero-desc',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, "-=0.5"
        )
        heroTl.fromTo('.hero-buttons',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, "-=0.4"
        )
        heroTl.fromTo('.hero-badges',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' }, "-=0.3"
        )

        // Hero Right Side - Compact Image with Glass Cards
        gsap.fromTo('.hero-right-content',
            { opacity: 0, x: 50, scale: 0.9 },
            { opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'back.out(0.4)' }
        )

        // Floating Glass Cards Animation
        gsap.to('.floating-card-1', {
            y: -15,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut'
        })
        gsap.to('.floating-card-2', {
            y: -12,
            duration: 2.5,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut',
            delay: 0.5
        })
        gsap.to('.floating-card-3', {
            y: -18,
            duration: 3.5,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut',
            delay: 1
        })
        gsap.to('.floating-card-4', {
            x: -8,
            y: -10,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: 'power1.inOut',
            delay: 1.5
        })

        // Stats Section Animation
        gsap.fromTo('.stat-card',
            { opacity: 0, y: 50, scale: 0.9 },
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

        // Features Section Animation
        gsap.fromTo('.feature-card',
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.12,
                scrollTrigger: {
                    trigger: featuresRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        // Programs Section Animation
        gsap.fromTo('.program-card',
            { opacity: 0, scale: 0.9, y: 30 },
            {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: programsRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        // Placement Section Animation
        gsap.fromTo('.placement-left',
            { opacity: 0, x: -50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: placementRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )
        gsap.fromTo('.placement-right',
            { opacity: 0, x: 50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: placementRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        // Campus Section Animation
        gsap.fromTo('.campus-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.08,
                scrollTrigger: {
                    trigger: campusRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        // Integrations Section Animation
        gsap.fromTo('.integration-card',
            { opacity: 0, scale: 0.9 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                stagger: 0.05,
                scrollTrigger: {
                    trigger: integrationsRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        // Collaboration Section Animation
        gsap.fromTo('.collaboration-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: collaborationRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        // Testimonial Section Animation
        gsap.fromTo('.testimonial-card',
            { opacity: 0, scale: 0.95 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.6,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: testimonialRef.current,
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

    const features = [
        { icon: 'fas fa-rocket', title: 'Industry Ready Curriculum', desc: 'Programs designed with direct input from industry leaders' },
        { icon: 'fas fa-users', title: 'Expert Faculty', desc: 'Learn from experienced professionals and academic experts' },
        { icon: 'fas fa-chart-line', title: '100% Placement Track', desc: 'Strong placement record with top multinational companies' },
        { icon: 'fas fa-globe-asia', title: 'Global Opportunities', desc: 'International exposure and exchange programs' },
        { icon: 'fas fa-microchip', title: 'Smart Campus', desc: 'Tech-enabled learning with modern infrastructure' },
        { icon: 'fas fa-handshake', title: 'Corporate Connect', desc: 'Regular industry visits and guest lectures' }
    ]

    const programs = [
        { name: 'MBA', icon: 'fas fa-chart-line', path: '/mba', desc: 'Master of Business Administration', duration: '2 Years', placements: '98%' },
        { name: 'BBA', icon: 'fas fa-building', path: '/bba', desc: 'Bachelor of Business Administration', duration: '3 Years', placements: '92%' },
        { name: 'BCA', icon: 'fas fa-laptop-code', path: '/bca', desc: 'Bachelor of Computer Applications', duration: '3 Years', placements: '94%' },
        { name: 'PGDM', icon: 'fas fa-graduation-cap', path: '/pgdm', desc: 'Post Graduate Diploma in Management', duration: '2 Years', placements: '96%' }
    ]

    const integrations = [
        'TCS', 'Infosys', 'Wipro', 'Accenture', 'Deloitte',
        'ICICI Bank', 'HDFC Bank', 'Amazon', 'IBM', 'Cognizant'
    ]

    const collaborators = [
        { name: 'Dr. Anil Sharma', role: 'Academic Director', icon: 'fas fa-user-tie' },
        { name: 'Prof. Meera Das', role: 'Dean Academics', icon: 'fas fa-chalkboard-user' },
        { name: 'Mr. Rajesh Khanna', role: 'Placement Director', icon: 'fas fa-briefcase' },
        { name: 'Dr. Smita Roy', role: 'Research Head', icon: 'fas fa-flask' }
    ]

    const campusHighlights = [
        { icon: 'fas fa-wifi', title: 'High-Speed WiFi', desc: 'Campus-wide connectivity' },
        { icon: 'fas fa-book', title: 'Digital Library', desc: '50,000+ online resources' },
        { icon: 'fas fa-dumbbell', title: 'Sports Complex', desc: 'Indoor and outdoor facilities' },
        { icon: 'fas fa-bus', title: 'Transport Facility', desc: 'City-wide bus service' },
        { icon: 'fas fa-utensils', title: 'Multi-Cuisine Cafeteria', desc: 'Healthy and hygienic food' },
        { icon: 'fas fa-shield-alt', title: '24/7 Security', desc: 'CCTV surveillance and security' }
    ]

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section */}
            <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-50 to-white">
                <div className="container mx-auto px-4 py-16 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        {/* Left Content */}
                        <div className="hero-left-content flex-1">
                            <div className="hero-badge inline-flex items-center gap-2 bg-gray-900/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                                <span className="w-2 h-2 bg-gray-900 rounded-full animate-pulse"></span>
                                <span className="text-gray-800 text-sm font-medium">#1 Ranked Institute in Eastern India</span>
                            </div>
                            <h1 className="hero-title text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                                Shape Your
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-600">
                                    Global Future
                                </span>
                                <br />
                                With IIMST
                            </h1>
                            <p className="hero-desc text-lg text-gray-600 mb-8 leading-relaxed max-w-lg">
                                Join the premier institute that nurtures talent and creates industry-ready professionals.
                            </p>
                            <div className="hero-buttons flex flex-wrap gap-4 mb-10">
                                <Link to="/contact">
                                    <button className="group px-8 py-3.5 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 shadow-lg flex items-center gap-2">
                                        Apply Now
                                        <i className="fas fa-arrow-right group-hover:translate-x-1 transition"></i>
                                    </button>
                                </Link>
                                <Link to="/about">
                                    <button className="px-8 py-3.5 border border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300">
                                        Explore Programs
                                    </button>
                                </Link>
                            </div>
                            <div className="hero-badges flex flex-wrap gap-4">
                                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                                    <i className="fas fa-check-circle text-gray-700 text-sm"></i>
                                    <span className="text-sm text-gray-700">AICTE Approved</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                                    <i className="fas fa-check-circle text-gray-700 text-sm"></i>
                                    <span className="text-sm text-gray-700">MAKAUT Affiliated</span>
                                </div>
                                <div className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
                                    <i className="fas fa-star text-gray-700 text-sm"></i>
                                    <span className="text-sm text-gray-700">NAAC B+ Grade</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Image with Glass Morphism */}
                        <div className="hero-right-content flex-1 relative">
                            <div className="relative max-w-md mx-auto lg:max-w-full">
                                <div className="relative w-full max-w-[400px] md:max-w-[500px] lg:max-w-[600px] mx-auto">
                                    <div className="glass-card-image-main rounded-2xl overflow-hidden shadow-2xl">
                                        <img
                                            src="https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=600"
                                            alt="IIMST Campus"
                                            className="w-full h-auto object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                                    </div>
                                    <div className="absolute -bottom-6 left-4 right-4 glass-card-stats-premium p-4 rounded-xl shadow-xl">
                                        <div className="flex justify-between items-center">
                                            <div className="text-center flex-1">
                                                <div className="text-xl font-bold text-white">{counters.students}+</div>
                                                <div className="text-xs text-white/70">Students</div>
                                            </div>
                                            <div className="w-px h-10 bg-white/30"></div>
                                            <div className="text-center flex-1">
                                                <div className="text-xl font-bold text-white">{counters.placements}%</div>
                                                <div className="text-xs text-white/70">Placement</div>
                                            </div>
                                            <div className="w-px h-10 bg-white/30"></div>
                                            <div className="text-center flex-1">
                                                <div className="text-xl font-bold text-white">{counters.recruiters}+</div>
                                                <div className="text-xs text-white/70">Recruiters</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="floating-card-1 absolute -top-4 -left-4 glass-card-floating-premium px-3 py-2 rounded-xl shadow-xl">
                                        <div className="flex items-center gap-2">
                                            <i className="fas fa-trophy text-xl text-yellow-500"></i>
                                            <div>
                                                <div className="text-xs font-bold text-white">Top Ranked</div>
                                                <div className="text-[10px] text-white/70">Top 10 in India</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="floating-card-2 absolute -bottom-4 -right-4 glass-card-floating-premium px-3 py-2 rounded-xl shadow-xl">
                                        <div className="flex items-center gap-2">
                                            <div className="flex gap-0.5">
                                                <i className="fas fa-star text-yellow-400 text-xs"></i>
                                                <i className="fas fa-star text-yellow-400 text-xs"></i>
                                                <i className="fas fa-star text-yellow-400 text-xs"></i>
                                                <i className="fas fa-star text-yellow-400 text-xs"></i>
                                                <i className="fas fa-star text-yellow-400 text-xs"></i>
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-white">4.9/5</div>
                                                <div className="text-[10px] text-white/70">Rating</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section ref={statsRef} className="py-16 bg-gray-900">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="stat-card glass-card-dark text-center p-6 rounded-2xl">
                            <div className="text-3xl md:text-4xl font-bold text-white">{counters.recruiters}+</div>
                            <div className="text-gray-300 text-sm mt-2">Recruiters</div>
                        </div>
                        <div className="stat-card glass-card-dark text-center p-6 rounded-2xl">
                            <div className="text-3xl md:text-4xl font-bold text-white">{counters.placements}%</div>
                            <div className="text-gray-300 text-sm mt-2">Placement Rate</div>
                        </div>
                        <div className="stat-card glass-card-dark text-center p-6 rounded-2xl">
                            <div className="text-3xl md:text-4xl font-bold text-white">{counters.alumni}+</div>
                            <div className="text-gray-300 text-sm mt-2">Alumni Network</div>
                        </div>
                        <div className="stat-card glass-card-dark text-center p-6 rounded-2xl">
                            <div className="text-3xl md:text-4xl font-bold text-white">{counters.students}+</div>
                            <div className="text-gray-300 text-sm mt-2">Current Students</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section ref={featuresRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Why Choose Us</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">What Makes IIMST Different?</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Discover the unique advantages that set us apart</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, idx) => (
                            <div key={idx} className="feature-card glass-card-feature rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center mb-4">
                                    <i className={`${feature.icon} text-white text-2xl`}></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Programs Section */}
            <section ref={programsRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Academic Excellence</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Our Flagship Programs</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Choose from our industry-aligned programs</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {programs.map((program, idx) => (
                            <Link key={idx} to={program.path}>
                                <div className="program-card glass-card-program rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center mb-4">
                                        <i className={`${program.icon} text-white text-2xl`}></i>
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{program.name}</h3>
                                    <p className="text-gray-500 text-sm mb-3">{program.desc}</p>
                                    <div className="flex justify-between items-center text-xs text-gray-400">
                                        <span>{program.duration}</span>
                                        <span>Placement: {program.placements}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Integrations Section */}
            <section ref={integrationsRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Our Partners</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Top Recruiting Partners</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">We collaborate with leading companies</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {integrations.map((company, idx) => (
                            <div key={idx} className="integration-card glass-card-integration rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-12 h-12 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-2">
                                    <i className="fas fa-building text-gray-600 text-lg"></i>
                                </div>
                                <span className="text-sm font-medium text-gray-700">{company}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Collaboration Section */}
            <section ref={collaborationRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Leadership</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Our Leadership Team</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Meet the visionaries driving excellence</p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6">
                        {collaborators.map((person, idx) => (
                            <div key={idx} className="collaboration-card glass-card-collab rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2">
                                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-gray-800 to-gray-700 rounded-full flex items-center justify-center mb-4">
                                    <i className={`${person.icon} text-white text-3xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900">{person.name}</h3>
                                <p className="text-gray-500 text-sm">{person.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Placement Highlights */}
            <section ref={placementRef} className="py-20 bg-gray-900">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="placement-left flex-1">
                            <span className="text-gray-400 text-sm uppercase tracking-wider">Career Success</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mt-2 mb-4">Outstanding Placement Records</h2>
                            <p className="text-gray-300 mb-6">Our students consistently achieve remarkable career outcomes.</p>
                            <div className="space-y-4">
                                <div className="glass-card-dark rounded-xl p-5">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-semibold text-white">Highest CTC</span>
                                        <span className="text-2xl font-bold text-white">₹13 LPA</span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2">
                                        <div className="bg-white h-2 rounded-full w-full"></div>
                                    </div>
                                </div>
                                <div className="glass-card-dark rounded-xl p-5">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-semibold text-white">Average CTC</span>
                                        <span className="text-2xl font-bold text-white">₹6.68 LPA</span>
                                    </div>
                                    <div className="w-full bg-gray-700 rounded-full h-2">
                                        <div className="bg-white h-2 rounded-full w-3/4"></div>
                                    </div>
                                </div>
                            </div>
                            <Link to="/placements">
                                <button className="mt-6 px-6 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition">
                                    View Details <i className="fas fa-arrow-right ml-2"></i>
                                </button>
                            </Link>
                        </div>
                        <div className="placement-right flex-1">
                            <div className="glass-card rounded-2xl p-6">
                                <h3 className="text-xl font-bold text-white mb-4">Top Recruiters</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {['TCS', 'Infosys', 'Wipro', 'Accenture', 'Deloitte', 'ICICI', 'HDFC', 'Amazon', 'IBM', 'Cognizant'].map((company, idx) => (
                                        <div key={idx} className="glass-card-dark rounded-lg px-3 py-2 text-center text-white text-sm">
                                            {company}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Campus Facilities */}
            <section ref={campusRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Infrastructure</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">World-Class Campus Facilities</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">State-of-the-art environment for learning</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {campusHighlights.map((highlight, idx) => (
                            <div key={idx} className="campus-card glass-card-campus rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-gray-800 to-gray-700 rounded-2xl flex items-center justify-center mb-4">
                                    <i className={`${highlight.icon} text-white text-2xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{highlight.title}</h3>
                                <p className="text-gray-500 text-sm">{highlight.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section ref={testimonialRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Testimonials</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">What Our Students Say</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Success stories from our proud alumni</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        {[
                            { name: 'Rahul Sharma', batch: 'MBA 2024', company: 'Amazon', quote: 'The facilities at IIMST are world-class. The faculty support is exceptional.' },
                            { name: 'Priya Patel', batch: 'BCA 2024', company: 'TCS', quote: 'IIMST transformed my career. The placement support helped me achieve my goals.' },
                            { name: 'Amit Kumar', batch: 'BBA 2023', company: 'Deloitte', quote: 'Best decision of my life. The opportunities here are unmatched.' }
                        ].map((testimonial, idx) => (
                            <div key={idx} className="testimonial-card glass-card-testimonial rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2">
                                <i className="fas fa-quote-left text-3xl text-gray-400 mb-4"></i>
                                <p className="text-gray-600 text-sm italic mb-4">"{testimonial.quote}"</p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-gray-800 to-gray-700 rounded-full flex items-center justify-center text-white">
                                        <i className="fas fa-user text-sm"></i>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{testimonial.name}</h4>
                                        <p className="text-xs text-gray-500">{testimonial.batch} | {testimonial.company}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Begin Your Journey Today"
                subtitle="Admissions open for 2026-27 academic year"
                buttonText="Apply for Admission"
                buttonLink="/contact"
                dark={true}
            />
        </div>
    )
}

export default Home

// Styles
const styles = document.createElement('style')
styles.textContent = `
    .glass-card-dark {
        background: rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.1);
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

    .glass-card-program {
        background: rgba(255, 255, 255, 0.8);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(0, 0, 0, 0.05);
    }

    .glass-card-program:hover {
        background: rgba(255, 255, 255, 0.95);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    }

    .glass-card-integration {
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(0, 0, 0, 0.05);
    }

    .glass-card-integration:hover {
        background: rgba(255, 255, 255, 1);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
    }

    .glass-card-collab {
        background: rgba(255, 255, 255, 0.85);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(0, 0, 0, 0.05);
    }

    .glass-card-collab:hover {
        background: rgba(255, 255, 255, 0.95);
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
    }

    .glass-card-campus {
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(0, 0, 0, 0.05);
    }

    .glass-card-campus:hover {
        background: rgba(255, 255, 255, 1);
        box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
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

    .glass-card-image-main {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(2px);
        border: 1px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 25px 45px rgba(0, 0, 0, 0.2);
    }

    .glass-card-stats-premium {
        background: rgba(0, 0, 0, 0.6);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .glass-card-floating-premium {
        background: rgba(0, 0, 0, 0.55);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.25);
    }

    .glass-card {
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .floating-card-1 { animation: float1 4s ease-in-out infinite; }
    .floating-card-2 { animation: float2 3.5s ease-in-out infinite; }

    @keyframes float1 {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-15px); }
    }

    @keyframes float2 {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-12px); }
    }
`
document.head.appendChild(styles)