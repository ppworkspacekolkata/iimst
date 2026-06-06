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
            {/* Hero Section - Premium Design (No style tag inside) */}
            <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100">
                {/* Animated Background Orbs */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-gray-300/20 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-20 right-10 w-60 h-60 bg-gray-400/10 rounded-full blur-3xl animate-float-slow [animation-delay:3s]"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gray-200/5 rounded-full blur-3xl animate-pulse-slow"></div>

                <div className="container mx-auto px-4 py-16 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        {/* Left Content */}
                        <div className="hero-left-content flex-1">
                            {/* Animated Badge */}
                            <div className="hero-badge inline-flex items-center gap-2 bg-gray-900/5 backdrop-blur-sm px-4 py-2 rounded-full mb-5 border border-gray-200/50 shadow-sm hover:shadow-md transition-all duration-300">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gray-900 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-gray-900"></span>
                                </span>
                                <span className="text-gray-800 text-xs font-medium tracking-wide">#1 Ranked Institute in Eastern India</span>
                            </div>

                            {/* Main Heading */}
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5">
                                Shape Your
                                <span className="relative inline-block">
                                    <span className="absolute inset-0 bg-gradient-to-r from-gray-800 to-gray-600 blur-2xl opacity-30"></span>
                                    <span className="relative text-transparent bg-clip-text bg-gradient-to-r from-gray-800 to-gray-600">
                                        Global Future
                                    </span>
                                </span>
                                <br />
                                <span className="relative inline-block mt-2">With IIMST</span>
                            </h1>

                            {/* Description */}
                            <p className="hero-desc text-base md:text-lg text-gray-600 mb-6 leading-relaxed max-w-lg">
                                Join the premier institute that nurtures talent, inspires innovation, and creates industry-ready professionals for the global marketplace. Your journey to excellence begins here.
                            </p>

                            {/* CTA Buttons */}
                            <div className="hero-buttons flex flex-wrap gap-4 mb-8">
                                <Link to="/contact">
                                    <button className="group relative px-6 py-3 bg-gray-900 text-white rounded-xl font-semibold overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                                        <span className="absolute inset-0 w-0 bg-gradient-to-r from-gray-800 to-gray-700 transition-all duration-500 ease-out group-hover:w-full"></span>
                                        <span className="relative flex items-center gap-2 z-10 text-sm">
                                            Apply Now
                                            <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform duration-300"></i>
                                        </span>
                                    </button>
                                </Link>
                                <Link to="/about">
                                    <button className="group px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 text-sm">
                                        Explore Programs
                                        <i className="fas fa-play ml-2 text-xs group-hover:translate-x-1 transition-transform duration-300 inline-block"></i>
                                    </button>
                                </Link>
                            </div>

                            {/* Trust Badges */}
                            <div className="hero-badges flex flex-wrap gap-3">
                                <div className="group flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">
                                        <i className="fas fa-check-circle text-gray-700 text-[10px]"></i>
                                    </div>
                                    <span className="text-xs text-gray-700 font-medium">AICTE Approved</span>
                                </div>
                                <div className="group flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">
                                        <i className="fas fa-check-circle text-gray-700 text-[10px]"></i>
                                    </div>
                                    <span className="text-xs text-gray-700 font-medium">MAKAUT Affiliated</span>
                                </div>
                                <div className="group flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                                    <div className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center">
                                        <i className="fas fa-star text-gray-700 text-[10px]"></i>
                                    </div>
                                    <span className="text-xs text-gray-700 font-medium">NAAC B+ Grade</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Side - Smaller Image Collage */}
                        <div className="hero-right-content flex-1 relative">
                            <div className="relative max-w-md mx-auto lg:max-w-full">
                                <div className="relative w-full max-w-[380px] md:max-w-[420px] lg:max-w-[480px] mx-auto">
                                    {/* Main Image Card - Smaller */}
                                    <div className="group relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-3xl">
                                        <img
                                            src="https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=600"
                                            alt="IIMST Campus"
                                            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                                        {/* Center Glass Info Box - Smaller */}
                                        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
                                            <div className="bg-black/60 backdrop-blur-md text-center p-4 rounded-xl border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                                <i className="fas fa-graduation-cap text-2xl text-white mb-2"></i>
                                                <h3 className="text-white font-bold text-base">Welcome to IIMST</h3>
                                                <p className="text-white/80 text-xs">Where dreams take flight</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Bottom Stats Card - Smaller */}
                                    <div className="absolute -bottom-6 left-4 right-4 bg-black/60 backdrop-blur-xl p-3 rounded-xl shadow-2xl border border-white/20 z-20">
                                        <div className="flex justify-between items-center">
                                            <div className="text-center flex-1 group cursor-pointer">
                                                <div className="text-lg font-bold text-white group-hover:scale-110 transition-transform duration-300">{counters.students}+</div>
                                                <div className="text-[10px] text-white/70 mt-0.5">Students</div>
                                            </div>
                                            <div className="w-px h-8 bg-white/20"></div>
                                            <div className="text-center flex-1 group cursor-pointer">
                                                <div className="text-lg font-bold text-white group-hover:scale-110 transition-transform duration-300">{counters.placements}%</div>
                                                <div className="text-[10px] text-white/70 mt-0.5">Placement</div>
                                            </div>
                                            <div className="w-px h-8 bg-white/20"></div>
                                            <div className="text-center flex-1 group cursor-pointer">
                                                <div className="text-lg font-bold text-white group-hover:scale-110 transition-transform duration-300">{counters.recruiters}+</div>
                                                <div className="text-[10px] text-white/70 mt-0.5">Recruiters</div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Floating Cards - Smaller */}
                                    <div className="absolute -top-4 -left-4 bg-black/55 backdrop-blur-md px-3 py-2 rounded-xl shadow-xl border border-white/25 z-30 animate-float">
                                        <div className="flex items-center gap-2">
                                            <div className="w-7 h-7 rounded-full bg-yellow-500/20 flex items-center justify-center">
                                                <i className="fas fa-trophy text-yellow-500 text-sm"></i>
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-white">Top Ranked</div>
                                                <div className="text-[10px] text-white/70">Top 10 in India</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="absolute -bottom-6 -right-4 bg-black/55 backdrop-blur-md px-3 py-2 rounded-xl shadow-xl border border-white/25 z-30 animate-float [animation-delay:1s]">
                                        <div className="flex items-center gap-2">
                                            <div className="flex gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <i key={i} className="fas fa-star text-yellow-400 text-[10px]"></i>
                                                ))}
                                            </div>
                                            <div>
                                                <div className="text-xs font-bold text-white">4.9/5</div>
                                                <div className="text-[10px] text-white/70">Rating</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="absolute top-1/4 -right-5 bg-black/55 backdrop-blur-md px-2 py-1.5 rounded-lg shadow-xl border border-white/25 z-30 animate-float [animation-delay:2s]">
                                        <div className="flex items-center gap-1.5">
                                            <i className="fas fa-user-graduate text-white text-[10px]"></i>
                                            <span className="text-white text-[10px] font-medium">8000+ Alumni</span>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-1/4 -left-5 bg-black/55 backdrop-blur-md px-2 py-1.5 rounded-lg shadow-xl border border-white/25 z-30 animate-float [animation-delay:1.5s]">
                                        <div className="flex items-center gap-1.5">
                                            <i className="fas fa-building text-white text-[10px]"></i>
                                            <span className="text-white text-[10px] font-medium">100+ Recruiters</span>
                                        </div>
                                    </div>

                                    {/* Scroll Indicator */}
                                    <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity duration-300">
                                        <span className="text-[10px] text-gray-500">Scroll to explore</span>
                                        <div className="w-4 h-6 border border-gray-400 rounded-full flex justify-center">
                                            <div className="w-0.5 h-1.5 bg-gray-500 rounded-full mt-1 animate-bounce"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Wave Divider */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                    <svg className="relative block w-full h-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-gray-50"></path>
                    </svg>
                </div>
            </section>


            {/* Stats Section */}
            {/* Stats Section - Premium Design */}
            <section ref={statsRef} className="py-20 relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>

                {/* Animated Gradient Orbs */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float-slow [animation-delay:3s]"></div>

                <div className="container mx-auto px-4 relative z-10">
                    {/* Section Label */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-chart-line text-white text-xs"></i>
                            <span className="text-white/80 text-xs font-medium tracking-wide">Our Achievements</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white">IIMST by Numbers</h2>
                        <p className="text-white/60 text-sm mt-2 max-w-md mx-auto">A journey of excellence and success</p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        {/* Stat 1 - Recruiters */}
                        <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                            <div className="w-14 h-14 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-white/20">
                                <i className="fas fa-building text-white text-xl"></i>
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1 counter">{counters.recruiters}+</div>
                            <div className="text-white/60 text-sm">Recruiters</div>
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                        {/* Stat 2 - Placement Rate */}
                        <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                            <div className="w-14 h-14 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-white/20">
                                <i className="fas fa-chart-line text-white text-xl"></i>
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">{counters.placements}%</div>
                            <div className="text-white/60 text-sm">Placement Rate</div>
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                        {/* Stat 3 - Alumni Network */}
                        <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                            <div className="w-14 h-14 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-white/20">
                                <i className="fas fa-users text-white text-xl"></i>
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">{counters.alumni}+</div>
                            <div className="text-white/60 text-sm">Alumni Network</div>
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                        {/* Stat 4 - Current Students */}
                        <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
                            <div className="w-14 h-14 mx-auto rounded-full bg-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 group-hover:bg-white/20">
                                <i className="fas fa-user-graduate text-white text-xl"></i>
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">{counters.students}+</div>
                            <div className="text-white/60 text-sm">Current Students</div>
                            <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-12 h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                    </div>

                    {/* Trust Bar */}
                    <div className="mt-12 pt-8 border-t border-white/10">
                        <div className="flex flex-wrap justify-center gap-6">
                            <div className="flex items-center gap-2">
                                <i className="fas fa-check-circle text-white/40 text-xs"></i>
                                <span className="text-white/50 text-xs">15+ Years of Excellence</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <i className="fas fa-check-circle text-white/40 text-xs"></i>
                                <span className="text-white/50 text-xs">50+ Expert Faculty</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <i className="fas fa-check-circle text-white/40 text-xs"></i>
                                <span className="text-white/50 text-xs">100+ Corporate Partners</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <i className="fas fa-check-circle text-white/40 text-xs"></i>
                                <span className="text-white/50 text-xs">25+ Global Tie-ups</span>
                            </div>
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
            {/* Placement Highlights Section - Premium Modern Design */}
            <section ref={placementRef} className="py-24 relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>

                {/* Animated Gradient Orbs */}
                <div className="absolute top-20 left-10 w-80 h-80 bg-white/5 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float-slow [animation-delay:3s]"></div>

                <div className="container mx-auto px-4 relative z-10">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-chart-line text-white text-xs"></i>
                            <span className="text-white/80 text-xs font-medium tracking-wide">Career Success</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white">Outstanding Placement Records</h2>
                        <p className="text-white/60 text-sm mt-2 max-w-md mx-auto">Our students consistently achieve remarkable career outcomes</p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8 items-stretch">
                        {/* Left Side - Stats Cards */}
                        <div className="placement-left flex-1 space-y-6">
                            {/* Highest CTC Card */}
                            <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <i className="fas fa-trophy text-white text-lg"></i>
                                        </div>
                                        <div>
                                            <div className="text-white font-semibold">Highest CTC</div>
                                            <div className="text-white/50 text-xs">Marketing Specialization</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-bold text-white">₹13<span className="text-lg"> LPA</span></div>
                                        <div className="text-white/40 text-xs">offered by Amazon</div>
                                    </div>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-1.5">
                                    <div className="bg-gradient-to-r from-white to-gray-400 h-1.5 rounded-full w-full"></div>
                                </div>
                            </div>

                            {/* Average CTC Card */}
                            <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <i className="fas fa-chart-line text-white text-lg"></i>
                                        </div>
                                        <div>
                                            <div className="text-white font-semibold">Average CTC</div>
                                            <div className="text-white/50 text-xs">Across All Programs</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-bold text-white">₹6.68<span className="text-lg"> LPA</span></div>
                                        <div className="text-white/40 text-xs">+25% growth YoY</div>
                                    </div>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-1.5">
                                    <div className="bg-gradient-to-r from-white to-gray-400 h-1.5 rounded-full w-3/4"></div>
                                </div>
                            </div>

                            {/* Placement Rate Card */}
                            <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                            <i className="fas fa-building text-white text-lg"></i>
                                        </div>
                                        <div>
                                            <div className="text-white font-semibold">Placement Rate</div>
                                            <div className="text-white/50 text-xs">Successful Placements</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-3xl font-bold text-white">98<span className="text-lg">%</span></div>
                                        <div className="text-white/40 text-xs">of eligible students</div>
                                    </div>
                                </div>
                                <div className="w-full bg-white/10 rounded-full h-1.5">
                                    <div className="bg-gradient-to-r from-white to-gray-400 h-1.5 rounded-full w-[98%]"></div>
                                </div>
                            </div>

                            {/* View Details Button */}
                            <Link to="/placements">
                                <button className="group w-full mt-4 px-6 py-3 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 flex items-center justify-center gap-2">
                                    View Full Placement Details
                                    <i className="fas fa-arrow-right text-sm group-hover:translate-x-1 transition-transform duration-300"></i>
                                </button>
                            </Link>
                        </div>

                        {/* Right Side - Top Recruiters Grid */}
                        <div className="placement-right flex-1">
                            <div className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-500 h-full">
                                {/* Header with Decoration */}
                                <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/10">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                                            <i className="fas fa-handshake text-white text-sm"></i>
                                        </div>
                                        <h3 className="text-white font-bold text-lg">Top Recruiters</h3>
                                    </div>
                                    <span className="text-white/40 text-xs">2024-25 Season</span>
                                </div>

                                {/* Recruiters Grid - 3x4 Layout */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {[
                                        { name: 'Deloitte', icon: 'fas fa-chart-line', color: 'hover:border-white/30' },
                                        { name: 'KPMG', icon: 'fas fa-chart-pie', color: 'hover:border-white/30' },
                                        { name: 'EY', icon: 'fas fa-briefcase', color: 'hover:border-white/30' },
                                        { name: 'PwC', icon: 'fas fa-chart-line', color: 'hover:border-white/30' },
                                        { name: 'Amazon', icon: 'fab fa-amazon', color: 'hover:border-white/30' },
                                        { name: 'Microsoft', icon: 'fab fa-microsoft', color: 'hover:border-white/30' },
                                        { name: 'TCS', icon: 'fas fa-building', color: 'hover:border-white/30' },
                                        { name: 'Infosys', icon: 'fas fa-code', color: 'hover:border-white/30' },
                                        { name: 'Accenture', icon: 'fas fa-chart-line', color: 'hover:border-white/30' },
                                        { name: 'IBM', icon: 'fab fa-ibm', color: 'hover:border-white/30' },
                                        { name: 'ICICI Bank', icon: 'fas fa-university', color: 'hover:border-white/30' },
                                        { name: 'HDFC Bank', icon: 'fas fa-university', color: 'hover:border-white/30' },
                                    ].map((company, idx) => (
                                        <div
                                            key={idx}
                                            className={`group/company flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/5 ${company.color} transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5`}
                                        >
                                            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                                                <i className={`${company.icon} text-white text-[10px]`}></i>
                                            </div>
                                            <span className="text-white/80 text-xs font-medium">{company.name}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* View All Link */}
                                <div className="mt-5 pt-4 border-t border-white/10">
                                    <Link to="/placements" className="group inline-flex items-center gap-2 text-white/50 hover:text-white text-xs transition-all duration-300">
                                        View all 200+ recruiters
                                        <i className="fas fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform duration-300"></i>
                                    </Link>
                                </div>
                            </div>

                            {/* Placement Stats Badge */}
                            <div className="mt-4 flex items-center justify-between gap-3">
                                <div className="flex-1 bg-white/5 backdrop-blur-sm rounded-xl px-4 py-3 text-center border border-white/5">
                                    <div className="text-white font-bold text-lg">450+</div>
                                    <div className="text-white/40 text-[10px]">Job Offers</div>
                                </div>
                                <div className="flex-1 bg-white/5 backdrop-blur-sm rounded-xl px-4 py-3 text-center border border-white/5">
                                    <div className="text-white font-bold text-lg">100+</div>
                                    <div className="text-white/40 text-[10px]">Companies</div>
                                </div>
                                <div className="flex-1 bg-white/5 backdrop-blur-sm rounded-xl px-4 py-3 text-center border border-white/5">
                                    <div className="text-white font-bold text-lg">25+</div>
                                    <div className="text-white/40 text-[10px]">Dream Offers</div>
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