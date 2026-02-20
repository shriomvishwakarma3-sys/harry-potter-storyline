import React, { useState } from 'react';
import './navbar.css';
import logo from './assets/images/sign.png';
import { Search, MoreVertical, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleUserClick = () => {
        navigate('/login');
    };

    return (
        <header className="navbar-header">
            <div className="navbar-logo" onClick={() => navigate('/')}>
                <img src={logo} alt="Logo" />
            </div>

            <nav className="glass-navbar">
                <div className="navbar-right">
                    <div className="search-bar">
                        <Search size={18} color="#F0E2B6" />
                        <input type="text" placeholder="Search..." />
                    </div>

                    <div className="user-section">
                        <button className="user-btn" onClick={handleUserClick}>
                            <User size={24} color="#F0E2B6" />
                        </button>
                    </div>

                    <div className="menu-container">
                        <button className="menu-toggle" onClick={toggleMenu}>
                            <MoreVertical size={24} color="#F0E2B6" />
                        </button>

                        {isMenuOpen && (
                            <ul className="navbar-links dropdown">
                                <li><a href="#harry-section" onClick={() => setIsMenuOpen(false)}>Harry Potter</a></li>
                                <li><a href="#hermione-section" onClick={() => setIsMenuOpen(false)}>Hermione Granger</a></li>
                                <li><a href="#ron-section" onClick={() => setIsMenuOpen(false)}>Ron Weasley</a></li>
                                <li><a href="#hagrid-section" onClick={() => setIsMenuOpen(false)}>Hagrid</a></li>
                                <li><a href="#pillars-section" onClick={() => setIsMenuOpen(false)}>Pillars of Hogwarts</a></li>
                            </ul>
                        )}
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
