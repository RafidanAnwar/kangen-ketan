// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="social-links">
            <a href="https://www.instagram.com/kangen.ketan" target="_blank" rel="noopener noreferrer">
                Ikuti Kami di Instagram @kangen.ketan
            </a>
        </div>
        <p>&copy; {new Date().getFullYear()} Kangen Ketan Samarinda. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;