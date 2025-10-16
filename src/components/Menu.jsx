// src/components/Menu.jsx
import React, { useState } from 'react';
import { menuData } from '../data/menuData';
// Impor komponen animasi dari framer-motion
import { motion, AnimatePresence } from 'framer-motion';

const MenuItem = ({ item }) => (
  // Ganti <div> dengan <motion.div> dan tambahkan properti animasi
  <motion.div
    layout // Ini akan menganimasikan perubahan posisi
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ type: 'spring', stiffness: 200, damping: 25 }}
    className="menu-card"
  >
    <img src={item.img} alt={item.name} />
    <div className="menu-card-content">
      <h4>{item.name}</h4>
      <p className="description">{item.desc}</p>
      <div className="menu-card-footer">
        <span className="price">{item.price}</span>
        {item.bestseller && <span className="bestseller">Best Seller</span>}
      </div>
    </div>
  </motion.div>
);

const Menu = () => {
  // State untuk melacak filter yang sedang aktif
  const [activeFilter, setActiveFilter] = useState('Semua');

  // Mendapatkan semua nama kategori unik dari data, ditambah 'Semua'
  const categories = ['Semua', ...menuData.map(cat => cat.category)];

  // Logika untuk memfilter item menu berdasarkan kategori yang aktif
  const filteredItems = activeFilter === 'Semua'
    ? menuData.flatMap(category => category.items) // Jika 'Semua', gabungkan semua item
    : menuData.find(cat => cat.category === activeFilter)?.items || []; // Jika tidak, cari item dari kategori yang cocok

  return (
    <section id="menu" className="section">
      <div className="container">
        <h2 className="section-title">Menu Andalan Kami</h2>

        {/* Tombol-tombol Filter */}
        <div className="menu-filters">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid Menu yang dianimasikan */}
        <motion.div layout className="menu-grid">
          <AnimatePresence>
            {filteredItems.map((item, index) => (
              <MenuItem key={`${item.name}-${index}`} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
};

export default Menu;