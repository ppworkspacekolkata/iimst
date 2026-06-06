const About = () => {
    return (
        <div>
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">About IIMST</h1>
                    <p className="text-lg max-w-2xl mx-auto">Empowering Youth. Enriching Future.</p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-4">Who We Are</h2>
                        <p className="text-gray-700 leading-relaxed">
                            IIMST is a premier institute offering industry-oriented Management, Engineering, Paramedical and Skill Development programs.
                            We are committed to academic excellence, practical learning, global exposure and holistic development to build future-ready professionals.
                        </p>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-4">Our Vision</h2>
                        <p className="text-gray-700 leading-relaxed">
                            To become a globally recognized institute that nurtures ethical, innovative and skilled professionals to lead and transform the world.
                        </p>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-4">Our Mission</h2>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-3">
                                <i className="fas fa-check-circle text-secondary mt-1"></i>
                                <span>To provide quality education with global standards</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <i className="fas fa-check-circle text-secondary mt-1"></i>
                                <span>To develop industry-ready professionals</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <i className="fas fa-check-circle text-secondary mt-1"></i>
                                <span>To promote innovation, leadership & entrepreneurship</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <i className="fas fa-check-circle text-secondary mt-1"></i>
                                <span>To ensure strong placement and career support</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <i className="fas fa-check-circle text-secondary mt-1"></i>
                                <span>To contribute to the society and nation building</span>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-4">Accreditations & Approvals</h2>
                        <div className="grid md:grid-cols-3 gap-4">
                            <div className="bg-gray-50 p-4 rounded-lg text-center">
                                <i className="fas fa-check-circle text-2xl text-secondary mb-2"></i>
                                <p className="font-semibold">AICTE Approved</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg text-center">
                                <i className="fas fa-university text-2xl text-secondary mb-2"></i>
                                <p className="font-semibold">MAKAUT Affiliated</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg text-center">
                                <i className="fas fa-star text-2xl text-secondary mb-2"></i>
                                <p className="font-semibold">NAAC 'B+' Grade</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default About