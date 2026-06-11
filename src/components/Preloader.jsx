import { useState, useEffect } from 'react';
import { gsap } from 'gsap';

const Preloader = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const [loadingText, setLoadingText] = useState('Loading');

    const loadingMessages = [
        'Loading',
        'Preparing your experience',
        'Almost there',
        'Welcome to IIMST'
    ];

    useEffect(() => {
        let messageIndex = 0;

        // Rotate loading messages
        const messageInterval = setInterval(() => {
            messageIndex = (messageIndex + 1) % loadingMessages.length;
            setLoadingText(loadingMessages[messageIndex]);
        }, 800);

        // Images to preload
        const imagesToPreload = [
            '/logo.png',
            '/fav.png'
        ];

        let loadedCount = 0;
        const totalImages = imagesToPreload.length;

        imagesToPreload.forEach((src) => {
            const img = new Image();
            img.onload = () => {
                loadedCount++;
                const newProgress = (loadedCount / totalImages) * 100;
                setProgress(newProgress);

                // Animate progress bar with GSAP
                gsap.to('.progress-fill', {
                    width: `${newProgress}%`,
                    duration: 0.3,
                    ease: 'power1.out'
                });

                if (loadedCount === totalImages) {
                    clearInterval(messageInterval);

                    // Set progress to 100%
                    setProgress(100);
                    gsap.to('.progress-fill', {
                        width: '100%',
                        duration: 0.3,
                        ease: 'power1.out'
                    });

                    // Exit preloader
                    setTimeout(() => {
                        gsap.to('.preloader-container', {
                            opacity: 0,
                            duration: 0.8,
                            ease: 'power2.inOut',
                            onComplete: () => setIsLoading(false)
                        });
                    }, 800);
                }
            };
            img.onerror = () => {
                loadedCount++;
                const newProgress = (loadedCount / totalImages) * 100;
                setProgress(newProgress);
                gsap.to('.progress-fill', {
                    width: `${newProgress}%`,
                    duration: 0.3,
                    ease: 'power1.out'
                });
            };
            img.src = src;
        });

        // Fallback timeout (max 5 seconds)
        const fallbackTimer = setTimeout(() => {
            if (isLoading) {
                gsap.to('.preloader-container', {
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power2.inOut',
                    onComplete: () => setIsLoading(false)
                });
            }
        }, 5000);

        return () => {
            clearInterval(messageInterval);
            clearTimeout(fallbackTimer);
        };
    }, []);

    if (!isLoading) return null;

    return (
        <div className="preloader-container fixed inset-0 z-[9999] bg-gradient-to-br from-white via-amber-50/30 to-white flex items-center justify-center overflow-hidden">

            {/* Animated Background Circles */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 -left-20 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl animate-float-slow"></div>
                <div className="absolute bottom-0 -right-20 w-80 h-80 bg-amber-300/20 rounded-full blur-3xl animate-float-slow-delayed"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-100/20 rounded-full blur-3xl animate-pulse-slow"></div>
            </div>

            {/* Main Content */}
            <div className="relative z-10 text-center px-4">

                {/* Logo Container with Animations */}
                <div className="relative mb-8">
                    {/* Outer Rings */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32">
                        <div className="absolute inset-0 rounded-full border-2 border-amber-300/50 animate-ping"></div>
                        <div className="absolute inset-0 rounded-full border-2 border-amber-400/70 animate-pulse"></div>
                        <div className="absolute inset-2 rounded-full border border-amber-500/30 animate-spin-slow"></div>
                    </div>

                    {/* Logo Circle */}
                    <div className="relative w-24 h-24 mx-auto">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 animate-pulse"></div>
                        <div className="absolute inset-0.5 rounded-full bg-white flex items-center justify-center">
                            <img
                                src="/logo.png"
                                alt="IIMST Logo"
                                className="w-16 h-16 object-contain animate-bounce-subtle"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextElementSibling.style.display = 'flex';
                                }}
                            />
                            <span className="hidden text-amber-600 text-2xl font-bold">IIMST</span>
                        </div>
                    </div>
                </div>

                {/* College Name */}
                <div className="mb-4">
                    <h1 className="text-3xl md:text-4xl font-bold">
                        <span className="bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">IIMST</span>
                        <span className="bg-gradient-to-r from-amber-600 to-amber-500 bg-clip-text text-transparent"> Kolkata</span>
                    </h1>
                    <p className="text-gray-500 text-xs mt-2 tracking-wider">Unit of AGPC Foundation</p>
                    <p className="text-amber-600 text-[10px] mt-1 font-medium">Shaping Future Leaders for a Global Tomorrow</p>
                </div>

                {/* Progress Bar Section */}
                <div className="w-72 mx-auto mt-8 mb-4">
                    <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="progress-fill h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"
                            style={{ width: '0%' }}
                        ></div>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                        <span className="text-xs text-amber-600 font-medium">{Math.floor(progress)}%</span>
                        <span className="text-xs text-gray-400 animate-pulse">{loadingText}...</span>
                    </div>
                </div>

                {/* Decorative Dots */}
                <div className="flex justify-center gap-2 mt-6">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce-dot" style={{ animationDelay: '0s' }}></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce-dot" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-bounce-dot" style={{ animationDelay: '0.4s' }}></div>
                </div>

                {/* Version Info */}
                <p className="text-[10px] text-gray-400 mt-6">v2.0.0 | Academic Session 2026-27</p>
            </div>
        </div>
    );
};

export default Preloader;