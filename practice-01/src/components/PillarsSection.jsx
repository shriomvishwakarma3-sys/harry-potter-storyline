import React from 'react';
import albusImg from '../assets/images/albus.png';
import snapeImg from '../assets/images/snape.jpg';
import minervaImg from '../assets/images/minerva_new.jpg';

const PillarsSection = () => {
    return (
        <div id="pillars-section" className="bottom-cards-section">
            {/* Card 1 */}
            <div className="bottom-card">
                <div className="bottom-card-img-container">
                    <img src={albusImg} alt="Albus Dumbledore" />
                </div>
                <div className="bottom-card-content">
                    <h3 style={{ fontSize: '1rem' }}>Albus perccival wolfric brian dumbledore</h3>
                    <p>Greatest wizard and the Headmaster of Hogwarts</p>
                    <button>Read More</button>
                </div>
            </div>

            {/* Card 2 */}
            <div className="bottom-card">
                <div className="bottom-card-img-container">
                    <img src={snapeImg} alt="Severus Snape" />
                </div>
                <div className="bottom-card-content">
                    <h3 style={{ fontSize: '1rem' }}>Professor Severus Snape</h3>
                    <p>"Probably the bravest man I ever knew" -Harry Potter.</p>
                    <button>Read More</button>
                </div>
            </div>

            {/* Card 3 */}
            <div className="bottom-card">
                <div className="bottom-card-img-container">
                    <img src={minervaImg} alt="Minerva McGonagall" />
                </div>
                <div className="bottom-card-content">
                    <h3 style={{ fontSize: '1rem' }}>Professor Minerva McGonagall</h3>
                    <p>goddess of wisdom</p>
                    <button>Read More</button>
                </div>
            </div>
        </div>
    );
};

export default PillarsSection;
