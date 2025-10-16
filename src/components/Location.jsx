// src/components/Location.jsx
import React from 'react';

// Data untuk semua lokasi, mudah untuk di-update atau ditambah
const locations = [
  {
    name: "Cabang Juanda",
    address: "Jl. Juanda No. 8, Samarinda Ulu, Kota Samarinda.",
    openHour: 10, // Jam buka (10 pagi)
    closeHour: 22, // Jam tutup (10 malam)
    gofoodUrl: "https://gofood.co.id/samarinda/restaurant/kangen-ketan-juanda-2-6baef9f7-9846-4181-8c3a-89d94553b32b",
    grabfoodUrl: "https://food.grab.com/id/id/restaurant/kangen-ketan-air-hitam-delivery/6-C6WXG62BGX2EEJ",
    mapsUrl: "https://maps.google.com/?q=Kangen+Ketan+Juanda+Samarinda"
  },
  {
    name: "Cabang Pirus",
    address: "Jl. Pirus, Komplek pertokoan, Samarinda Kota.",
    openHour: 11, // Jam buka (11 pagi)
    closeHour: 21, // Jam tutup (9 malam)
    gofoodUrl: "https://gofood.co.id/samarinda/restaurant/kangen-ketan-pirus-f85e2994-d8c2-4a84-8a1c-91ec59e3b762",
    grabfoodUrl: "https://food.grab.com/id/id/restaurant/online-delivery/6-C2XVVENUGTC3AX",
    mapsUrl: "https://maps.google.com/?q=Kangen+Ketan+Pirus+Samarinda"
  }
];

// Komponen Kartu Lokasi yang bisa digunakan berulang
const LocationCard = ({ location }) => {
  // --- Logika untuk status Buka/Tutup ---
  const now = new Date();
  // Mengkonversi waktu saat ini ke timezone WITA (UTC+8)
  const witaOffset = 8 * 60; 
  const localOffset = now.getTimezoneOffset();
  const witaTime = new Date(now.getTime() + (witaOffset + localOffset) * 60000);
  const currentHour = witaTime.getHours();

  const isOpen = currentHour >= location.openHour && currentHour < location.closeHour;
  // --- Selesai ---

  return (
    <div className="location-card">
      <div className="location-header">
        <h3>📍 {location.name}</h3>
        <span className={`status-badge ${isOpen ? 'status-open' : 'status-closed'}`}>
          {isOpen ? 'Buka' : 'Tutup'}
        </span>
      </div>
      <p>{location.address}</p>
      <p><strong>Jam Buka:</strong> {location.openHour}:00 - {location.closeHour}:00 WITA</p>
      
      <div className="action-buttons-container">
        <a href={location.mapsUrl} className="btn btn-map" target="_blank" rel="noopener noreferrer">Lihat Peta</a>
      </div>

      <div className="order-links-container">
        <a href={location.gofoodUrl} className="btn btn-order gofood" target="_blank" rel="noopener noreferrer">GoFood</a>
        <a href={location.grabfoodUrl} className="btn btn-order grabfood" target="_blank" rel="noopener noreferrer">GrabFood</a>
      </div>
    </div>
  );
};


const Location = () => {
  return (
    <section id="lokasi" className="section" style={{ backgroundColor: '#F8F4EC' }}>
      <div className="container">
        <h2 className="section-title">Temukan & Pesan Kangen Ketan</h2>
        <p className="location-intro">
          Pesan langsung via WhatsApp atau pilih cabang terdekatmu di aplikasi favoritmu!
        </p>
        
        <div className="whatsapp-container">
            <a 
                href="https://api.whatsapp.com/send/?phone=6285787570131" 
                className="btn btn-whatsapp" 
                target="_blank" 
                rel="noopener noreferrer"
            >
                💬 Pesan Cepat via WhatsApp
            </a>
        </div>

        {/* Render setiap lokasi dari data array */}
        <div className="location-container">
          {locations.map((loc, index) => (
            <LocationCard key={index} location={loc} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Location;