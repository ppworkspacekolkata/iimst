import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Breadcrumb from '../components/Breadcrumb';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);

const Alumni = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [logoErrors, setLogoErrors] = useState({});
    const statsRef = useRef(null);
    const storiesRef = useRef(null);
    const recruitersRef = useRef(null);
    const testimonialsRef = useRef(null);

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    const handleLogoError = (companyName) => {
        setLogoErrors(prev => ({ ...prev, [companyName]: true }));
    };

    // Top Recruiters with actual logo URLs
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

    const categories = ['all', 'IT', 'Consulting', 'Banking', 'E-commerce', 'Manufacturing', 'Telecom', 'Aviation'];

    const filteredRecruiters = activeFilter === 'all'
        ? topRecruiters
        : topRecruiters.filter(r => r.category === activeFilter);

    const alumniStories = [
        { name: 'Rahul Sharma', batch: 'MBA 2022', company: 'Amazon', role: 'Senior Product Manager', package: '18 LPA', story: 'IIMST gave me the perfect platform to launch my career. The practical learning approach and industry exposure helped me crack Amazon placement with one of the highest packages.', color: 'amber' },
        { name: 'Priya Patel', batch: 'BCA 2023', company: 'TCS', role: 'Software Engineer', package: '8.5 LPA', story: 'The coding labs and expert faculty at IIMST prepared me for real-world challenges. I got placed at TCS through campus placement with multiple offers.', color: 'blue' },
        { name: 'Amit Kumar', batch: 'BBA 2022', company: 'ICICI Bank', role: 'Management Trainee', package: '7.2 LPA', story: 'The soft skills training and corporate exposure at IIMST were exceptional. I secured a position at ICICI Bank right after graduation.', color: 'green' },
        { name: 'Sneha Roy', batch: 'MBA 2023', company: 'Deloitte', role: 'Business Analyst', package: '12 LPA', story: 'My journey at IIMST was transformative. The case studies and live projects gave me practical insights that helped me excel at Deloitte.', color: 'purple' },
        { name: 'Vikram Singh', batch: 'PGDM 2021', company: 'Google', role: 'Product Manager', package: '22 LPA', story: 'IIMST\'s industry-focused curriculum and mentorship program helped me land my dream job at Google. Grateful for the amazing faculty support.', color: 'orange' },
        { name: 'Neha Gupta', batch: 'BCA 2022', company: 'Microsoft', role: 'Software Engineer', package: '15 LPA', story: 'The coding competitions and hackathons at IIMST sharpened my skills. I secured a position at Microsoft with a great package.', color: 'cyan' },
    ];

    const stats = [
        { value: '8000+', label: 'Alumni Network', icon: 'fas fa-users', color: 'amber' },
        { value: '98%', label: 'Placement Rate', icon: 'fas fa-chart-line', color: 'blue' },
        { value: '1000+', label: 'Recruiters', icon: 'fas fa-building', color: 'green' },
        { value: '25+', label: 'Countries', icon: 'fas fa-globe', color: 'purple' },
    ];

    const alumniTestimonials = [
        { name: 'Vikram Singh', batch: 'MBA 2021', company: 'Google', quote: 'The faculty at IIMST is incredibly supportive. They helped me find my passion and guided me throughout my journey.', color: 'amber' },
        { name: 'Neha Gupta', batch: 'BCA 2022', company: 'Microsoft', quote: 'Best decision I ever made. The placement support and industry exposure at IIMST are unmatched.', color: 'blue' },
        { name: 'Rohit Mehta', batch: 'BBA 2022', company: 'Deloitte', quote: 'The infrastructure, faculty, and opportunities at IIMST are world-class. Proud to be an alumnus.', color: 'green' },
        { name: 'Anjali Sharma', batch: 'PGDM 2023', company: 'KPMG', quote: 'IIMST transformed my career. The practical learning approach and corporate connections helped me grow exponentially.', color: 'purple' },
    ];

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section with Breadcrumb */}
            <Breadcrumb
                pages={[{ name: 'Alumni' }]}
                title="Our Alumni"
                subtitle="Our Alumni. Our Pride. Shaping the world with excellence."
            />

            {/* Stats Section */}
            <section ref={statsRef} className="py-20 bg-gradient-to-br from-white to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-chart-line text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Our Impact</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Alumni Network by Numbers</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">A growing community of successful professionals worldwide</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {stats.map((stat, idx) => (
                            <div key={idx} className="stat-card group bg-white rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-14 h-14 mx-auto rounded-full bg-${stat.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <i className={`${stat.icon} text-${stat.color}-600 text-xl`}></i>
                                </div>
                                <div className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</div>
                                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Alumni Success Stories */}
            <section ref={storiesRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-star text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Success Stories</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Alumni Success Stories</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Inspiring journeys of our distinguished graduates</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {alumniStories.map((alumni, idx) => (
                            <div key={idx} className="story-card group bg-gray-50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className="flex items-start gap-4">
                                    <div className={`w-16 h-16 rounded-full bg-${alumni.color}-100 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                                        <i className={`fas fa-user-graduate text-${alumni.color}-600 text-2xl`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start flex-wrap gap-2">
                                            <div>
                                                <h3 className="text-lg font-bold text-gray-900">{alumni.name}</h3>
                                                <p className="text-sm text-gray-500">{alumni.batch}</p>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-xs text-gray-400">Package</div>
                                                <div className={`text-lg font-bold text-${alumni.color}-600`}>{alumni.package}</div>
                                            </div>
                                        </div>
                                        <div className="mt-2 flex flex-wrap gap-2">
                                            <span className={`inline-flex items-center gap-1 text-xs bg-${alumni.color}-50 text-${alumni.color}-700 px-2 py-1 rounded-full`}>
                                                <i className="fas fa-building text-xs"></i>
                                                {alumni.company}
                                            </span>
                                            <span className={`inline-flex items-center gap-1 text-xs bg-${alumni.color}-50 text-${alumni.color}-700 px-2 py-1 rounded-full`}>
                                                <i className="fas fa-briefcase text-xs"></i>
                                                {alumni.role}
                                            </span>
                                        </div>
                                        <p className="text-gray-600 text-sm mt-3 italic leading-relaxed">"{alumni.story}"</p>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 to-amber-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left rounded-b-2xl"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters Section with Logos and Filter */}
            <section ref={recruitersRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-building text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Our Partners</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Top Recruiters</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Our alumni are placed in leading organizations across India and globally</p>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveFilter(category)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === category
                                    ? 'bg-amber-600 text-white shadow-lg'
                                    : 'bg-white text-gray-600 hover:bg-amber-100 border border-gray-200'
                                    }`}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </button>
                        ))}
                    </div>

                    {/* Recruiters Grid with Logos */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {filteredRecruiters.map((recruiter, idx) => (
                            <div
                                key={idx}
                                className="recruiter-card group bg-white rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 cursor-pointer"
                            >
                                {!logoErrors[recruiter.name] ? (
                                    <img
                                        src={recruiter.logo}
                                        alt={recruiter.name}
                                        className="h-10 object-contain mx-auto mb-3 group-hover:scale-110 transition-transform"
                                        onError={() => handleLogoError(recruiter.name)}
                                    />
                                ) : (
                                    <div
                                        className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-3"
                                        style={{ backgroundColor: recruiter.color }}
                                    >
                                        <span className="text-white font-bold text-sm">{recruiter.name.charAt(0)}</span>
                                    </div>
                                )}
                                <h3 className="font-semibold text-gray-800 text-sm">{recruiter.name}</h3>
                                <span className="text-xs text-amber-600 mt-1 inline-block">{recruiter.category}</span>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-10">
                        <p className="text-gray-500 text-sm">
                            <i className="fas fa-plus-circle text-amber-500 mr-1"></i>
                            And 200+ more companies...
                        </p>
                    </div>
                </div>
            </section>

            {/* Alumni Testimonials Section */}
            <section ref={testimonialsRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-quote-right text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Testimonials</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What Our Alumni Say</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Real experiences from our proud graduates</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {alumniTestimonials.map((testimonial, idx) => (
                            <div key={idx} className="testimonial-card group bg-gray-50 rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-16 h-16 mx-auto rounded-full bg-${testimonial.color}-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <i className={`fas fa-user text-${testimonial.color}-600 text-2xl`}></i>
                                </div>
                                <p className="text-gray-600 text-sm italic leading-relaxed">"{testimonial.quote}"</p>
                                <h4 className="font-bold text-gray-900 mt-4">{testimonial.name}</h4>
                                <p className="text-xs text-gray-400">{testimonial.batch} | {testimonial.company}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Alumni Association Section */}
            <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-white text-center md:text-left">
                            <div className="inline-flex items-center gap-2 bg-amber-500/20 px-3 py-1 rounded-full mb-4">
                                <i className="fas fa-users text-amber-400 text-xs"></i>
                                <span className="text-amber-400 text-xs font-medium">Join Us</span>
                            </div>
                            <h2 className="text-2xl md:text-3xl font-bold mb-2">Join Our Alumni Association</h2>
                            <p className="text-gray-400">Connect with 8000+ alumni across the globe and grow your network</p>
                        </div>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <button className="px-6 py-3 bg-amber-600 text-white rounded-xl font-semibold hover:bg-amber-700 transition-all duration-300 shadow-lg flex items-center gap-2">
                                <i className="fab fa-linkedin text-lg"></i>
                                Connect on LinkedIn
                            </button>
                            <button className="px-6 py-3 border-2 border-amber-500 text-amber-500 rounded-xl font-semibold hover:bg-amber-500 hover:text-white transition-all duration-300">
                                <i className="fas fa-door-open mr-2"></i>
                                Alumni Portal
                            </button>
                        </div>
                    </div>
                    <div className="mt-10 pt-8 border-t border-gray-700 text-center">
                        <div className="flex flex-wrap justify-center gap-6 text-sm">
                            <div className="flex items-center gap-2 text-gray-400">
                                <i className="fas fa-map-marker-alt text-amber-500"></i>
                                <span>25+ Countries</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400">
                                <i className="fas fa-building text-amber-500"></i>
                                <span>1000+ Companies</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-400">
                                <i className="fas fa-chart-line text-amber-500"></i>
                                <span>98% Placement Rate</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Want to Join Our Success Story?"
                subtitle="Take the first step towards a bright future with IIMST"
                buttonText="Apply for Admission"
                buttonLink="/contact"
                dark={false}
            />

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .stat-card, .story-card, .recruiter-card, .testimonial-card {
                    animation: fadeInUp 0.6s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default Alumni;