export interface Skill {
  name: string;
  level: 'Pemula' | 'Menengah' | 'Mahir';
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools';
  icon: string;
  achievements: string[];
  experience: string;
  projects: number;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string[];
  type: 'Kepemimpinan' | 'Pengajaran' | 'Teknis';
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  location: string;
  github: string;
  instagram: string;
  linkedin: string;
  facebook: string;
}

// Data Keahlian
export const skills: Skill[] = [
  // Frontend
  { 
    name: 'Flutter & Dart', 
    level: 'Mahir', 
    category: 'Frontend', 
    icon: '📱',
    achievements: [
      'Mengembangkan 3+ aplikasi mobile production-ready',
      'Menguasai state management (Provider, Bloc, Riverpod)',
      'Implementasi responsive design untuk berbagai screen size',
      'Integrasi dengan Firebase dan REST API'
    ],
    experience: '2+ tahun',
    projects: 3,
    description: 'Spesialisasi utama dalam pengembangan aplikasi mobile cross-platform dengan performa optimal dan UX yang smooth.'
  },
  { 
    name: 'JavaScript/React.js', 
    level: 'Menengah', 
    category: 'Frontend', 
    icon: '⚛️',
    achievements: [
      'Membangun 2+ website full-stack dengan React.js',
      'Menguasai hooks, context API, dan state management',
      'Implementasi responsive design dan PWA',
      'Integrasi dengan berbagai third-party APIs'
    ],
    experience: '1.5+ tahun',
    projects: 2,
    description: 'Kemampuan solid dalam membangun aplikasi web modern dengan React.js dan ekosistemnya.'
  },
  { 
    name: 'HTML/CSS', 
    level: 'Mahir', 
    category: 'Frontend', 
    icon: '🌐',
    achievements: [
      'Menguasai CSS Grid, Flexbox, dan modern CSS features',
      'Implementasi responsive design untuk 5+ proyek',
      'Optimasi performa dan accessibility (WCAG)',
      'Penggunaan CSS frameworks (Tailwind, Bootstrap)'
    ],
    experience: '3+ tahun',
    projects: 5,
    description: 'Fondasi kuat dalam markup dan styling dengan fokus pada semantic HTML dan modern CSS.'
  },
  
  // Backend
  { 
    name: 'PHP Laravel', 
    level: 'Menengah', 
    category: 'Backend', 
    icon: '🐘',
    achievements: [
      'Membangun REST API dengan Laravel untuk 2+ proyek',
      'Implementasi authentication dan authorization',
      'Database migration dan seeding',
      'Testing dengan PHPUnit'
    ],
    experience: '1+ tahun',
    projects: 2,
    description: 'Kemampuan dalam membangun backend yang scalable dan maintainable dengan Laravel framework.'
  },
  { 
    name: 'Node.js & Express.js', 
    level: 'Menengah', 
    category: 'Backend', 
    icon: '🟢',
    achievements: [
      'Membangun REST API dengan Express.js',
      'Implementasi middleware dan error handling',
      'Integrasi dengan database (MongoDB, MySQL)',
      'Deployment dengan PM2 dan Docker'
    ],
    experience: '1+ tahun',
    projects: 2,
    description: 'Pengalaman dalam membangun server-side applications dengan Node.js ecosystem.'
  },
  { 
    name: 'REST API Development', 
    level: 'Menengah', 
    category: 'Backend', 
    icon: '🔌',
    achievements: [
      'Mendesain dan mengimplementasi 4+ REST APIs',
      'Documentation dengan Swagger/OpenAPI',
      'Rate limiting dan security best practices',
      'Testing dengan Postman dan automated tests'
    ],
    experience: '1.5+ tahun',
    projects: 4,
    description: 'Keahlian dalam merancang dan mengembangkan API yang robust, scalable, dan well-documented.'
  },
  
  // Database
  { 
    name: 'Firebase Firestore', 
    level: 'Menengah', 
    category: 'Database', 
    icon: '🔥',
    achievements: [
      'Implementasi real-time database untuk 3+ aplikasi',
      'Security rules dan data modeling',
      'Offline support dan data synchronization',
      'Integration dengan Flutter dan React.js'
    ],
    experience: '1.5+ tahun',
    projects: 3,
    description: 'Pengalaman dalam NoSQL database dengan Firebase, termasuk real-time features dan offline capabilities.'
  },
  { 
    name: 'MySQL', 
    level: 'Pemula', 
    category: 'Database', 
    icon: '🐬',
    achievements: [
      'Database design dan normalization',
      'Query optimization dan indexing',
      'Backup dan recovery procedures',
      'Integration dengan Laravel dan Node.js'
    ],
    experience: '6+ bulan',
    projects: 2,
    description: 'Dasar-dasar database relational dengan MySQL, termasuk design dan optimization.'
  },
  
  // Tools
  { 
    name: 'Git/GitHub', 
    level: 'Menengah', 
    category: 'Tools', 
    icon: '📚',
    achievements: [
      'Version control untuk 8+ proyek',
      'Branching strategy dan merge conflicts resolution',
      'Collaborative development dengan team',
      'CI/CD pipeline setup'
    ],
    experience: '2+ tahun',
    projects: 8,
    description: 'Kemampuan dalam version control dan collaborative development dengan Git workflow yang efisien.'
  },
  { 
    name: 'Android Studio', 
    level: 'Menengah', 
    category: 'Tools', 
    icon: '🤖',
    achievements: [
      'Development environment setup dan configuration',
      'Debugging dan profiling tools',
      'Emulator management dan device testing',
      'Build configuration dan signing'
    ],
    experience: '1.5+ tahun',
    projects: 3,
    description: 'Kemampuan dalam menggunakan Android Studio untuk development, debugging, dan testing aplikasi mobile.'
  },
  { 
    name: 'Version Control', 
    level: 'Menengah', 
    category: 'Tools', 
    icon: '🔄',
    achievements: [
      'Git workflow (feature branch, pull request)',
      'Code review dan collaboration',
      'Release management dan tagging',
      'Conflict resolution dan merge strategies'
    ],
    experience: '2+ tahun',
    projects: 8,
    description: 'Keahlian dalam version control best practices untuk collaborative software development.'
  },
];

// Data Proyek
export const projects: Project[] = [
  {
    id: '1',
    title: 'Aplikasi KRS Mobile',
    description: 'Aplikasi mobile untuk manajemen Kartu Rencana Studi dengan fitur CRUD dan sinkronisasi real-time.',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    features: ['Operasi CRUD', 'Sinkronisasi real-time', 'Autentikasi pengguna', 'Dukungan offline'],
    githubUrl: 'https://github.com/alvinagustiar',
  },
  {
    id: '2',
    title: 'Aplikasi Kasir Mobile',
    description: 'Aplikasi point of sale untuk manajemen transaksi dan inventori dengan antarmuka yang user-friendly.',
    technologies: ['Flutter', 'Dart'],
    features: ['Manajemen transaksi', 'Pelacakan inventori', 'Laporan penjualan', 'Pemindaian barcode'],
    githubUrl: 'https://github.com/alvinagustiar',
  },
  {
    id: '3',
    title: 'Website SMP Islam Saadatuddarain',
    description: 'Pengembangan backend website resmi SMP Islam Saadatuddarain.',
    technologies: ['Express.js', 'Node.js', 'MongoDB'],
    features: ['Manajemen konten', 'Portal siswa', 'Update berita', 'Dashboard admin'],
    githubUrl: 'https://github.com/alvinagustiar',
  },
  {
    id: '4',
    title: 'Website UPT Dikbud Kecamatan Aikmel',
    description: 'Website dinas pendidikan UPT Dikbud Kecamatan Aikmel dengan pengembangan full-stack.',
    technologies: ['React.js', 'Node.js', 'MySQL', 'Express.js'],
    features: ['Konten pendidikan', 'Informasi dinas', 'Formulir kontak', 'Bagian berita'],
    githubUrl: 'https://github.com/alvinagustiar',
  },
  {
    id: '5',
    title: 'Aplikasi Mobile Penelitian',
    description: 'Aplikasi mobile untuk penelitian tesis dengan berbagai fitur penelitian dan pengumpulan data.',
    technologies: ['Dart', 'Kotlin', 'Java', 'Android Studio'],
    features: ['Pengumpulan data', 'Alat penelitian', 'Dashboard analitik', 'Fungsionalitas ekspor'],
    githubUrl: 'https://github.com/alvinagustiar',
  },
];

// Data Pengalaman
export const experiences: Experience[] = [
  {
    id: '1',
    title: 'Ketua OSIS',
    company: 'SMA Pandawa',
    period: '2022 - 2024',
    description: [
      'Perencanaan dan manajemen event untuk berbagai kegiatan sekolah',
      'Distribusi tugas dan manajemen waktu untuk tim OSIS',
      'Pengembangan kepemimpinan dan team building',
      'Koordinasi dengan pihak sekolah dan siswa'
    ],
    type: 'Kepemimpinan'
  },
  {
    id: '2',
    title: 'Wakil OSIS',
    company: 'SMP Pandawa',
    period: '2020 - 2022',
    description: [
      'Mendukung ketua OSIS dalam berbagai kegiatan',
      'Manajemen organisasi dan administrasi',
      'Pengembangan soft skills dan kepemimpinan'
    ],
    type: 'Kepemimpinan'
  },
  {
    id: '3',
    title: 'Tutor Bahasa Inggris',
    company: 'Pondok Pesantren Daruttaqwa',
    period: '2021 - 2023',
    description: [
      'Pengembangan modul pembelajaran bahasa Inggris',
      'Memimpin sesi diskusi',
      'Mentoring dan bimbingan siswa',
      'Pengembangan kurikulum pembelajaran'
    ],
    type: 'Pengajaran'
  },
  {
    id: '4',
    title: 'Asisten Dosen / Lab Assistant',
    company: 'Universitas Bumigora',
    period: 'Agu 2025 - Sekarang',
    description: [
      'Mendukung dosen dalam praktikum dan tutorial',
      'Mentoring siswa dalam sesi praktik',
      'Pengembangan materi pembelajaran',
      'Evaluasi dan feedback untuk mahasiswa'
    ],
    type: 'Teknis'
  },
  {
    id: '6',
    title: 'Bebras Educator',
    company: 'Bebras',
    period: 'Jul 2024 - Sekarang',
    description: [
      'Mengajar dan mendampingi peserta dalam kegiatan Bebras'
    ],
    type: 'Pengajaran'
  },
  {
    id: '5',
    title: 'Freelance Developer',
    company: 'Wiraswasta',
    period: '2022 - Sekarang',
    description: [
      'Pengembangan aplikasi mobile dan web',
      'Manajemen proyek dan komunikasi klien',
      'Konsultasi teknis dan pemecahan masalah',
      'Maintenance dan update aplikasi'
    ],
    type: 'Teknis'
  }
];

// Data Sertifikasi
export const certifications: Certification[] = [
  {
    id: '1',
    title: 'Pemrograman JavaScript Dasar',
    issuer: 'DBS Foundation Dicoding',
    date: '2024',
    credentialUrl: 'https://www.dicoding.com/certificates/'
  },
  {
    id: '2',
    title: 'Kelas Fullstack',
    issuer: 'Code Politan',
    date: '2025',
    credentialUrl: 'https://codepolitan.com/'
  },
  {
    id: '3',
    title: 'Back End PHP Laravel',
    issuer: 'Build With Angga',
    date: '2024',
    credentialUrl: 'https://buildwithangga.com/'
  },
  {
    id: '4',
    title: 'Jurusan Kitab Kuning',
    issuer: 'Pondok Pesantren',
    date: '2020',
  }
];

// Informasi Kontak
export const contactInfo: ContactInfo = {
  phone: '+62 851 9845 7985',
  email: 'alvinagustiar774@gmail.com',
  location: 'Jl. Panji Tilar Negara No.210, Kekalik Jaya, Sekarbela, Mataram, NTB 83115',
  github: 'https://github.com/alvinagustiar',
  instagram: 'https://instagram.com/alvinagustiarr',
  linkedin: 'https://linkedin.com/in/alvinagustiar',
  facebook: 'https://facebook.com/alvinagustiar'
};

// Timeline Pendidikan
export const education = [
  {
    period: 'Sep 2024 - Sekarang',
    institution: 'Universitas Bumigora',
    degree: 'Mahasiswa Computer Science',
    description: 'Menempuh pendidikan Computer Science sejak September 2024 dengan fokus pada pengembangan teknologi dan pemrograman.'
  },
  {
    period: '2020 - 2023',
    institution: 'SMA Pandawa',
    degree: 'SMA',
    description: 'Lulus dengan pengalaman kepemimpinan sebagai Ketua OSIS dan berbagai prestasi akademik.'
  },
  {
    period: '2017 - 2020',
    institution: 'SMP Pandawa',
    degree: 'SMP',
    description: 'Mengembangkan fondasi pendidikan dengan pengalaman organisasi sebagai Wakil OSIS.'
  }
];

// Informasi Pribadi
export const personalInfo = {
  name: 'Alvin Agustiar',
  title: 'Frontend Developer & Freelancer',
  description: 'Developer muda yang passionate dalam pengembangan aplikasi mobile dan web. Memiliki pengalaman kepemimpinan yang kuat dan kemampuan teknis yang solid.',
  personality: ['Bertanggung jawab', 'Teamwork', 'Profesional', 'Problem solver', 'Fast learner'],
  currentStatus: 'Mahasiswa Aktif di Universitas Bumigora'
}; 