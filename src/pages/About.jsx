import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CTA from '../components/CTA';
import Breadcrumb from '../components/Breadcrumb';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const heroRef = useRef(null);
    const storyRef = useRef(null);
    const visionRef = useRef(null);
    const valuesRef = useRef(null);
    const accreditationsRef = useRef(null);
    const milestonesRef = useRef(null);
    const leadershipRef = useRef(null);
    const locationsRef = useRef(null);

    const milestones = [
        { year: '2010', title: 'Foundation', desc: 'IIMST established under AGPC Foundation with vision of quality education' },
        { year: '2015', title: 'AICTE Approval', desc: 'Received AICTE approval for management programs' },
        { year: '2018', title: 'MAKAUT Affiliation', desc: 'Affiliated with MAKAUT University (formerly WBUT)' },
        { year: '2020', title: 'Global Partnerships', desc: 'Established international collaborations and global exposure programs' },
        { year: '2024', title: 'NAAC B+ Grade', desc: 'Accredited with B+ Grade by NAAC w.e.f. 31/10/2024' },
    ];

    const coreValues = [
        { icon: 'fas fa-brain', title: 'Excellence in Education', desc: 'Striving for the highest standards in teaching and learning' },
        { icon: 'fas fa-hand-holding-heart', title: 'Ethics in Practice', desc: 'Upholding integrity and moral values in education' },
        { icon: 'fas fa-chart-line', title: 'Impact on Society', desc: 'Creating positive change through quality education' },
        { icon: 'fas fa-seedling', title: 'Holistic Development', desc: 'Nurturing overall personality and life skills' },
    ];

    const locations = [
        { name: 'Ghola, Sodepur', type: 'Main Campus', icon: 'fas fa-university' },
        { name: 'Newtown', type: 'Campus', icon: 'fas fa-building' },
        { name: 'Moulali, Kolkata', type: 'City Office', icon: 'fas fa-city' },
    ];

    const stats = [
        { value: '14+', label: 'Years of Excellence', icon: 'fas fa-calendar-alt', color: 'amber' },
        { value: '5000+', label: 'Alumni Network', icon: 'fas fa-users', color: 'blue' },
        { value: '50+', label: 'Expert Faculty', icon: 'fas fa-chalkboard-user', color: 'green' },
        { value: '100+', label: 'Corporate Partners', icon: 'fas fa-handshake', color: 'purple' },
        { value: '98%', label: 'Placement Rate', icon: 'fas fa-chart-line', color: 'orange' },
        { value: '1000+', label: 'Recruiters', icon: 'fas fa-building', color: 'red' },
    ];

    // GSAP Animations
    useEffect(() => {
        // Hero Section Animation
        gsap.fromTo('.hero-content',
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
        );

        // Story Section Animation
        gsap.fromTo('.story-left',
            { opacity: 0, x: -50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: storyRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
        gsap.fromTo('.story-right',
            { opacity: 0, x: 50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: storyRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        // Vision & Mission Cards Animation
        gsap.fromTo('.vision-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                scrollTrigger: {
                    trigger: visionRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
        gsap.fromTo('.mission-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                scrollTrigger: {
                    trigger: visionRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        // Core Values Animation
        gsap.fromTo('.value-card',
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: valuesRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        // Accreditations Animation
        gsap.fromTo('.accreditation-card',
            { opacity: 0, scale: 0.9 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: accreditationsRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        // Milestones Animation
        gsap.fromTo('.milestone-item',
            { opacity: 0, x: (i) => i % 2 === 0 ? -30 : 30 },
            {
                opacity: 1,
                x: 0,
                duration: 0.6,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: milestonesRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

        // Locations Animation
        gsap.fromTo('.location-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: locationsRef.current,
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
            {/* Breadcrumb with Hero */}
            <Breadcrumb
                pages={[{ name: 'About Us' }]}
                title="About IIMST"
                subtitle="Empowering Youth. Enriching Future."
            />

            {/* Who We Are Section */}
            <section ref={storyRef} className="py-20 relative overflow-hidden bg-gradient-to-br from-white to-amber-50/30">
                <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-50/50 rounded-full blur-3xl animate-pulse [animation-delay:3s]"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-info-circle text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Our Story</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Who We Are</h2>
                        <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">Building future-ready professionals since 2010</p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-10 items-center">
                        {/* Left Content */}
                        <div className="story-left flex-1">
                            <div className="space-y-5">
                                <p className="text-slate-600 leading-relaxed">
                                    <span className="font-bold text-amber-600">IIMST</span> is a premier institute offering industry-oriented
                                    <span className="font-semibold text-slate-700"> Management, Engineering, Paramedical and Skill Development programs</span>.
                                    We are committed to academic excellence, practical learning, global exposure and holistic development to build future-ready professionals.
                                </p>
                                <p className="text-slate-600 leading-relaxed">
                                    IIMST is a collaborative partner of colleges under <span className="font-semibold text-slate-700">AICTE approval</span> and affiliated from
                                    <span className="font-semibold text-slate-700"> MAKAUT University (formerly WBUT)</span>. We take pride in our
                                    <span className="font-semibold text-amber-600"> NAAC 'B+' Grade accreditation</span>, ensuring quality education that meets global standards.
                                </p>
                                <p className="text-slate-600 leading-relaxed">
                                    As a unit of <span className="font-bold text-amber-600">AGPC Foundation</span>, we are dedicated to creating
                                    <span className="font-semibold text-slate-700"> industry-focused, future-ready, and globally relevant professionals</span>
                                    who can lead and transform the world.
                                </p>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                                {stats.map((stat, idx) => (
                                    <div key={idx} className="group bg-white rounded-2xl p-4 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-slate-100">
                                        <div className={`w-12 h-12 mx-auto rounded-full bg-${stat.color}-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                                            <i className={`${stat.icon} text-${stat.color}-600 text-lg`}></i>
                                        </div>
                                        <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                                        <div className="text-xs text-slate-500">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side - Image Card */}
                        <div className="story-right flex-1 max-w-md mx-auto lg:max-w-sm">
                            <div className="relative group">
                                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                                    <img
                                        src="https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=500"
                                        alt="IIMST Campus"
                                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 via-transparent to-transparent"></div>
                                    <div className="absolute -bottom-5 left-4 right-4 bg-amber-900/80 backdrop-blur-md rounded-xl p-3 shadow-xl border border-amber-400/30">
                                        <div className="flex justify-between items-center">
                                            <div className="text-center flex-1">
                                                <div className="text-base font-bold text-white">5000+</div>
                                                <div className="text-[10px] text-amber-200">Students</div>
                                            </div>
                                            <div className="w-px h-6 bg-amber-400/30"></div>
                                            <div className="text-center flex-1">
                                                <div className="text-base font-bold text-white">98%</div>
                                                <div className="text-[10px] text-amber-200">Placement</div>
                                            </div>
                                            <div className="w-px h-6 bg-amber-400/30"></div>
                                            <div className="text-center flex-1">
                                                <div className="text-base font-bold text-white">1000+</div>
                                                <div className="text-[10px] text-amber-200">Recruiters</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute -top-3 -right-3 bg-white rounded-xl px-3 py-1.5 shadow-lg border border-amber-200 animate-float">
                                    <div className="flex items-center gap-1.5">
                                        <i className="fas fa-award text-amber-500 text-xs"></i>
                                        <span className="text-xs font-semibold text-slate-800">NAAC B+ Grade</span>
                                    </div>
                                </div>
                                <div className="absolute -bottom-3 -left-3 bg-white rounded-xl px-3 py-1.5 shadow-lg border border-amber-200 animate-float [animation-delay:1s]">
                                    <div className="flex items-center gap-1.5">
                                        <div className="flex gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <i key={i} className="fas fa-star text-amber-400 text-[8px]"></i>
                                            ))}
                                        </div>
                                        <span className="text-xs font-semibold text-slate-800">4.9 Rating</span>
                                    </div>
                                </div>
                            </div>

                            {/* Quote Card */}
                            <div className="mt-8 p-4 bg-amber-50 rounded-xl shadow-sm border border-amber-100">
                                <div className="flex gap-3">
                                    <i className="fas fa-quote-left text-amber-400 text-lg"></i>
                                    <p className="text-slate-600 text-xs italic leading-relaxed">
                                        "IIMST has transformed thousands of careers through quality education and industry-focused training.
                                        Industry focused, future ready, globally relevant."
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission Section */}
            <section ref={visionRef} className="py-20 bg-gradient-to-br from-slate-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-bullseye text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Our Direction</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Vision & Mission</h2>
                        <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">Guiding our path to excellence</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Vision Card */}
                        <div className="vision-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-amber-100">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-4 shadow-lg">
                                <i className="fas fa-eye text-white text-2xl"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
                            <p className="text-slate-600 leading-relaxed text-lg">
                                To become a globally recognized institute that nurtures ethical, innovative and skilled professionals
                                to lead and transform the world.
                            </p>
                            <div className="mt-6 flex gap-2">
                                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">Global Recognition</span>
                                <span className="px-3 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">Ethical Leadership</span>
                            </div>
                        </div>

                        {/* Mission Card */}
                        <div className="mission-card bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-amber-100">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-4 shadow-lg">
                                <i className="fas fa-bullseye text-white text-2xl"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
                            <ul className="space-y-3 text-slate-600">
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-amber-500 mt-1 text-sm"></i>
                                    <span>To provide quality education with global standards</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-amber-500 mt-1 text-sm"></i>
                                    <span>To develop industry-ready professionals</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-amber-500 mt-1 text-sm"></i>
                                    <span>To promote innovation, leadership & entrepreneurship</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-amber-500 mt-1 text-sm"></i>
                                    <span>To ensure strong placement and career support</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-amber-500 mt-1 text-sm"></i>
                                    <span>To contribute to the society and nation building</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section ref={valuesRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-heart text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Our Principles</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Core Values</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto mt-4">The values that drive everything we do</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {coreValues.map((value, idx) => (
                            <div key={idx} className="value-card bg-amber-50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg border border-amber-100">
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center mb-4 shadow-md">
                                    <i className={`${value.icon} text-white text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{value.title}</h3>
                                <p className="text-slate-500 text-sm">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Accreditations Section */}
            <section ref={accreditationsRef} className="py-20 bg-gradient-to-br from-slate-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-certificate text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Recognition</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Accreditations & Approvals</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto mt-4">Our commitment to quality is recognized by prestigious bodies</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {/* AICTE */}
                        <div className="accreditation-card bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-amber-100">
                            <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-4">
                                <i className="fas fa-check-circle text-amber-600 text-3xl"></i>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">AICTE Approved</h3>
                            <p className="text-sm text-slate-500 mt-2">All India Council for Technical Education</p>
                            <div className="mt-3 inline-block px-3 py-1 bg-amber-50 text-amber-600 text-xs rounded-full">Govt. Approved</div>
                        </div>

                        {/* MAKAUT */}
                        <div className="accreditation-card bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-amber-100">
                            <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-4">
                                <i className="fas fa-university text-amber-600 text-3xl"></i>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">MAKAUT Affiliated</h3>
                            <p className="text-sm text-slate-500 mt-2">Maulana Abul Kalam Azad University of Technology (formerly WBUT)</p>
                            <div className="mt-3 inline-block px-3 py-1 bg-amber-50 text-amber-600 text-xs rounded-full">University Affiliation</div>
                        </div>

                        {/* NAAC */}
                        <div className="accreditation-card bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-amber-100">
                            <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-4">
                                <i className="fas fa-star text-amber-600 text-3xl"></i>
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">NAAC 'B+' Grade</h3>
                            <p className="text-sm text-slate-500 mt-2">National Assessment and Accreditation Council</p>
                            <div className="mt-3 inline-block px-3 py-1 bg-amber-50 text-amber-600 text-xs rounded-full">Accredited w.e.f. 31/10/2024</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Milestones Section */}
            <section ref={milestonesRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-timeline text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Our Journey</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Milestones & Achievements</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto mt-4">A journey of excellence and continuous growth</p>
                    </div>
                    <div className="relative max-w-4xl mx-auto">
                        <div className="absolute left-1/2 transform -translate-x-px w-0.5 h-full bg-amber-200 hidden md:block"></div>
                        {milestones.map((milestone, idx) => (
                            <div key={idx} className={`milestone-item relative flex flex-col md:flex-row items-center mb-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                <div className="md:w-1/2 p-4">
                                    <div className="bg-amber-50 rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border border-amber-100">
                                        <div className="text-amber-600 font-bold text-lg">{milestone.year}</div>
                                        <h3 className="text-lg font-bold text-slate-900 mt-1">{milestone.title}</h3>
                                        <p className="text-slate-500 text-sm mt-1">{milestone.desc}</p>
                                    </div>
                                </div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-amber-500 rounded-full border-4 border-white shadow-md hidden md:block"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Locations Section */}
            <section ref={locationsRef} className="py-20 bg-gradient-to-br from-slate-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-map-marker-alt text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Our Presence</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Locations</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto mt-4">Conveniently located across Kolkata</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {locations.map((loc, idx) => (
                            <div key={idx} className="location-card bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-amber-100">
                                <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-4">
                                    <i className={`${loc.icon} text-amber-600 text-2xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900">{loc.name}</h3>
                                <p className="text-amber-600 text-sm font-medium mt-1">{loc.type}</p>
                                <div className="mt-3 flex items-center justify-center gap-1 text-xs text-slate-400">
                                    <i className="fas fa-map-pin"></i>
                                    <span>Kolkata, West Bengal</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Join Our Journey of Excellence"
                subtitle="Be part of an institution that's shaping future leaders for a global tomorrow"
                buttonText="Apply for Admission"
                buttonLink="/contact"
                dark={true}
            />

            <style>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-8px); }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
                .animate-pulse {
                    animation: pulse 2s ease-in-out infinite;
                }
                @keyframes pulse {
                    0%, 100% { opacity: 0.6; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.05); }
                }
            `}</style>
        </div>
    );
};

export default About;