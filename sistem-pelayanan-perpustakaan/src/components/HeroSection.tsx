import { useState } from 'react';
import { WordRevealHeading } from './WordRevealHeading';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="beranda"
      className="relative w-full h-[270px] sm:h-[310px] md:h-[340px] flex items-center justify-center overflow-hidden bg-[#467E5A]"
    >
      {/* Library Bookshelves Background Image with resilient fallback */}
      {!imageError ? (
        <img
          src="/src/assets/images/hero_library_bookshelves_1795710041544.jpg"
          alt="Rak buku Perpustakaan SMK Muhammadiyah Ngawen"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#3C7452] via-[#4B8A63] to-[#2F6143]"
        />
      )}

      {/* Measured sage-emerald overlay matching the reference banner */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#4A8761]/75 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#3E7654]/45 via-[#4A8761]/40 to-[#386B4C]/55"
      />

      {/* Centered Hero Title */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
        <WordRevealHeading
          as="h1"
          text="Welcome To"
          immediate
          className="font-display font-bold text-2xl sm:text-3xl md:text-[34px] leading-tight tracking-tight drop-shadow-sm"
        />
        <WordRevealHeading
          as="h2"
          text="Sistem Layanan Perpustakaan SMK Muhammadiyah Ngawen"
          immediate
          delay={0.14}
          className="mt-1.5 font-display font-bold text-xl sm:text-3xl md:text-[34px] leading-snug tracking-tight drop-shadow-sm"
        />
      </div>
    </section>
  );
}
