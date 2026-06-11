import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
    const [counterStarted, setCounterStarted] = useState(false);
    const [counters, setCounters] = useState({
        recruiters: 0,
        placements: 0,
        alumni: 0,
        students: 0
    });

    const statsRef = useRef(null);
    const heroRef = useRef(null);
    const featuresRef = useRef(null);
    const programsRef = useRef(null);
    const placementRef = useRef(null);
    const campusRef = useRef(null);
    const testimonialRef = useRef(null);
    const recruitersRef = useRef(null);

    // Data extracted from images
    const features = [
        { icon: 'fas fa-rocket', title: '100% Placement Support', desc: 'Guaranteed career support with 1000+ recruiters' },
        { icon: 'fas fa-microchip', title: 'Modern Infrastructure', desc: 'State-of-the-art facilities and smart classrooms' },
        { icon: 'fas fa-globe-asia', title: 'Global Exposure', desc: 'International opportunities and global learning' },
        { icon: 'fas fa-chalkboard-user', title: 'Quality Education', desc: 'Industry-aligned curriculum with expert faculty' },
        { icon: 'fas fa-flask', title: 'Practical Learning', desc: 'Hands-on experience with real-world projects' },
        { icon: 'fas fa-chart-line', title: 'Career Excellence', desc: 'Dedicated career guidance and corporate mentorship' }
    ];

    const programs = [
        { name: 'MBA', icon: 'fas fa-chart-line', path: '/mba', desc: 'Master of Business Administration', duration: '2 Years', placement: '13 LPA' },
        { name: 'Marketing', icon: 'fas fa-bullhorn', path: '/marketing', desc: 'Marketing Specialization', duration: '2 Years', placement: '13 LPA' },
        { name: 'Finance', icon: 'fas fa-chart-pie', path: '/finance', desc: 'Finance Specialization', duration: '2 Years', placement: '12.32 LPA' },
        { name: 'HRM', icon: 'fas fa-users', path: '/hrm', desc: 'HRM Specialization', duration: '2 Years', placement: '8.92 LPA' }
    ];

    const placementStats = {
        highestMarketing: 13,
        highestFinance: 12.32,
        highestHRM: 8.92,
        averageCTC: 6.68,
        jobOpportunities: 800,
        recruiters: 1000,
        regionalOpp: 200
    };

    const campusHighlights = [
        { icon: 'fas fa-wifi', title: 'Smart Campus', desc: 'High-speed WiFi & digital learning' },
        { icon: 'fas fa-book', title: 'Digital Library', desc: 'Online resources & e-books' },
        { icon: 'fas fa-dumbbell', title: 'Sports Complex', desc: 'Indoor & outdoor facilities' },
        { icon: 'fas fa-bus', title: 'Transport Facility', desc: 'City-wide bus service' },
        { icon: 'fas fa-utensils', title: 'Cafeteria', desc: 'Multi-cuisine hygienic food' },
        { icon: 'fas fa-shield-alt', title: '24/7 Security', desc: 'CCTV surveillance & security' }
    ];

    const locations = [
        { name: 'Ghola, Sodepur', type: 'Main Campus' },
        { name: 'Newtown', type: 'Campus' },
        { name: 'Moulali, Kolkata', type: 'City Office' }
    ];

    // Recruiters with reliable logo URLs (using CDN and fallback)
    const topRecruiters = [
        { name: 'TCS', logo: 'https://cdn.simpleicons.org/tcs', color: '#0F62AC', initial: 'T' },
        { name: 'Infosys', logo: 'https://cdn.simpleicons.org/infosys', color: '#0077B6', initial: 'I' },
        { name: 'Wipro', logo: 'https://cdn.simpleicons.org/wipro', color: '#6C3B2A', initial: 'W' },
        { name: 'Accenture', logo: 'https://cdn.simpleicons.org/accenture', color: '#A100FF', initial: 'A' },

        // Fixed
        { name: 'Deloitte', logo: 'https://1000logos.net/wp-content/uploads/2019/08/Deloitte-Logo-2003.png', color: '#86BC25', initial: 'D' },

        { name: 'ICICI Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg', color: '#F37022', initial: 'I' },
        { name: 'HDFC Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg', color: '#004A7C', initial: 'H' },
        { name: 'Axis Bank', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Axis_Bank_logo.svg', color: '#FF6B00', initial: 'A' },

        // Fixed
        { name: 'KPMG', logo: 'https://logos-world.net/wp-content/uploads/2022/08/KPMG-Symbol.png', color: '#00338D', initial: 'K' },

        { name: 'Amazon', logo: 'https://static.vecteezy.com/system/resources/thumbnails/019/766/240/small/amazon-logo-amazon-icon-transparent-free-png.png', color: '#FF9900', initial: 'A' },
        { name: 'IBM', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/1280px-IBM_logo.svg.png', color: '#052FAD', initial: 'I' },
        { name: 'Cognizant', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQszCUovhqzglSczyWYVkeuQthyQ_AwVX1zxw&s', color: '#1A3464', initial: 'C' },

        // Fixed
        { name: 'Capgemini', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Capgemini_201x_logo.svg', color: '#0070AD', initial: 'C' },

        // Fixed
        { name: 'Asian Paints', logo: 'https://p1.hiclipart.com/preview/677/795/664/background-orange-logo-badge-orange-sa-asian-paints-ltd-text-line-symbol-png-clipart.jpg', color: '#EC1C24', initial: 'A' },

        { name: 'Airtel', logo: 'https://cdn.simpleicons.org/airtel', color: '#DA291C', initial: 'A' },

        // Fixed
        { name: 'IndiGo', logo: 'https://seekvectorlogo.com/wp-content/uploads/2022/01/indigo-vector-logo-2022.png', color: '#0F4C81', initial: 'I' }
    ];

    // Counter Animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !counterStarted) {
                    setCounterStarted(true);
                    const animateCounter = (target, setter) => {
                        let start = 0;
                        const increment = target / 50;
                        const timer = setInterval(() => {
                            start += increment;
                            if (start >= target) {
                                setter(target);
                                clearInterval(timer);
                            } else {
                                setter(Math.floor(start));
                            }
                        }, 20);
                    };
                    animateCounter(placementStats.recruiters, (val) => setCounters(prev => ({ ...prev, recruiters: val })));
                    animateCounter(98, (val) => setCounters(prev => ({ ...prev, placements: val })));
                    animateCounter(8000, (val) => setCounters(prev => ({ ...prev, alumni: val })));
                    animateCounter(3500, (val) => setCounters(prev => ({ ...prev, students: val })));
                }
            },
            { threshold: 0.3 }
        );
        if (statsRef.current) observer.observe(statsRef.current);
        return () => observer.disconnect();
    }, [counterStarted, placementStats.recruiters]);

    // GSAP Animations
    useEffect(() => {
        const heroTl = gsap.timeline();
        heroTl.fromTo('.hero-left', { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 1, ease: 'power3.out' });
        heroTl.fromTo('.hero-badge', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.8");
        heroTl.fromTo('.hero-title', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5");
        heroTl.fromTo('.hero-desc', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.5");
        heroTl.fromTo('.hero-buttons', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4");
        gsap.fromTo('.hero-right', { opacity: 0, x: 50, scale: 0.9 }, {
            opacity: 1, x: 0, scale: 1, duration: 1.2, ease: 'back.out(0.4)'
        });

        gsap.fromTo('.stat-card', { opacity: 0, y: 50 }, {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.15,
            scrollTrigger: { trigger: statsRef.current, start: 'top 85%', toggleActions: 'play none none reverse' }
        });

        gsap.fromTo('.feature-card', { opacity: 0, y: 50 }, {
            opacity: 1, y: 0, duration: 0.8, stagger: 0.12,
            scrollTrigger: { trigger: featuresRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });

        gsap.fromTo('.program-card', { opacity: 0, scale: 0.9 }, {
            opacity: 1, scale: 1, duration: 0.6, stagger: 0.1,
            scrollTrigger: { trigger: programsRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });

        gsap.fromTo('.placement-left', { opacity: 0, x: -50 }, {
            opacity: 1, x: 0, duration: 0.8,
            scrollTrigger: { trigger: placementRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });

        gsap.fromTo('.placement-right', { opacity: 0, x: 50 }, {
            opacity: 1, x: 0, duration: 0.8,
            scrollTrigger: { trigger: placementRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });

        gsap.fromTo('.campus-card', { opacity: 0, y: 40 }, {
            opacity: 1, y: 0, duration: 0.6, stagger: 0.08,
            scrollTrigger: { trigger: campusRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });

        gsap.fromTo('.recruiter-item', { opacity: 0, scale: 0.9 }, {
            opacity: 1, scale: 1, duration: 0.4, stagger: 0.03,
            scrollTrigger: { trigger: recruitersRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });

        gsap.fromTo('.testimonial-card', { opacity: 0, scale: 0.95 }, {
            opacity: 1, scale: 1, duration: 0.6, stagger: 0.15,
            scrollTrigger: { trigger: testimonialRef.current, start: 'top 80%', toggleActions: 'play none none reverse' }
        });

        return () => { ScrollTrigger.getAll().forEach(trigger => trigger.kill()); };
    }, []);

    // State for logo errors
    const [logoErrors, setLogoErrors] = useState({});

    const handleLogoError = (companyName) => {
        setLogoErrors(prev => ({ ...prev, [companyName]: true }));
    };

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section */}
            <section ref={heroRef}
                className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100">
                <div className="absolute top-20 left-10 w-72 h-72 bg-amber-100/40 rounded-full blur-3xl animate-pulse"></div>
                <div
                    className="absolute bottom-20 right-10 w-60 h-60 bg-amber-50/30 rounded-full blur-3xl animate-pulse [animation-delay:3s]">
                </div>
                <div className="container mx-auto px-4 py-16 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        {/* Left Content */}
                        <div className="hero-left flex-1">
                            <div
                                className="hero-badge inline-flex items-center gap-2 bg-amber-50/80 backdrop-blur-sm px-4 py-2 rounded-full mb-5 border border-amber-200/50">
                                <span className="relative flex h-2 w-2">
                                    <span
                                        className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-600 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
                                </span>
                                <span className="text-amber-800 text-xs font-medium tracking-wide">IIMST | Unit of AGPC
                                    Foundation</span>
                            </div>
                            <h1
                                className="hero-title text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-5">
                                Shaping Future
                                <span className="relative inline-block ml-2">
                                    <span
                                        className="absolute inset-0 bg-gradient-to-r from-amber-600 to-amber-500 blur-2xl opacity-30"></span>
                                    <span
                                        className="relative text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-amber-600">Leaders</span>
                                </span>
                                <br />
                                <span>For A Global Tomorrow</span>
                            </h1>
                            <p className="hero-desc text-base md:text-lg text-slate-600 mb-6 leading-relaxed max-w-lg">
                                At IIMST, we nurture talent, inspire innovation and equip students with the skills and knowledge
                                to excel in a dynamic world.
                                AICTE approved & MAKAUT affiliated with NAAC 'B+' Grade.
                            </p>
                            <div className="hero-buttons flex flex-wrap gap-4 mb-8">
                                <Link to="/contact">
                                    <button
                                        className="group relative px-6 py-3 bg-amber-600 text-white rounded-xl font-semibold overflow-hidden shadow-lg hover:shadow-amber-200/50 transition-all duration-300">
                                        <span className="relative flex items-center gap-2 z-10 text-sm">
                                            Enroll Now! <i
                                                className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
                                        </span>
                                    </button>
                                </Link>
                                <Link to="/about">
                                    <button
                                        className="group px-6 py-3 border-2 border-amber-200 text-amber-700 rounded-xl font-semibold hover:bg-amber-600 hover:text-white hover:border-amber-600 transition-all duration-300 text-sm">
                                        Explore Programs <i className="fas fa-play ml-2 text-xs"></i>
                                    </button>
                                </Link>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <div
                                    className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-slate-100">
                                    <i className="fas fa-check-circle text-amber-600 text-xs"></i>
                                    <span className="text-xs text-slate-700 font-medium">AICTE Approved</span>
                                </div>
                                <div
                                    className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-slate-100">
                                    <i className="fas fa-check-circle text-amber-600 text-xs"></i>
                                    <span className="text-xs text-slate-700 font-medium">MAKAUT Affiliated</span>
                                </div>
                                <div
                                    className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-slate-100">
                                    <i className="fas fa-star text-amber-500 text-xs"></i>
                                    <span className="text-xs text-slate-700 font-medium">NAAC B+ Grade</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Content */}
                        <div className="hero-right flex-1 relative">
                            <div className="relative max-w-md mx-auto lg:max-w-full">
                                <div className="relative w-full max-w-[380px] md:max-w-[420px] lg:max-w-[480px] mx-auto">
                                    <div className="group relative rounded-2xl overflow-hidden shadow-2xl">
                                        <img src="https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=600"
                                            alt="IIMST Campus"
                                            className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
                                        <div
                                            className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent">
                                        </div>
                                    </div>
                                    <div
                                        className="absolute -bottom-6 left-4 right-4 bg-black/60 backdrop-blur-xl p-3 rounded-xl shadow-2xl border border-white/20">
                                        <div className="flex justify-between items-center">
                                            <div className="text-center flex-1">
                                                <div className="text-lg font-bold text-white">{counters.students}+</div>
                                                <div className="text-[10px] text-white/70">Students</div>
                                            </div>
                                            <div className="w-px h-8 bg-white/20"></div>
                                            <div className="text-center flex-1">
                                                <div className="text-lg font-bold text-white">{counters.placements}%</div>
                                                <div className="text-[10px] text-white/70">Placement</div>
                                            </div>
                                            <div className="w-px h-8 bg-white/20"></div>
                                            <div className="text-center flex-1">
                                                <div className="text-lg font-bold text-white">{counters.recruiters}+</div>
                                                <div className="text-[10px] text-white/70">Recruiters</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full overflow-hidden">
                    <svg className="relative block w-full h-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120"
                        preserveAspectRatio="none">
                        <path
                            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
                            className="fill-white"></path>
                    </svg>
                </div>
            </section>

            {/* Stats Section */}
            <section ref={statsRef} className="py-20 relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-12">
                        <div
                            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-chart-line text-amber-400 text-xs"></i>
                            <span className="text-white/80 text-xs font-medium">Our Achievements</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white">IIMST by Numbers</h2>
                        <p className="text-white/60 text-sm mt-2">A journey of excellence and success since inception</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                        <div
                            className="stat-card bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                            <div
                                className="w-14 h-14 mx-auto rounded-full bg-amber-500/20 flex items-center justify-center mb-4">
                                <i className="fas fa-building text-amber-400 text-xl"></i>
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">{counters.recruiters}+</div>
                            <div className="text-white/60 text-sm">Recruiters</div>
                        </div>
                        <div
                            className="stat-card bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                            <div
                                className="w-14 h-14 mx-auto rounded-full bg-amber-500/20 flex items-center justify-center mb-4">
                                <i className="fas fa-chart-line text-amber-400 text-xl"></i>
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">{counters.placements}%</div>
                            <div className="text-white/60 text-sm">Placement Rate</div>
                        </div>
                        <div
                            className="stat-card bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                            <div
                                className="w-14 h-14 mx-auto rounded-full bg-amber-500/20 flex items-center justify-center mb-4">
                                <i className="fas fa-users text-amber-400 text-xl"></i>
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">{counters.alumni}+</div>
                            <div className="text-white/60 text-sm">Alumni Network</div>
                        </div>
                        <div
                            className="stat-card bg-white/5 backdrop-blur-sm rounded-2xl p-6 text-center border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-2">
                            <div
                                className="w-14 h-14 mx-auto rounded-full bg-amber-500/20 flex items-center justify-center mb-4">
                                <i className="fas fa-user-graduate text-amber-400 text-xl"></i>
                            </div>
                            <div className="text-3xl md:text-4xl font-bold text-white mb-1">{counters.students}+</div>
                            <div className="text-white/60 text-sm">Current Students</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section ref={featuresRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-amber-600 text-sm uppercase tracking-wider font-semibold">Why Choose Us</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">What Makes IIMST Different?</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto mt-4">Discover the unique advantages that set us apart
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, idx) => (
                            <div key={idx}
                                className="feature-card bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 shadow-md hover:shadow-xl border border-slate-100">
                                <div
                                    className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-4 shadow-lg">
                                    <i className={`${feature.icon} text-white text-2xl`}></i>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                                <p className="text-slate-500 leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Programs Section */}
            <section ref={programsRef} className="py-20 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-amber-600 text-sm uppercase tracking-wider font-semibold">Academic
                            Excellence</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Our Flagship Programs</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto mt-4">Choose from our industry-aligned specializations
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {programs.map((program, idx) => (
                            <Link key={idx} to={program.path}>
                                <div
                                    className="program-card bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 shadow-md hover:shadow-xl border border-slate-100">
                                    <div
                                        className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-4 shadow-lg">
                                        <i className={`${program.icon} text-white text-2xl`}></i>
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900 mb-1">{program.name}</h3>
                                    <p className="text-slate-500 text-sm mb-3">{program.desc}</p>
                                    <div className="flex justify-between items-center text-xs">
                                        <span className="text-slate-400">{program.duration}</span>
                                        <span className="text-amber-600 font-semibold">Highest: {program.placement}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <div className="inline-flex items-center gap-4 bg-white rounded-full px-6 py-3 shadow-md">
                            <div className="text-center">
                                <div className="text-xl font-bold text-slate-900">{placementStats.jobOpportunities}+</div>
                                <div className="text-xs text-slate-500">Job Opportunities</div>
                            </div>
                            <div className="w-px h-8 bg-slate-200"></div>
                            <div className="text-center">
                                <div className="text-xl font-bold text-slate-900">{placementStats.regionalOpp}+</div>
                                <div className="text-xs text-slate-500">Regional Opp.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Placement Section - Clean Modern Design with Company Logos */}
            <section ref={placementRef} className="py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
                <div className="container mx-auto px-4">
                    {/* Header */}
                    <div className="text-center mb-16">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium">
                            <i className="fas fa-briefcase"></i>
                            Placement Excellence
                        </span>
                        <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
                            Outstanding Placement Records
                        </h2>
                        <p className="mt-4 max-w-2xl mx-auto text-slate-500">
                            Building careers with India's leading recruiters and industry partners.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-8">
                        {/* LEFT - CTC Stats */}
                        <div className="lg:col-span-5 space-y-5 placement-left">
                            {/* Marketing */}
                            <div className="group bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-slate-500 text-sm">Marketing Specialization</p>
                                        <h3 className="text-4xl font-bold text-slate-900 mt-1">
                                            ₹13 <span className="text-xl">LPA</span>
                                        </h3>
                                        <p className="text-green-600 text-sm mt-2 font-medium">
                                            <i className="fas fa-chart-line mr-1"></i> 100% Placement Rate
                                        </p>
                                    </div>
                                    <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <i className="fas fa-bullhorn text-amber-600 text-2xl"></i>
                                    </div>
                                </div>
                            </div>

                            {/* Finance */}
                            <div className="group bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-slate-500 text-sm">Finance Specialization</p>
                                        <h3 className="text-4xl font-bold text-slate-900 mt-1">
                                            ₹12.32 <span className="text-xl">LPA</span>
                                        </h3>
                                        <p className="text-green-600 text-sm mt-2 font-medium">
                                            <i className="fas fa-chart-line mr-1"></i> 96% Placement Rate
                                        </p>
                                    </div>
                                    <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <i className="fas fa-chart-line text-blue-600 text-2xl"></i>
                                    </div>
                                </div>
                            </div>

                            {/* HRM */}
                            <div className="group bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <p className="text-slate-500 text-sm">HRM Specialization</p>
                                        <h3 className="text-4xl font-bold text-slate-900 mt-1">
                                            ₹8.92 <span className="text-xl">LPA</span>
                                        </h3>
                                        <p className="text-green-600 text-sm mt-2 font-medium">
                                            <i className="fas fa-chart-line mr-1"></i> 92% Placement Rate
                                        </p>
                                    </div>
                                    <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <i className="fas fa-users text-purple-600 text-2xl"></i>
                                    </div>
                                </div>
                            </div>

                            {/* Average CTC */}
                            <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-3xl p-6 text-white">
                                <p className="opacity-80 text-sm">Average CTC (All Programs)</p>
                                <h3 className="text-5xl font-bold mt-2">
                                    ₹6.68 <span className="text-2xl">LPA</span>
                                </h3>
                                <p className="mt-2 text-amber-100 text-sm">
                                    <i className="fas fa-arrow-up mr-1"></i> +25% Growth Year on Year
                                </p>
                            </div>

                            <Link to="/placements">
                                <button className="w-full py-4 rounded-2xl bg-slate-900 text-white font-semibold hover:bg-black transition-all duration-300 flex items-center justify-center gap-2 group">
                                    View Full Placement Details
                                    <i className="fas fa-arrow-right text-sm group-hover:translate-x-1 transition-transform"></i>
                                </button>
                            </Link>
                        </div>

                        {/* RIGHT - Top Recruiters with Logos */}
                        <div className="lg:col-span-7 placement-right">
                            <div ref={recruitersRef} className="bg-white rounded-[32px] border border-slate-200 p-8 shadow-sm hover:shadow-md transition-all duration-300">
                                <div className="flex justify-between items-center mb-8">
                                    <div>
                                        <h3 className="text-2xl font-bold text-slate-900">
                                            Top Recruiters
                                        </h3>
                                        <p className="text-slate-500 text-sm mt-1">
                                            Trusted by India's leading companies
                                        </p>
                                    </div>
                                    <div className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 text-sm font-medium">
                                        <i className="fas fa-building mr-1"></i> 1000+ Recruiters
                                    </div>
                                </div>

                                {/* Recruiters Logo Grid */}
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {topRecruiters.map((company, i) => (
                                        <div
                                            key={i}
                                            className="recruiter-item group h-24 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-lg hover:border-amber-200 transition-all duration-300 flex flex-col items-center justify-center p-3 cursor-pointer"
                                        >
                                            {!logoErrors[company.name] ? (
                                                <img
                                                    src={company.logo}
                                                    alt={company.name}
                                                    className="h-8 object-contain mb-2 group-hover:scale-110 transition-transform"
                                                    onError={() => handleLogoError(company.name)}
                                                />
                                            ) : (
                                                <div
                                                    className="w-10 h-10 rounded-full flex items-center justify-center mb-2"
                                                    style={{ backgroundColor: company.color }}
                                                >
                                                    <span className="text-white font-bold text-lg">
                                                        {company.initial}
                                                    </span>
                                                </div>
                                            )}
                                            <span className="text-xs text-slate-500 font-medium group-hover:text-amber-600 transition-colors">
                                                {company.name}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                {/* Stats Row */}
                                <div className="grid grid-cols-3 gap-4 mt-8">
                                    <div className="bg-slate-50 rounded-2xl p-5 text-center hover:bg-amber-50 transition-all duration-300">
                                        <h4 className="text-3xl font-bold text-slate-900">
                                            {placementStats.jobOpportunities}+
                                        </h4>
                                        <p className="text-slate-500 text-sm mt-1">Job Offers</p>
                                    </div>
                                    <div className="bg-slate-50 rounded-2xl p-5 text-center hover:bg-amber-50 transition-all duration-300">
                                        <h4 className="text-3xl font-bold text-slate-900">
                                            {placementStats.recruiters}+
                                        </h4>
                                        <p className="text-slate-500 text-sm mt-1">Companies</p>
                                    </div>
                                    <div className="bg-slate-50 rounded-2xl p-5 text-center hover:bg-amber-50 transition-all duration-300">
                                        <h4 className="text-3xl font-bold text-slate-900">
                                            50+
                                        </h4>
                                        <p className="text-slate-500 text-sm mt-1">Dream Offers</p>
                                    </div>
                                </div>

                                <div className="mt-6 text-center">
                                    <Link to="/placements" className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 text-sm font-medium transition-all">
                                        View all recruiters
                                        <i className="fas fa-arrow-right text-xs"></i>
                                    </Link>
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
                        <span className="text-amber-600 text-sm uppercase tracking-wider font-semibold">Infrastructure</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">World-Class Campus Facilities</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto mt-4">State-of-the-art environment for learning & growth
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {campusHighlights.map((highlight, idx) => (
                            <div key={idx}
                                className="campus-card bg-slate-50 rounded-2xl p-6 text-center transition hover:-translate-y-1 hover:shadow-md">
                                <div
                                    className="w-16 h-16 mx-auto bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl flex items-center justify-center mb-4 shadow-md">
                                    <i className={`${highlight.icon} text-white text-2xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-1">{highlight.title}</h3>
                                <p className="text-slate-500 text-sm">{highlight.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-12 text-center">
                        <h3 className="text-xl font-bold text-slate-900 mb-4">Our Locations</h3>
                        <div className="flex flex-wrap justify-center gap-4">
                            {locations.map((loc, idx) => (
                                <div key={idx} className="bg-slate-50 rounded-xl px-5 py-3 shadow-sm hover:shadow-md transition-all">
                                    <i className="fas fa-map-marker-alt text-amber-600 mr-2"></i>
                                    <span className="text-slate-700">{loc.name}</span>
                                    <span className="text-xs text-slate-400 ml-2">({loc.type})</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section ref={testimonialRef} className="py-20 bg-slate-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-amber-600 text-sm uppercase tracking-wider font-semibold">Our Alumni. Our
                            Pride</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">What Our Students Say</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto mt-4">Success stories from our proud alumni working at top companies</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                        <div className="testimonial-card bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <i className="fas fa-quote-left text-3xl text-amber-400 mb-4"></i>
                            <p className="text-slate-600 text-sm italic mb-4">
                                "The placement support at IIMST is exceptional. I got placed at Amazon with one of the highest packages."
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white">
                                    <i className="fas fa-user text-sm"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-sm">Rahul Sharma</h4>
                                    <p className="text-xs text-slate-500">MBA Marketing | Amazon</p>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-card bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <i className="fas fa-quote-left text-3xl text-amber-400 mb-4"></i>
                            <p className="text-slate-600 text-sm italic mb-4">
                                "IIMST transformed my career. The industry connections helped me secure a role at Deloitte."
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white">
                                    <i className="fas fa-user text-sm"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-sm">Priya Patel</h4>
                                    <p className="text-xs text-slate-500">MBA Finance | Deloitte</p>
                                </div>
                            </div>
                        </div>
                        <div className="testimonial-card bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <i className="fas fa-quote-left text-3xl text-amber-400 mb-4"></i>
                            <p className="text-slate-600 text-sm italic mb-4">
                                "Best decision of my life. The global exposure and modern infrastructure at IIMST are unmatched."
                            </p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white">
                                    <i className="fas fa-user text-sm"></i>
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-sm">Amit Kumar</h4>
                                    <p className="text-xs text-slate-500">BBA | TCS</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Begin Your Journey Today"
                subtitle="Admissions open for 2026-27 academic year. Limited seats available!"
                buttonText="Enroll Now"
                buttonLink="/contact"
                dark={true}
            />
        </div>
    );
};

export default Home;