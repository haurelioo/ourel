'use client';

import { motion } from "framer-motion";
import Image from "next/image";

interface FeaturedProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

interface Testimonial {
  name: string;
  quote: string;
}

const featuredProducts: FeaturedProduct[] = [
  { id: 1, name: "PC Gaming Custom", price: 15000000, description: "RTX 3060 + Ryzen 5", image: "https://via.placeholder.com/400x300?text=PC+Gaming" },
  { id: 2, name: "Casing Modifikasi", price: 500000, description: "Desain unik", image: "https://via.placeholder.com/400x300?text=Casing" },
];

const testimonials: Testimonial[] = [
  { name: "Andi S.", quote: "PC rakitannya mantap, harga terjangkau! Rekomendasi banget buat gamer di Binjai." },
  { name: "Rina K.", quote: "Pelayanan cepat, CCTV instalasi rapi. Terima kasih Handy Computer!" },
];

export default function Home() {
  return (
    <div>
      <div className="promo-banner mb-6">
        Promo Spesial: Diskon 10% untuk Rakit PC Custom Bulan Ini! Stok Terbatas – Pesan Sekarang!
      </div>
      <motion.section 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-8 mb-8 text-center"
      >
        <h2 className="text-4xl mb-4">Bangun PC Impianmu di Handy Computer Binjai</h2>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Komponen premium, harga kompetitif, dan layanan expert. Dari gaming hingga office setup – kami rakit sesuai budgetmu!
        </p>
        <a href="https://wa.me/628123456789?text=Halo%2C%20saya%20mau%20konsultasi%20rakit%20PC" className="btn">Konsultasi Gratis via WhatsApp</a>
      </motion.section>

      <h2 className="text-3xl mb-6">Produk Unggulan</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {featuredProducts.map((product) => (
          <div key={product.id} className="card overflow-hidden relative">
            <Image src={product.image} alt={product.name} width={400} height={300} className="w-full h-48 object-cover" />
            <span className="badge absolute top-2 right-2">Stok Terbatas</span>
            <div className="p-4">
              <h3 className="text-xl mb-2">{product.name}</h3>
              <p className="text-lg font-semibold text-green-600">Rp {product.price.toLocaleString()}</p>
              <p className="text-sm text-gray-600 mt-2">{product.description}</p>
              <a 
                href={`https://wa.me/628123456789?text=Saya%20mau%20pesan%20${product.name}`} 
                className="btn mt-4 block text-center"
              >
                Beli Sekarang
              </a>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-3xl mb-6">Apa Kata Pelanggan Kami</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((test, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ delay: i * 0.2 }}
            className="card p-6"
          >
            <p className="italic mb-2">"{test.quote}"</p>
            <p className="font-semibold">- {test.name}</p>
          </motion.div>
        ))}
      </div>

      <p className="text-center mt-8">Cek juga toko kami di <a href="https://www.tokopedia.com/handycomputerbinjai" className="text-blue-600 hover:underline">Tokopedia</a> untuk lebih banyak pilihan.</p>
    </div>
  );
}
