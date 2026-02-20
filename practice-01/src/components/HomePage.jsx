import React from 'react';
import Navbar from '../navbar';
import BackgroundDecorations from './BackgroundDecorations';
import MainCharacters from './MainCharacters';
import PillarsSection from './PillarsSection';
import FriendSection from './FriendSection';
import ArtifactsSection from './ArtifactsSection';
import HeroSection from './HeroSection';
import metalLogo from '../assets/images/bc.jpg';

const HomePage = () => {
    return (
        <>
            <Navbar />
            <HeroSection />
            <BackgroundDecorations />

            {/* Spacer to let the fixed hero be seen initially */}
            <div style={{ height: '0vh' }}></div>

            <div style={{
                position: 'relative',
                zIndex: 2,
                backgroundColor: 'transparent', /* Or a very subtle dark overlay if needed */
                padding: '0 0 2rem 0',
                textAlign: 'center',
                color: 'white'
            }}>
                <img src={metalLogo} alt="Harry Potter logo" className="metallic-top-logo" />
                <MainCharacters />
                <PillarsSection />
                <FriendSection />
                <ArtifactsSection />
            </div>
        </>
    );
};

export default HomePage;
