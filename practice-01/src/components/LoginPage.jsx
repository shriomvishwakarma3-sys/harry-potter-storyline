import React, { useState } from 'react';
import loginBg from '../assets/images/login-background.jpg';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const navigate = useNavigate();

    const toggleMode = (mode) => {
        setIsLogin(mode === 'login');
    };

    const handleBackHome = () => {
        navigate('/');
    };

    return (
        <div className="login-page">
            <div className="login-background">
                <img src={loginBg} alt="Login Background" />
            </div>

            <div className="login-container">
                <div className="login-glass-tile">
                    <div className="login-toggle">
                        <button
                            className={`toggle-btn ${isLogin ? 'active' : ''}`}
                            onClick={() => toggleMode('login')}
                        >
                            Login
                        </button>
                        <button
                            className={`toggle-btn ${!isLogin ? 'active' : ''}`}
                            onClick={() => toggleMode('signup')}
                        >
                            Signup
                        </button>
                    </div>

                    <form className="login-form">
                        <h2>{isLogin ? 'Welcome Back' : 'Join Us'}</h2>

                        {!isLogin && (
                            <div className="input-group">
                                <label>Full Name</label>
                                <input type="text" placeholder="Harry Potter" />
                            </div>
                        )}

                        <div className="input-group">
                            <label>Username</label>
                            <input type="text" placeholder="Enter your username" />
                        </div>

                        <div className="input-group">
                            <label>Password</label>
                            <input type="password" placeholder="Enter your password" />
                        </div>

                        <button type="submit" className="submit-btn" onClick={(e) => { e.preventDefault(); navigate('/'); }}>
                            {isLogin ? 'Login' : 'Sign Up'}
                        </button>

                        <p className="scan-back" onClick={handleBackHome} style={{ marginTop: '1rem', cursor: 'pointer', fontSize: '0.9rem', opacity: 0.8 }}>
                            &larr; Back to Hogwarts
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
