export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'academic', label: 'Academic' },
  { id: 'non-academic', label: 'Non-Academic' },
];

export const HERO_DATA = {
  eyebrow: 'PERSONAL PORTFOLIO',
  headline: 'MY PERSONAL PORTFOLIO',
  name: 'Faridz Arya Pascal',
  subtitle:
    'Mahasiswa Informatika, Desainer Grafis, Content Creator, dan Atlet Karate.',
  primaryCta: {
    label: 'Explore My Portfolio',
    targetId: 'academic',
  },
  secondaryCta: {
    label: 'Contact Me',
    targetId: 'contact',
  },
};

export const ABOUT_DATA = {
  eyebrow: 'PROFIL',
  heading: 'About Me',
  fullName: 'Faridz Arya Pascal',
  roleBadge: 'Informatika • Pradita University',
  image: '/images/profile-faridz.jpg',
  imageAlt: 'Foto Faridz Arya Pascal',
  paragraphs: [
    'Saya merupakan mahasiswa Informatika di Pradita University dan lulusan SMK PGRI 1 Tangerang (TKJ, 2025) yang memiliki ketertarikan di bidang desain grafis, fotografi, serta pengelolaan media sosial.',
    'Saya terbiasa merancang konten visual yang komunikatif, mengelola media sosial untuk branding, serta mengerjakan project teknologi mulai dari IoT hingga pengembangan web—sembari tetap aktif sebagai atlet dan pelatih karate.',
  ],
  highlights: [
    { label: '2025 – Sekarang', value: 'Pradita University • Informatika' },
    { label: '2022 – 2025', value: 'SMK PGRI 1 Tangerang • TKJ' },
    { label: 'Domisili', value: 'Tangerang, Indonesia' },
  ],
};

export const SKILLS_DATA = {
  eyebrow: 'KEAHLIAN',
  heading: 'Personal Skills',
  subtitle:
    'Keahlian utama yang saya kembangkan di bidang visual kreatif dan pengelolaan media digital.',
  items: [
    {
      id: 'desain-graphic',
      name: 'Desain Graphic',
      icon: 'PenTool',
      description:
        'Merancang visual branding, poster promosi, konten feed Instagram, banner, dan materi publikasi yang modern serta konsisten.',
    },
    {
      id: 'photography',
      name: 'Photography',
      icon: 'Camera',
      description:
        'Pengambilan foto produk, dokumentasi kegiatan olahraga, serta komposisi visual untuk kebutuhan konten digital.',
    },
    {
      id: 'admin-social-media',
      name: 'Admin Social Media',
      icon: 'Share2',
      description:
        'Mengelola perencanaan konten, penjadwalan unggahan, interaksi audiens, hingga evaluasi performa akun media sosial.',
    },
  ],
  toolsEyebrow: 'PERANGKAT LUNAK',
  toolsHeading: 'Software Skills',
  toolsSubtitle:
    'Aplikasi desain, editing, dan produktivitas yang saya gunakan sehari-hari.',
  tools: [
    {
      id: 'capcut',
      name: 'CapCut',
      role: 'Video Editing',
      icon: '/images/tools/capcut.svg',
    },
    {
      id: 'canva',
      name: 'Canva',
      role: 'Desain Grafis & Konten',
      icon: '/images/tools/canva.svg',
    },
    {
      id: 'picsart',
      name: 'Picsart',
      role: 'Editing Foto Kreatif',
      icon: '/images/tools/picsart.svg',
    },
    {
      id: 'illustrator',
      name: 'Adobe Illustrator',
      role: 'Desain Vektor & Branding',
      icon: '/images/tools/illustrator.svg',
    },
    {
      id: 'photoshop',
      name: 'Adobe Photoshop',
      role: 'Manipulasi & Retouch Foto',
      icon: '/images/tools/photoshop.svg',
    },
    {
      id: 'word',
      name: 'Microsoft Word',
      role: 'Dokumentasi',
      icon: '/images/tools/word.svg',
    },
    {
      id: 'excel',
      name: 'Microsoft Excel',
      role: 'Pengolahan Data',
      icon: '/images/tools/excel.svg',
    },
  ],
};

export const EXPERIENCE_DATA = {
  eyebrow: 'PENGALAMAN',
  heading: 'Experience',
  subtitle:
    'Pengalaman kerja kreatif, pengelolaan media sosial, praktik industri, dan aktivitas olahraga.',
  items: [
    {
      id: 'graphic-designer',
      role: 'Social Media & Graphic Designer',
      organization: 'Hayakaze Karate Dojo & IONA Care',
      period: 'Kreatif & Branding',
      badge: 'Desain & Media Sosial',
      description:
        'Mengelola akun Instagram dan memproduksi visual branding, poster atlet, konten edukasi carousel, banner promosi, serta kebutuhan desain visual lainnya.',
    },
    {
      id: 'content-creator',
      role: 'Sports & Lifestyle Content Creator',
      organization: 'Akun Pribadi TikTok (@fpascalll)',
      period: 'Media Digital',
      badge: 'Konten & Analitik',
      description:
        'Memproduksi video pendek seputar olahraga lari dan perlengkapan sport hingga meraih 176,2 ribu tayangan dalam 365 hari serta mengelola konten affiliate.',
    },
    {
      id: 'computer-technician',
      role: 'Teknisi Komputer',
      organization: 'PT. Radar Teknologi Komputer',
      period: '2024 – 2025',
      badge: 'Praktik Kerja Lapangan (PKL)',
      description:
        'Melaksanakan Praktik Kerja Lapangan dengan membantu perakitan perangkat keras, pemeliharaan sistem komputer, instalasi software, dan troubleshooting.',
    },
    {
      id: 'karate-athlete',
      role: 'Atlet & Pelatih Karate',
      organization: 'Hayakaze Karate Team',
      period: 'Aktif',
      badge: 'Olahraga & Kepemimpinan',
      description:
        'Aktif berlatih dan bertanding hingga tingkat nasional (Juara 2 Kumite -60 kg Piala Rektor UDINUS 2026) sekaligus melatih atlet muda dalam teknik dasar dan kedisiplinan.',
    },
  ],
};

export const ACADEMIC_PORTFOLIO = {
  id: 'academic',
  eyebrow: 'KARYA PILIHAN',
  heading: 'Academic Portfolio',
  subtitle: 'Kumpulan project, pengalaman belajar, dan pencapaian akademik.',
  variant: 'academic',
  items: [
    {
      id: 'siric-iot-river-cleaner',
      title: 'SIRIC — Smart IoT River Cleaner',
      category: 'IoT Project',
      image: '/images/academic-siric.jpg',
      description:
        'Prototipe pembersih sampah permukaan sungai berbasis mikrokontroler dengan sistem konveyor motor DC dan rangka apung modular.',
    },
    {
      id: 'kewarganegaraan-infografis-mbg',
      title: 'Infografis Kewarganegaraan — Dampak Program MBG',
      category: 'Mata Kuliah Kewarganegaraan • Infografis',
      image: '/images/academic-infografis-kewarganegaraan.jpg',
      imageFit: 'contain',
      url: 'https://drive.google.com/file/d/1Pnrfkkx_CHXXqPyu3TAukNil68zTwYKC/view?usp=sharing',
      urlLabel: 'Lihat Infografis',
      description:
        'Pembuatan infografis mengenai dampak Program MBG terhadap usaha pemasok pangan berdasarkan hasil wawancara pemasok (Kelompok 3, Pradita University).',
    },
    {
      id: 'smart-plant-iot',
      title: 'Smart Plant IoT & Dashboard Monitoring',
      category: 'IoT Project & Web Dashboard',
      image: '/images/academic-smart-plant-dashboard.jpg',
      imageFit: 'contain',
      url: 'https://fapiot.infinityfreeapp.com/',
      description:
        'Sistem penyiraman dan pemantauan kelembapan tanah berbasis ESP32 yang terintegrasi dengan dashboard IoT real-time, kontrol relay pompa, dan grafik tren 10 log terakhir.',
    },
    {
      id: 'stokku-umkm',
      title: 'STOKKU — Aplikasi Pencatatan Produk UMKM',
      category: 'Web Application • Backend Development',
      image: '/images/academic-stokku.jpg',
      imageFit: 'contain',
      url: 'https://stokku.freedev.app',
      description:
        'Project kelompok aplikasi pencatatan produk dan inventori untuk UMKM. Berperan mengembangkan bagian backend untuk pengelolaan data barang, pencarian, dan manajemen stok.',
    },
  ],
};

export const NON_ACADEMIC_PORTFOLIO = {
  id: 'non-academic',
  eyebrow: 'KREATIF & OLAHRAGA',
  heading: 'Beyond Academics',
  subtitle:
    'Pengalaman kreatif, pengelolaan media sosial, kompetisi, dan pencapaian di luar kelas.',
  variant: 'athletic',
  items: [
    {
      id: 'udinus-national-karate-2026',
      title: 'Juara 2 Nasional — Piala Rektor UDINUS 2026',
      category: 'Prestasi Nasional',
      image: '/images/nonacademic-udinus-2026.jpg',
      imageFit: 'contain',
      description:
        'Meraih Juara 2 Kumite -60 kg Senior Mahasiswa Putra pada Kejuaraan Karate Nasional Piala Rektor UDINUS II di Semarang (22–23 Mei 2026).',
    },
    {
      id: 'kue-nusantara-web',
      title: 'Kue Nusantara — Website Jajanan Pasar',
      category: 'Web E-Commerce • Usaha Kuliner',
      image: '/images/nonacademic-kue-nusantara.jpg',
      imageFit: 'contain',
      url: 'https://kue-nusantara.vercel.app/',
      description:
        'Website penjualan kue tradisional dan jajanan pasar Nusantara (54 pilihan menu) yang dilengkapi fitur pencarian kue, filter harga, dan keranjang belanja untuk pembeli.',
    },
    {
      id: 'karate-coaching',
      title: 'Melatih Karate — Hayakaze Team',
      category: 'Kepelatihan & Kepemimpinan',
      image: '/images/nonacademic-coaching.jpg',
      description:
        'Membimbing dan melatih atlet muda di Hayakaze Karate Team untuk membangun teknik dasar, fokus, dan sportivitas.',
    },
    {
      id: 'hayakaze-social-media',
      title: 'Hayakaze Karate Dojo — Social Media',
      category: 'Admin Media Sosial & Desain',
      image: '/images/project-hayakaze-social.jpg',
      description:
        'Mengelola Instagram @hayakazekaratedojo (97K+ tayangan), merancang poster atlet, serta visual publikasi kejuaraan.',
    },
    {
      id: 'iona-social-media',
      title: 'IONA Care — Social Media Content',
      category: 'Konten Brand & Carousel',
      image: '/images/project-iona-social.jpg',
      description:
        'Membuat desain carousel edukatif dan identitas visual yang konsisten untuk @ionacare.official hingga mencapai 10,9K+ tayangan.',
    },
    {
      id: 'tiktok-analytics',
      title: 'TikTok Growth & Analytics (@fpascalll)',
      category: 'Strategi Konten & Analitik',
      image: '/images/project-tiktok-analytics.jpg',
      description:
        'Mengembangkan akun kreator olahraga hingga 2.245 pengikut, 176,2 ribu tayangan dalam 365 hari, serta performa penjualan affiliate.',
    },
    {
      id: 'tiktok-content',
      title: 'TikTok Short-Form Video (@fpascalll)',
      category: 'Video Editing & Storytelling',
      image: '/images/project-tiktok-content.jpg',
      description:
        'Mengambil gambar, menyunting video menggunakan CapCut, dan mempublikasikan konten review perlengkapan lari serta latihan fisik.',
    },
  ],
  learningSection: {
    id: 'learning-practice-projects',
    eyebrow: 'EKSPLORASI DESAIN',
    heading: 'Learning & Practice Projects',
    subtitle:
      'Hasil karya latihan Adobe Photoshop dan Adobe Illustrator, modifikasi tutorial, serta eksplorasi manipulasi foto, tipografi, dan tata letak visual.',
    items: [
      {
        id: 'practice-bengbeng-poster',
        title: 'Beng-Beng Commercial Typography Poster',
        software: [
          { name: 'Adobe Photoshop', icon: '/images/tools/photoshop.svg' },
          { name: 'Adobe Illustrator', icon: '/images/tools/illustrator.svg' },
        ],
        techniques: ['Tipografi', 'Layouting', 'Product Highlight'],
        image: '/images/practice-bengbeng.jpg',
        shortDescription:
          'Latihan komposisi poster produk dengan tipografi bertumpuk, pemisahan bidang warna kontras, dan efek potongan produk melayang.',
        detailDescription:
          'Project latihan desain komersial yang berfokus pada permainan tipografi tegas sebagai latar belakang, pembagian bidang geometris melengkung, serta penempatan kemasan produk dan detail wafer melayang agar tercipta kedalaman visual.',
      },
      {
        id: 'practice-ionacare-manipulation',
        title: 'IonaCare Product Visual Manipulation',
        software: [
          { name: 'Adobe Photoshop', icon: '/images/tools/photoshop.svg' },
        ],
        techniques: ['Manipulasi Foto', 'Komposisi Produk', 'Modifikasi Layout'],
        image: '/images/practice-ionacare.jpg',
        shortDescription:
          'Eksplorasi manipulasi foto produk bertema alam dengan penggabungan latar langit, padang rumput, pita tipografi, dan pencahayaan halus.',
        detailDescription:
          'Karya latihan manipulasi foto dan tata letak promosi produk yang memadukan tiga varian kemasan ke dalam lingkungan alam, lengkap dengan bayangan realistis, aksen daun dinamis, pita teks diagonal, dan hierarki informasi produk.',
      },
      {
        id: 'practice-christmas-calendar',
        title: 'Merry Christmas 3D Calendar Visual',
        software: [
          { name: 'Adobe Photoshop', icon: '/images/tools/photoshop.svg' },
        ],
        techniques: ['Manipulasi Perspektif', 'Visual Storytelling', 'Efek Cahaya'],
        image: '/images/practice-christmas.jpg',
        shortDescription:
          'Latihan modifikasi tutorial efek jendela terbuka 3D pada grid kalender bertekstur dengan nuansa perayaan Natal dan flare cahaya.',
        detailDescription:
          'Eksplorasi teknik manipulasi perspektif dan layering pada permukaan kalender bertekstur biru. Bagian tanggal 25 dibuat seolah terbuka menjadi ruang 3D berisi ilustrasi pohon Natal, pencahayaan sudut, dan elemen permen melayang.',
      },
      {
        id: 'practice-food-promo-composite',
        title: 'Food Promotion & Discount Composite',
        software: [
          { name: 'Adobe Photoshop', icon: '/images/tools/photoshop.svg' },
        ],
        techniques: ['Photo Compositing', 'Desain Promosi', 'Color Grading'],
        image: '/images/practice-food-promo.jpg',
        shortDescription:
          'Latihan komposisi visual promosi kuliner bertema diskon 20% dengan elemen hidangan melayang, kupon promo, dan warna hangat.',
        detailDescription:
          'Project latihan desain promosi kuliner yang menggabungkan beberapa foto hidangan, efek mi terangkat dinamis, brosur menu miring, serta pencahayaan oranye hangat untuk membangun fokus pada headline dan penawaran diskon.',
      },
    ],
  },
};

export const FOOTER_DATA = {
  name: 'Faridz Arya Pascal',
  location: 'Tangerang, Indonesia',
  description:
    'Mahasiswa Informatika di Pradita University, Desainer Grafis, Content Creator, dan Atlet Karate yang berfokus pada karya visual dan digital yang rapi.',
  email: 'faridzpascal26@gmail.com',
  phoneDisplay: '+62 878-8572-8112',
  socials: [
    {
      id: 'email',
      label: 'faridzpascal26@gmail.com',
      href: 'mailto:faridzpascal26@gmail.com',
      icon: 'Mail',
    },
    {
      id: 'whatsapp',
      label: '+62 878-8572-8112',
      href: 'https://wa.me/6287885728112',
      icon: 'Phone',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn — Faridz Arya Pascal',
      href: 'https://www.linkedin.com/in/faridz-arya-pascal',
      icon: 'Linkedin',
    },
    {
      id: 'instagram',
      label: 'Instagram — @fpascall_',
      href: 'https://www.instagram.com/fpascall_',
      icon: 'Instagram',
    },
    {
      id: 'tiktok',
      label: 'TikTok — @fpascalll',
      href: 'https://www.tiktok.com/@fpascalll',
      icon: 'TikTok',
    },
  ],
  copyright: `© ${new Date().getFullYear()} Faridz Arya Pascal. Hak cipta dilindungi.`,
};
