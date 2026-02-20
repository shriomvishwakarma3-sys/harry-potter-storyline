import React from 'react';
import hpMainLogo from '../assets/images/hp_main_logo_new.png';
import maraudersMap from '../assets/images/map.jpg';
import dementor from '../assets/images/harry.png';
import dementor1 from '../assets/images/hermione.png';
import dementor2 from '../assets/images/ron.png';

const MainCharacters = () => {
    return (
        <div style={{ padding: '2rem', textAlign: 'center', color: 'white' }}>
            <div className='photo'></div>
            <div className="card">
                <h2 id="harry-section">- Harry Potter -<p style={{ color: '#bb9414ff', fontSize: '1.3rem' }}>"The boy who lived"</p></h2>
                <div className='harry' style={{ textAlign: 'left' }}>
                    <div className='text1'>
                        <p style={{ color: '#ffffffff', fontSize: '1.7rem', position: '', width: '95%', backgroundColor: '#caab4eff', borderRadius: '12px', background: 'rgba(95, 93, 88, 0.15)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(6, 64, 106, 0.3)', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', padding: '2%', overflow: 'hidden' }}>
                            <img src={dementor} alt="Dementor" style={{ width: '200px', borderRadius: '12px', float: 'left', marginRight: '20px', marginBottom: '10px' }} />
                            A scrawny orphan with "knobbly knees" and eyes that haunt with his mother's death, Harry is a "battle-hardened" survivor forced to choose between leading a revolution and dying a martyr. He is driven by a deep sense of injustice and a "stubborn" loyalty that borders on fatalistic, carrying the burden of a world that expects him to be the ultimate hero.
                        </p>
                    </div>
                    <div className='potter'></div>
                </div>
                <h2 id="hermione-section">- Hermione Granger -<p style={{ color: '#bb9414ff', fontSize: '1.3rem' }}>The Fiery Intellect</p></h2>
                <div className='hermione'>
                    <div className='text2'>
                        <p style={{ color: '#ffffffff', fontSize: '1.7rem', position: 'absolute', width: '90%', backgroundColor: '#caab4eff', borderRadius: '12px', background: 'rgba(95, 93, 88, 0.15)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(6, 64, 106, 0.3)', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', padding: '2%' }}>
                            <img src={dementor1} alt="Dementor1" style={{ width: '200px', borderRadius: '12px', float: 'left', marginRight: '20px', marginBottom: '10px' }} />
                            More than just a "bossy know-it-all", she is the fierce, logical heart of the trio. Behind the "bushy brown hair and rather large front teeth", she is a brilliant, insecure witch who sacrifices her reputation and safety for her friends, often acting as the emotional anchor when Harry breaks under pressure.
                        </p>
                    </div>
                    <div className='granger'></div>
                </div>
                <h2 id="ron-section">Ron Weasley<p style={{ color: '#bb9414ff', fontSize: '1.3rem' }}>The Loyal Companion</p></h2>
                <div className='ron'>
                    <div className='text3'>
                        <p style={{ color: '#ffffffff', fontSize: '1.7rem', position: 'absolute', width: '90%', backgroundColor: '#caab4eff', borderRadius: '12px', background: 'rgba(95, 93, 88, 0.15)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(6, 64, 106, 0.3)', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', padding: '2%' }}>
                            <img src={dementor2} alt="Dementor2" style={{ width: '200px', borderRadius: '12px', float: 'left', marginRight: '20px', marginBottom: '10px' }} />
                            He is the "comic relief" with a "heart of gold", often overshadowed by his famous friends, yet fiercely loyal and brave when it matters most. Despite his insecurities and "terrible jokes", Ron is the unwavering anchor of the trio, whose "stubborn" loyalty and "unwavering" support never falter, even in the face of death.
                        </p>
                    </div>
                    <div className='weasley'></div>
                </div>
            </div>
            <div className="tag">
                <h1 style={{ color: '#ded199ff', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.5)', borderRadius: '12px', border: '1px solid rgba(6, 64, 106, 0.3)', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', marginTop: 'rem', width: '30%', marginLeft: '35%', }}>Pillars of Hogwats</h1>
            </div>
        </div>
    );
};

export default MainCharacters;
