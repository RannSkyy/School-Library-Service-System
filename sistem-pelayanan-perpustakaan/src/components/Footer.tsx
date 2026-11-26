import { NavSectionId, ServiceModalType } from '../types/library';

interface FooterProps {
  onNavigate: (section: NavSectionId) => void;
  onOpenService: (service: Exclude<ServiceModalType, null>) => void;
}

export function Footer({ onNavigate, onOpenService }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="font-display font-bold text-base tracking-tight flex items-center gap-1.5">
              <span className="text-[#5DBE84]">SISTEM PELAYANAN</span>
              <span className="text-white">PERPUSTAKAAN</span>
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
              Portal layanan resmi Perpustakaan SMK Muhammadiyah Ngawen untuk kemudahan akses
              bacaan, sirkulasi peminjaman, dan pengembalian buku.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Navigasi
            </h3>
            <ul className="space-y-2 text-sm">
              {(
                [
                  { id: 'beranda', label: 'Beranda' },
                  { id: 'profil', label: 'Profil Perpustakaan' },
                  { id: 'team', label: 'Tim Pengelola' },
                  { id: 'kontak', label: 'Kontak & Pengaduan' },
                ] as const
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-slate-400 hover:text-[#5DBE84] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white mb-3">
              Layanan Cepat
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenService('baca')}
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-[#5DBE84] transition-colors cursor-pointer"
                >
                  <i className="ri-book-open-line" aria-hidden="true" />
                  <span>Baca & Katalog Buku</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenService('pinjam')}
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-[#5DBE84] transition-colors cursor-pointer"
                >
                  <i className="ri-bookmark-3-line" aria-hidden="true" />
                  <span>Ajukan Peminjaman Buku</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenService('pengembalian')}
                  className="inline-flex items-center gap-2 text-slate-400 hover:text-[#5DBE84] transition-colors cursor-pointer"
                >
                  <i className="ri-arrow-go-back-line" aria-hidden="true" />
                  <span>Konfirmasi Pengembalian Buku</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Perpustakaan SMK Muhammadiyah Ngawen. Seluruh hak cipta dilindungi.</p>
          <p>Ngawen, Kab. Gunungkidul · D.I. Yogyakarta</p>
        </div>
      </div>
    </footer>
  );
}
