const BBA = () => {
    const courses = [
        'Business Management', 'Business Analytics', 'Global Business', 'Fintech',
        'Entrepreneurship', 'Computer Application', 'Artificial Intelligence',
        'Data Science', 'Cyber Security', 'Hospital Management',
        'Hospitality & Hotel Administration', 'Aviation Operations'
    ]

    return (
        <div>
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">BBA Program</h1>
                    <p className="text-lg max-w-2xl mx-auto">Bachelor of Business Administration - Undergraduate program building strong foundation in business</p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-6">Key Features</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {[
                                'Business Fundamentals', 'Skill Development', 'Communication & Soft Skills',
                                'Industry Exposure', 'Career Guidance', 'Live Projects',
                                'Internship Opportunities', 'Personality Development'
                            ].map((feature, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                                    <i className="fas fa-check-circle text-secondary"></i>
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-6">Course Specializations</h2>
                        <div className="grid md:grid-cols-3 gap-3">
                            {courses.map((course, idx) => (
                                <div key={idx} className="border border-gray-200 p-3 rounded-lg text-center hover:shadow-md transition">
                                    <i className="fas fa-graduation-cap text-secondary mr-2"></i>
                                    <span className="text-sm">{course}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default BBA