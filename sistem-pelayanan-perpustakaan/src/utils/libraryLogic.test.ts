import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDaysIso,
  createLoanRecord,
  filterBooks,
  generateDownloadContent,
  processBookReturn,
  splitWords,
  validateBorrowInput,
  validateContactForm,
} from './libraryLogic';
import { Book, DownloadItem, LoanRecord } from '../types/library';

const SAMPLE_BOOKS: Book[] = [
  {
    id: 'BK-01',
    title: 'Administrasi Sistem Jaringan TKJ',
    author: 'Rudi Hartono',
    category: 'Teknologi',
    isbn: '978-602-1111-01-1',
    shelf: 'Rak A-01',
    year: 2024,
    stock: 5,
    available: 3,
    synopsis: 'Panduan lengkap konfigurasi server Linux dan jaringan.',
    excerpt: 'Bab 1 membahas konfigurasi DNS dan DHCP pada server Debian.',
  },
  {
    id: 'BK-02',
    title: 'Akuntansi Keuangan Dasar',
    author: 'Siti Rahma',
    category: 'Bisnis',
    isbn: '978-602-1111-02-8',
    shelf: 'Rak B-03',
    year: 2023,
    stock: 2,
    available: 0,
    synopsis: 'Dasar penjurnalan dan laporan neraca.',
    excerpt: 'Siklus akuntansi dimulai dari bukti transaksi.',
  },
];

test('splitWords splits headings cleanly into individual words', () => {
  assert.deepEqual(splitWords('  Profil   Perpustakaan  SMK Muhammadiyah Ngawen  '), [
    'Profil',
    'Perpustakaan',
    'SMK',
    'Muhammadiyah',
    'Ngawen',
  ]);
});

test('filterBooks filters by category and search query', () => {
  assert.equal(filterBooks(SAMPLE_BOOKS, '', 'Semua').length, 2);
  assert.equal(filterBooks(SAMPLE_BOOKS, '', 'Teknologi').length, 1);
  assert.equal(filterBooks(SAMPLE_BOOKS, 'jaringan', 'Semua')[0].id, 'BK-01');
  assert.equal(filterBooks(SAMPLE_BOOKS, 'Rak B-03', 'Bisnis')[0].id, 'BK-02');
  assert.equal(filterBooks(SAMPLE_BOOKS, 'tidak-ada', 'Semua').length, 0);
});

test('validateBorrowInput catches empty fields, bad NIS, and out-of-stock book', () => {
  const invalidErrors = validateBorrowInput(
    {
      bookId: 'BK-02',
      studentName: 'Al',
      nis: '12',
      studentClass: '',
      durationDays: 7,
    },
    SAMPLE_BOOKS
  );
  assert.ok(invalidErrors.bookId);
  assert.ok(invalidErrors.studentName);
  assert.ok(invalidErrors.nis);
  assert.ok(invalidErrors.studentClass);

  const validErrors = validateBorrowInput(
    {
      bookId: 'BK-01',
      studentName: 'Andi Pratama',
      nis: '20240105',
      studentClass: 'XI TKJ 1',
      durationDays: 7,
    },
    SAMPLE_BOOKS
  );
  assert.deepEqual(validErrors, {});
});

test('createLoanRecord and processBookReturn update state accurately', () => {
  assert.equal(addDaysIso('2026-11-26', 7), '2026-12-03');
  const loan = createLoanRecord(
    {
      bookId: 'BK-01',
      studentName: 'Andi Pratama',
      nis: '20240105',
      studentClass: 'xi tkj 1',
      durationDays: 7,
    },
    SAMPLE_BOOKS[0],
    '2026-11-26'
  );
  assert.equal(loan.studentClass, 'XI TKJ 1');
  assert.equal(loan.dueDate, '2026-12-03');
  assert.equal(loan.status, 'Dipinjam');

  const loans: LoanRecord[] = [loan];
  const updated = processBookReturn(loans, loan.id, 'Baik', '2026-11-29');
  assert.equal(updated[0].status, 'Dikembalikan');
  assert.equal(updated[0].returnDate, '2026-11-29');
  assert.equal(updated[0].condition, 'Baik');
});

test('validateContactForm validates email or NIS and message length', () => {
  const err = validateContactForm({
    name: 'A',
    emailOrNis: 'bukan-email',
    category: 'Informasi Layanan',
    message: 'pendek',
  });
  assert.ok(err.name);
  assert.ok(err.emailOrNis);
  assert.ok(err.message);

  const okEmail = validateContactForm({
    name: 'Nurul Hidayah',
    emailOrNis: 'nurul@smkmuhngawen.sch.id',
    category: 'Usulan Buku Baru',
    message: 'Mohon pengadaan buku pemrograman Python terbaru untuk kelas XI.',
  });
  assert.deepEqual(okEmail, {});

  const okNis = validateContactForm({
    name: 'Nurul Hidayah',
    emailOrNis: '20241188',
    category: 'Kendala Peminjaman',
    message: 'Ingin mengonfirmasi perpanjangan buku paket minggu ini.',
  });
  assert.deepEqual(okNis, {});
});

test('generateDownloadContent builds valid CSV catalog output', () => {
  const item: DownloadItem = {
    id: 'katalog-buku',
    title: 'Katalog Buku',
    description: 'Daftar buku',
    format: 'CSV',
    sizeLabel: '12 KB',
    updatedAt: 'November 2026',
    iconClass: 'ri-file-excel-2-line',
  };
  const output = generateDownloadContent(item, SAMPLE_BOOKS);
  assert.equal(output.filename, 'katalog-perpustakaan-smk-muh-ngawen.csv');
  assert.match(output.content, /Administrasi Sistem Jaringan TKJ/);
});
