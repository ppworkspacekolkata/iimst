import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CTA from '../components/CTA'
import Breadcrumb from '../components/Breadcrumb'



gsap.registerPlugin(ScrollTrigger)

const About = () => {
    const heroRef = useRef(null)
    const storyRef = useRef(null)
    const visionRef = useRef(null)
    const valuesRef = useRef(null)
    const accreditationsRef = useRef(null)
    const milestonesRef = useRef(null)
    const leadershipRef = useRef(null)

    const milestones = [
        { year: '2010', title: 'Foundation', desc: 'IIMST established with vision of quality education' },
        { year: '2015', title: 'AICTE Approval', desc: 'Received AICTE approval for management programs' },
        { year: '2018', title: 'MAKAUT Affiliation', desc: 'Affiliated with MAKAUT University' },
        { year: '2020', title: 'Global Partnerships', desc: 'Established international collaborations' },
        { year: '2024', title: 'NAAC B+ Grade', desc: 'Accredited with B+ Grade by NAAC' },
    ]

    const coreValues = [
        { icon: 'fas fa-brain', title: 'Excellence', desc: 'Striving for the highest standards in everything we do' },
        { icon: 'fas fa-hand-holding-heart', title: 'Ethics', desc: 'Upholding integrity and moral values in education' },
        { icon: 'fas fa-chart-line', title: 'Innovation', desc: 'Embracing new ideas and creative approaches' },
        { icon: 'fas fa-globe', title: 'Global Outlook', desc: 'Preparing students for international success' },
        { icon: 'fas fa-users', title: 'Inclusivity', desc: 'Creating a diverse and welcoming community' },
        { icon: 'fas fa-leaf', title: 'Sustainability', desc: 'Building a better future for society' },
    ]

    const leadershipTeam = [
        { name: 'Dr. Anil Kumar Sharma', role: 'Director', qualification: 'Ph.D. (IIT Kharagpur)', experience: '25+ Years' },
        { name: 'Prof. Meera Das', role: 'Dean - Academics', qualification: 'Ph.D. (JNU)', experience: '20+ Years' },
        { name: 'Mr. Rajesh Khanna', role: 'Placement Director', qualification: 'MBA (IIM Calcutta)', experience: '18+ Years' },
    ]

    // GSAP Animations
    useEffect(() => {
        // Hero Section Animation
        gsap.fromTo('.hero-content',
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
        )
        gsap.fromTo('.hero-breadcrumb',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: 'power3.out' }
        )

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
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )
        gsap.fromTo('.story-right',
            { opacity: 0, x: 50 },
            {
                opacity: 1,
                x: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: storyRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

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
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )
        gsap.fromTo('.mission-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                scrollTrigger: {
                    trigger: visionRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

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
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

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
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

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
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        // Leadership Animation
        gsap.fromTo('.leader-card',
            { opacity: 0, y: 40, scale: 0.95 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.6,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: leadershipRef.current,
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
            {/* Hero Section with Image + Glass Morphism + Breadcrumb */}

            <Breadcrumb
                pages={[
                    { name: 'About Us' }
                ]}
                title="About IIMST"
                subtitle="Empowering Youth. Enriching Future."
            />

            {/* Who We Are Section with Glass Cards */}
            <section ref={storyRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="story-left flex-1">
                            <span className="text-gray-500 text-sm uppercase tracking-wider">Our Story</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">Who We Are</h2>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                IIMST is a premier institute offering industry-oriented Management, Engineering, Paramedical and Skill Development programs.
                                We are committed to academic excellence, practical learning, global exposure and holistic development to build future-ready professionals.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                As a collaborative partner of colleges under AICTE approval and affiliated from MAKAUT University,
                                we take pride in our NAAC 'B+' Grade accreditation, ensuring quality education that meets global standards.
                            </p>
                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="glass-card-stat p-4 text-center rounded-xl">
                                    <div className="text-2xl font-bold text-gray-900">14+</div>
                                    <div className="text-sm text-gray-500">Years of Excellence</div>
                                </div>
                                <div className="glass-card-stat p-4 text-center rounded-xl">
                                    <div className="text-2xl font-bold text-gray-900">5000+</div>
                                    <div className="text-sm text-gray-500">Alumni Network</div>
                                </div>
                                <div className="glass-card-stat p-4 text-center rounded-xl">
                                    <div className="text-2xl font-bold text-gray-900">50+</div>
                                    <div className="text-sm text-gray-500">Expert Faculty</div>
                                </div>
                                <div className="glass-card-stat p-4 text-center rounded-xl">
                                    <div className="text-2xl font-bold text-gray-900">100+</div>
                                    <div className="text-sm text-gray-500">Corporate Partners</div>
                                </div>
                            </div>
                        </div>
                        <div className="story-right flex-1">
                            <div className="relative glass-card-image rounded-2xl overflow-hidden shadow-2xl">
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/20 to-transparent"></div>
                                <img
                                    src="https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=600"
                                    alt="IIMST Campus"
                                    className="w-full h-auto object-cover"
                                />
                                {/* Floating Glass Card on Image */}
                                <div className="absolute -bottom-6 left-4 right-4 glass-card-stats p-3 rounded-xl">
                                    <div className="flex justify-between items-center">
                                        <div className="text-center flex-1">
                                            <div className="text-lg font-bold text-white">5000+</div>
                                            <div className="text-xs text-white/70">Students</div>
                                        </div>
                                        <div className="w-px h-8 bg-white/30"></div>
                                        <div className="text-center flex-1">
                                            <div className="text-lg font-bold text-white">98%</div>
                                            <div className="text-xs text-white/70">Placement</div>
                                        </div>
                                        <div className="w-px h-8 bg-white/30"></div>
                                        <div className="text-center flex-1">
                                            <div className="text-lg font-bold text-white">1200+</div>
                                            <div className="text-xs text-white/70">Recruiters</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission Section with Glass Cards */}
            <section ref={visionRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="vision-card glass-card-vision rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center mb-4">
                                <i className="fas fa-eye text-white text-2xl"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
                            <p className="text-gray-600 leading-relaxed">
                                To become a globally recognized institute that nurtures ethical, innovative and skilled professionals
                                to lead and transform the world.
                            </p>
                        </div>
                        <div className="mission-card glass-card-mission rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center mb-4">
                                <i className="fas fa-bullseye text-white text-2xl"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-gray-700 mt-1 text-sm"></i>
                                    <span>To provide quality education with global standards</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-gray-700 mt-1 text-sm"></i>
                                    <span>To develop industry-ready professionals</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-gray-700 mt-1 text-sm"></i>
                                    <span>To promote innovation, leadership & entrepreneurship</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-gray-700 mt-1 text-sm"></i>
                                    <span>To ensure strong placement and career support</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-gray-700 mt-1 text-sm"></i>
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
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Our Guiding Principles</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Core Values</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">The values that drive everything we do</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {coreValues.map((value, idx) => (
                            <div key={idx} className="value-card glass-card-value rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center mb-4">
                                    <i className={`${value.icon} text-white text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                                <p className="text-gray-500 text-sm">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Accreditations Section */}
            <section ref={accreditationsRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Recognition</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Accreditations & Approvals</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Our commitment to quality is recognized by prestigious bodies</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="accreditation-card glass-card-accreditation rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2">
                            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center mb-4">
                                <i className="fas fa-check-circle text-white text-3xl"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">AICTE Approved</h3>
                            <p className="text-sm text-gray-500 mt-2">All India Council for Technical Education</p>
                        </div>
                        <div className="accreditation-card glass-card-accreditation rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2">
                            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center mb-4">
                                <i className="fas fa-university text-white text-3xl"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">MAKAUT Affiliated</h3>
                            <p className="text-sm text-gray-500 mt-2">Maulana Abul Kalam Azad University of Technology</p>
                        </div>
                        <div className="accreditation-card glass-card-accreditation rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2">
                            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-gray-800 to-gray-700 flex items-center justify-center mb-4">
                                <i className="fas fa-star text-white text-3xl"></i>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">NAAC 'B+' Grade</h3>
                            <p className="text-sm text-gray-500 mt-2">National Assessment and Accreditation Council</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Milestones Timeline Section */}
            <section ref={milestonesRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Our Journey</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Milestones & Achievements</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">A journey of excellence and continuous growth</p>
                    </div>
                    <div className="relative max-w-4xl mx-auto">
                        <div className="absolute left-1/2 transform -translate-x-px w-0.5 h-full bg-gray-300 hidden md:block"></div>
                        {milestones.map((milestone, idx) => (
                            <div key={idx} className={`milestone-item relative flex flex-col md:flex-row items-center mb-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                <div className="md:w-1/2 p-4">
                                    <div className="glass-card-milestone rounded-xl p-5 transition-all duration-300 hover:-translate-y-1">
                                        <div className="text-gray-700 font-bold text-lg">{milestone.year}</div>
                                        <h3 className="text-lg font-bold text-gray-900 mt-1">{milestone.title}</h3>
                                        <p className="text-gray-500 text-sm mt-1">{milestone.desc}</p>
                                    </div>
                                </div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gray-700 rounded-full border-4 border-white shadow-md hidden md:block"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team Section */}
            <section ref={leadershipRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Leadership</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Our Leadership Team</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Visionaries driving excellence in education</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {leadershipTeam.map((leader, idx) => (
                            <div key={idx} className="leader-card glass-card-leader rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2">
                                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-gray-800 to-gray-700 rounded-full flex items-center justify-center mb-4">
                                    <i className="fas fa-user-tie text-white text-3xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mt-4">{leader.name}</h3>
                                <p className="text-gray-600 font-semibold text-sm">{leader.role}</p>
                                <p className="text-gray-500 text-sm mt-1">{leader.qualification}</p>
                                <p className="text-gray-400 text-xs mt-1">{leader.experience} Experience</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Join Our Journey of Excellence"
                subtitle="Be part of an institution that's shaping future leaders"
                buttonText="Apply for Admission"
                buttonLink="/contact"
                dark={true}
            />

            <style>{`
                /* Glass Morphism Styles */
                .glass-card-breadcrumb {
                    background: rgba(255, 255, 255, 0.15);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                
                .glass-card-stat {
                    background: rgba(0, 0, 0, 0.03);
                    backdrop-filter: blur(4px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-stats {
                    background: rgba(0, 0, 0, 0.6);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }
                
                .glass-card-image {
                    background: rgba(255, 255, 255, 0.1);
                    backdrop-filter: blur(2px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }
                
                .glass-card-vision {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
                }
                
                .glass-card-vision:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 20px 35px rgba(0, 0, 0, 0.1);
                }
                
                .glass-card-mission {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.03);
                }
                
                .glass-card-mission:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 20px 35px rgba(0, 0, 0, 0.1);
                }
                
                .glass-card-value {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-value:hover {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-accreditation {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-accreditation:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                    transform: translateY(-5px);
                }
                
                .glass-card-milestone {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-milestone:hover {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-leader {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-leader:hover {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
                
                /* Animation Classes */
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(8px); }
                }
                
                .animate-bounce {
                    animation: bounce 2s infinite;
                }
                
                .animate-pulse {
                    animation: pulse 1.5s infinite;
                }
                
                @keyframes pulse {
                    0%, 100% { opacity: 1; transform: translateY(0); }
                    50% { opacity: 0.5; transform: translateY(3px); }
                }
            `}</style>
        </div>
    )
}

export default About