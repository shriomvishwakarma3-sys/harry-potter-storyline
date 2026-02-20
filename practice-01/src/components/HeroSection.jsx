import React, { useState, useEffect } from 'react';
import heroimg from '../assets/images/back2.jpg';
import hpMainLogo from '../assets/images/hp_main_logo_new.png';

const HeroSection = () => {
    const [blur, setBlur] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const maxBlur = 10; // Maximum blur in pixels
            const scrollThreshold = 500; // Scroll distance to reach max blur

            // Calculate blur: 0 at top, maxBlur at scrollThreshold
            const blurValue = Math.min((scrollY / scrollThreshold) * maxBlur, maxBlur);
            setBlur(blurValue);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="hero-section">
            <img
                src={heroimg}
                alt="heroimg"
                style={{ filter: `drop-shadow(0 0 20px rgba(0,0,0,0.5)) blur(${blur}px)` }}
            />

        </div>
    );
};

export default HeroSection;