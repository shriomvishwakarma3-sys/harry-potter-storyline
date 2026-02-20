import hagrid from '../assets/images/Hagrid on a motorcycle.jpg';
import elderWandImg from '../assets/images/elder-wand.jpg';
import resurrectionStone from '../assets/images/Harry Potter aesthetic.jpg';
import cloakOfInvisibility from '../assets/images/cloak.jpg'
import maraudersMap from '../assets/images/map.jpg'
import timeTurner from '../assets/images/timeturner.jpg'
import sortingHat from '../assets/images/sorting.jpg'
const ArtifactsSection = () => {
    return (
        <div className="glass-panel-section">
            <h2>Magical Artifacts</h2>
            <div className="liquid-carousel-container">
                <div className="liquid-track">
                    <div className="liquid-card elder-wand-card">
                        <img src={elderWandImg} alt="The Elder Wand" className="card-bg-img" />
                        <div className="card-content-overlay">
                            <h3>The Elder Wand</h3>
                            <p>The most powerful wand in existence.</p>
                        </div>
                    </div>
                    <div className="liquid-card resurrection-stone-card">
                        <img src={resurrectionStone} alt="resurrectionStone" className="card-bg-img" />
                        <div className="card-content-overlay">
                        <h3>Resurrection Stone</h3>
                        
                            <p>Can recall loved ones from the grave.</p>
                        </div>
                    </div>
                    <div className="liquid-card cloak-of-invisibility-card">
                        <img src={cloakOfInvisibility} alt="cloakOfInvisibility" className="card-bg-img" />
                        <div className="card-content-overlay">
                        <h3>Cloak of Invisibility</h3>
                        <p>Renders the wearer completely invisible.</p>
                        </div>
                    </div>
                    <div className="liquid-card marauders-map-card">
                        <img src={maraudersMap} alt="maraudersMap" className="card-bg-img" />
                        <div className="card-content-overlay">
                        <h3>Marauder's Map</h3>
                        <p>Shows every corner of Hogwarts.</p>
                        </div>
                    </div>
                    <div className="liquid-card time-turner-card">
                        <img src={timeTurner} alt="timeTurner" className="card-bg-img" />
                        <div className="card-content-overlay">
                        <h3>Time-Turner</h3>
                        <p>Allows travel back in time.</p>
                        </div>
                    </div>
                    <div className="liquid-card sorting-hat-card">
                        <img src={sortingHat} alt="sortingHat" className="card-bg-img" />
                        <div className="card-content-overlay">
                        <h3>Sorting Hat</h3>
                        <p>Determines your Hogwarts House.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArtifactsSection;
