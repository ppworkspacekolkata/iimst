import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Breadcrumb from '../components/Breadcrumb'
import CTA from '../components/CTA'

gsap.registerPlugin(ScrollTrigger)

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

    const contactInfoRef = useRef(null)
    const formRef = useRef(null)
    const faqRef = useRef(null)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        setTimeout(() => {
            setIsSubmitting(false)
            setSubmitStatus('success')
            setFormData({ name: '', email: '', phone: '', course: '', message: '' })
            setTimeout(() => setSubmitStatus(null), 3000)
        }, 1500)
    }

    const contactInfo = [
        { icon: 'fas fa-map-marker-alt', title: 'Our Locations', details: ['College Campus: Ghola, Sodepur', 'College Campus: Newtown', 'City Office: Moulali, Kolkata'] },
        { icon: 'fas fa-phone-alt', title: 'Call Us', details: ['9874672145 | 8240390821', '9903460558 | 9903489558'] },
        { icon: 'fas fa-envelope', title: 'Email Us', details: ['admissions@iimstkolkata.edu.in', 'agpcfoundation@gmail.com'] },
        { icon: 'fas fa-clock', title: 'Office Hours', details: ['Monday - Saturday: 10:00 AM - 6:00 PM', 'Sunday: Closed'] },
    ]

    const courses = ['MBA', 'BBA', 'BCA', 'PGDM']

    const faqs = [
        { q: 'When does the admission process start?', a: 'Admissions begin in March every year. Applications are accepted until July for the academic year.' },
        { q: 'Is there any entrance exam?', a: 'Yes, IIMST conducts its own entrance test. MAT/CAT/XAT scores are also accepted for MBA/PGDM.' },
        { q: 'What is the fee structure?', a: 'Please contact our admission office for detailed fee structure for each program.' },
        { q: 'Does IIMST provide hostel facilities?', a: 'Yes, separate hostel facilities are available for boys and girls near the campus.' },
    ]

    // GSAP Animations
    useEffect(() => {
        gsap.fromTo('.contact-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.15,
                scrollTrigger: {
                    trigger: contactInfoRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.form-section',
            { opacity: 0, x: -40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: formRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )
        gsap.fromTo('.map-section',
            { opacity: 0, x: 40 },
            {
                opacity: 1,
                x: 0,
                duration: 0.7,
                scrollTrigger: {
                    trigger: formRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        gsap.fromTo('.faq-card',
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: faqRef.current,
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse'
                }
            }
        )

        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill())
        }
    }, [])

    return (
        <div className="bg-white overflow-hidden">
            {/* Hero Section with Breadcrumb */}
            <Breadcrumb
                pages={[
                    { name: 'Contact' }
                ]}
                title="Contact Us"
                subtitle="Get in touch with us for admissions, inquiries, or any assistance"
            />

            {/* Contact Info Cards */}
            <section ref={contactInfoRef} className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {contactInfo.map((info, idx) => (
                            <div key={idx} className="contact-card glass-card-contact rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1">
                                <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110">
                                    <i className={`${info.icon} text-gray-700 text-2xl`}></i>
                                </div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">{info.title}</h3>
                                {info.details.map((detail, i) => (
                                    <p key={i} className="text-gray-500 text-sm">{detail}</p>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map Section */}
            <section ref={formRef} className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="form-section glass-card-form rounded-2xl p-8">
                            <div className="mb-6">
                                <span className="text-gray-500 text-sm uppercase tracking-wider">Get in Touch</span>
                                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">Send a Message</h2>
                                <p className="text-gray-500 text-sm mt-2">Fill out the form and we'll get back to you within 24 hours</p>
                            </div>

                            {submitStatus === 'success' && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 flex items-center gap-2">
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
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-colors"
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
                                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-colors"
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
                                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-colors"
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
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-colors bg-white"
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
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-gray-400 transition-colors resize-none"
                                        placeholder="Tell us about your query..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-gray-900 text-white rounded-xl font-semibold hover:bg-gray-800 transition-all duration-300 disabled:opacity-70 flex items-center justify-center gap-2"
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
                        <div className="map-section space-y-6">
                            <div className="glass-card-map rounded-2xl overflow-hidden">
                                <div className="h-64 bg-gray-200 relative">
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
                                    <h3 className="font-bold text-gray-900 mb-2">Main Campus Location</h3>
                                    <p className="text-gray-500 text-sm">Ghola, Sodepur, Kolkata, West Bengal - 700111</p>
                                    <div className="flex gap-4 mt-3">
                                        <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 text-sm hover:text-gray-900 transition">
                                            <i className="fas fa-directions mr-1"></i> Get Directions
                                        </a>
                                    </div>
                                </div>
                            </div>

                            {/* Social Connect */}
                            <div className="glass-card-social rounded-2xl p-6 text-center bg-gradient-to-br from-gray-900 to-gray-800">
                                <h3 className="text-xl font-bold text-white mb-3">Connect With Us</h3>
                                <p className="text-gray-400 text-sm mb-4">Follow us on social media for updates and news</p>
                                <div className="flex justify-center gap-4">
                                    {['facebook-f', 'twitter', 'instagram', 'linkedin-in', 'youtube'].map((social, idx) => (
                                        <a key={idx} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-gray-900 transition-all duration-300 text-white">
                                            <i className={`fab fa-${social}`}></i>
                                        </a>
                                    ))}
                                </div>
                            </div>

                            {/* Emergency Contact */}
                            <div className="glass-card-emergency rounded-2xl p-6 text-center">
                                <i className="fas fa-phone-volume text-3xl text-gray-700 mb-3"></i>
                                <h3 className="text-lg font-bold text-gray-900 mb-1">Need Immediate Assistance?</h3>
                                <p className="text-gray-500 text-sm mb-3">Call our admission helpline for urgent queries</p>
                                <div className="flex flex-wrap justify-center gap-3">
                                    <a href="tel:9874672145" className="px-5 py-2 bg-gray-900 text-white rounded-lg font-semibold hover:bg-gray-800 transition-all duration-300 text-sm">
                                        <i className="fas fa-phone mr-2"></i> 9874672145
                                    </a>
                                    <a href="tel:8240390821" className="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300 text-sm">
                                        <i className="fas fa-phone mr-2"></i> 8240390821
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section ref={faqRef} className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-12">
                        <span className="text-gray-500 text-sm uppercase tracking-wider">FAQs</span>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Frequently Asked Questions</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto mt-4">Find answers to common questions about admissions and programs</p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="faq-card glass-card-faq rounded-xl p-5 transition-all duration-300 hover:-translate-y-1">
                                <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                                    <i className="fas fa-question-circle text-gray-500 text-sm"></i>
                                    {faq.q}
                                </h3>
                                <p className="text-gray-600 text-sm pl-6">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTA
                title="Ready to Start Your Journey?"
                subtitle="Visit our campus or contact us to learn more about our programs"
                buttonText="Explore Homepage"
                buttonLink="/"
                dark={true}
            />

            <style>{`
                .glass-card-contact {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.02);
                }
                
                .glass-card-contact:hover {
                    background: rgba(255, 255, 255, 1);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
                }
                
                .glass-card-form {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.03);
                }
                
                .glass-card-map {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-social {
                    background: rgba(0, 0, 0, 0.85);
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                }
                
                .glass-card-emergency {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-faq {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(8px);
                    border: 1px solid rgba(0, 0, 0, 0.05);
                }
                
                .glass-card-faq:hover {
                    background: rgba(255, 255, 255, 0.95);
                    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
                }
            `}</style>
        </div>
    )
}

export default Contact