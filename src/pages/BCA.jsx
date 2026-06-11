import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Breadcrumb from '../components/Breadcrumb';
import CTA from '../components/CTA';

gsap.registerPlugin(ScrollTrigger);

const BCA = () => {
    const [selectedCourse, setSelectedCourse] = useState(null);
    const featuresRef = useRef(null);
    const specializationsRef = useRef(null);
    const techStackRef = useRef(null);
    const curriculumRef = useRef(null);
    const careerRef = useRef(null);

    // 10 Courses from the image
    const courses = [
        { name: 'Computer Application', icon: 'fas fa-desktop', color: 'amber', desc: 'Build a strong foundation in software, systems and applications for a successful IT career.', demand: 'High' },
        { name: 'Data Science', icon: 'fas fa-chart-line', color: 'blue', desc: 'Analyze data, uncover insights and drive smarter decisions using advanced analytics tools.', demand: 'Very High' },
        { name: 'Artificial Intelligence', icon: 'fas fa-robot', color: 'purple', desc: 'Learn AI technologies and build intelligent solutions for the future of computing.', demand: 'Very High' },
        { name: 'Cyber Security', icon: 'fas fa-shield-alt', color: 'red', desc: 'Protect systems, secure data and build a career in cybersecurity and ethical hacking.', demand: 'Very High' },
        { name: 'Cloud Computing', icon: 'fas fa-cloud', color: 'cyan', desc: 'Explore cloud technologies and manage scalable solutions on AWS, Azure, and GCP.', demand: 'High' },
        { name: 'Mobile Application Development', icon: 'fas fa-mobile-alt', color: 'green', desc: 'Create innovative mobile apps for iOS and Android platforms in a digital world.', demand: 'High' },
        { name: 'Web Development', icon: 'fas fa-code', color: 'orange', desc: 'Design, develop and deploy dynamic websites and web applications using modern frameworks.', demand: 'Very High' },
        { name: 'Full Stack Development', icon: 'fas fa-layer-group', color: 'indigo', desc: 'Master front-end and back-end development in one powerful course with MERN/MEAN stack.', demand: 'Very High' },
        { name: 'Software Development', icon: 'fas fa-cogs', color: 'slate', desc: 'Build robust software solutions with the latest tools and technologies.', demand: 'High' },
        { name: 'Game Development', icon: 'fas fa-gamepad', color: 'pink', desc: 'Turn creativity into reality and build the next-gen games using Unity and Unreal Engine.', demand: 'Medium' },
    ];

    const keyFeatures = [
        { icon: 'fas fa-code', title: 'Industry Focused Curriculum', desc: 'Curriculum designed with direct input from IT industry leaders', color: 'amber' },
        { icon: 'fas fa-chalkboard-user', title: 'Experienced Faculty & Mentorship', desc: 'Learn from industry experts and experienced faculty members', color: 'blue' },
        { icon: 'fas fa-flask', title: 'Practical Labs & Live Projects', desc: 'Hands-on training with real-world projects and modern labs', color: 'green' },
        { icon: 'fas fa-briefcase', title: '100% Placement Assistance', desc: 'Complete career support and placement guidance', color: 'purple' },
        { icon: 'fas fa-globe', title: 'Global Exposure', desc: 'International opportunities and future-ready skills development', color: 'orange' },
        { icon: 'fas fa-microchip', title: 'Modern Computer Labs', desc: 'State-of-the-art labs with latest hardware and software', color: 'slate' },
    ];

    const programHighlights = [
        { value: '3 Years', label: 'Program Duration', icon: 'fas fa-calendar-alt', color: 'amber' },
        { value: '6 Semesters', label: 'Academic Structure', icon: 'fas fa-layer-group', color: 'blue' },
        { value: '50+', label: 'Programming Languages', icon: 'fas fa-code', color: 'green' },
        { value: '94%', label: 'Placement Rate', icon: 'fas fa-chart-line', color: 'purple' },
        { value: '₹3.5L - ₹8.5L', label: 'Average Package', icon: 'fas fa-rupee-sign', color: 'orange' },
        { value: '2000+', label: 'Alumni Network', icon: 'fas fa-users', color: 'slate' },
    ];

    const techStack = [
        { name: 'Python', icon: 'fab fa-python', color: 'blue', level: 'Advanced' },
        { name: 'Java', icon: 'fab fa-java', color: 'orange', level: 'Advanced' },
        { name: 'JavaScript', icon: 'fab fa-js', color: 'yellow', level: 'Advanced' },
        { name: 'React', icon: 'fab fa-react', color: 'cyan', level: 'Intermediate' },
        { name: 'Node.js', icon: 'fab fa-node-js', color: 'green', level: 'Intermediate' },
        { name: 'MongoDB', icon: 'fas fa-database', color: 'green', level: 'Intermediate' },
        { name: 'SQL', icon: 'fas fa-database', color: 'blue', level: 'Advanced' },
        { name: 'AWS', icon: 'fab fa-aws', color: 'orange', level: 'Intermediate' },
    ];

    const careerOptions = [
        { title: 'Software Developer', salary: '₹4-9 LPA', icon: 'fas fa-code', growth: 'Excellent', color: 'amber' },
        { title: 'Web Developer', salary: '₹3-7 LPA', icon: 'fas fa-globe', growth: 'Excellent', color: 'blue' },
        { title: 'Data Scientist', salary: '₹5-12 LPA', icon: 'fas fa-chart-line', growth: 'Very High', color: 'purple' },
        { title: 'Cyber Security Analyst', salary: '₹4-10 LPA', icon: 'fas fa-shield-alt', growth: 'Very High', color: 'red' },
        { title: 'Cloud Architect', salary: '₹6-15 LPA', icon: 'fas fa-cloud', growth: 'Very High', color: 'cyan' },
        { title: 'AI/ML Engineer', salary: '₹5-14 LPA', icon: 'fas fa-robot', growth: 'Very High', color: 'green' },
        { title: 'Full Stack Developer', salary: '₹4-11 LPA', icon: 'fas fa-layer-group', growth: 'Excellent', color: 'indigo' },
        { title: 'Game Developer', salary: '₹3-8 LPA', icon: 'fas fa-gamepad', growth: 'Good', color: 'pink' },
    ];

    const topRecruiters = [
        'TCS', 'Infosys', 'Wipro', 'Accenture', 'IBM', 'Cognizant', 'Capgemini',
        'Amazon', 'Microsoft', 'Google', 'Deloitte', 'HCL', 'Tech Mahindra', 'Oracle',
        'Dell', 'Intel', 'Salesforce', 'Adobe', 'Flipkart', 'Paytm'
    ];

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                    toggleActions: 'play none none reverse'
                }
            }
        );

        gsap.fromTo('.curriculum-left',
            { opacity: 0, x: -40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: curriculumRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );
        gsap.fromTo('.curriculum-right',
            { opacity: 0, x: 40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: curriculumRef.current,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse'
                }
            }
        );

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
                            <div key={idx} className="group bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100">
                                <div className={`w-12 h-12 mx-auto rounded-full bg-${highlight.color}-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                                    <i className={`${highlight.icon} text-${highlight.color}-600 text-lg`}></i>
                                </div>
                                <div className="text-base md:text-lg font-bold text-gray-900">{highlight.value}</div>
                                <div className="text-xs text-gray-500">{highlight.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features Section - Why Choose IIMST BCA Programs */}
            <section ref={featuresRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-star text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Why Choose IIMST BCA Programs?</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Key Features of BCA Program</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Industry-focused curriculum with practical training and career support</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {keyFeatures.map((feature, idx) => (
                            <div key={idx} className="feature-card bg-white rounded-xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                                    <i className={`${feature.icon} text-${feature.color}-600 text-xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Course Specializations Section - 10 Courses from Image */}
            <section ref={specializationsRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-layer-group text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Choose Your Path</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">BCA Specializations</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">IIMST offers a wide range of BCA courses to match your career goals</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                        {courses.map((course, idx) => (
                            <div
                                key={idx}
                                className="specialization-card group bg-white rounded-xl p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100 cursor-pointer"
                                onMouseEnter={() => setSelectedCourse(idx)}
                                onMouseLeave={() => setSelectedCourse(null)}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`w-12 h-12 rounded-lg bg-${course.color}-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                        <i className={`${course.icon} text-${course.color}-600 text-xl`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex flex-wrap justify-between items-center gap-2 mb-1">
                                            <h3 className="font-bold text-gray-900 text-lg">{course.name}</h3>
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${course.demand === 'Very High' ? 'bg-green-100 text-green-700' :
                                                course.demand === 'High' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {course.demand} Demand
                                            </span>
                                        </div>
                                        <p className={`text-sm text-gray-500 leading-relaxed transition-all duration-300 ${selectedCourse === idx ? 'opacity-100' : 'opacity-80'}`}>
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
            <section ref={techStackRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-microchip text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Technologies You'll Master</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Tech Stack & Tools</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Learn industry-relevant technologies and tools</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                        {techStack.map((tech, idx) => (
                            <div key={idx} className="tech-card group bg-white rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-12 h-12 mx-auto rounded-full bg-${tech.color}-100 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                                    <i className={`${tech.icon} text-${tech.color}-600 text-xl`}></i>
                                </div>
                                <div className="font-semibold text-gray-800 text-sm">{tech.name}</div>
                                <div className={`text-xs text-${tech.color}-600 mt-1`}>{tech.level}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Curriculum Structure */}
            <section ref={curriculumRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="curriculum-left flex-1">
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 bg-amber-100 px-3 py-1.5 rounded-full mb-3">
                                    <i className="fas fa-graduation-cap text-amber-600 text-xs"></i>
                                    <span className="text-amber-600 text-xs font-medium">Curriculum</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Program Structure</h2>
                                <p className="text-gray-500 text-sm mt-2">A comprehensive 3-year program divided into 6 semesters</p>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { sem: 'Semester 1-2', title: 'Programming Fundamentals & Mathematics', desc: 'C, C++, Python, Discrete Mathematics', color: 'amber' },
                                    { sem: 'Semester 3-4', title: 'Core CS Subjects & Database Management', desc: 'Java, SQL, Data Structures, OS', color: 'blue' },
                                    { sem: 'Semester 5', title: 'Specialization Electives & Mini Projects', desc: 'Web Dev, Cloud, AI/ML, Cyber Security', color: 'green' },
                                    { sem: 'Semester 6', title: 'Major Project & Industry Internship', desc: 'Capstone project and corporate training', color: 'purple' }
                                ].map((item, idx) => (
                                    <div key={idx} className="group bg-gray-50 rounded-xl p-5 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100">
                                        <div className="flex flex-wrap justify-between items-center mb-2">
                                            <span className={`font-semibold text-${item.color}-600 text-sm`}>{item.sem}</span>
                                            <div className="w-16 h-1 bg-gray-200 rounded-full">
                                                <div className={`w-${(idx + 1) * 25} h-1 bg-${item.color}-500 rounded-full`}></div>
                                            </div>
                                        </div>
                                        <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                                        <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="curriculum-right flex-1">
                            <div className="mb-8">
                                <div className="inline-flex items-center gap-2 bg-amber-100 px-3 py-1.5 rounded-full mb-3">
                                    <i className="fas fa-lightbulb text-amber-600 text-xs"></i>
                                    <span className="text-amber-600 text-xs font-medium">How We Teach</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Learning Methodology</h2>
                                <p className="text-gray-500 text-sm mt-2">Practical, hands-on approach to learning</p>
                            </div>
                            <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                                <div className="space-y-4">
                                    {[
                                        'Hands-on Coding Sessions',
                                        'Live Project Development',
                                        'Industry Internships',
                                        'Hackathons & Coding Competitions',
                                        'Guest Lectures from Tech Experts',
                                        'Placement Preparation Bootcamp',
                                        'Corporate Mentorship Program',
                                        'Technology Workshops & Seminars'
                                    ].map((method, idx) => (
                                        <div key={idx} className="flex items-center gap-3 group">
                                            <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                            </div>
                                            <span className="text-gray-600 text-sm group-hover:text-gray-900 transition-colors">{method}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-6 p-4 bg-gradient-to-r from-amber-50 to-amber-100/50 rounded-xl">
                                <div className="flex justify-between items-center">
                                    <div className="text-center flex-1">
                                        <div className="text-lg font-bold text-gray-900">500+</div>
                                        <div className="text-[10px] text-gray-500">Coding Hours</div>
                                    </div>
                                    <div className="w-px h-8 bg-amber-200"></div>
                                    <div className="text-center flex-1">
                                        <div className="text-lg font-bold text-gray-900">10+</div>
                                        <div className="text-[10px] text-gray-500">Live Projects</div>
                                    </div>
                                    <div className="w-px h-8 bg-amber-200"></div>
                                    <div className="text-center flex-1">
                                        <div className="text-lg font-bold text-gray-900">100%</div>
                                        <div className="text-[10px] text-gray-500">Placement Support</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Career Opportunities Section */}
            <section ref={careerRef} className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-briefcase text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Career Path</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Career Opportunities After BCA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Exciting career paths with excellent growth prospects in IT industry</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {careerOptions.map((career, idx) => (
                            <div key={idx} className="career-card bg-white rounded-xl p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl border border-gray-100">
                                <div className={`w-14 h-14 mx-auto rounded-full bg-${career.color}-100 flex items-center justify-center mb-4`}>
                                    <i className={`${career.icon} text-${career.color}-600 text-xl`}></i>
                                </div>
                                <h3 className="text-base font-bold text-gray-900">{career.title}</h3>
                                <div className={`text-${career.color}-600 font-semibold text-sm mt-2`}>{career.salary}</div>
                                <div className={`inline-block mt-2 px-2 py-0.5 bg-${career.color}-100 text-${career.color}-700 text-xs rounded-full`}>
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
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-4 py-2 rounded-full mb-4">
                            <i className="fas fa-building text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium tracking-wide">Placement Partners</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Top Recruiters for BCA</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Our BCA graduates are placed in leading IT companies</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {topRecruiters.map((company, idx) => (
                            <span key={idx} className="px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-amber-600 hover:text-white transition-all duration-300 shadow-sm">
                                {company}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Eligibility & Admission Section */}
            <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50/20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-amber-100 px-3 py-1.5 rounded-full mb-3">
                            <i className="fas fa-clipboard-list text-amber-600 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium">Get Started</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Eligibility & Admission</h2>
                        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">Your path to joining IIMST begins here</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Eligibility Criteria */}
                        <div className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 border border-gray-100">
                            <div className="absolute top-0 left-8 right-8 h-1 bg-amber-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-14 h-14 rounded-xl bg-amber-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <i className="fas fa-check-circle text-amber-600 text-2xl"></i>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Eligibility Criteria</h3>
                                    <p className="text-gray-400 text-xs">Check if you qualify</p>
                                </div>
                            </div>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
                                        <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                    </div>
                                    <span className="text-gray-600 text-sm">10+2 (Higher Secondary) from any recognized board</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
                                        <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                    </div>
                                    <span className="text-gray-600 text-sm">Minimum 50% aggregate marks (45% for reserved categories)</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
                                        <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                    </div>
                                    <span className="text-gray-600 text-sm">Mathematics or Computer Science preferred</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center mt-0.5">
                                        <i className="fas fa-check text-amber-600 text-[10px]"></i>
                                    </div>
                                    <span className="text-gray-600 text-sm">Valid score in IIMST Entrance Test</span>
                                </li>
                            </ul>
                            <div className="mt-6 p-3 bg-amber-50 rounded-xl flex items-center gap-2">
                                <i className="fas fa-info-circle text-amber-400 text-xs"></i>
                                <span className="text-xs text-amber-600">International students also welcome to apply</span>
                            </div>
                        </div>

                        {/* Admission Process */}
                        <div className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-14 h-14 rounded-xl bg-amber-500/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <i className="fas fa-calendar-alt text-amber-400 text-2xl"></i>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Admission Process</h3>
                                    <p className="text-white/40 text-xs">Simple 4-step process</p>
                                </div>
                            </div>
                            <div className="space-y-6">
                                {[
                                    { step: 1, title: "Fill Application", desc: "Complete online application form", icon: "fas fa-file-signature" },
                                    { step: 2, title: "Entrance Test", desc: "Appear for entrance test", icon: "fas fa-pen-fancy" },
                                    { step: 3, title: "Personal Interview", desc: "Final round of selection", icon: "fas fa-user-tie" },
                                    { step: 4, title: "Admission Offer", desc: "Get selected & confirm seat", icon: "fas fa-envelope-open-text" }
                                ].map((item, idx) => (
                                    <div key={idx} className="relative flex items-start gap-4">
                                        <div className="relative z-10">
                                            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                                <span className="text-white font-bold text-sm">{item.step}</span>
                                            </div>
                                            {idx < 3 && <div className="absolute top-10 left-1/2 w-0.5 h-8 bg-white/10 -translate-x-1/2"></div>}
                                        </div>
                                        <div className="flex-1 pb-4">
                                            <div className="flex items-center gap-2 mb-1">
                                                <i className={`${item.icon} text-white/50 text-xs`}></i>
                                                <h4 className="text-white font-semibold text-sm">{item.title}</h4>
                                            </div>
                                            <p className="text-white/40 text-xs">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <Link to="/contact">
                                <button className="group/btn w-full mt-4 px-6 py-3 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl">
                                    Apply Now
                                    <i className="fas fa-arrow-right text-sm group-hover/btn:translate-x-1 transition-transform duration-300"></i>
                                </button>
                            </Link>
                            <p className="text-center text-white/30 text-[10px] mt-4">
                                Need help? Call us at 9903460558 | 9903489558
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 text-center">
                        <div className="inline-flex items-center gap-2 bg-amber-50 px-4 py-2 rounded-full">
                            <i className="fas fa-clock text-amber-500 text-xs"></i>
                            <span className="text-amber-600 text-xs font-medium">Admissions Open for 2026-27 | Limited Seats Available</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Start Your Tech Journey Today"
                subtitle="Build a successful career in the ever-growing IT industry with IIMST's BCA program"
                buttonText="Apply for BCA"
                buttonLink="/contact"
                dark={true}
            />
        </div>
    );
};

export default BCA;