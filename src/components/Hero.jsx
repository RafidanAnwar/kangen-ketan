// src/components/Hero.jsx
import React from 'react';
// Impor hook yang kita butuhkan dari library
import { useTypewriter, Cursor } from 'react-simple-typewriter';

const Hero = () => {
  // Konfigurasi efek ketik
  const [text] = useTypewriter({
    words: ['Rasa Kampung.', 'Topping Melimpah.', 'Ketan Spesial.', 'Bikin Kangen!'],
    loop: true, // Akan terus berulang
    typeSpeed: 90,
    deleteSpeed: 50,
    delaySpeed: 1500,
  });

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>
          Obati Rindumu, Nikmati <br />
          {/* Tampilkan teks yang diketik di sini */}
          <span className="typewriter-text">{text}</span>
          {/* Tampilkan kursor ketik */}
          <Cursor cursorColor='#E8A317' />
        </h1>
        <p>Ketan pulen dengan aneka topping pilihan, dibuat dengan cinta untuk Anda di Samarinda.</p>
        <a href="#menu" className="btn btn-primary">Lihat Menu Lengkap</a>
      </div>
    </section>
  );
};

export default Hero;