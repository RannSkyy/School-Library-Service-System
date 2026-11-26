import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { DOWNLOAD_ITEMS } from '../data/libraryData';
import { DownloadItem, NavSectionId } from '../types/library';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
  onSelectDownload: (item: DownloadItem) => void;
}

export function Navbar({ activeSection, onNavigate, onSelectDownload }: NavbarProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDownloadOpen, setMobileDownloadOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = (section: NavSectionId) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand title matching reference exactly */}
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('beranda');
          }}
          className="font-display font-bold tracking-tight text-sm sm:text-base md:text-lg whitespace-nowrap shrink-0 flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4AA570] rounded"
        >
          <span className="text-[#4AA570]">SISTEM PELAYANAN</span>
          <span className="text-slate-900">PERPUSTAKAAN</span>
        </a>

        {/* Desktop navigation matching reference 4 items */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          <button
            type="button"
            onClick={() => handleNavClick('beranda')}
            className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4AA570] rounded ${
              activeSection === 'beranda'
                ? 'text-[#4AA570] font-semibold'
                : 'text-slate-700 hover:text-[#4AA570]'
            }`}
          >
            Beranda
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('profil')}
            className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4AA570] rounded ${
              activeSection === 'profil'
                ? 'text-[#4AA570] font-semibold'
                : 'text-slate-700 hover:text-[#4AA570]'
            }`}
          >
            Profil
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('team')}
            className={`cursor-pointer transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4AA570] rounded ${
              activeSection === 'team'
                ? 'text-[#4AA570] font-semibold'
                : 'text-slate-700 hover:text-[#4AA570]'
            }`}
          >
            Team
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`cursor-pointer inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4AA570] rounded ${
                dropdownOpen ? 'text-[#4AA570] font-semibold' : 'text-slate-700 hover:text-[#4AA570]'
              }`}
            >
              <span>Download</span>
              <i
                className={`ri-arrow-down-s-line text-base transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 mt-2.5 w-80 bg-white rounded-xl shadow-lg border border-slate-200/80 py-2 z-50"
                >
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs font-semibold text-slate-900">Dokumen & Formulir</p>
                    <p className="text-xs text-slate-500">Unduh berkas resmi SMK Muhammadiyah Ngawen</p>
                  </div>
                  <div className="py-1">
                    {DOWNLOAD_ITEMS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setDropdownOpen(false);
                          onSelectDownload(item);
                        }}
                        className="w-full text-left px-4 py-2.5 hover:bg-emerald-50/70 transition-colors flex items-start gap-3 cursor-pointer"
                      >
                        <span className="w-8 h-8 rounded-lg bg-[#4AA570]/10 text-[#4AA570] flex items-center justify-center shrink-0 mt-0.5">
                          <i className={`${item.iconClass} text-base`} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium text-slate-900 truncate">
                            {item.title}
                          </span>
                          <span className="block text-xs text-slate-500 mt-0.5">
                            {item.format} · {item.sizeLabel}
                          </span>
                        </span>
                        <i
                          className="ri-download-2-line text-slate-400 text-base shrink-0 mt-1"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                  <div className="px-4 pt-2 pb-1 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleNavClick('kontak')}
                      className="w-full text-left text-xs font-medium text-[#4AA570] hover:text-[#3A8A5B] py-1 flex items-center justify-between cursor-pointer"
                    >
                      <span>Butuh dokumen lain? Hubungi kami</span>
                      <i className="ri-arrow-right-line" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <i className={`${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-xl`} aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden shadow-md"
          >
            <nav aria-label="Navigasi seluler" className="px-4 py-3 space-y-1">
              {(
                [
                  { id: 'beranda', label: 'Beranda', icon: 'ri-home-5-line' },
                  { id: 'profil', label: 'Profil', icon: 'ri-building-2-line' },
                  { id: 'team', label: 'Team', icon: 'ri-team-line' },
                  { id: 'kontak', label: 'Kontak', icon: 'ri-mail-send-line' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-[#4AA570]/10 text-[#4AA570] font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <i className={`${item.icon} text-base`} aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              ))}

              <div className="pt-1 border-t border-slate-100">
                <button
                  type="button"
                  aria-expanded={mobileDownloadOpen}
                  onClick={() => setMobileDownloadOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <i className="ri-download-cloud-2-line text-base" aria-hidden="true" />
                    <span>Download</span>
                  </span>
                  <i
                    className={`ri-arrow-down-s-line text-base transition-transform ${
                      mobileDownloadOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileDownloadOpen && (
                  <div className="pl-6 pr-2 py-1 space-y-1">
                    {DOWNLOAD_ITEMS.map((doc) => (
                      <button
                        key={doc.id}
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onSelectDownload(doc);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs text-slate-700 hover:bg-emerald-50 flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="truncate font-medium">{doc.title}</span>
                        <span className="text-slate-400 shrink-0">{doc.format}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
