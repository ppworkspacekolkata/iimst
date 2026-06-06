const Placements = () => {
    return (
        <div>
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">Placement Highlights</h1>
                    <p className="text-lg">100% Placement Support with Top Recruiters</p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid md:grid-cols-3 gap-6 mb-12">
                        <div className="bg-white shadow-lg rounded-xl p-6 text-center border-b-4 border-secondary">
                            <div className="text-3xl font-bold text-secondary">13 LPA</div>
                            <div className="text-gray-600 mt-1">Highest CTC</div>
                            <div className="text-sm text-gray-500 mt-2">Marketing Specialization</div>
                        </div>
                        <div className="bg-white shadow-lg rounded-xl p-6 text-center border-b-4 border-secondary">
                            <div className="text-3xl font-bold text-secondary">6.68 LPA</div>
                            <div className="text-gray-600 mt-1">Average CTC</div>
                            <div className="text-sm text-gray-500 mt-2">Across All Specializations</div>
                        </div>
                        <div className="bg-white shadow-lg rounded-xl p-6 text-center border-b-4 border-secondary">
                            <div className="text-3xl font-bold text-secondary">1000+</div>
                            <div className="text-gray-600 mt-1">Recruiters</div>
                            <div className="text-sm text-gray-500 mt-2">National & International</div>
                        </div>
                    </div>

                    <div className="mb-12">
                        <h2 className="text-2xl font-bold text-primary mb-6">Specialization Wise Packages</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center border-b pb-3">
                                <span><i className="fas fa-chart-line text-secondary mr-2"></i>Marketing</span>
                                <span className="font-bold">12.32 LPA</span>
                            </div>
                            <div className="flex justify-between items-center border-b pb-3">
                                <span><i className="fas fa-chart-pie text-secondary mr-2"></i>Finance</span>
                                <span className="font-bold">8.92 LPA</span>
                            </div>
                            <div className="flex justify-between items-center border-b pb-3">
                                <span><i className="fas fa-users text-secondary mr-2"></i>HRM</span>
                                <span className="font-bold">6.18 LPA</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="text-2xl font-bold text-primary mb-6">Placement Support Includes</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            {[
                                'Training & Skill Development', 'Resume Building & Mock Interviews',
                                'Technical Training', 'Aptitude & Interview Preparation',
                                'Career Guidance', 'Soft Skills Training'
                            ].map((support, idx) => (
                                <div key={idx} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                                    <i className="fas fa-check-circle text-secondary"></i>
                                    <span>{support}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Placements