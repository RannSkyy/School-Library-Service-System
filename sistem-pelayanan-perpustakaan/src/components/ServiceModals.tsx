import { FormEvent, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Book,
  BorrowFormData,
  BorrowFormErrors,
  DownloadItem,
  LoanRecord,
  ServiceModalType,
} from '../types/library';
import {
  filterBooks,
  generateDownloadContent,
  validateBorrowInput,
} from '../utils/libraryLogic';

interface ServiceModalsProps {
  activeModal: ServiceModalType;
  selectedDownload: DownloadItem | null;
  books: Book[];
  loans: LoanRecord[];
  preselectedBookId: string;
  onClose: () => void;
  onSwitchToBorrow: (bookId: string) => void;
  onBorrowSubmit: (data: BorrowFormData) => void;
  onReturnSubmit: (loanId: string, condition: 'Baik' | 'Rusak Ringan') => void;
  onTriggerDownload: (item: DownloadItem) => void;
}

export function ServiceModals({
  activeModal,
  selectedDownload,
  books,
  loans,
  preselectedBookId,
  onClose,
  onSwitchToBorrow,
  onBorrowSubmit,
  onReturnSubmit,
  onTriggerDownload,
}: ServiceModalsProps) {
  // Baca state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('Semua');
  const [expandedBookId, setExpandedBookId] = useState<string | null>(null);

  // Pinjam state
  const [borrowForm, setBorrowForm] = useState<BorrowFormData>({
    bookId: preselectedBookId || books.find((b) => b.available > 0)?.id || '',
    studentName: '',
    nis: '',
    studentClass: '',
    durationDays: 7,
  });
  const [borrowErrors, setBorrowErrors] = useState<BorrowFormErrors>({});
  const [borrowSuccess, setBorrowSuccess] = useState<string | null>(null);

  // Pengembalian state
  const [returnSearch, setReturnSearch] = useState('');
  const [returnFilter, setReturnFilter] = useState<'Dipinjam' | 'Semua'>('Dipinjam');
  const [returnConditions, setReturnConditions] = useState<Record<string, 'Baik' | 'Rusak Ringan'>>({});
  const [returnFeedback, setReturnFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedBookId) {
      setBorrowForm((prev) => ({ ...prev, bookId: preselectedBookId }));
    }
  }, [preselectedBookId]);

  useEffect(() => {
    const isOpen = activeModal !== null || selectedDownload !== null;
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, selectedDownload, onClose]);

  const filteredBooks = filterBooks(books, searchQuery, categoryFilter);

  const filteredLoans = loans.filter((loan) => {
    const matchesStatus = returnFilter === 'Semua' || loan.status === 'Dipinjam';
    const q = returnSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      loan.studentName.toLowerCase().includes(q) ||
      loan.nis.toLowerCase().includes(q) ||
      loan.bookTitle.toLowerCase().includes(q) ||
      loan.id.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const handleBorrowFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validateBorrowInput(borrowForm, books);
    setBorrowErrors(errs);
    if (Object.keys(errs).length > 0) {
      return;
    }

    const chosenBook = books.find((b) => b.id === borrowForm.bookId);
    onBorrowSubmit(borrowForm);
    setBorrowSuccess(
      `Peminjaman "${chosenBook?.title ?? 'Buku'}" atas nama ${borrowForm.studentName.trim()} berhasil dicatat.`
    );
    setBorrowForm((prev) => ({
      ...prev,
      studentName: '',
      nis: '',
      studentClass: '',
    }));
    setBorrowErrors({});
  };

  const isAnyOpen = activeModal !== null || selectedDownload !== null;

  return (
    <AnimatePresence>
      {isAnyOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={
              activeModal === 'baca'
                ? 'Layanan Baca dan Katalog Buku'
                : activeModal === 'pinjam'
                ? 'Layanan Peminjaman Buku'
                : activeModal === 'pengembalian'
                ? 'Layanan Pengembalian Buku'
                : selectedDownload?.title ?? 'Pratinjau Dokumen'
            }
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="w-full max-w-3xl max-h-[88vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 bg-[#F5F6F7]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-9 h-9 rounded-lg bg-[#4AA570]/15 text-[#4AA570] flex items-center justify-center shrink-0">
                  <i
                    className={`${
                      activeModal === 'baca'
                        ? 'ri-book-open-line'
                        : activeModal === 'pinjam'
                        ? 'ri-bookmark-3-line'
                        : activeModal === 'pengembalian'
                        ? 'ri-arrow-go-back-line'
                        : selectedDownload?.iconClass ?? 'ri-file-text-line'
                    } text-lg`}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0">
                  <h2 className="font-display font-bold text-lg text-slate-900 truncate">
                    {activeModal === 'baca' && 'Layanan Baca & Katalog Buku'}
                    {activeModal === 'pinjam' && 'Formulir Peminjaman Buku'}
                    {activeModal === 'pengembalian' && 'Layanan Pengembalian Buku'}
                    {selectedDownload && selectedDownload.title}
                  </h2>
                  <p className="text-xs text-slate-500 truncate">
                    {activeModal === 'baca' &&
                      'Cari judul buku, cek lokasi rak, dan baca ringkasan materi'}
                    {activeModal === 'pinjam' &&
                      'Isi data siswa untuk mengajukan peminjaman koleksi perpustakaan'}
                    {activeModal === 'pengembalian' &&
                      'Verifikasi kondisi buku dan konfirmasi pengembalian aktif'}
                    {selectedDownload &&
                      `${selectedDownload.format} · ${selectedDownload.sizeLabel} · Diperbarui ${selectedDownload.updatedAt}`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup dialog"
                className="w-9 h-9 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <i className="ri-close-line text-xl" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-5">
              {/* 1. BACA MODAL */}
              {activeModal === 'baca' && (
                <>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <i
                        className="ri-search-line text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 text-base"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari judul, penulis, ISBN, atau rak..."
                        aria-label="Cari katalog buku"
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#4AA570] focus:ring-2 focus:ring-[#4AA570]/25"
                      />
                    </div>
                    <div className="flex items-center gap-1 p-1 bg-[#F5F6F7] rounded-lg border border-slate-200/70 overflow-x-auto">
                      {(['Semua', 'Teknologi', 'Bisnis', 'Umum'] as const).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setCategoryFilter(cat)}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            categoryFilter === cat
                              ? 'bg-white text-[#4AA570] shadow-xs font-semibold'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  {filteredBooks.length === 0 ? (
                    <div className="text-center py-10 px-4 rounded-xl bg-[#F5F6F7] border border-slate-200/70">
                      <i
                        className="ri-book-2-line text-3xl text-slate-400 block mb-2"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-medium text-slate-700">
                        Buku tidak ditemukan untuk kata kunci tersebut.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setCategoryFilter('Semua');
                        }}
                        className="mt-3 text-xs font-semibold text-[#4AA570] hover:underline cursor-pointer"
                      >
                        Reset pencarian
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredBooks.map((book) => {
                        const isExpanded = expandedBookId === book.id;
                        return (
                          <div
                            key={book.id}
                            className="rounded-xl border border-slate-200 p-4 hover:border-slate-300 transition-colors"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                  <span className="font-semibold text-[#4AA570]">
                                    {book.category}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span>{book.shelf}</span>
                                  <span aria-hidden="true">·</span>
                                  <span className="tabular-nums">ISBN {book.isbn}</span>
                                </div>
                                <h3 className="mt-1 font-display font-bold text-base text-slate-900">
                                  {book.title}
                                </h3>
                                <p className="text-xs text-slate-600 mt-0.5">
                                  {book.author} · Terbit {book.year}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <span
                                  className={`text-xs font-semibold tabular-nums ${
                                    book.available > 0 ? 'text-emerald-700' : 'text-amber-700'
                                  }`}
                                >
                                  Tersedia {book.available}/{book.stock}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedBookId(isExpanded ? null : book.id)
                                  }
                                  className="px-3 py-1.5 rounded-lg bg-[#F5F6F7] hover:bg-slate-200/70 text-xs font-semibold text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  {isExpanded ? 'Tutup Ringkasan' : 'Baca Ringkasan'}
                                </button>
                              </div>
                            </div>

                            {isExpanded && (
                              <div className="mt-4 pt-3 border-t border-slate-100 space-y-3">
                                <p className="text-sm text-slate-700 leading-relaxed">
                                  {book.synopsis}
                                </p>
                                <div className="rounded-lg bg-[#F5F6F7] p-3.5 text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                                  "{book.excerpt}"
                                </div>
                                <div className="flex justify-end">
                                  <button
                                    type="button"
                                    disabled={book.available <= 0}
                                    onClick={() => onSwitchToBorrow(book.id)}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4AA570] hover:bg-[#3A8A5B] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors cursor-pointer"
                                  >
                                    <i className="ri-bookmark-3-line" aria-hidden="true" />
                                    <span>
                                      {book.available > 0
                                        ? 'Pinjam Buku Ini'
                                        : 'Stok Sedang Habis'}
                                    </span>
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}

              {/* 2. PINJAM MODAL */}
              {activeModal === 'pinjam' && (
                <>
                  {borrowSuccess && (
                    <div
                      role="status"
                      className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-sm text-emerald-900"
                    >
                      <i
                        className="ri-checkbox-circle-fill text-[#4AA570] text-lg shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="flex-1">
                        <p className="font-semibold">Peminjaman Tercatat</p>
                        <p className="text-emerald-800 mt-0.5">{borrowSuccess}</p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleBorrowFormSubmit} noValidate className="space-y-4">
                    <div>
                      <label
                        htmlFor="borrow-book"
                        className="block text-sm font-medium text-slate-800 mb-1.5"
                      >
                        Pilih Judul Buku
                      </label>
                      <select
                        id="borrow-book"
                        value={borrowForm.bookId}
                        onChange={(e) => {
                          setBorrowForm((prev) => ({ ...prev, bookId: e.target.value }));
                          if (borrowErrors.bookId)
                            setBorrowErrors((prev) => ({ ...prev, bookId: undefined }));
                        }}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-[#4AA570] focus:ring-2 focus:ring-[#4AA570]/25"
                      >
                        <option value="">-- Pilih buku yang tersedia --</option>
                        {books.map((book) => (
                          <option
                            key={book.id}
                            value={book.id}
                            disabled={book.available <= 0}
                          >
                            {book.title} ({book.shelf} · Tersedia {book.available})
                          </option>
                        ))}
                      </select>
                      {borrowErrors.bookId && (
                        <p className="mt-1 text-xs text-red-600">{borrowErrors.bookId}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="borrow-name"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Nama Siswa
                        </label>
                        <input
                          id="borrow-name"
                          type="text"
                          value={borrowForm.studentName}
                          onChange={(e) => {
                            setBorrowForm((prev) => ({ ...prev, studentName: e.target.value }));
                            if (borrowErrors.studentName)
                              setBorrowErrors((prev) => ({ ...prev, studentName: undefined }));
                          }}
                          placeholder="Nama lengkap siswa"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#4AA570] focus:ring-2 focus:ring-[#4AA570]/25"
                        />
                        {borrowErrors.studentName && (
                          <p className="mt-1 text-xs text-red-600">{borrowErrors.studentName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="borrow-nis"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          NIS
                        </label>
                        <input
                          id="borrow-nis"
                          type="text"
                          inputMode="numeric"
                          value={borrowForm.nis}
                          onChange={(e) => {
                            setBorrowForm((prev) => ({ ...prev, nis: e.target.value }));
                            if (borrowErrors.nis)
                              setBorrowErrors((prev) => ({ ...prev, nis: undefined }));
                          }}
                          placeholder="Contoh: 20240115"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#4AA570] focus:ring-2 focus:ring-[#4AA570]/25"
                        />
                        {borrowErrors.nis && (
                          <p className="mt-1 text-xs text-red-600">{borrowErrors.nis}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="borrow-class"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Kelas / Jurusan
                        </label>
                        <input
                          id="borrow-class"
                          type="text"
                          value={borrowForm.studentClass}
                          onChange={(e) => {
                            setBorrowForm((prev) => ({ ...prev, studentClass: e.target.value }));
                            if (borrowErrors.studentClass)
                              setBorrowErrors((prev) => ({ ...prev, studentClass: undefined }));
                          }}
                          placeholder="Contoh: XI TKJ 1"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#4AA570] focus:ring-2 focus:ring-[#4AA570]/25"
                        />
                        {borrowErrors.studentClass && (
                          <p className="mt-1 text-xs text-red-600">{borrowErrors.studentClass}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="borrow-duration"
                          className="block text-sm font-medium text-slate-800 mb-1.5"
                        >
                          Durasi Peminjaman
                        </label>
                        <select
                          id="borrow-duration"
                          value={borrowForm.durationDays}
                          onChange={(e) =>
                            setBorrowForm((prev) => ({
                              ...prev,
                              durationDays: Number(e.target.value),
                            }))
                          }
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 bg-white focus:outline-none focus:border-[#4AA570] focus:ring-2 focus:ring-[#4AA570]/25"
                        >
                          <option value={3}>3 Hari</option>
                          <option value={7}>7 Hari (Standar)</option>
                          <option value={14}>14 Hari (Buku Paket)</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-3">
                      <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        Tutup
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4AA570] hover:bg-[#3A8A5B] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <i className="ri-check-line text-base" aria-hidden="true" />
                        <span>Ajukan Peminjaman</span>
                      </button>
                    </div>
                  </form>
                </>
              )}

              {/* 3. PENGEMBALIAN MODAL */}
              {activeModal === 'pengembalian' && (
                <>
                  {returnFeedback && (
                    <div
                      role="status"
                      className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3 text-sm text-emerald-900"
                    >
                      <i
                        className="ri-checkbox-circle-fill text-[#4AA570] text-lg shrink-0"
                        aria-hidden="true"
                      />
                      <span>{returnFeedback}</span>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <i
                        className="ri-search-line text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 text-base"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={returnSearch}
                        onChange={(e) => setReturnSearch(e.target.value)}
                        placeholder="Cari nama siswa, NIS, kode pinjam, atau judul buku..."
                        aria-label="Cari data peminjaman"
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-[#4AA570]"
                      />
                    </div>
                    <div className="flex items-center gap-1 p-1 bg-[#F5F6F7] rounded-lg border border-slate-200/70">
                      {(['Dipinjam', 'Semua'] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setReturnFilter(status)}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                            returnFilter === status
                              ? 'bg-white text-[#4AA570] shadow-xs font-semibold'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {status === 'Dipinjam' ? 'Masih Dipinjam' : 'Semua Riwayat'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {filteredLoans.length === 0 ? (
                    <div className="text-center py-10 px-4 rounded-xl bg-[#F5F6F7] border border-slate-200/70">
                      <i
                        className="ri-inbox-archive-line text-3xl text-slate-400 block mb-2"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-medium text-slate-700">
                        Tidak ada catatan peminjaman yang cocok.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {filteredLoans.map((loan) => {
                        const selectedCondition = returnConditions[loan.id] ?? 'Baik';
                        return (
                          <div
                            key={loan.id}
                            className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                                <span className="font-semibold text-slate-700">{loan.id}</span>
                                <span aria-hidden="true">·</span>
                                <span>
                                  {loan.studentName} ({loan.nis} · {loan.studentClass})
                                </span>
                              </div>
                              <h3 className="mt-1 font-display font-bold text-sm sm:text-base text-slate-900">
                                {loan.bookTitle}
                              </h3>
                              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                                Pinjam: {loan.borrowDate} · Jatuh Tempo: {loan.dueDate}
                                {loan.returnDate ? ` · Kembali: ${loan.returnDate}` : ''}
                              </p>
                            </div>

                            {loan.status === 'Dipinjam' ? (
                              <div className="flex flex-wrap items-center gap-2 shrink-0">
                                <select
                                  aria-label={`Kondisi buku untuk ${loan.bookTitle}`}
                                  value={selectedCondition}
                                  onChange={(e) =>
                                    setReturnConditions((prev) => ({
                                      ...prev,
                                      [loan.id]: e.target.value as 'Baik' | 'Rusak Ringan',
                                    }))
                                  }
                                  className="px-2.5 py-2 rounded-lg border border-slate-200 text-xs text-slate-700 bg-white focus:outline-none focus:border-[#4AA570]"
                                >
                                  <option value="Baik">Kondisi: Baik</option>
                                  <option value="Rusak Ringan">Kondisi: Rusak Ringan</option>
                                </select>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onReturnSubmit(loan.id, selectedCondition);
                                    setReturnFeedback(
                                      `Pengembalian "${loan.bookTitle}" oleh ${loan.studentName} telah dikonfirmasi.`
                                    );
                                  }}
                                  className="px-3.5 py-2 rounded-lg bg-[#4AA570] hover:bg-[#3A8A5B] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                                >
                                  Konfirmasi Kembali
                                </button>
                              </div>
                            ) : (
                              <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5 shrink-0">
                                <i className="ri-checkbox-circle-line text-base" aria-hidden="true" />
                                <span>Dikembalikan ({loan.condition ?? 'Baik'})</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </>
              )}

              {/* 4. DOWNLOAD DOCUMENT PREVIEW MODAL */}
              {selectedDownload && (
                <div className="space-y-4">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedDownload.description}
                  </p>
                  <pre className="p-4 rounded-xl bg-[#F5F6F7] border border-slate-200 text-xs text-slate-700 overflow-x-auto max-h-64 whitespace-pre-wrap font-mono leading-relaxed">
                    {generateDownloadContent(selectedDownload, books).content}
                  </pre>
                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Tutup
                    </button>
                    <button
                      type="button"
                      onClick={() => onTriggerDownload(selectedDownload)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4AA570] hover:bg-[#3A8A5B] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <i className="ri-download-2-line text-base" aria-hidden="true" />
                      <span>Unduh Berkas ({selectedDownload.format})</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
