const MBA = () => {
    const specializations = [
        'Marketing Management', 'Financial Management', 'Human Resource Management',
        'Business Analytics', 'Operations Management', 'International Business',
        'Entrepreneurship & Innovation', 'Supply Chain Management'
    ]

    return (
        <div>
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">MBA Program</h1>
                    <p className="text-lg max-w-2xl mx-auto">Master of Business Administration - Advanced management program to build strategic leaders</p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-6">Program Highlights</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {[
                                'Industry-Oriented Curriculum', 'Live Projects & Case Studies',
                                'Internship & Placement Support', 'Leadership Development',
                                'Corporate Mentorship', 'Guest Lectures from Industry Experts',
                                'Personality Development Programs', 'Soft Skills Training'
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                                    <i className="fas fa-check-circle text-secondary"></i>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-6">Specializations Offered</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {specializations.map((spec, idx) => (
                                <div key={idx} className="border border-gray-200 p-4 rounded-lg hover:shadow-md transition">
                                    <i className="fas fa-chart-line text-secondary mr-2"></i>
                                    <span className="font-medium">MBA in {spec}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-4">Career Opportunities</h2>
                        <div className="grid md:grid-cols-3 gap-4">
                            {['Business Analyst', 'Marketing Manager', 'Finance Manager',
                                'HR Manager', 'Operations Manager', 'Consultant'].map((career, idx) => (
                                    <div key={idx} className="bg-gray-50 p-3 rounded-lg text-center">
                                        <i className="fas fa-briefcase text-secondary mr-2"></i>
                                        {career}
                                    </div>
                                ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default MBA