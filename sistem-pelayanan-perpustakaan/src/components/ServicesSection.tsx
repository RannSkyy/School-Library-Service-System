import { motion } from 'motion/react';
import { ServiceModalType } from '../types/library';
import {
  BacaIllustration,
  PengembalianIllustration,
  PinjamIllustration,
} from './ServiceIllustrations';

interface ServicesSectionProps {
  onOpenService: (service: Exclude<ServiceModalType, null>) => void;
  activeLoansCount: number;
  availableBooksCount: number;
}

export function ServicesSection({
  onOpenService,
  activeLoansCount,
  availableBooksCount,
}: ServicesSectionProps) {
  const services = [
    {
      id: 'baca' as const,
      title: 'Baca',
      subtitle: `${availableBooksCount} judul koleksi siap dibaca`,
      illustration: <BacaIllustration className="w-52 sm:w-56 h-40 mx-auto" />,
      ariaLabel: 'Buka layanan Baca dan katalog buku',
    },
    {
      id: 'pinjam' as const,
      title: 'Pinjam',
      subtitle: 'Ajukan peminjaman koleksi buku',
      illustration: <PinjamIllustration className="w-52 sm:w-56 h-40 mx-auto" />,
      ariaLabel: 'Buka layanan Peminjaman buku',
    },
    {
      id: 'pengembalian' as const,
      title: 'Pengembalian',
      subtitle: `${activeLoansCount} peminjaman aktif tercatat`,
      illustration: <PengembalianIllustration className="w-52 sm:w-56 h-40 mx-auto" />,
      ariaLabel: 'Buka layanan Pengembalian buku',
    },
  ];

  return (
    <section
      aria-label="Layanan utama perpustakaan"
      className="w-full bg-[#F5F6F7] py-14 sm:py-16 md:py-20 border-b border-slate-200/70"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 lg:gap-12 items-start">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -6 }}
              className="group flex flex-col items-center text-center"
            >
              <button
                type="button"
                onClick={() => onOpenService(service.id)}
                aria-label={service.ariaLabel}
                className="w-full rounded-2xl px-4 py-5 transition-colors duration-200 hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4AA570] cursor-pointer flex flex-col items-center"
              >
                <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                  {service.illustration}
                </div>
                <h3 className="mt-4 font-display font-bold text-xl sm:text-2xl text-slate-900 group-hover:text-[#4AA570] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-500 max-w-[220px]">
                  {service.subtitle}
                </p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4AA570] opacity-85 group-hover:opacity-100 transition-opacity">
                  <span>Buka Layanan</span>
                  <i
                    className="ri-arrow-right-line transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
