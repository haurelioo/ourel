import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Handy Computer Binjai - Rakit PC Custom Murah & Berkualitas",
  description: "Dapatkan PC gaming custom, komponen terbaik, dan layanan CCTV di Binjai. Promo spesial: Diskon hingga 15% untuk rakit PC baru!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-inter">
        <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 sticky top-0 z-10 shadow-md">
          <nav className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl">Handy Computer Binjai</h1>
            <ul className="flex space-x-6 items-center">
              <li><a href="/" className="hover:underline">Home</a></li>
              <li><a href="/products" className="hover:underline">Produk</a></li>
              <li><a href="/contact" className="hover:underline">Kontak</a></li>
              <li>🛒 (0)</li> {/* Stub for cart - expand later */}
            </ul>
          </nav>
        </header>
        <main className="max-w-7xl mx-auto p-6">{children}</main>
        <footer className="bg-gray-900 text-white p-6 text-center">
          © 2026 Handy Computer Binjai | Jl. Gatot Subroto No. 426A, Binjai | <a href="https://wa.me/628123456789" className="text-blue-300 hover:underline">WhatsApp</a>
        </footer>
      </body>
    </html>
  );
}
