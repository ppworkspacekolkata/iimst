import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const About = () => {
    const [activeTab, setActiveTab] = useState(0)

    const milestones = [
        { year: '2010', title: 'Foundation', desc: 'IIMST established with vision of quality education' },
        { year: '2015', title: 'AICTE Approval', desc: 'Received AICTE approval for management programs' },
        { year: '2018', title: 'MAKAUT Affiliation', desc: 'Affiliated with MAKAUT University' },
        { year: '2020', title: 'Global Partnerships', desc: 'Established international collaborations' },
        { year: '2024', title: 'NAAC B+ Grade', desc: 'Accredited with B+ Grade by NAAC' },
    ]

    const coreValues = [
        { icon: 'fas fa-brain', title: 'Excellence', desc: 'Striving for the highest standards in everything we do', color: '#2c7da0' },
        { icon: 'fas fa-hand-holding-heart', title: 'Ethics', desc: 'Upholding integrity and moral values in education', color: '#61a5c2' },
        { icon: 'fas fa-chart-line', title: 'Innovation', desc: 'Embracing new ideas and creative approaches', color: '#0B2B40' },
        { icon: 'fas fa-globe', title: 'Global Outlook', desc: 'Preparing students for international success', color: '#2c7da0' },
        { icon: 'fas fa-users', title: 'Inclusivity', desc: 'Creating a diverse and welcoming community', color: '#61a5c2' },
        { icon: 'fas fa-leaf', title: 'Sustainability', desc: 'Building a better future for society', color: '#0B2B40' },
    ]

    const leadershipTeam = [
        { name: 'Dr. Anil Kumar Sharma', role: 'Director', qualification: 'Ph.D. (IIT Kharagpur)', experience: '25+ Years', image: 'https://randomuser.me/api/portraits/men/45.jpg' },
        { name: 'Prof. Meera Das', role: 'Dean - Academics', qualification: 'Ph.D. (JNU)', experience: '20+ Years', image: 'https://randomuser.me/api/portraits/women/32.jpg' },
        { name: 'Mr. Rajesh Khanna', role: 'Placement Director', qualification: 'MBA (IIM Calcutta)', experience: '18+ Years', image: 'https://randomuser.me/api/portraits/men/68.jpg' },
    ]

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp">About IIMST</h1>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 animate-fadeInUp animation-delay-200">
                        Empowering Youth. Enriching Future.
                    </p>
                </div>
            </section>

            {/* Who We Are Section with Stats */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Our Story</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">Who We Are</h2>
                            <p className="text-gray-600 leading-relaxed mb-6">
                                IIMST is a premier institute offering industry-oriented Management, Engineering, Paramedical and Skill Development programs.
                                We are committed to academic excellence, practical learning, global exposure and holistic development to build future-ready professionals.
                            </p>
                            <p className="text-gray-600 leading-relaxed">
                                As a collaborative partner of colleges under AICTE approval and affiliated from MAKAUT University,
                                we take pride in our NAAC 'B+' Grade accreditation, ensuring quality education that meets global standards.
                            </p>

                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                    <div className="text-2xl font-bold text-secondary">14+</div>
                                    <div className="text-sm text-gray-500">Years of Excellence</div>
                                </div>
                                <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                    <div className="text-2xl font-bold text-secondary">5000+</div>
                                    <div className="text-sm text-gray-500">Alumni Network</div>
                                </div>
                                <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                    <div className="text-2xl font-bold text-secondary">50+</div>
                                    <div className="text-sm text-gray-500">Expert Faculty</div>
                                </div>
                                <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                    <div className="text-2xl font-bold text-secondary">100+</div>
                                    <div className="text-sm text-gray-500">Corporate Partners</div>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="relative">
                                <div className="absolute -top-4 -left-4 w-32 h-32 bg-secondary/10 rounded-full blur-2xl"></div>
                                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
                                <img
                                    src="https://placehold.co/500x400/2c7da0/white?text=IIMST+Campus"
                                    alt="IIMST Campus"
                                    className="relative rounded-2xl shadow-2xl w-full"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision & Mission Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Vision Card */}
                        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
                            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                                <i className="fas fa-eye text-2xl text-primary"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-primary mb-4">Our Vision</h2>
                            <p className="text-gray-600 leading-relaxed">
                                To become a globally recognized institute that nurtures ethical, innovative and skilled professionals
                                to lead and transform the world.
                            </p>
                        </div>

                        {/* Mission Card */}
                        <div className="bg-gradient-to-br from-secondary/5 to-primary/5 rounded-2xl p-8 border border-gray-100 hover:shadow-xl transition-all duration-300">
                            <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
                                <i className="fas fa-bullseye text-2xl text-secondary"></i>
                            </div>
                            <h2 className="text-2xl font-bold text-primary mb-4">Our Mission</h2>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-secondary mt-1 text-sm"></i>
                                    <span>To provide quality education with global standards</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-secondary mt-1 text-sm"></i>
                                    <span>To develop industry-ready professionals</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-secondary mt-1 text-sm"></i>
                                    <span>To promote innovation, leadership & entrepreneurship</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-secondary mt-1 text-sm"></i>
                                    <span>To ensure strong placement and career support</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <i className="fas fa-check-circle text-secondary mt-1 text-sm"></i>
                                    <span>To contribute to the society and nation building</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Our Guiding Principles</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Core Values</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">The values that drive everything we do</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {coreValues.map((value, idx) => (
                            <div key={idx} className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4" style={{ backgroundColor: `${value.color}15` }}>
                                    <i className={`${value.icon} text-xl`} style={{ color: value.color }}></i>
                                </div>
                                <h3 className="text-lg font-bold text-primary mb-2">{value.title}</h3>
                                <p className="text-gray-500 text-sm">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Accreditations Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Recognition</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Accreditations & Approvals</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Our commitment to quality is recognized by prestigious bodies</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 text-center group hover:shadow-xl transition-all duration-300">
                            <div className="w-20 h-20 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                <i className="fas fa-check-circle text-3xl text-secondary"></i>
                            </div>
                            <h3 className="text-xl font-bold text-primary">AICTE Approved</h3>
                            <p className="text-sm text-gray-500 mt-2">All India Council for Technical Education</p>
                        </div>
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 text-center group hover:shadow-xl transition-all duration-300">
                            <div className="w-20 h-20 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                <i className="fas fa-university text-3xl text-secondary"></i>
                            </div>
                            <h3 className="text-xl font-bold text-primary">MAKAUT Affiliated</h3>
                            <p className="text-sm text-gray-500 mt-2">Maulana Abul Kalam Azad University of Technology</p>
                        </div>
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 text-center group hover:shadow-xl transition-all duration-300">
                            <div className="w-20 h-20 mx-auto bg-secondary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                <i className="fas fa-star text-3xl text-secondary"></i>
                            </div>
                            <h3 className="text-xl font-bold text-primary">NAAC 'B+' Grade</h3>
                            <p className="text-sm text-gray-500 mt-2">National Assessment and Accreditation Council</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Milestones Timeline Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Our Journey</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Milestones & Achievements</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">A journey of excellence and continuous growth</p>
                    </div>
                    <div className="relative max-w-4xl mx-auto">
                        <div className="absolute left-1/2 transform -translate-x-px w-0.5 h-full bg-secondary/20 hidden md:block"></div>
                        {milestones.map((milestone, idx) => (
                            <div key={idx} className={`relative flex flex-col md:flex-row items-center mb-8 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                                <div className="md:w-1/2 p-4">
                                    <div className="bg-white rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300">
                                        <div className="text-secondary font-bold text-lg">{milestone.year}</div>
                                        <h3 className="text-lg font-bold text-primary mt-1">{milestone.title}</h3>
                                        <p className="text-gray-500 text-sm mt-1">{milestone.desc}</p>
                                    </div>
                                </div>
                                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-secondary rounded-full border-4 border-white shadow-md hidden md:block"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Team Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Leadership</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Our Leadership Team</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Visionaries driving excellence in education</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {leadershipTeam.map((leader, idx) => (
                            <div key={idx} className="group bg-gray-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                                <div className="relative inline-block">
                                    <img src={leader.image} alt={leader.name} className="w-32 h-32 rounded-full object-cover mx-auto border-4 border-secondary/20 group-hover:border-secondary transition-all duration-300" />
                                </div>
                                <h3 className="text-xl font-bold text-primary mt-4">{leader.name}</h3>
                                <p className="text-secondary font-semibold text-sm">{leader.role}</p>
                                <p className="text-gray-500 text-sm mt-1">{leader.qualification}</p>
                                <p className="text-gray-400 text-xs mt-1">{leader.experience} Experience</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-primary to-secondary">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Join Our Journey of Excellence</h2>
                    <p className="text-white/80 mb-6 max-w-md mx-auto">Be part of an institution that's shaping future leaders</p>
                    <Link to="/contact">
                        <button className="px-8 py-3 bg-white text-primary rounded-xl font-semibold hover:shadow-xl transition-all duration-300">
                            Apply for Admission <i className="fas fa-arrow-right ml-2"></i>
                        </button>
                    </Link>
                </div>
            </section>

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
                .animation-delay-200 {
                    animation-delay: 0.2s;
                    opacity: 0;
                    animation-fill-mode: forwards;
                }
            `}</style>
        </div>
    )
}

export default About