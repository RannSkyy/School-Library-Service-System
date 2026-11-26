import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { BackToTop } from './components/BackToTop';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProfileSection } from './components/ProfileSection';
import { ServiceModals } from './components/ServiceModals';
import { ServicesSection } from './components/ServicesSection';
import { TeamSection } from './components/TeamSection';
import { BOOKS_CATALOG, INITIAL_LOANS } from './data/libraryData';
import {
  Book,
  BorrowFormData,
  DownloadItem,
  LoanRecord,
  NavSectionId,
  ServiceModalType,
} from './types/library';
import {
  createLoanRecord,
  generateDownloadContent,
  processBookReturn,
} from './utils/libraryLogic';

gsap.registerPlugin(ScrollTrigger);

const LOANS_STORAGE_KEY = 'smk_muh_ngawen_loans_v1';

function loadInitialLoans(): LoanRecord[] {
  try {
    const raw = window.localStorage.getItem(LOANS_STORAGE_KEY);
    if (!raw) return INITIAL_LOANS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_LOANS;
  } catch {
    return INITIAL_LOANS;
  }
}

function reconcileBooksWithLoans(baseBooks: Book[], loans: LoanRecord[]): Book[] {
  const activeBorrowCounts = new Map<string, number>();
  for (const loan of loans) {
    if (loan.status === 'Dipinjam') {
      activeBorrowCounts.set(loan.bookId, (activeBorrowCounts.get(loan.bookId) ?? 0) + 1);
    }
  }
  return baseBooks.map((book) => {
    const initialActive = INITIAL_LOANS.filter(
      (l) => l.bookId === book.id && l.status === 'Dipinjam'
    ).length;
    const currentActive = activeBorrowCounts.get(book.id) ?? 0;
    const delta = currentActive - initialActive;
    const adjustedAvailable = Math.max(0, Math.min(book.stock, book.available - delta));
    return {
      ...book,
      available: adjustedAvailable,
    };
  });
}

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState<NavSectionId>('beranda');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [loans, setLoans] = useState<LoanRecord[]>(loadInitialLoans);
  const books = reconcileBooksWithLoans(BOOKS_CATALOG, loans);

  const [activeModal, setActiveModal] = useState<ServiceModalType>(null);
  const [selectedDownload, setSelectedDownload] = useState<DownloadItem | null>(null);
  const [preselectedBookId, setPreselectedBookId] = useState<string>('');
  const [contactPrefill, setContactPrefill] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOANS_STORAGE_KEY, JSON.stringify(loans));
    } catch {
      // Ignore storage quota errors
    }
  }, [loans]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0 : 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleScrollTracking = () => {
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 280);

      const sectionIds: NavSectionId[] = ['kontak', 'team', 'profil', 'beranda'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScrollTracking, { passive: true });
    handleScrollTracking();

    return () => {
      window.removeEventListener('scroll', handleScrollTracking);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 3500);
  }, []);

  const scrollToSection = useCallback((sectionId: NavSectionId) => {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenService = useCallback((service: Exclude<ServiceModalType, null>) => {
    setSelectedDownload(null);
    setActiveModal(service);
  }, []);

  const handleSwitchToBorrow = useCallback((bookId: string) => {
    setPreselectedBookId(bookId);
    setSelectedDownload(null);
    setActiveModal('pinjam');
  }, []);

  const handleBorrowSubmit = useCallback(
    (data: BorrowFormData) => {
      const targetBook = books.find((b) => b.id === data.bookId);
      if (!targetBook) return;
      const newLoan = createLoanRecord(data, targetBook);
      setLoans((prev) => [newLoan, ...prev]);
      showToast(`Peminjaman "${targetBook.title}" berhasil dicatat (${newLoan.id}).`);
    },
    [books, showToast]
  );

  const handleReturnSubmit = useCallback(
    (loanId: string, condition: 'Baik' | 'Rusak Ringan') => {
      setLoans((prev) => processBookReturn(prev, loanId, condition));
      showToast('Status buku berhasil diperbarui menjadi Dikembalikan.');
    },
    [showToast]
  );

  const handleSelectDownload = useCallback((item: DownloadItem) => {
    setActiveModal(null);
    setSelectedDownload(item);
  }, []);

  const handleTriggerDownload = useCallback(
    (item: DownloadItem) => {
      const { content, mimeType, filename } = generateDownloadContent(item, books);
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      showToast(`Berhasil mengunduh ${filename}`);
    },
    [books, showToast]
  );

  const handleContactStaff = useCallback(
    (staffName: string) => {
      setContactPrefill(`Halo ${staffName}, saya ingin berkonsultasi mengenai layanan perpustakaan SMK Muhammadiyah Ngawen.`);
      scrollToSection('kontak');
    },
    [scrollToSection]
  );

  const activeLoansCount = loans.filter((l) => l.status === 'Dipinjam').length;
  const availableBooksCount = books.filter((b) => b.available > 0).length;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onSelectDownload={handleSelectDownload}
      />

      <main className="flex-1">
        <HeroSection />
        <ServicesSection
          onOpenService={handleOpenService}
          activeLoansCount={activeLoansCount}
          availableBooksCount={availableBooksCount}
        />
        <ProfileSection onOpenService={handleOpenService} onNavigate={scrollToSection} />
        <TeamSection onContactStaff={handleContactStaff} />
        <ContactSection prefillMessage={contactPrefill} />
      </main>

      <Footer onNavigate={scrollToSection} onOpenService={handleOpenService} />

      <BackToTop visible={showBackToTop} onClick={handleBackToTop} />

      <ServiceModals
        activeModal={activeModal}
        selectedDownload={selectedDownload}
        books={books}
        loans={loans}
        preselectedBookId={preselectedBookId}
        onClose={() => {
          setActiveModal(null);
          setSelectedDownload(null);
        }}
        onSwitchToBorrow={handleSwitchToBorrow}
        onBorrowSubmit={handleBorrowSubmit}
        onReturnSubmit={handleReturnSubmit}
        onTriggerDownload={handleTriggerDownload}
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-xl bg-slate-900 text-white text-sm font-medium shadow-xl flex items-center gap-2.5 max-w-[90vw]"
          >
            <i className="ri-checkbox-circle-fill text-[#5DBE84] text-lg shrink-0" aria-hidden="true" />
            <span className="truncate">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
