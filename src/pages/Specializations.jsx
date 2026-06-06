const Specializations = () => {
    const mbaSpecs = [
        { name: 'Marketing Management', icon: 'fa-chart-line', desc: 'Learn marketing strategies, consumer behavior and brand management' },
        { name: 'Financial Management', icon: 'fa-chart-pie', desc: 'Gain expertise in finance, investment, banking and financial planning' },
        { name: 'Human Resource Management', icon: 'fa-users', desc: 'Build skills in talent management, organizational behavior' },
        { name: 'Business Analytics', icon: 'fa-chart-simple', desc: 'Use data analysis and business intelligence tools' },
        { name: 'Operations Management', icon: 'fa-gear', desc: 'Optimize processes, improve efficiency and manage operations' },
        { name: 'International Business', icon: 'fa-globe', desc: 'Understand global markets, international trade' },
        { name: 'Entrepreneurship & Innovation', icon: 'fa-lightbulb', desc: 'Develop entrepreneurial mindset and build ventures' },
        { name: 'Supply Chain Management', icon: 'fa-truck', desc: 'Manage procurement, logistics and supply chain operations' }
    ]

    return (
        <div>
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">Specializations</h1>
                    <p className="text-lg">Choose your path to success with our diverse specializations</p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <h2 className="text-2xl font-bold text-primary mb-8 text-center">MBA Specializations</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {mbaSpecs.map((spec, idx) => (
                            <div key={idx} className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition">
                                <div className="flex items-start gap-4">
                                    <div className="text-3xl text-secondary"><i className={`fas ${spec.icon}`}></i></div>
                                    <div>
                                        <h3 className="text-lg font-bold text-primary">{spec.name}</h3>
                                        <p className="text-gray-600 text-sm mt-1">{spec.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Specializations