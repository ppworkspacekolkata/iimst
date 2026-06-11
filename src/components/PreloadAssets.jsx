import { useEffect } from 'react';

const PreloadAssets = () => {
    useEffect(() => {
        // List of images to preload
        const imagesToPreload = [
            '/logo.png',
            '/fav.png'
        ];

        // Preload images
        imagesToPreload.forEach((src) => {
            const img = new Image();
            img.src = src;
            img.onload = () => {
                console.log(`Preloaded: ${src}`);
            };
        });

        // Optional: Preload critical CSS or fonts
        const linksToPreload = [
            { rel: 'preconnect', href: 'https://cdnjs.cloudflare.com' },
            { rel: 'preconnect', href: 'https://fonts.googleapis.com' }
        ];

        linksToPreload.forEach((link) => {
            const linkTag = document.createElement('link');
            linkTag.rel = link.rel;
            if (link.href) linkTag.href = link.href;
            if (link.as) linkTag.as = link.as;
            document.head.appendChild(linkTag);
        });
    }, []);

    return null;
};

export default PreloadAssets;