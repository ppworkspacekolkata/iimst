const Alumni = () => {
    const recruiters = [
        'TATA Consultancy Services', 'Infosys', 'Wipro', 'Accenture', 'Deloitte',
        'ICICI Bank', 'HDFC Bank', 'AXIS Bank', 'KPMG', 'Amazon',
        'IBM', 'Cognizant', 'Capgemini', 'Asian Paints', 'Airtel', 'IndiGo'
    ]

    return (
        <div>
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">Our Alumni</h1>
                    <p className="text-lg">Our Alumni. Our Pride.</p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="text-center mb-12">
                        <div className="text-3xl text-secondary mb-3"><i className="fas fa-user-graduate"></i></div>
                        <h2 className="text-2xl font-bold text-primary">Working With Top Recruiters</h2>
                        <p className="text-gray-600 mt-2">Our alumni are placed in leading organizations across India and globally</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                        {recruiters.map((recruiter, idx) => (
                            <div key={idx} className="bg-gray-50 p-3 rounded-lg text-center hover:shadow-md transition">
                                <i className="fas fa-building text-secondary mr-2"></i>
                                <span className="font-medium">{recruiter}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Alumni