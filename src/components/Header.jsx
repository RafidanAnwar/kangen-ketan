// src/components/Header.jsx
import React, { useState, useEffect } from 'react';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  // State baru untuk mengontrol menu di mobile (terbuka/tertutup)
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fungsi untuk toggle (buka/tutup) menu mobile
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Fungsi untuk menutup menu saat link diklik
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <nav className="navbar">
          <a href="#" className="logo" onClick={closeMenu}>
            <img src="/images/logo.png" alt="Logo Kangen Ketan" />
          </a>
          
          {/* Tambahkan class 'active' jika isMenuOpen true */}
          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#hero" onClick={closeMenu}>Beranda</a></li>
            <li><a href="#menu" onClick={closeMenu}>Menu</a></li>
            <li><a href="#lokasi" onClick={closeMenu}>Lokasi</a></li>
          </ul>
          
          {/* Tombol Pesan Online (link diperbarui) */}
          <a href="#lokasi" className="btn btn-primary nav-order-btn" onClick={closeMenu}>Pesan Online</a>

          {/* Tombol Hamburger Menu */}
          <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
            <div className={`hamburger ${isMenuOpen ? 'active' : ''}`}></div>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;