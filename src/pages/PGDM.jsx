const PGDM = () => {
    return (
        <div>
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">PGDM Program</h1>
                    <p className="text-lg max-w-2xl mx-auto">Post Graduate Diploma in Management - AICTE approved, industry-focused 2-year program</p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-6">Program Highlights</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {[
                                'Industry-Focused Learning', 'Specializations', 'Live Projects & Internships',
                                'Corporate Exposure', '100% Placement Support', 'Leadership Development',
                                'Case Study Methodology', 'Industry Visits'
                            ].map((highlight, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                                    <i className="fas fa-check-circle text-secondary"></i>
                                    <span>{highlight}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-4">Why Choose PGDM at IIMST?</h2>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3">
                                <i className="fas fa-certificate text-secondary mt-1"></i>
                                <span>AICTE Approved Diploma recognized globally</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <i className="fas fa-chalkboard-user text-secondary mt-1"></i>
                                <span>Industry-integrated curriculum with regular updates</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <i className="fas fa-handshake text-secondary mt-1"></i>
                                <span>Strong corporate connections and placement assistance</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default PGDM