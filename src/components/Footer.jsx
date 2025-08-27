// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-4 text-center mt-auto">
      <p>© {new Date().getFullYear()} Cricket App. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
