import { Link } from 'react-router-dom'
import { useState } from 'react'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        course: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState(null)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false)
            setSubmitStatus('success')
            setFormData({ name: '', email: '', phone: '', course: '', message: '' })
            setTimeout(() => setSubmitStatus(null), 3000)
        }, 1500)
    }

    const contactInfo = [
        { icon: 'fas fa-map-marker-alt', title: 'Our Locations', details: ['College Campus: Ghola, Sodepur', 'College Campus: Newtown', 'City Office: Moulali, Kolkata'], color: '#2c7da0' },
        { icon: 'fas fa-phone-alt', title: 'Call Us', details: ['9874672145 | 8240390821', '9903460558 | 9903489558'], color: '#61a5c2' },
        { icon: 'fas fa-envelope', title: 'Email Us', details: ['admissions@iimstkolkata.edu.in', 'agpcfoundation@gmail.com'], color: '#0B2B40' },
        { icon: 'fas fa-clock', title: 'Office Hours', details: ['Monday - Saturday: 10:00 AM - 6:00 PM', 'Sunday: Closed'], color: '#2c7da0' },
    ]

    const courses = ['MBA', 'BBA', 'BCA', 'PGDM']

    const faqs = [
        { q: 'When does the admission process start?', a: 'Admissions begin in March every year. Applications are accepted until July for the academic year.' },
        { q: 'Is there any entrance exam?', a: 'Yes, IIMST conducts its own entrance test. MAT/CAT/XAT scores are also accepted for MBA/PGDM.' },
        { q: 'What is the fee structure?', a: 'Please contact our admission office for detailed fee structure for each program.' },
        { q: 'Does IIMST provide hostel facilities?', a: 'Yes, separate hostel facilities are available for boys and girls near the campus.' },
    ]

    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-primary to-secondary text-white py-20 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-10 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-20 right-10 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                </div>
                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1 mb-6">
                        <i className="fas fa-envelope text-sm"></i>
                        <span className="text-sm">We're Here to Help</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 animate-fadeInUp">Contact Us</h1>
                    <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-90 animate-fadeInUp animation-delay-200">
                        Get in touch with us for admissions, inquiries, or any assistance
                    </p>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info, idx) => (
                            <div key={idx} className="group bg-gray-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: `${info.color}15` }}>
                                    <i className={`${info.icon} text-2xl`} style={{ color: info.color }}></i>
                                </div>
                                <h3 className="text-lg font-bold text-primary mb-3">{info.title}</h3>
                                {info.details.map((detail, i) => (
                                    <p key={i} className="text-gray-500 text-sm">{detail}</p>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map Section */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <div className="mb-6">
                                <span className="text-secondary text-sm font-semibold uppercase tracking-wider">Get in Touch</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-primary mt-2">Send a Message</h2>
                                <p className="text-gray-500 text-sm mt-2">Fill out the form and we'll get back to you within 24 hours</p>
                            </div>

                            {submitStatus === 'success' && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 flex items-center gap-2 animate-fadeIn">
                                    <i className="fas fa-check-circle"></i>
                                    <span>Thank you! Your message has been sent successfully.</span>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-secondary transition-colors"
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-secondary transition-colors"
                                            placeholder="you@example.com"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-secondary transition-colors"
                                            placeholder="+91 12345 67890"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Interested Program</label>
                                    <select
                                        name="course"
                                        value={formData.course}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-secondary transition-colors bg-white"
                                    >
                                        <option value="">Select a program</option>
                                        {courses.map((course) => (
                                            <option key={course} value={course}>{course}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Your Message *</label>
                                    <textarea
                                        name="message"
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-secondary transition-colors resize-none"
                                        placeholder="Tell us about your query..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-gradient-to-r from-secondary to-primary text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <i className="fas fa-spinner fa-spin"></i>
                                            Sending...
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <i className="fas fa-paper-plane"></i>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>

                        {/* Map & Location Info */}
                        <div className="space-y-6">
                            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                                <div className="h-64 bg-gray-200 relative">
                                    {/* Google Maps Embed - Replace with actual coordinates */}
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235013.748437274!2d88.26493017885065!3d22.675752091538253!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f882db4908b1a9%3A0x6e0b4b8d7a5d9f4c!2sKolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0 }}
                                        allowFullScreen
                                        loading="lazy"
                                        title="IIMST Location Map"
                                    ></iframe>
                                </div>
                                <div className="p-5">
                                    <h3 className="font-bold text-primary mb-2">Main Campus Location</h3>
                                    <p className="text-gray-500 text-sm">Ghola, Sodepur, Kolkata, West Bengal - 700111</p>
                                    <div className="flex gap-4 mt-3">
                                        <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-secondary text-sm hover:underline">
                                            <i className="fas fa-directions mr-1"></i> Get Directions
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Social Connect */}
                            <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white text-center">
                                <h3 className="text-xl font-bold mb-3">Connect With Us</h3>
                                <p className="text-white/80 text-sm mb-4">Follow us on social media for updates and news</p>
                                <div className="flex justify-center gap-4">
                                    <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-secondary transition-all duration-300">
                                        <i className="fab fa-facebook-f"></i>
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-secondary transition-all duration-300">
                                        <i className="fab fa-twitter"></i>
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-secondary transition-all duration-300">
                                        <i className="fab fa-instagram"></i>
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-secondary transition-all duration-300">
                                        <i className="fab fa-linkedin-in"></i>
                                    </a>
                                    <a href="#" className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-secondary transition-all duration-300">
                                        <i className="fab fa-youtube"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-secondary text-sm font-semibold uppercase tracking-wider">FAQs</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-primary mt-2">Frequently Asked Questions</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mt-4">Find answers to common questions about admissions and programs</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition-all duration-300">
                                <h3 className="font-bold text-primary mb-2 flex items-center gap-2">
                                    <i className="fas fa-question-circle text-secondary text-sm"></i>
                                    {faq.q}
                                </h3>
                                <p className="text-gray-600 text-sm pl-6">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Emergency Contact Section */}
            <section className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="bg-white rounded-2xl p-8 text-center max-w-3xl mx-auto shadow-sm">
                        <i className="fas fa-phone-volume text-4xl text-secondary mb-4"></i>
                        <h3 className="text-xl font-bold text-primary mb-2">Need Immediate Assistance?</h3>
                        <p className="text-gray-500 mb-4">Call our admission helpline for urgent queries</p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <a href="tel:9874672145" className="px-6 py-3 bg-secondary text-white rounded-xl font-semibold hover:bg-primary transition-all duration-300">
                                <i className="fas fa-phone mr-2"></i> 9874672145
                            </a>
                            <a href="tel:8240390821" className="px-6 py-3 border-2 border-secondary text-secondary rounded-xl font-semibold hover:bg-secondary hover:text-white transition-all duration-300">
                                <i className="fas fa-phone mr-2"></i> 8240390821
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-primary to-secondary">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Ready to Start Your Journey?</h2>
                    <p className="text-white/80 mb-6">Visit our campus or contact us to learn more about our programs</p>
                    <Link to="/">
                        <button className="px-8 py-3 bg-white text-primary rounded-xl font-semibold hover:shadow-xl transition-all duration-300">
                            Explore Homepage <i className="fas fa-arrow-right ml-2"></i>
                        </button>
                    </Link>
                </div>
            </section>

            <style>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeInUp {
                    animation: fadeInUp 0.8s ease-out forwards;
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out forwards;
                }
                .animation-delay-200 {
                    animation-delay: 0.2s;
                    opacity: 0;
                    animation-fill-mode: forwards;
                }
            `}</style>
        </div>
    )
}

export default Contact