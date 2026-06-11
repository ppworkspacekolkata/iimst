import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Breadcrumb from '../components/Breadcrumb';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);

const Placements = () => {
    const [animateStats, setAnimateStats] = useState(false);
    const [logoErrors, setLogoErrors] = useState({});

    const statsRef = useRef(null);
    const packagesRef = useRef(null);
    const departmentRef = useRef(null);
    const supportRef = useRef(null);
    const recruitersRef = useRef(null);

    useEffect(() => {
        setAnimateStats(true);
    }, []);

    const handleLogoError = (companyName) => {
        setLogoErrors(prev => ({ ...prev, [companyName]: true }));
    };

    // Data from images
    const placementStats = {
        highestMarketing: 13,
        highestFinance: 12.32,
        highestHRM: 8.92,
        averageCTC: 6.68,
        recruiters: 1000,
        jobOpportunities: 800,
        regionalOpp: 200
    };

    const specializationPackages = [
        { name: 'Marketing', package: '13 LPA', icon: 'fas fa-chart-line', color: 'amber', growth: '+25%', students: '65' },
        { name: 'Finance', package: '12.32 LPA', icon: 'fas fa-chart-pie', color: 'blue', growth: '+22%', students: '58' },
        { name: 'HRM', package: '8.92 LPA', icon: 'fas fa-users', color: 'purple', growth: '+18%', students: '42' },
        { name: 'Business Analytics', package: '9.5 LPA', icon: 'fas fa-chart-simple', color: 'green', growth: '+30%', students: '38' },
        { name: 'Operations', package: '7.8 LPA', icon: 'fas fa-cogs', color: 'slate', growth: '+15%', students: '35' },
        { name: 'International Business', package: '10.2 LPA', icon: 'fas fa-globe', color: 'cyan', growth: '+20%', students: '28' },
    ];

    const placementSupport = [
        { icon: 'fas fa-chalkboard-user', title: 'Training & Skill Development', desc: 'Industry-specific training programs', color: 'amber' },
        { icon: 'fas fa-file-alt', title: 'Resume Building', desc: 'Professional resume writing workshops', color: 'blue' },
        { icon: 'fas fa-comments', title: 'Mock Interviews', desc: 'Practice interviews with industry experts', color: 'green' },
        { icon: 'fas fa-laptop-code', title: 'Technical Training', desc: 'Domain-specific technical skills', color: 'purple' },
        { icon: 'fas fa-brain', title: 'Aptitude Preparation', desc: 'Quantitative and logical reasoning training', color: 'orange' },
        { icon: 'fas fa-handshake', title: 'Career Guidance', desc: 'Personalized career counseling sessions', color: 'slate' },
        { icon: 'fas fa-microphone-alt', title: 'Soft Skills Training', desc: 'Communication and presentation skills', color: 'cyan' },
        { icon: 'fas fa-briefcase', title: 'Placement Drives', desc: 'Regular campus recruitment drives', color: 'indigo' },
    ];

    const departmentStats = [
        { dept: 'MBA', students: 180, placed: 175, rate: 97.2, avgPackage: '7.2 LPA', highest: '13 LPA', color: 'amber' },
        { dept: 'PGDM', students: 120, placed: 118, rate: 98.3, avgPackage: '7.5 LPA', highest: '12.5 LPA', color: 'blue' },
        { dept: 'BCA', students: 150, placed: 141, rate: 94.0, avgPackage: '4.8 LPA', highest: '8.5 LPA', color: 'green' },
        { dept: 'BBA', students: 120, placed: 110, rate: 91.7, avgPackage: '4.5 LPA', highest: '7.2 LPA', color: 'purple' },
    ];

    // Top Recruiters with logo URLs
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

    const alumniTestimonials = [
        { name: 'Rahul Sharma', batch: 'MBA 2024', company: 'Amazon', package: '13 LPA', quote: 'The placement support at IIMST is exceptional. They prepared me thoroughly for every interview.', color: 'amber' },
        { name: 'Priya Patel', batch: 'PGDM 2024', company: 'Deloitte', package: '11.5 LPA', quote: 'Thanks to IIMST\'s industry connect and placement team, I got placed in my dream company.', color: 'blue' },
        { name: 'Amit Kumar', batch: 'MBA 2023', company: 'ICICI Bank', package: '8.5 LPA', quote: 'The mock interviews and resume workshops were extremely helpful. I owe my success to the placement cell.', color: 'green' },
        { name: 'Sneha Roy', batch: 'BCA 2024', company: 'TCS', package: '6.2 LPA', quote: 'The technical training and aptitude preparation helped me crack multiple company interviews.', color: 'purple' },
    ];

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

        gsap.fromTo('.recruiter-logo',
            { opacity: 0, scale: 0.9 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.4,
                stagger: 0.03,
                scrollTrigger: {
                    trigger: recruitersRef.current,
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
            {/* Hero Section with Breadcrumb */}
            <Breadcrumb
                pages={[{ name: 'Placements' }]}
                title="Placement Highlights"
                subtitle="Record-breaking placements with top MNCs and attractive salary packages"
            />

            {/* Stats Cards Section from Image */}
            <section ref={statsRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-chart-line text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Highest CTC Offers</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Placement Highlights</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Outstanding placement records across all specializations</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        {/* Marketing Card */}
                        <div className="stats-card group bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                            <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <i className="fas fa-chart-line text-amber-600 text-2xl"></i>
                            </div>
                            <div className="text-5xl font-bold text-gray-900 mb-2">{placementStats.highestMarketing}</div>
                            <div className="text-gray-700 font-semibold text-lg">LPA</div>
                            <div className="text-sm text-amber-600 font-medium mt-2">Marketing Specialization</div>
                            <div className="text-xs text-gray-400 mt-1">Highest CTC</div>
                        </div>

                        {/* Finance Card */}
                        <div className="stats-card group bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                            <div className="w-16 h-16 mx-auto rounded-full bg-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <i className="fas fa-chart-pie text-blue-600 text-2xl"></i>
                            </div>
                            <div className="text-5xl font-bold text-gray-900 mb-2">{placementStats.highestFinance}</div>
                            <div className="text-gray-700 font-semibold text-lg">LPA</div>
                            <div className="text-sm text-blue-600 font-medium mt-2">Finance Specialization</div>
                            <div className="text-xs text-gray-400 mt-1">Highest CTC</div>
                        </div>

                        {/* HRM Card */}
                        <div className="stats-card group bg-white rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                            <div className="w-16 h-16 mx-auto rounded-full bg-purple-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <i className="fas fa-users text-purple-600 text-2xl"></i>
                            </div>
                            <div className="text-5xl font-bold text-gray-900 mb-2">{placementStats.highestHRM}</div>
                            <div className="text-gray-700 font-semibold text-lg">LPA</div>
                            <div className="text-sm text-purple-600 font-medium mt-2">HRM Specialization</div>
                            <div className="text-xs text-gray-400 mt-1">Highest CTC</div>
                        </div>
                    </div>

                    {/* Average CTC Card */}
                    <div className="max-w-md mx-auto mt-6">
                        <div className="group bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-center text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                            <div className="text-3xl md:text-4xl font-bold">₹{placementStats.averageCTC} LPA</div>
                            <div className="text-white/90 text-sm mt-2">Average CTC Offer</div>
                            <div className="flex justify-center gap-6 mt-4 pt-3 border-t border-white/20">
                                <div className="text-center">
                                    <div className="font-bold text-lg">6.68</div>
                                    <div className="text-white/70 text-[10px]">LPA Average</div>
                                </div>
                                <div className="text-center">
                                    <div className="font-bold text-lg">+25%</div>
                                    <div className="text-white/70 text-[10px]">Growth YoY</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Key Tags */}
                    <div className="flex flex-wrap justify-center gap-3 mt-8">
                        <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">Strong Industry Connect</span>
                        <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">Excellent Placements</span>
                        <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">Bright Career Prospects</span>
                        <span className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700">Continuous Support</span>
                    </div>
                </div>
            </section>

            {/* Placement Support & Opportunities Section */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-briefcase text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Placement Support</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Placement Support & Opportunities</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Comprehensive support system for career success</p>
                    </div>

                    {/* Stats Row */}
                    <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-12">
                        <div className="group bg-white rounded-xl p-5 text-center shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100">
                            <div className="text-2xl md:text-3xl font-bold text-amber-600">{placementStats.recruiters}+</div>
                            <div className="text-xs text-gray-500 mt-1">Recruiters</div>
                        </div>
                        <div className="group bg-white rounded-xl p-5 text-center shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100">
                            <div className="text-2xl md:text-3xl font-bold text-amber-600">{placementStats.jobOpportunities}+</div>
                            <div className="text-xs text-gray-500 mt-1">Job Opportunities</div>
                        </div>
                        <div className="group bg-white rounded-xl p-5 text-center shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100">
                            <div className="text-2xl md:text-3xl font-bold text-amber-600">{placementStats.regionalOpp}+</div>
                            <div className="text-xs text-gray-500 mt-1">Regional Opportunities</div>
                        </div>
                    </div>

                    {/* Placement Support Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {placementSupport.map((support, idx) => (
                            <div key={idx} className="support-card bg-white rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-14 h-14 mx-auto rounded-full bg-${support.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <i className={`${support.icon} text-${support.color}-600 text-xl`}></i>
                                </div>
                                <h3 className="text-base font-bold text-gray-900">{support.title}</h3>
                                <p className="text-gray-500 text-xs mt-2">{support.desc}</p>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-6 py-3 rounded-full">
                            <i className="fas fa-trophy text-amber-600"></i>
                            <span className="text-amber-700 font-medium text-sm">We Prepare You For Success</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Specialization Wise Packages */}
            <section ref={packagesRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-chart-simple text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Program Wise</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Specialization Wise Packages</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Highest packages by specialization</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {specializationPackages.map((spec, idx) => (
                            <div key={idx} className="package-card group bg-white rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-12 h-12 rounded-xl bg-${spec.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                            <i className={`${spec.icon} text-${spec.color}-600 text-xl`}></i>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-900">{spec.name}</h3>
                                            <span className={`text-xs text-${spec.color}-700 bg-${spec.color}-50 px-2 py-0.5 rounded-full`}>{spec.growth}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-xl font-bold text-gray-900">{spec.package}</div>
                                        <div className="text-xs text-gray-400">Highest Package</div>
                                    </div>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className={`bg-${spec.color}-500 h-2 rounded-full transition-all duration-1000`}
                                        style={{ width: animateStats ? `${(parseFloat(spec.package) / 13) * 100}%` : '0%' }}
                                    ></div>
                                </div>
                                <div className="flex justify-between mt-3 text-xs text-gray-400">
                                    <span>{spec.students} Students Placed</span>
                                    <span>Top Performer</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Department Wise Stats */}
            <section ref={departmentRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-building text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Program Performance</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Department Wise Placement Stats</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Placement record across all programs</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full max-w-5xl mx-auto">
                            <thead>
                                <tr className="bg-gray-100 rounded-xl">
                                    <th className="p-4 text-left text-gray-900">Program</th>
                                    <th className="p-4 text-left text-gray-900">Students</th>
                                    <th className="p-4 text-left text-gray-900">Placed</th>
                                    <th className="p-4 text-left text-gray-900">Placement %</th>
                                    <th className="p-4 text-left text-gray-900">Avg Package</th>
                                    <th className="p-4 text-left text-gray-900">Highest</th>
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
                                                    <div className={`bg-${dept.color}-500 h-2 rounded-full`} style={{ width: `${dept.rate}%` }}></div>
                                                </div>
                                                <span className={`text-sm font-semibold text-${dept.color}-600`}>{dept.rate}%</span>
                                            </div>
                                        </td>
                                        <td className="p-4 font-semibold text-gray-800">{dept.avgPackage}</td>
                                        <td className="p-4 text-amber-600 font-semibold">{dept.highest}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Top Recruiters Section with Logos */}
            <section ref={recruitersRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-building text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Recruitment Partners</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Our Top Recruiters</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Leading companies that trust IIMST graduates</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                        {topRecruiters.map((company, idx) => (
                            <div
                                key={idx}
                                className="recruiter-logo group bg-gray-50 rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 cursor-pointer"
                            >
                                {!logoErrors[company.name] ? (
                                    <img
                                        src={company.logo}
                                        alt={company.name}
                                        className="h-12 object-contain mx-auto mb-3 group-hover:scale-110 transition-transform"
                                        onError={() => handleLogoError(company.name)}
                                    />
                                ) : (
                                    <div
                                        className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3"
                                        style={{ backgroundColor: company.color }}
                                    >
                                        <span className="text-white font-bold text-sm">{company.name.charAt(0)}</span>
                                    </div>
                                )}
                                <span className="text-xs text-gray-600 font-medium group-hover:text-amber-600 transition-colors">
                                    {company.name}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <p className="text-gray-500 text-sm">
                            <i className="fas fa-plus-circle text-amber-500 mr-1"></i>
                            And 200+ more companies...
                        </p>
                    </div>
                </div>
            </section>

            {/* Placement Success Stories */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-star text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Our Alumni. Our Pride</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Placement Success Stories</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Hear from our successfully placed students</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {alumniTestimonials.map((alumni, idx) => (
                            <div key={idx} className="bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <i className="fas fa-quote-left text-2xl text-amber-400 mb-3"></i>
                                <p className="text-gray-600 text-sm italic mb-4">"{alumni.quote}"</p>
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full bg-${alumni.color}-100 flex items-center justify-center`}>
                                        <i className="fas fa-user-graduate text-gray-600"></i>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{alumni.name}</h4>
                                        <p className="text-xs text-gray-500">{alumni.batch} | {alumni.company}</p>
                                        <p className={`text-xs font-semibold text-${alumni.color}-600`}>{alumni.package}</p>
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
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-chart-simple text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">How We Work</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Placement Process</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Step-by-step placement process at IIMST</p>
                    </div>
                    <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                        {[
                            { step: '01', title: 'Registration', desc: 'Student registration for placements', icon: 'fas fa-file-signature', color: 'amber' },
                            { step: '02', title: 'Pre-Placement Talks', desc: 'Company presentations & interactions', icon: 'fas fa-chalkboard-user', color: 'blue' },
                            { step: '03', title: 'Selection Process', desc: 'Aptitude tests, GD, interviews', icon: 'fas fa-clipboard-list', color: 'green' },
                            { step: '04', title: 'Job Offer', desc: 'Offer letter & onboarding', icon: 'fas fa-envelope-open-text', color: 'purple' }
                        ].map((step, idx) => (
                            <div key={idx} className="group text-center">
                                <div className={`w-16 h-16 rounded-full bg-${step.color}-100 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                                    <span className={`text-xl font-bold text-${step.color}-600`}>{step.step}</span>
                                </div>
                                <h3 className="font-semibold text-gray-900">{step.title}</h3>
                                <p className="text-xs text-gray-500 mt-1">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Ready to Start Your Career Journey?"
                subtitle="Join IIMST and get placed in top companies with excellent packages"
                buttonText="Apply for Admission"
                buttonLink="/contact"
                dark={true}
            />
        </div>
    );
};

export default Placements;