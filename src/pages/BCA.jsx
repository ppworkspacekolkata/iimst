const BCA = () => {
    const courses = [
        'Computer Application', 'Data Science', 'Artificial Intelligence', 'Cyber Security',
        'Cloud Computing', 'Mobile Application Development', 'Web Development',
        'Full Stack Development', 'Software Development', 'Game Development'
    ]

    return (
        <div>
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">BCA Program</h1>
                    <p className="text-lg max-w-2xl mx-auto">Bachelor of Computer Applications - Professional program building expertise in IT</p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-6">Key Features</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {[
                                'Industry-relevant curriculum', 'Experienced faculty', 'Focus on programming & IT skills',
                                'Modern computer labs', 'Internship & placement assistance', 'Live project training'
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
                        <div className="grid md:grid-cols-2 gap-3">
                            {courses.map((course, idx) => (
                                <div key={idx} className="border border-gray-200 p-3 rounded-lg hover:shadow-md transition">
                                    <i className="fas fa-laptop-code text-secondary mr-2"></i>
                                    <span>{course}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default BCA