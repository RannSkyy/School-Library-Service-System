export type NavSectionId = 'beranda' | 'profil' | 'team' | 'kontak';

export type ServiceModalType = 'baca' | 'pinjam' | 'pengembalian' | null;

export interface Book {
  id: string;
  title: string;
  author: string;
  category: 'Teknologi' | 'Bisnis' | 'Umum';
  isbn: string;
  shelf: string;
  year: number;
  stock: number;
  available: number;
  synopsis: string;
  excerpt: string;
}

export interface LoanRecord {
  id: string;
  bookId: string;
  bookTitle: string;
  studentName: string;
  nis: string;
  studentClass: string;
  borrowDate: string;
  dueDate: string;
  returnDate?: string;
  status: 'Dipinjam' | 'Dikembalikan';
  condition?: 'Baik' | 'Rusak Ringan';
}

export interface BorrowFormData {
  bookId: string;
  studentName: string;
  nis: string;
  studentClass: string;
  durationDays: number;
}

export interface BorrowFormErrors {
  bookId?: string;
  studentName?: string;
  nis?: string;
  studentClass?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  schedule: string;
  email: string;
  bio: string;
  initials: string;
}

export interface DownloadItem {
  id: string;
  title: string;
  description: string;
  format: 'TXT' | 'CSV' | 'HTML';
  sizeLabel: string;
  updatedAt: string;
  iconClass: string;
}

export interface ContactFormData {
  name: string;
  emailOrNis: string;
  category: 'Informasi Layanan' | 'Usulan Buku Baru' | 'Kendala Peminjaman' | 'Lainnya';
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  emailOrNis?: string;
  message?: string;
}
