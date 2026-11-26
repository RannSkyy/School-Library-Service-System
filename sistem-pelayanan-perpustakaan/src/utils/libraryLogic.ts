import {
  Book,
  BorrowFormData,
  BorrowFormErrors,
  ContactFormData,
  ContactFormErrors,
  DownloadItem,
  LoanRecord,
} from '../types/library';

export function splitWords(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

export function filterBooks(books: Book[], query: string, category: string): Book[] {
  const normalizedQuery = query.trim().toLowerCase();
  return books.filter((book) => {
    const matchesCategory = category === 'Semua' || book.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    return (
      book.title.toLowerCase().includes(normalizedQuery) ||
      book.author.toLowerCase().includes(normalizedQuery) ||
      book.isbn.toLowerCase().includes(normalizedQuery) ||
      book.shelf.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function validateBorrowInput(data: BorrowFormData, books: Book[]): BorrowFormErrors {
  const errors: BorrowFormErrors = {};
  const selectedBook = books.find((item) => item.id === data.bookId);

  if (!data.bookId || !selectedBook) {
    errors.bookId = 'Pilih judul buku yang tersedia terlebih dahulu.';
  } else if (selectedBook.available <= 0) {
    errors.bookId = 'Stok buku ini sedang habis dipinjam.';
  }

  if (data.studentName.trim().length < 3) {
    errors.studentName = 'Nama lengkap minimal 3 karakter.';
  }

  if (!/^\d{4,12}$/.test(data.nis.trim())) {
    errors.nis = 'NIS harus berupa 4–12 digit angka.';
  }

  if (data.studentClass.trim().length < 2) {
    errors.studentClass = 'Masukkan kelas/jurusan (contoh: XI TKJ 1).';
  }

  return errors;
}

export function addDaysIso(isoDate: string, days: number): string {
  const base = new Date(`${isoDate}T00:00:00Z`);
  base.setUTCDate(base.getUTCDate() + days);
  return base.toISOString().slice(0, 10);
}

export function createLoanRecord(
  data: BorrowFormData,
  book: Book,
  todayIso: string = new Date().toISOString().slice(0, 10)
): LoanRecord {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return {
    id: `LN-${todayIso.replace(/-/g, '')}-${randomSuffix}`,
    bookId: book.id,
    bookTitle: book.title,
    studentName: data.studentName.trim(),
    nis: data.nis.trim(),
    studentClass: data.studentClass.trim().toUpperCase(),
    borrowDate: todayIso,
    dueDate: addDaysIso(todayIso, data.durationDays),
    status: 'Dipinjam',
  };
}

export function processBookReturn(
  loans: LoanRecord[],
  loanId: string,
  condition: 'Baik' | 'Rusak Ringan',
  todayIso: string = new Date().toISOString().slice(0, 10)
): LoanRecord[] {
  return loans.map((loan) => {
    if (loan.id !== loanId || loan.status === 'Dikembalikan') {
      return loan;
    }
    return {
      ...loan,
      status: 'Dikembalikan',
      returnDate: todayIso,
      condition,
    };
  });
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (data.name.trim().length < 3) {
    errors.name = 'Nama lengkap wajib diisi minimal 3 karakter.';
  }

  const contactValue = data.emailOrNis.trim();
  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactValue);
  const isNis = /^\d{4,12}$/.test(contactValue);
  if (!isEmail && !isNis) {
    errors.emailOrNis = 'Masukkan alamat email yang valid atau NIS (4–12 digit).';
  }

  if (data.message.trim().length < 10) {
    errors.message = 'Pesan minimal 10 karakter agar dapat ditindaklanjuti.';
  }

  return errors;
}

export function generateDownloadContent(
  item: DownloadItem,
  books: Book[]
): { content: string; mimeType: string; filename: string } {
  if (item.id === 'katalog-buku') {
    const header = 'ID,Judul Buku,Penulis,Kategori,ISBN,Rak,Stok Total,Tersedia\n';
    const rows = books
      .map(
        (b) =>
          `"${b.id}","${b.title.replace(/"/g, '""')}","${b.author.replace(/"/g, '""')}","${b.category}","${b.isbn}","${b.shelf}",${b.stock},${b.available}`
      )
      .join('\n');
    return {
      content: header + rows,
      mimeType: 'text/csv;charset=utf-8',
      filename: 'katalog-perpustakaan-smk-muh-ngawen.csv',
    };
  }

  if (item.id === 'formulir-anggota') {
    return {
      content: [
        'FORMULIR PENDAFTARAN ANGGOTA PERPUSTAKAAN',
        'SMK MUHAMMADIYAH NGAWEN',
        '==================================================',
        '',
        'Nama Lengkap      : ..........................................',
        'NIS / NBM         : ..........................................',
        'Kelas / Jurusan   : ..........................................',
        'No. Telepon / WA  : ..........................................',
        'Email Aktif       : ..........................................',
        'Alamat Domisili   : ..........................................',
        '',
        'Saya bersedia menaati seluruh tata tertib Perpustakaan SMK Muhammadiyah Ngawen.',
        '',
        'Tanda Tangan Pemohon,                Petugas Perpustakaan,',
        '',
        '(_____________________)              (____________________)',
      ].join('\n'),
      mimeType: 'text/plain;charset=utf-8',
      filename: 'formulir-anggota-smk-muh-ngawen.txt',
    };
  }

  if (item.id === 'tata-tertib') {
    return {
      content: [
        'TATA TERTIB PENGUNJUNG & ANGGOTA PERPUSTAKAAN',
        'SMK MUHAMMADIYAH NGAWEN',
        '==================================================',
        '',
        '1. Setiap pengunjung wajib mengisi daftar hadir kunjungan perpustakaan.',
        '2. Menjaga ketenangan, kebersihan, dan kerapian ruang baca.',
        '3. Tas, jaket, dan makanan/minuman diletakkan pada loker yang tersedia.',
        '4. Maksimal peminjaman adalah 3 eksemplar buku dengan durasi 7 hari.',
        '5. Perpanjangan masa pinjam dapat dilakukan sebelum jatuh tempo.',
        '6. Buku yang hilang atau rusak berat wajib diganti sesuai ketentuan.',
      ].join('\n'),
      mimeType: 'text/plain;charset=utf-8',
      filename: 'tata-tertib-perpustakaan-smk-muh-ngawen.txt',
    };
  }

  return {
    content: [
      'PANDUAN SISTEM PELAYANAN PERPUSTAKAAN SMK MUHAMMADIYAH NGAWEN',
      '==================================================',
      '',
      'Jam Layanan: Senin - Jumat (07.30 - 15.30 WIB), Sabtu (08.00 - 12.00 WIB)',
      '',
      '1. LAYANAN BACA:',
      '   Cari koleksi melalui fitur Baca, cek nomor rak, dan baca ringkasan materi.',
      '2. LAYANAN PINJAM:',
      '   Pilih judul buku yang tersedia, lengkapi NIS dan kelas, lalu ajukan peminjaman.',
      '3. LAYANAN PENGEMBALIAN:',
      '   Kembalikan buku tepat waktu melalui menu Pengembalian dan verifikasi kondisi buku.',
    ].join('\n'),
    mimeType: 'text/plain;charset=utf-8',
    filename: 'panduan-layanan-perpustakaan-smk-muh-ngawen.txt',
  };
}
