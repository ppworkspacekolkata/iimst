import { Link } from 'react-router-dom'

const CTA = ({
    title = "Begin Your Journey Today",
    subtitle = "Admissions open for 2026-27 academic year",
    buttonText = "Apply for Admission",
    buttonLink = "/contact",
    dark = true,
    className = "",
    image = "https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=1600"
}) => {
    return (
        <section className={`relative py-20 overflow-hidden ${className}`}>
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={image}
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 ${dark ? 'bg-black/70' : 'bg-black/50'}`}></div>
            </div>

            {/* Glass Morphism Content */}
            <div className="relative container mx-auto px-4 text-center z-10">
                <div className="glass-card-cta-premium inline-block px-8 py-12 rounded-2xl max-w-2xl mx-auto">
                    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3">
                        {title}
                    </h2>
                    <p className="text-white/80 text-base md:text-lg mb-6 max-w-md mx-auto">
                        {subtitle}
                    </p>
                    <Link to={buttonLink}>
                        <button className="group px-8 py-3 bg-white text-gray-900 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl inline-flex items-center gap-2">
                            {buttonText}
                            <i className="fas fa-arrow-right group-hover:translate-x-1 transition-all duration-300"></i>
                        </button>
                    </Link>
                </div>
            </div>

            <style>{`
                .glass-card-cta-premium {
                    background: rgba(255, 255, 255, 0.12);
                    backdrop-filter: blur(16px);
                    border: 1px solid rgba(255, 255, 255, 0.25);
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
                    transition: all 0.3s ease;
                }
                
                .glass-card-cta-premium:hover {
                    background: rgba(255, 255, 255, 0.18);
                    border: 1px solid rgba(255, 255, 255, 0.35);
                    box-shadow: 0 15px 45px rgba(0, 0, 0, 0.25);
                    transform: translateY(-3px);
                }
            `}</style>
        </section>
    )
}

export default CTA