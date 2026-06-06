import { Link } from 'react-router-dom'

const Breadcrumb = ({
    pages = [],
    title = "",
    subtitle = "",
    bgImage = "https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=1600"
}) => {
    return (
        <section className="relative min-h-[45vh] flex items-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src={bgImage}
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
            </div>

            {/* Glass Morphism Overlay Content */}
            <div className="container mx-auto px-4 py-16 relative z-10">
                <div className="text-center max-w-3xl mx-auto">
                    {/* Breadcrumb Navigation */}
                    <div className="inline-flex items-center gap-2 glass-card-breadcrumb px-5 py-2.5 rounded-full mb-6 mx-auto">
                        <Link to="/" className="text-white/80 hover:text-white transition text-sm">Home</Link>
                        {pages.map((page, idx) => (
                            <div key={idx} className="flex items-center gap-2">
                                <i className="fas fa-chevron-right text-white/40 text-xs"></i>
                                {page.link ? (
                                    <Link to={page.link} className="text-white/80 hover:text-white transition text-sm">
                                        {page.name}
                                    </Link>
                                ) : (
                                    <span className="text-white text-sm font-medium">{page.name}</span>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Title & Subtitle */}
                    {title && (
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">
                            {title}
                        </h1>
                    )}
                    {subtitle && (
                        <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto">
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>

            <style>{`
                .glass-card-breadcrumb {
                    background: rgba(255, 255, 255, 0.12);
                    backdrop-filter: blur(12px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                    transition: all 0.3s ease;
                }
                
                .glass-card-breadcrumb:hover {
                    background: rgba(255, 255, 255, 0.18);
                    border-color: rgba(255, 255, 255, 0.3);
                }
            `}</style>
        </section>
    )
}

export default Breadcrumb