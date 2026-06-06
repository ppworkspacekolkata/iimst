import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'

const BCA = () => {
    const [selectedCourse, setSelectedCourse] = useState(null)
    const [animateFeatures, setAnimateFeatures] = useState(false)

    useEffect(() => {
        setAnimateFeatures(true)
    }, [])

    const courses = [
        { name: 'Computer Application', icon: 'fas fa-desktop', color: '#2c7da0', desc: 'Master fundamental computer applications and software systems', demand: 'High' },
        { name: 'Data Science', icon: 'fas fa-chart-line', color: '#61a5c2', desc: 'Learn data analysis, visualization, and predictive modeling', demand: 'Very High' },
        { name: 'Artificial Intelligence', icon: 'fas fa-robot', color: '#0B2B40', desc: 'Explore machine learning, neural networks, and AI technologies', demand: 'Very High' },
        { name: 'Cyber Security', icon: 'fas fa-shield-alt', color: '#2c7da0', desc: 'Master network security, ethical hacking, and risk management', demand: 'Very High' },
        { name: 'Cloud Computing', icon: 'fas fa-cloud', color: '#61a5c2', desc: 'Learn AWS, Azure, and cloud infrastructure management', demand: 'High' },
        { name: 'Mobile App Development', icon: 'fas fa-mobile-alt', color: '#0B2B40', desc: 'Build iOS and Android apps using modern frameworks', demand: 'High' },
        { name: 'Web Development', icon: 'fas fa-code', color: '#2c7da0', desc: 'Master frontend and backend web technologies', demand: 'Very High' },
        { name: 'Full Stack Development', icon: 'fas fa-layer-group', color: '#61a5c2', desc: 'Complete web development with MERN/MEAN stack', demand: 'Very High' },
        { name: 'Software Development', icon: 'fas fa-cogs', color: '#0B2B40', desc: 'Learn software engineering principles and methodologies', demand: 'High' },
        { name: 'Game Development', icon: 'fas fa-gamepad', color: '#2c7da0', desc: 'Create engaging games using Unity and Unreal Engine', demand: 'Medium' },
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

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        <div className="flex-1 text-center lg:text-left">
                            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1 mb-6">
                                <i className="fas fa-laptop-code text-sm"></i>
                                <span className="text-sm">Undergraduate Program | IT & Computer Applications</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp">BCA Program</h1>
                            <p className="text-lg opacity-90 max-w-lg animate-fadeInUp animation-delay-200">
                                Bachelor of Computer Applications - Professional program building expertise in IT and computer applications for the digital age.
                            </p>
                            <div className="flex flex-wrap gap-4 mt-8 justify-center lg:justify-start">
                                <Link to="/contact">
                                    <button className="px-8 py-3 bg-white text-primary rounded-xl font-semibold hover:shadow-xl transition-all duration-300">
                                        Apply Now <i className="fas fa-arrow-right ml-2"></i>
                                    </button>
                                </Link>
                                <button className="px-8 py-3 border-2 border-white rounded-xl font-semibold hover:bg-white hover:text-primary transition-all duration-300">
                                    Download Brochure
                                </button>
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                <div className="grid grid-cols-2 gap-4">
                                    {programHighlights.slice(0, 4).map((highlight, idx) => (
                                        <div key={idx} className="text-center">
                                            <div className="w-12 h-12 mx-auto bg-white/20 rounded-full flex items-center justify-center mb-2">
                                                <i className={`${highlight.icon} text-white text-xl`}></i>
                                            </div>
                                            <div className="text-xl font-bold">{highlight.value}</div>
                                            <div className="text-xs opacity-80">{highlight.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Program Highlights Stats */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {programHighlights.map((highlight, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                                <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                                    <i className={`${highlight.icon} text-secondary`}></i>
                                </div>
                                <div className="text-lg font-bold text-primary">{highlight.value}</div>
                                <div className="text-xs text-gray-500">{highlight.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Why BCA at IIMST</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Key Features of BCA Program</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Comprehensive IT education with hands-on practical training</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {keyFeatures.map((feature, idx) => (
                            <div key={idx} className={`group bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${animateFeatures ? 'animate-fadeIn' : ''}`} style={{ animationDelay: `${idx * 0.05}s` }}>
                                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition">
                                    <i className={`${feature.icon} text-secondary text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-primary mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Course Specializations Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Specializations</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Course Specializations</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Choose your path from diverse IT specializations</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course, idx) => (
                            <div
                                key={idx}
                                className="group bg-white rounded-xl p-5 border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                                onMouseEnter={() => setSelectedCourse(idx)}
                                onMouseLeave={() => setSelectedCourse(null)}
                            >
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${course.color}15` }}>
                                        <i className={`${course.icon} text-lg`} style={{ color: course.color }}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-primary">{course.name}</h3>
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${course.demand === 'Very High' ? 'bg-green-100 text-green-600' :
                                                course.demand === 'High' ? 'bg-blue-100 text-blue-600' : 'bg-yellow-100 text-yellow-600'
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
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Technologies You'll Master</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Tech Stack & Tools</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Learn industry-relevant technologies and tools</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                        {techStack.map((tech, idx) => (
                            <div key={idx} className="bg-gray-50 rounded-xl p-4 text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                                <i className={`${tech.icon} text-3xl text-secondary mb-2`}></i>
                                <div className="font-semibold text-primary text-sm">{tech.name}</div>
                                <div className="text-xs text-gray-500">{tech.level}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum Structure */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12 items-center">
                        <div className="flex-1">
                            <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Curriculum</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2 mb-4">Program Structure</h2>
                            <p className="text-gray-600 mb-6">A comprehensive 3-year program divided into 6 semesters covering core CS fundamentals and advanced specializations.</p>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 1-2</span>
                                    <span className="text-gray-500">Programming Fundamentals & Mathematics</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 3-4</span>
                                    <span className="text-gray-500">Core CS Subjects & Database Management</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 5</span>
                                    <span className="text-gray-500">Specialization Electives & Mini Projects</span>
                                </div>
                                <div className="flex items-center justify-between py-3 border-b border-gray-200">
                                    <span className="font-semibold text-primary">Semester 6</span>
                                    <span className="text-gray-500">Major Project & Industry Internship</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-primary mb-4">Learning Methodology</h3>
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
                                            <i className="fas fa-check-circle text-secondary text-sm"></i>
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
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Career Path</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Career Opportunities After BCA</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Exciting career paths with excellent growth prospects in IT industry</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="bg-gray-50 rounded-xl p-5 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                                <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i className={`${career.icon} text-secondary text-xl`}></i>
                                </div>
                                <h3 className="text-base font-bold text-primary">{career.title}</h3>
                                <div className="text-secondary font-semibold text-sm mt-2">{career.salary}</div>
                                <div className="inline-block mt-2 px-2 py-0.5 bg-green-100 text-green-600 text-xs rounded-full">
                                    {career.growth} Growth
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Recruiters for BCA */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Top Recruiters for BCA</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Our BCA graduates are placed in leading IT companies</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {['TCS', 'Infosys', 'Wipro', 'Accenture', 'IBM', 'Cognizant', 'Capgemini', 'Amazon', 'Microsoft', 'Google', 'Deloitte', 'HCL', 'Tech Mahindra', 'Oracle'].map((company, idx) => (
                            <span key={idx} className="px-4 py-2 bg-white rounded-full text-sm text-gray-700 hover:bg-secondary hover:text-white transition-all duration-300 shadow-sm">
                                {company}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eligibility & Admission Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-gray-50 rounded-2xl p-8">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                                    <i className="fas fa-check-circle text-secondary text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold text-primary">Eligibility Criteria</h3>
                            </div>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> 10+2 (Higher Secondary) from any recognized board</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Minimum 50% aggregate marks (45% for reserved categories)</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Mathematics or Computer Science preferred</li>
                                <li className="flex items-start gap-2"><i className="fas fa-check text-secondary text-sm mt-1"></i> Valid score in IIMST Entrance Test</li>
                            </ul>
                        </div>
                        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <i className="fas fa-calendar-alt text-white text-xl"></i>
                                </div>
                                <h3 className="text-xl font-bold">Admission Process</h3>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Fill online application form</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Appear for entrance test</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Personal Interview round</li>
                                <li className="flex items-start gap-2"><i className="fas fa-arrow-right text-sm mt-1"></i> Final merit list & admission offer</li>
                            </ul>
                            <Link to="/contact">
                                <button className="mt-6 px-6 py-2 bg-white text-primary rounded-lg font-semibold hover:shadow-xl transition-all duration-300">
                                    Apply Now <i className="fas fa-arrow-right ml-2"></i>
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gray-50 border-t border-gray-100">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3">Start Your Tech Journey Today</h2>
                    <p className="text-gray-600 mb-6">Build a successful career in the ever-growing IT industry</p>
                    <Link to="/contact">
                        <button className="px-8 py-3 bg-secondary text-white rounded-xl font-semibold hover:bg-primary transition-all duration-300">
                            Request Information <i className="fas fa-arrow-right ml-2"></i>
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
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
                .animate-fadeIn {
                    animation: fadeIn 0.5s ease-out forwards;
                    opacity: 0;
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

export default BCA