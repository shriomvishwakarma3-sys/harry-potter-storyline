import React from 'react';
import hagridImg from '../assets/images/hagrid.png'
const FriendSection = () => {
    return (
        <div className="more">
            <h2 id="hagrid-section">- Hagrid -<p style={{ color: '#bb9414ff', fontSize: '1.3rem' }}>The Loyal Friend</p></h2>
            <div className='hagrid'>
                <div className='text6'>
                    <p style={{ color: '#ffffffff', fontSize: '1.7rem', position: 'absolute', width: '90%', backgroundColor: '#caab4eff', borderRadius: '12px', background: 'rgba(95, 93, 88, 0.15)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(10px)', border: '1px solid rgba(6, 64, 106, 0.3)', boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)', padding: '2%' }}>
                        <img src={hagridImg} alt="hagridImg" style={{ width: '200px', borderRadius: '12px', float: 'right', marginRight: '1px', marginBottom: '10px' }} />
                        A beloved half-giant, half-human wizard in the Harry Potter series, serving as the Hogwarts Keeper of Keys and Grounds and later as the Care of Magical Creatures professorspite his insecurities and "terrible jokes", Ron is the unwavering anchor of the trio, whose "stubborn" loyalty and "unwavering" support never falter, even in the face of death.
                    </p>
                </div>
                <div className='hagrid1'></div>
            </div>
            <div className='hagrid-img'></div>
        </div>

    );
};

export default FriendSection;
