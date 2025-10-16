// src/data/menuData.js

// Helper function to format price
const formatPrice = (price) => `Rp ${price.toLocaleString('id-ID')}`;

export const menuData = [
  {
    category: "Ketan Klasik",
    items: [
      { name: "Ketan Bubuk Kelapa", price: formatPrice(15000), img: "/images/ketan-bubuk-kedelai-kelapa.jpg", desc: "Ketan pulen dengan taburan bubuk kedelai gurih dan parutan kelapa." },
      { name: "Ketan Kelapa Susu", price: formatPrice(15000), img: "/images/ketan-kelapa-susu.jpg", desc: "Perpaduan klasik ketan hangat dengan parutan kelapa dan susu kental manis." },
      { name: "Ketan Inti", price: formatPrice(15000), img: "/images/ketan-inti.jpg", desc: "Ketan dengan isian inti kelapa yang dimasak dengan gula merah legit." },
      { name: "Ketan Serundeng Pedas", price: formatPrice(15000), img: "/images/ketan-serundeng.jpg", desc: "Rasa tradisional dengan taburan serundeng kelapa pedas yang menggugah selera." },
      { name: "Ketan Kelapa Juruh", price: formatPrice(15000), img: "/images/ketan-gula-aren.jpg", desc: "Ketan disiram saus gula aren (juruh) asli yang kental dan manis." },
    ],
  },
  {
    category: "Topping Modern",
    items: [
      { name: "Ketan Keju Susu", price: formatPrice(15000), img: "/images/ketan-keju-susu.jpg", desc: "Kombinasi favorit, ketan dengan topping keju parut melimpah dan susu." },
      { name: "Ketan Oreo Susu", price: formatPrice(15000), img: "/images/ketan-oreo-susu.jpg", desc: "Kenikmatan modern dari remahan biskuit Oreo renyah di atas ketan lembut." },
      { name: "Ketan Coklat Meses", price: formatPrice(15000), img: "/images/ketan-coklat-meses.jpg", desc: "Taburan meses coklat klasik yang lumer di atas ketan hangat." },
      { name: "Ketan Keju Oreo Susu", price: formatPrice(20000), img: "/images/ketan-keju-oreo-susu.jpg", desc: "Duet maut antara gurihnya keju dan manisnya remahan biskuit Oreo." },
    ],
  },
  {
    category: "Spesial Gurih",
    items: [
      { name: "Ketan Abon Tuna", price: formatPrice(20000), img: "/images/ketan-abon-tuna.jpg", desc: "Varian gurih dengan topping abon ikan tuna pedas pilihan yang nikmat." },
      { name: "Ketan Teri", price: formatPrice(15000), img: "/images/ketan-teri.jpg", desc: "Sensasi rasa asin dan gurih dari ikan teri medan yang digoreng renyah." },
      //{ name: "Ketan Ayam Suwir", price: formatPrice(20000), img: "/images/logo.png", desc: "Ketan ditemani suwiran ayam bumbu rempah yang kaya rasa." },
    ],
  },
  {
    category: "Spesial Buah (Best Seller)",
    items: [
      { name: "Ketan Mangga", price: formatPrice(35000), img: "/images/ketan-mangga.jpg", desc: "Ketan gurih, potongan mangga harum manis segar, dan saus fla spesial.", bestseller: true },
      //{ name: "Ketan Durian", price: formatPrice(33000), img: "/images/logo.png", desc: "Untuk pecinta durian, ketan disajikan dengan daging durian asli yang lumer." },
      //{ name: "Ketan Keju Durian", price: formatPrice(38000), img: "/images/logo.png", desc: "Kombinasi mewah daging durian asli dengan taburan keju gurih melimpah." },
    ],
  },
];