// // src/components/Navbar.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: '🏠 Home' },
    { path: '/create-match', label: '➕ Create Match' },
    { path: '/field-booking', label: '🗓️ Field Booking' },
    { path: '/player-profiles', label: '👤 Players' },
    { path: '/live-scores', label: '📺 Live' },
    { path: '/local-matches', label: '🏏 Matches' },
  ];

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white px-6 py-4 shadow-xl flex justify-between items-center relative z-50">
      <div className="text-2xl font-extrabold tracking-wide">
        <span className="hover:scale-105 transition-transform duration-300">🏏 CricketHub</span>
      </div>

      <div className="space-x-4 flex flex-wrap items-center justify-end">
        {navLinks.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`relative inline-block px-4 py-2 font-semibold transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 active:scale-95 
              ${location.pathname === link.path ? 'bg-white text-blue-600 rounded-lg shadow-inner' : 'hover:bg-white hover:text-blue-600 rounded-lg'}`}
          >
            {link.label}
          </Link>
        ))}
        <Link
          to="/login"
          className="ml-2 bg-white text-blue-700 px-4 py-2 font-semibold rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg hover:bg-yellow-300"
        >
          🚪 Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
