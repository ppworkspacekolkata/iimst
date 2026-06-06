import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Breadcrumb from '../components/Breadcrumb'
import CTA from '../components/CTA'

gsap.registerPlugin(ScrollTrigger)

const BCA = () => {
    const [selectedCourse, setSelectedCourse] = useState(null)
    const featuresRef = useRef(null)
    const specializationsRef = useRef(null)
    const techStackRef = useRef(null)
    const curriculumRef = useRef(null)
    const careerRef = useRef(null)

    const courses = [
        { name: 'Computer Application', icon: 'fas fa-desktop', desc: 'Master fundamental computer applications and software systems', demand: 'High' },
        { name: 'Data Science', icon: 'fas fa-chart-line', desc: 'Learn data analysis, visualization, and predictive modeling', demand: 'Very High' },
        { name: 'Artificial Intelligence', icon: 'fas fa-robot', desc: 'Explore machine learning, neural networks, and AI technologies', demand: 'Very High' },
        { name: 'Cyber Security', icon: 'fas fa-shield-alt', desc: 'Master network security, ethical hacking, and risk management', demand: 'Very High' },
        { name: 'Cloud Computing', icon: 'fas fa-cloud', desc: 'Learn AWS, Azure, and cloud infrastructure management', demand: 'High' },
        { name: 'Mobile App Development', icon: 'fas fa-mobile-alt', desc: 'Build iOS and Android apps using modern frameworks', demand: 'High' },
        { name: 'Web Development', icon: 'fas fa-code', desc: 'Master frontend and backend web technologies', demand: 'Very High' },
        { name: 'Full Stack Development', icon: 'fas fa-layer-group', desc: 'Complete web development with MERN/MEAN stack', demand: 'Very High' },
        { name: 'Software Development', icon: 'fas fa-cogs', desc: 'Learn software engineering principles and methodologies', demand: 'High' },
        { name: 'Game Development', icon: 'fas fa-gamepad', desc: 'Create engaging games using Unity and Unreal Engine', demand: 'Medium' },
    ]

    const keyFeatures = [
        { icon: 'fas fa-code', title: 'Industry-Relevant Curriculum', desc: 'Curriculum aligned with current IT industry demands' },
        { icon: 'fas fa-chalkboard-teacher', title: 'Experienced Faculty', desc: 'Learn from industry experts and PhD qualified teachers' },
        { icon: 'fas fa-laptop-code', title: 'Focus on Programming', desc: 'Intensive programming and hands-on coding practice' },
        { icon: 'fas fa-microchip', title: 'Modern Computer Labs', desc: 'State-of-the-art labs with latest hardware and software' },
        { icon: 'fas fa-briefcase', title: 'Internship Assistance', desc: 'Guaranteed internship opportunities with top IT companies' },
        { icon: 'fas fa-project-diagram', title: 'Live Project Training', desc: 'Work on real-world projects throughout the program' },
    ]

    const programHighlights = [
        { value: '3 Years', label: 'Program Duration', icon: 'fas fa-calendar-alt' },
        { value: '6 Semesters', label: 'Academic Structure', icon: 'fas fa-layer-group' },
        { value: '50+', label: 'Programming Languages', icon: 'fas fa-code' },
        { value: '94%', label: 'Placement Rate', icon: 'fas fa-chart-line' },
        { value: '₹3.5L - ₹8.5L', label: 'Average Package', icon: 'fas fa-rupee-sign' },
        { value: '2000+', label: 'Alumni Network', icon: 'fas fa-users' },
    ]

    const techStack = [
        { name: 'Python', icon: 'fab fa-python', level: 'Advanced' },
        { name: 'Java', icon: 'fab fa-java', level: 'Advanced' },
        { name: 'JavaScript', icon: 'fab fa-js', level: 'Advanced' },
        { name: 'React', icon: 'fab fa-react', level: 'Intermediate' },
        { name: 'Node.js', icon: 'fab fa-node-js', level: 'Intermediate' },
        { name: 'MongoDB', icon: 'fas fa-database', level: 'Intermediate' },
        { name: 'SQL', icon: 'fas fa-database', level: 'Advanced' },
        { name: 'AWS', icon: 'fab fa-aws', level: 'Intermediate' },
    ]

    const careerOptions = [
        { title: 'Software Developer', salary: '₹4-9 LPA', icon: 'fas fa-code', growth: 'Excellent' },
        { title: 'Web Developer', salary: '₹3-7 LPA', icon: 'fas fa-globe', growth: 'Excellent' },
        { title: 'Data Scientist', salary: '₹5-12 LPA', icon: 'fas fa-chart-line', growth: 'Very High' },
        { title: 'Cyber Security Analyst', salary: '₹4-10 LPA', icon: 'fas fa-shield-alt', growth: 'Very High' },
        { title: 'Cloud Architect', salary: '₹6-15 LPA', icon: 'fas fa-cloud', growth: 'Very High' },
        { title: 'AI/ML Engineer', salary: '₹5-14 LPA', icon: 'fas fa-robot', growth: 'Very High' },
        { title: 'Full Stack Developer', salary: '₹4-11 LPA', icon: 'fas fa-layer-group', growth: 'Excellent' },
        { title: 'Game Developer', salary: '₹3-8 LPA', icon: 'fas fa-gamepad', growth: 'Good' },
    ]

    // GSAP Animations
    useEffect(() => {
        gsap.fromTo('.feature-card',
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: featuresRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.specialization-card',
            { opacity: 0, scale: 0.95 },
            {
                opacity: 1,
                scale: 1,
                duration: 0.5,
                stagger: 0.05,
                scrollTrigger: {
                    trigger: specializationsRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.tech-card',
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.08,
                scrollTrigger: {
                    trigger: techStackRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.curriculum-left',
            { opacity: 0, x: -40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: curriculumRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )
        gsap.fromTo('.curriculum-right',
            { opacity: 0, x: 40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: curriculumRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.career-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.08,
                scrollTrigger: {
                    trigger: careerRef.current,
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
                    { name: 'Programs' },
                    { name: 'BCA' }
                ]}
                title="BCA Program"
                subtitle="Bachelor of Computer Applications - Professional program building expertise in IT and computer applications for the digital age."
            />

            {/* Program Highlights Stats */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {programHighlights.map((highlight, idx) => (
                            <div key={idx} className="glass-card-stat rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-10 h-10 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-2">
                                    <i className={`${highlight.icon} text-gray-700 text-lg`}></i>
                                </div>
                                <div className="text-base md:text-lg font-bold text-gray-900">{highlight.value}</div>
                                <div className="text-xs text-gray-500">{highlight.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section ref={featuresRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Why BCA at IIMST</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Key Features of BCA Program</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Comprehensive IT education with hands-on practical training</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {keyFeatures.map((feature, idx) => (
                            <div key={idx} className="feature-card glass-card-feature rounded-xl p-6 transition-all duration-300 hover:-translate-y-1">
                                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                                    <i className={`${feature.icon} text-gray-700 text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Course Specializations Section */}
            <section ref={specializationsRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Specializations</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Course Specializations</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Choose your path from diverse IT specializations</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course, idx) => (
                            <div
                                key={idx}
                                className="specialization-card glass-card-specialization rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                                onMouseEnter={() => setSelectedCourse(idx)}
                                onMouseLeave={() => setSelectedCourse(null)}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                                        <i className={`${course.icon} text-gray-700 text-lg`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start flex-wrap gap-2">
                                            <h3 className="font-bold text-gray-900">{course.name}</h3>
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${course.demand === 'Very High' ? 'bg-green-100 text-green-700' :
                                                course.demand === 'High' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {course.demand} Demand
                                            </span>
                                        </div>
                                        <p className={`text-xs text-gray-500 mt-1 transition-all duration-300 ${selectedCourse === idx ? 'opacity-100' : 'opacity-70'}`}>
                                            {course.desc}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack Section */}
            <section ref={techStackRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Technologies You'll Master</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Tech Stack & Tools</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Learn industry-relevant technologies and tools</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                        {techStack.map((tech, idx) => (
                            <div key={idx} className="tech-card glass-card-tech rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-1">
                                <i className={`${tech.icon} text-3xl text-gray-700 mb-2`}></i>
                                <div className="font-semibold text-gray-800 text-sm">{tech.name}</div>
                                <div className="text-xs text-gray-500">{tech.level}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum Structure */}
            <section ref={curriculumRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="curriculum-left flex-1">
                            <span className="text-gray-500 text-sm uppercase tracking-wider">Curriculum</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">Program Structure</h2>
                            <p className="text-gray-600 mb-6">A comprehensive 3-year program divided into 6 semesters covering core CS fundamentals and advanced specializations.</p>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 1-2</span>
                                    <span className="text-gray-500 text-sm">Programming Fundamentals & Mathematics</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 3-4</span>
                                    <span className="text-gray-500 text-sm">Core CS Subjects & Database Management</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 5</span>
                                    <span className="text-gray-500 text-sm">Specialization Electives & Mini Projects</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-gray-900">Semester 6</span>
                                    <span className="text-gray-500 text-sm">Major Project & Industry Internship</span>
                                </div>
                            </div>
                        </div>
                        <div className="curriculum-right flex-1">
                            <div className="glass-card-learning rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Learning Methodology</h3>
                                <div className="space-y-3">
                                    {[
                                        'Hands-on Coding Sessions',
                                        'Live Project Development',
                                        'Industry Internships',
                                        'Hackathons & Coding Competitions',
                                        'Guest Lectures from Tech Experts',
                                        'Placement Preparation Bootcamp'
                                    ].map((method, idx) => (
                                        <div key={idx} className="flex items-center gap-3">
                                            <i className="fas fa-check-circle text-gray-600 text-sm"></i>
                                            <span className="text-gray-600 text-sm">{method}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Career Opportunities Section */}
            <section ref={careerRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">Career Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Career Opportunities After BCA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Exciting career paths with excellent growth prospects in IT industry</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="career-card glass-card-career rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <i className={`${career.icon} text-gray-700 text-xl`}></i>
                                </div>
                                <h3 className="text-base font-bold text-gray-900">{career.title}</h3>
                                <div className="text-gray-600 font-semibold text-sm mt-2">{career.salary}</div>
                                <div className="inline-block mt-2 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                                    {career.growth} Growth
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters for BCA */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Top Recruiters for BCA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Our BCA graduates are placed in leading IT companies</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {['TCS', 'Infosys', 'Wipro', 'Accenture', 'IBM', 'Cognizant', 'Capgemini', 'Amazon', 'Microsoft', 'Google', 'Deloitte', 'HCL', 'Tech Mahindra', 'Oracle'].map((company, idx) => (
                            <span key={idx} className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-900 hover:text-white transition-all duration-300">
                                {company}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eligibility & Admission Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="glass-card-eligibility rounded-2xl p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                                    <i className="fas fa-check-circle text-gray-700 text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Eligibility Criteria</h3>
                            </div>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> 10+2 (Higher Secondary) from any recognized board</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Minimum 50% aggregate marks (45% for reserved categories)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Mathematics or Computer Science preferred</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-gray-600 text-sm mt-1"></i> Valid score in IIMST Entrance Test</li>
                            </ul>
                        </div>
                        <div className="glass-card-admission rounded-2xl p-8 text-white bg-gradient-to-br from-gray-900 to-gray-800">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <i className="fas fa-calendar-alt text-white text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-white">Admission Process</h3>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Fill online application form</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Appear for entrance test</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Personal Interview round</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1 text-white/70"></i> Final merit list & admission offer</li>
                            </ul>
                            <Link to="/contact">
                                <button className="mt-6 px-6 py-2 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg">
                                    Apply Now <i className="fas fa-arrow-right ml-2"></i>
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Start Your Tech Journey Today"
                subtitle="Build a successful career in the ever-growing IT industry"
                buttonText="Apply for BCA"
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
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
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
                
                .glass-card-specialization {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-specialization:hover {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-tech {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-tech:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-learning {
                    background: rgba(0, 0, 0, 0.02);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-career {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-career:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-eligibility {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-admission {
                    background: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }
            `}</style>
        </div>
    )
}

export default BCA