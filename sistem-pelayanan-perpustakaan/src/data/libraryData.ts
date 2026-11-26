import { Book, DownloadItem, LoanRecord, TeamMember } from '../types/library';

export const BOOKS_CATALOG: Book[] = [
  {
    id: 'BK-01',
    title: 'Administrasi Sistem Jaringan & Server Linux',
    author: 'Rudi Hartono, S.Kom.',
    category: 'Teknologi',
    isbn: '978-602-4412-01-4',
    shelf: 'Rak A-01',
    year: 2024,
    stock: 6,
    available: 4,
    synopsis:
      'Referensi praktik kejuruan TKJ mengenai instalasi server Debian, konfigurasi DNS, DHCP, web server Nginx, serta keamanan jaringan sekolah.',
    excerpt:
      'Bab 1: Perancangan Topologi & Pengalamatan IP. Sebelum membangun server layanan lokal sekolah, pastikan segmentasi VLAN memisahkan jaringan laboratorium, guru, dan akses publik agar lalu lintas data tetap stabil dan terukur.',
  },
  {
    id: 'BK-02',
    title: 'Pemrograman Web Modern dengan TypeScript & React',
    author: 'Nadia Kusuma, M.T.',
    category: 'Teknologi',
    isbn: '978-602-4412-09-0',
    shelf: 'Rak A-03',
    year: 2025,
    stock: 5,
    available: 3,
    synopsis:
      'Panduan terstruktur membangun antarmuka web responsif, manajemen state komponen, serta integrasi REST API untuk siswa jurusan RPL dan TKJ.',
    excerpt:
      'Bab 2: Pemodelan Tipe Data Antarmuka. Penulisan interface TypeScript sejak awal membantu mencegah kesalahan properti saat aplikasi berkembang menjadi multi-halaman.',
  },
  {
    id: 'BK-03',
    title: 'Akuntansi Keuangan & Siklus Jurnal Perusahaan Dagang',
    author: 'Hj. Rahmawati, S.E., M.Ak.',
    category: 'Bisnis',
    isbn: '978-602-5580-14-2',
    shelf: 'Rak B-02',
    year: 2024,
    stock: 8,
    available: 6,
    synopsis:
      'Materi inti kompetensi Akuntansi dan Keuangan Lembaga mencakup jurnal khusus, buku besar pembantu, penyesuaian persediaan, dan laporan laba rugi.',
    excerpt:
      'Bab 3: Pencatatan Metode Perpetual dan Periodik. Pada perusahaan dagang skala menengah, pemantauan kartu persediaan secara berkala menjaga akurasi harga pokok penjualan.',
  },
  {
    id: 'BK-04',
    title: 'Kewirausahaan Digital & Pemasaran UMKM Gunungkidul',
    author: 'Drs. Muh. Yusuf Alam',
    category: 'Bisnis',
    isbn: '978-602-5580-22-7',
    shelf: 'Rak B-05',
    year: 2025,
    stock: 4,
    available: 3,
    synopsis:
      'Studi kasus pengembangan produk kreatif siswa SMK Muhammadiyah Ngawen, penyusunan rencana usaha (business model canvas), hingga strategi pemasaran digital lokal.',
    excerpt:
      'Bab 1: Mengenali Nilai Produk Lokal. Keunggulan kompetitif usaha pelajar terletak pada pemahaman kebutuhan komunitas sekitar serta konsistensi kualitas kemasan.',
  },
  {
    id: 'BK-05',
    title: 'Desain Grafis Percetakan & Tata Letak Publikasi',
    author: 'Fajar Prasetyo, S.Sn.',
    category: 'Teknologi',
    isbn: '978-602-4412-18-2',
    shelf: 'Rak A-06',
    year: 2023,
    stock: 5,
    available: 4,
    synopsis:
      'Membahas prinsip hirarki visual, tipografi editorial, sistem grid, manajemen warna CMYK/RGB, dan persiapan file cetak beresolusi tinggi.',
    excerpt:
      'Bab 4: Keseimbangan Ruang Kosong (Whitespace). Tata letak yang bersih memberi ruang bernapas bagi mata pembaca sehingga pesan utama tersampaikan tanpa gangguan.',
  },
  {
    id: 'BK-06',
    title: 'Bahasa Indonesia Terapan & Penulisan Karya Ilmiah',
    author: 'Dra. Andi Sri Wahyuni',
    category: 'Umum',
    isbn: '978-602-3109-07-5',
    shelf: 'Rak C-01',
    year: 2024,
    stock: 10,
    available: 8,
    synopsis:
      'Pedoman penulisan laporan Praktik Kerja Lapangan (PKL), korespondensi resmi, penyuntingan kalimat efektif, dan sitasi pustaka.',
    excerpt:
      'Bab 2: Struktur Laporan Praktik Kerja. Setiap bab laporan wajib disusun secara runtut mulai dari latar belakang kegiatan, prosedur kerja lapangan, hingga evaluasi hasil.',
  },
  {
    id: 'BK-07',
    title: 'Matematika Terapan untuk Teknologi & Rekayasa',
    author: 'Hendra Wijaya, S.Pd., M.Pd.',
    category: 'Umum',
    isbn: '978-602-3109-12-9',
    shelf: 'Rak C-04',
    year: 2024,
    stock: 7,
    available: 5,
    synopsis:
      'Penerapan logika matematika, matriks, peluang, serta statistika deskriptif dalam analisis data dan pemecahan masalah kejuruan.',
    excerpt:
      'Bab 5: Distribusi Frekuensi Data. Penyajian data dalam bentuk tabel distribusi memudahkan teknisi maupun analis membaca tren penyimpangan ukuran.',
  },
  {
    id: 'BK-08',
    title: 'Sejarah Kebudayaan Jawa & Kearifan Lokal Gunungkidul',
    author: 'Prof. Dr. Hendro Kusumo',
    category: 'Umum',
    isbn: '978-602-3109-30-3',
    shelf: 'Rak C-08',
    year: 2023,
    stock: 4,
    available: 4,
    synopsis:
      'Kumpulan catatan sejarah lokal Ngawen dan Kabupaten Gunungkidul, nilai luhur unggah-ungguh serta gotong royong, dan pelestarian literasi daerah.',
    excerpt:
      'Bab 1: Warisan Literasi Budaya Lokal. Tradisi pencatatan ilmu pengetahuan dan nilai keislaman berkemajuan menjadi fondasi penting bagi semangat belajar generasi muda di Ngawen.',
  },
];

export const INITIAL_LOANS: LoanRecord[] = [
  {
    id: 'LN-20261120-4102',
    bookId: 'BK-01',
    bookTitle: 'Administrasi Sistem Jaringan & Server Linux',
    studentName: 'Ahmad Fauzan',
    nis: '20240112',
    studentClass: 'XI TKJ 1',
    borrowDate: '2026-11-20',
    dueDate: '2026-11-27',
    status: 'Dipinjam',
  },
  {
    id: 'LN-20261122-5281',
    bookId: 'BK-03',
    bookTitle: 'Akuntansi Keuangan & Siklus Jurnal Perusahaan Dagang',
    studentName: 'Siti Aisyah Putri',
    nis: '20240208',
    studentClass: 'XI AKL 2',
    borrowDate: '2026-11-22',
    dueDate: '2026-11-29',
    status: 'Dipinjam',
  },
  {
    id: 'LN-20261114-1940',
    bookId: 'BK-06',
    bookTitle: 'Bahasa Indonesia Terapan & Penulisan Karya Ilmiah',
    studentName: 'Muhammad Ilham',
    nis: '20230045',
    studentClass: 'XII TKJ 2',
    borrowDate: '2026-11-14',
    dueDate: '2026-11-21',
    returnDate: '2026-11-19',
    status: 'Dikembalikan',
    condition: 'Baik',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'TM-01',
    name: 'Dra. Hj. Siti Aminah, M.Pd.',
    role: 'Kepala Perpustakaan',
    division: 'Manajemen & Pengembangan Koleksi',
    schedule: 'Senin – Jumat · 07.30 – 15.30 WIB',
    email: 'kepala.perpus@smkmuhngawen.sch.id',
    bio: 'Bertanggung jawab atas kebijakan literasi sekolah, pengadaan bahan pustaka kejuruan, serta kemitraan perpustakaan daerah.',
    initials: 'SA',
  },
  {
    id: 'TM-02',
    name: 'Ratna Dwi Lestari, S.I.Pust.',
    role: 'Pustakawan Sirkulasi',
    division: 'Layanan Pinjam & Pengembalian',
    schedule: 'Senin – Sabtu · 07.30 – 14.00 WIB',
    email: 'sirkulasi.perpus@smkmuhngawen.sch.id',
    bio: 'Melayani pendaftaran anggota baru, pencatatan peminjaman dan pengembalian buku paket maupun koleksi umum siswa.',
    initials: 'RD',
  },
  {
    id: 'TM-03',
    name: 'Muh. Akbar Pratama, S.Kom.',
    role: 'Admin Sistem & Katalog Digital',
    division: 'Otomasi & Literasi Digital',
    schedule: 'Senin – Jumat · 08.00 – 15.30 WIB',
    email: 'otomasi.perpus@smkmuhngawen.sch.id',
    bio: 'Mengelola sistem katalog daring, pembaruan indeks koleksi digital, serta pendampingan pencarian referensi tugas akhir siswa.',
    initials: 'MA',
  },
  {
    id: 'TM-04',
    name: 'Nurul Azmi, A.Md.Pust.',
    role: 'Staf Pengolahan & Referensi',
    division: 'Katalogisasi & Perawatan Buku',
    schedule: 'Senin – Sabtu · 08.00 – 14.30 WIB',
    email: 'referensi.perpus@smkmuhngawen.sch.id',
    bio: 'Menangani klasifikasi DDC, pelabelan rak buku, perawatan fisik koleksi, serta layanan bimbingan ruang baca.',
    initials: 'NA',
  },
];

export const DOWNLOAD_ITEMS: DownloadItem[] = [
  {
    id: 'panduan-layanan',
    title: 'Panduan Layanan Perpustakaan',
    description: 'Alur layanan baca, peminjaman, dan pengembalian buku SMK Muhammadiyah Ngawen.',
    format: 'TXT',
    sizeLabel: '4 KB',
    updatedAt: 'November 2026',
    iconClass: 'ri-book-open-line',
  },
  {
    id: 'formulir-anggota',
    title: 'Formulir Pendaftaran Anggota',
    description: 'Blanko pendaftaran kartu anggota perpustakaan bagi siswa dan guru.',
    format: 'TXT',
    sizeLabel: '3 KB',
    updatedAt: 'November 2026',
    iconClass: 'ri-file-user-line',
  },
  {
    id: 'katalog-buku',
    title: 'Daftar Katalog Koleksi Terbaru',
    description: 'Ekspor data katalog buku aktif beserta nomor rak dan ketersediaan stok.',
    format: 'CSV',
    sizeLabel: '12 KB',
    updatedAt: 'November 2026',
    iconClass: 'ri-file-excel-2-line',
  },
  {
    id: 'tata-tertib',
    title: 'Tata Tertib Perpustakaan',
    description: 'Peraturan ruang baca, batas waktu pinjam, dan ketentuan perawatan buku.',
    format: 'TXT',
    sizeLabel: '3 KB',
    updatedAt: 'November 2026',
    iconClass: 'ri-shield-check-line',
  },
];

export const LIBRARY_PROFILE = {
  vision:
    'Menjadi pusat sumber belajar kejuruan yang Islami, modern, inklusif, dan berdaya saing dalam mendukung budaya literasi warga SMK Muhammadiyah Ngawen.',
  missions: [
    'Menyediakan koleksi buku teks, referensi kejuruan, dan sumber bacaan digital yang relevan dengan kebutuhan kompetensi siswa.',
    'Menyelenggarakan layanan baca, peminjaman, dan pengembalian yang cepat, tertib, dan ramah bagi seluruh siswa serta tenaga pendidik.',
    'Mendorong minat baca dan kemampuan literasi informasi melalui ruang baca yang nyaman dan program pojok literasi jurusan.',
  ],
  hours: [
    { day: 'Senin – Kamis', time: '07.30 – 15.30 WIB', note: 'Layanan penuh & ruang baca' },
    { day: 'Jumat', time: '07.30 – 11.30 WIB', note: 'Sirkulasi & pengembalian pagi' },
    { day: 'Sabtu', time: '08.00 – 12.00 WIB', note: 'Layanan baca & studi mandiri' },
  ],
  rules: [
    'Wajib mengisi buku tamu digital/harian sebelum memasuki ruang baca.',
    'Tas, jaket, dan botol minuman diletakkan pada loker penitipan yang tersedia.',
    'Maksimal peminjaman 3 eksemplar buku dengan durasi pinjam standar 7 hari.',
    'Perpanjangan masa pinjam dapat diajukan maksimal 1 kali sebelum tanggal jatuh tempo.',
    'Jaga ketenangan dan keutuhan halaman buku selama membaca maupun meminjam.',
  ],
  stats: [
    { label: 'Judul Koleksi Aktif', value: '4.820+', icon: 'ri-book-2-line' },
    { label: 'Anggota Terdaftar', value: '1.140', icon: 'ri-group-line' },
    { label: 'Kunjungan Bulanan', value: '2.350', icon: 'ri-bar-chart-grouped-line' },
    { label: 'Kapasitas Ruang Baca', value: '64 Kursi', icon: 'ri-armchair-line' },
  ],
};
