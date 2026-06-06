const Contact = () => {
    return (
        <div>
            <section className="bg-primary text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                    <p className="text-lg">Get in touch with us for admissions and inquiries</p>
                </div>
            </section>

            <section className="py-16">
                <div className="container mx-auto px-4 max-w-5xl">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Get in Touch</h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <i className="fas fa-map-marker-alt text-secondary text-xl"></i>
                                    <div>
                                        <h3 className="font-semibold">Our Locations</h3>
                                        <p className="text-gray-600">College Campus: Ghola, Sodepur</p>
                                        <p className="text-gray-600">College Campus: Newtown</p>
                                        <p className="text-gray-600">City Office: Moulali, Kolkata</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <i className="fas fa-phone text-secondary text-xl"></i>
                                    <div>
                                        <h3 className="font-semibold">Call Us</h3>
                                        <p className="text-gray-600">9874672145 | 8240390821</p>
                                        <p className="text-gray-600">9903460558 | 9903489558</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <i className="fas fa-envelope text-secondary text-xl"></i>
                                    <div>
                                        <h3 className="font-semibold">Email Us</h3>
                                        <p className="text-gray-600">admissions@iimstkolkata.edu.in</p>
                                        <p className="text-gray-600">agpcfoundation@gmail.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <i className="fas fa-globe text-secondary text-xl"></i>
                                    <div>
                                        <h3 className="font-semibold">Website</h3>
                                        <p className="text-gray-600">www.iimstkolkata.edu.in</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-bold text-primary mb-6">Send a Message</h2>
                            <form className="space-y-4">
                                <input type="text" placeholder="Your Name" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary" />
                                <input type="email" placeholder="Your Email" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary" />
                                <input type="text" placeholder="Phone Number" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary" />
                                <textarea rows="4" placeholder="Your Message" className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-secondary"></textarea>
                                <button className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-accent transition w-full">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Contact