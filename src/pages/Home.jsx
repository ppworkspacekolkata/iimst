import { Link } from 'react-router-dom'

const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                        SHAPING FUTURE LEADERS FOR A GLOBAL TOMORROW
                    </h1>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90">
                        At IIMST, we nurture talent, inspire innovation and equip students with skills to excel in a dynamic world.
                    </p>
                    <Link to="/contact">
                        <button className="mt-8 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                            Apply Now
                        </button>
                    </Link>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 gap-6 text-center">
                        <div>
                            <div className="text-3xl font-bold text-secondary">1000+</div>
                            <div className="text-gray-600 mt-1">Recruiters</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-secondary">800+</div>
                            <div className="text-gray-600 mt-1">Job Opportunities</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-secondary">200+</div>
                            <div className="text-gray-600 mt-1">Regional Opportunities</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-secondary">100%</div>
                            <div className="text-gray-600 mt-1">Placement Support</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why IIMST Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-primary mb-12">Why Choose IIMST?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <div className="text-3xl text-secondary mb-4">
                                <i className="fas fa-chalkboard-user"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Industry-Oriented Curriculum</h3>
                            <p className="text-gray-600">Programs designed to meet current industry standards and future demands.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <div className="text-3xl text-secondary mb-4">
                                <i className="fas fa-chalkboard"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Experienced Faculty</h3>
                            <p className="text-gray-600">Learn from highly qualified, experienced and industry-connected professionals.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <div className="text-3xl text-secondary mb-4">
                                <i className="fas fa-briefcase"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-2">100% Placement Support</h3>
                            <p className="text-gray-600">Dedicated placement cell to guide, train and support students for a successful career.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <div className="text-3xl text-secondary mb-4">
                                <i className="fas fa-globe"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Global Exposure</h3>
                            <p className="text-gray-600">International collaborations, student exchange programs and global learning opportunities.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <div className="text-3xl text-secondary mb-4">
                                <i className="fas fa-building"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Modern Infrastructure</h3>
                            <p className="text-gray-600">State-of-the-art classrooms, labs, library and digital resources for holistic development.</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md">
                            <div className="text-3xl text-secondary mb-4">
                                <i className="fas fa-user-graduate"></i>
                            </div>
                            <h3 className="text-xl font-bold mb-2">Holistic Development</h3>
                            <p className="text-gray-600">Focus on academics, skills, personality development, leadership and values.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Programs Overview */}
            <section className="py-16 bg-gray-100">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-primary mb-12">Our Programs</h2>
                    <div className="grid md:grid-cols-4 gap-6">
                        <Link to="/mba" className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-center">
                            <div className="text-3xl text-secondary mb-3"><i className="fas fa-chart-line"></i></div>
                            <h3 className="text-xl font-bold">MBA</h3>
                            <p className="text-gray-600 text-sm mt-1">Master of Business Administration</p>
                        </Link>
                        <Link to="/bba" className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-center">
                            <div className="text-3xl text-secondary mb-3"><i className="fas fa-building"></i></div>
                            <h3 className="text-xl font-bold">BBA</h3>
                            <p className="text-gray-600 text-sm mt-1">Bachelor of Business Administration</p>
                        </Link>
                        <Link to="/bca" className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-center">
                            <div className="text-3xl text-secondary mb-3"><i className="fas fa-laptop-code"></i></div>
                            <h3 className="text-xl font-bold">BCA</h3>
                            <p className="text-gray-600 text-sm mt-1">Bachelor of Computer Applications</p>
                        </Link>
                        <Link to="/pgdm" className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition text-center">
                            <div className="text-3xl text-secondary mb-3"><i className="fas fa-graduation-cap"></i></div>
                            <h3 className="text-xl font-bold">PGDM</h3>
                            <p className="text-gray-600 text-sm mt-1">Post Graduate Diploma in Management</p>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home