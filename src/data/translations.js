export const translations = {
  id: {
    nav: {
      home: "Beranda",
      about: "Tentang",
      skills: "Keahlian",
      projects: "Proyek",
      certificate: "Sertifikat",
      contact: "Kontak"
    },
    hero: {
      welcome: "SELAMAT DATANG",
      title: "PORTFOLIO",
      name: "DANDI PRATAMA",
      subtitleLead: "SOFTWARE ENGINEER",
      scrollHint: "Scroll ke bawah",
      role: "SOFTWARE ENGINEER",
      subtitle: "Lulusan Baru Teknik Informatika Universitas Islam Riau | Software Engineer | Backend Developer | Web & Mobile Developer",
      cvBtn: "📄 Unduh CV",
      contactBtn: "💬 Hubungi Saya"
    },
    about: {
      title: "Tentang Saya",
      paragraph: "Fresh graduate Teknik Informatika Universitas Islam Riau (IPK 3,46) yang berfokus pada Backend Development. Berpengalaman membangun RESTful API dan sistem pelaporan menggunakan Golang, Java, dan Node.js, serta mengelola database relasional dan NoSQL. Terbiasa menggunakan Docker, memahami React.js, dan telah mengesuai bahasa .NET serta SQL Server di PT Pertamina RU II Dumai. Mampu berpikir logis, cepat belajar, bertanggung jawab, dan bekerja sama dalam tim maupun mandiri.",
      stats: [
        { value: "< 4 Thn", label: "Masa Studi Teknik Informatika UIR" },
        { value: "IPK 3.46 / 4.00", label: "Indeks Prestasi Kumulatif (IPK)" }
      ],
      highlights: [
        {
          icon: "🎓",
          title: "Education & Fast Graduation",
          desc: "Lulusan Sarjana Teknik (S.T) Program Studi Teknik Informatika dari Universitas Islam Riau yang menyelesaikan studi kurang dari 4 tahun."
        },
        {
          icon: "📜",
          title: "Judul Skripsi (Tugas Akhir)",
          desc: "\"Aplikasi Eyemate Berbasis AI dalam Pengenalan Objek dan Panduan Suara dan Teks Penyandang Gangguan Penglihatan\" (dikembangkan untuk Android & iOS menggunakan YOLOv8)."
        }
      ],
      experienceBadge: "Pengalaman",
      experienceTitle: "Pengalaman",
      experienceSubtitle: "Riwayat pengalaman kerja profesional dan magang industri",
      experiences: [
        {
          role: "Backend Developer",
          company: "SIOPLAS, SKIPM Pekanbaru Project (Capstone Project)",
          location: "Pekanbaru, Indonesia",
          period: "08 Oktober 2025 – 17 Januari 2026",
          type: "Experience",
          icon: "💻",
          desc: "Mengembangkan backend aplikasi SIOPLAS menggunakan Go (Golang) untuk mendukung manajemen data, manajemen penugasan, dan pelaporan operasional.",
          details: [
            "Mengembangkan backend aplikasi SIOPLAS menggunakan Go (Golang) untuk mendukung manajemen data, task management, dan pelaporan operasional.",
            "Merancang dan membangun RESTful API untuk menghubungkan komunikasi antara layanan backend dan aplikasi frontend.",
            "Merancang dan mengelola basis data MySQL, termasuk struktur tabel, relasi data, serta operasi CRUD sesuai kebutuhan sistem.",
            "Mengimplementasikan business logic, validasi data, penanganan request, dan manajemen response pada layanan backend.",
            "Mengembangkan fitur penugasan dan pelaporan untuk mendukung proses administrasi serta monitoring kerja.",
            "Mengintegrasikan fungsionalitas AI untuk meringkas laporan secara otomatis sehingga informasi menjadi lebih ringkas dan efisien untuk ditinjau."
          ],
          skills: ["Go (Golang)", "RESTful API", "MySQL", "Database Management", "Business Logic", "AI Integration", "Backend Development"]
        },
        {
          role: "UI/UX Design Intern",
          company: "PT Pertamina Refinery Unit II Dumai",
          location: "Dumai, Indonesia",
          period: "01 Juli 2025 – 29 Agustus 2025",
          type: "Internship",
          icon: "🎨",
          desc: "Merancang prototipe antarmuka sistem pelaporan lapangan dan mendukung operasional pemantauan fasilitas kilang minyak.",
          details: [
            "Membuat Project ChatBot AI untuk melakukan Customer Service dalam melakukan pengajuan permintaan oleh user",
            "Merancang UI/UX situs web untuk chatbot",
            "Mempelajari sistem digunakan dalam membuat project, menggunakan .NET dan database menggunakan SQL Server"
          ],
          skills: ["Figma", "UI/UX Design", "Prototyping", "AI Chatbot", "ASP.NET", "SQL Server"]
        }
      ]
    },
    skills: {
      title: "Keahlian & Tech Stack",
      teamTitle: "Keahlian Kerja & Kolaborasi",
      expLabel: "Pengalaman:",
      team: [
        {
          title: "Kolaborasi Tim & Komunikasi",
          desc: "Berpengalaman bekerja dalam tim pengembang lintas peran, aktif berdiskusi dalam perancangan arsitektur sistem, serta berkomunikasi secara akurat.",
          experience: "Proyek Tim & Perkuliahan UIR",
          badge: "Team Player",
          icon: "👥"
        },
        {
          title: "Git & Version Control",
          desc: "Terbiasa menggunakan Git & GitHub untuk kolaborasi kode, mengelola branching strategy, resolusi conflict, dan pull request review.",
          experience: "Pengembangan Multi-Project",
          badge: "Git Flow",
          icon: "🔀"
        },
        {
          title: "Problem Solving & Logic Analysis",
          desc: "Mampu melakukan analisa akar masalah (root-cause analysis), memecahkan bug kompleks, serta mengoptimalkan efisiensi algoritma dan API.",
          experience: "Tugas Akhir & Sistem Backend",
          badge: "Problem Solver",
          icon: "🧠"
        },
        {
          title: "Manajemen Tugas & Kolaborasi Kerja",
          desc: "Disiplin mengelola alur kerja perangkat lunak, memprioritaskan fitur utama, serta memastikan penyelesaian tugas sesuai target waktu serta berkomukasi sesama tim.",
          experience: "Proyek Kuliah & Aplikasi Mobile",
          badge: "Agile Mindset",
          icon: "⏱️"
        }
      ]
    },
    projects: {
      title: "Project & Dokumentasi",
      subtitle: "Pilih kategori untuk melihat proyek aplikasi atau kumpulan foto dokumentasi",
      allCategory: "Semua",
      emptyState: "Belum ada item dalam kategori ini.",
      categories: {
        project: "Project",
        docs: "Dokumentasi"
      },
      modalTabs: {
        details: "Detail & Spesifikasi",
        gallery: "Kumpulan Foto",
        allPhotos: "Kumpulan Foto & Galeri",
        photoCount: "foto",
        viewFullscreen: "Lihat Ukuran Penuh",
        closeFullscreen: "Tutup Layar Penuh",
        prevPhoto: "Foto Sebelumnya",
        nextPhoto: "Foto Selanjutnya",
        activeBadge: "Tampilan Aktif"
      },
      items: [
        {
          id: "eyemate",
          title: "EyeMate - AI Mobile Assistant",
          desc: "Aplikasi mobile asisten cerdas pendeteksi objek real-time berbasis YOLOv8 untuk penyandang gangguan penglihatan dengan panduan suara & teks interaktif.",
          details: [
            "Deteksi objek real-time dengan model YOLOv8 terintegrasi FastAPI backend.",
            "Integrasi Gemini Flash AI untuk deskripsi lingkungan sekitar dan tanya jawab suara.",
            "Antarmuka aplikasi mobile cross-platform (Android & iOS) menggunakan Flutter.",
            "Penyimpanan lokal SQLite untuk riwayat deteksi serta dukungan mode offline."
          ]
        },
        {
          id: "absensiku",
          title: "Absensiku",
          desc: "Sistem presensi online modern berbasis mobile dan web dengan validasi Geo-tagging lokasi serta notifikasi kehadiran real-time.",
          details: [
            "Validasi presensi akurat berbasis koordinat GPS & radius Geo-fencing.",
            "Backend RESTful API performa tinggi menggunakan Golang dan database MySQL.",
            "Dashboard manajemen data kehadiran, rekapitulasi otomatis, dan laporan terstruktur.",
            "Sistem autentikasi aman dengan enkripsi password dan token JWT."
          ]
        },
        {
          id: "Coffeshop-pku",
          title: "Coffee Shop & Ordering",
          desc: "Website landing page dan sistem pemesanan menu online interaktif untuk coffee shop dengan antarmuka desktop & mobile yang responsif.",
          details: [
            "Desain antarmuka visual modern dengan hero section dinamis dan katalog menu.",
            "Alur pemesanan meja (indoor/outdoor) serta reservasi online secara instan.",
            "Tampilan mobile-friendly yang dioptimalkan untuk kenyamanan pemesanan di smartphone.",
            "Animasi transisi halus dan tata letak responsif menggunakan HTML, CSS, dan JavaScript."
          ]
        },
        {
          id: "sioplas",
          title: "SIOPLAS",
          desc: "Sistem informasi digital kantor Balai Karantina Perikanan dan Kelautan Pekanbaru untuk pengajuan dan rekapitulasi laporan triwulan instansi.",
          details: [
            "Digitalisasi sistem administrasi dan pengarsipan laporan triwulan kantor pemerintah.",
            "Backend kokoh dan aman berbasis framework Laravel (PHP) terintegrasi database MySQL.",
            "Manajemen hak akses pengguna bertingkat untuk staf, verifikator, dan pimpinan.",
            "Pemantauan status pengajuan laporan dan fitur ekspor dokumen terstruktur."
          ]
        },
        {
          id: "webnesa",
          title: "WebNesa - Jasa Pembuatan Website",
          desc: "Landing page profil agensi digital WebNesa untuk penawaran jasa pembuatan website profesional, sistem kustom, dan konsultasi teknologi bisnis.",
          details: [
            "Tata letak showcase modern dengan presentasi portofolio interaktif dan visual multi-device.",
            "Integrasi langsung tombol konsultasi WhatsApp untuk mempermudah konversi calon klien.",
            "Optimasi performa web dan responsivitas penuh di desktop, tablet, dan smartphone.",
            "Desain UI/UX profesional dengan kombinasi tipografi dan palet warna teknologi modern."
          ]
        },
        {
          id: "kafe-shukufuku",
          title: "Kafe Shukufuku - Japanese Specialty Coffee",
          desc: "Website landing page bernuansa minimalis khas Jepang untuk Shukufuku Specialty Coffee, menyajikan katalog menu kopi autentik, ulasan pelanggan, dan informasi kafe dengan desain yang estetik dan tenang.",
          details: [
            "Pengembangan halaman web landing page berbasis TypeScript (.tsx) dan React dengan arsitektur komponen modular dan type-safe.",
            "Desain antarmuka bersih berestetika modern minimalis khas Jepang dengan tipografi elegan dan palet warna warm earth-tone.",
            "Fitur navigasi halaman interaktif mencakup About, Menu Specialty Coffee, Gallery, Customer Reviews, dan Kontak Reservasi.",
            "Optimasi layout responsif multi-device (desktop, tablet, smartphone) untuk pengalaman pengguna yang mulus dan cepat."
          ]
        },
        {
          id: "uiux-pertamina",
          title: "UI/UX Customer Service & Chatbot - Pertamina RU II Dumai",
          desc: "Desain sistem antarmuka (UI/UX) portal Customer Service dan asisten virtual Chatbot interaktif untuk PT Kilang Pertamina Internasional RU II Dumai.",
          details: [
            "Design Tampilan Dashboard: Monitoring analitik, metrik interaksi, dan status operasional sistem secara real-time.",
            "Design Tampilan Customer: Portal interaktif bagi pengunjung untuk mengakses informasi dan mengajukan layanan bantuan.",
            "Design Tampilan Admin: Panel kontrol terpusat untuk manajemen antrean tiket, penanganan respon, dan riwayat obrolan.",
            "Design Tampilan Chatbot: Antarmuka percakapan asisten virtual cerdas yang responsif, intuitif, dan ramah pengguna.",
          ]
        },
        {
          id: "kinerjahub",
          title: "KinerjaHub - Dashboard Kinerja Karyawan",
          desc: "Platform dashboard manajemen kinerja karyawan berbasis React.js dan .NET untuk memantau perkembangan hasil kerja serta rekap capaian staf harian, bulanan, hingga tahunan secara terukur.",
          details: [
            "Antarmuka web modern dan responsif dibangun menggunakan React.js dengan alur autentikasi pengguna yang aman.",
            "Backend RESTful API berkinerja tinggi dikembangkan menggunakan .NET untuk pemrosesan data dan manajemen evaluasi kinerja.",
            "Pemantauan perkembangan hasil kerja dan rekapitulasi capaian staf secara harian, bulanan, hingga tahunan.",
            "Dashboard terpusat yang memudahkan evaluasi kinerja karyawan secara objektif dan terukur."
          ]
        }
      ]
    },
    certificates: {
      title: "Sertifikat & Lisensi",
      subtitle: "Daftar sertifikasi profesional, pelatihan industri, dan pencapaian kompetensi teknologi",
      filterAll: "Semua",
      categories: {
        all: "Semua",
        backend: "Backend & Dev",
        mobile: "Mobile Dev",
        cloud: "Cloud & AI",
        networking: "Jaringan",
        other: "Lainnya"
      },
      viewOriginal: "Buka PDF Asli",
      previewLabel: "Lihat Detail",
      closeLabel: "Tutup",
      issuedBy: "Penerbit",
      dateLabel: "Tanggal",
      hoursLabel: "Durasi",
      credentialLabel: "Kredensial",
      items: [
        {
          id: "ccna-intro",
          title: "CCNAv7: Introduction to Networks",
          issuer: "Cisco Networking Academy",
          category: "networking",
          date: "2024",
          image: "/certificates/ccna-intro-networks.jpg",
          pdf: "/certificates/ccna-intro-networks.pdf",
          desc: "Sertifikasi resmi Cisco Networking Academy yang mencakup arsitektur jaringan, model OSI/TCP-IP, IPv4 & IPv6 addressing, subnetting, Ethernet switching, dan konfigurasi dasar router & switch.",
          tags: ["Cisco", "CCNA", "Networking", "IPv4/IPv6", "Subnetting"]
        },
        {
          id: "myskill-golang",
          title: "Backend - Basic Golang (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "18 Oktober 2026",
          hours: "18 Jam (18 Materi)",
          image: "/certificates/myskill-basic-golang.jpg",
          pdf: "/certificates/myskill-basic-golang.pdf",
          desc: "Spesialisasi backend development dengan bahasa pemrograman Go (Golang), mencakup struktur data, goroutine, pembuatan RESTful API, penanganan database, validasi, dan middleware.",
          tags: ["Golang", "Backend", "REST API", "Database", "MySkill"]
        },
        {
          id: "myskill-flutter",
          title: "Apps Development with Flutter (Specialization)",
          issuer: "MySkill",
          category: "mobile",
          date: "20 Oktober 2026",
          hours: "28 Jam (28 Materi)",
          image: "/certificates/myskill-flutter-development.jpg",
          pdf: "/certificates/myskill-flutter-development.pdf",
          desc: "Spesialisasi komprehensif 28 materi pengembangan aplikasi mobile Android & iOS dengan Flutter & Dart, arsitektur state management, integrasi API, dan widget tree.",
          tags: ["Flutter", "Dart", "Mobile Dev", "Android & iOS", "MySkill"]
        },
        {
          id: "aws-cloud",
          title: "Cloud Practitioner Essentials (Dasar AWS Cloud)",
          issuer: "Dicoding Indonesia & AWS",
          category: "cloud",
          date: "29 September 2024",
          credential: "MRZMYKM6KZYQ",
          image: "/certificates/aws-cloud-practitioner.jpg",
          pdf: "/certificates/aws-cloud-practitioner.pdf",
          desc: "Pemahaman fundamental cloud computing AWS, mencakup infrastruktur global, komputasi (EC2), penyimpanan (S3), basis data (RDS), jaringan (VPC), serta model keamanan dan kepatuhan.",
          tags: ["AWS", "Cloud Computing", "Infrastructure", "Dicoding"]
        },
        {
          id: "google-cloud-ml",
          title: "DevCoach 171: Machine Learning & Vertex AI in Google Cloud",
          issuer: "Dicoding Indonesia & Google Cloud",
          category: "cloud",
          date: "04 Oktober 2024",
          image: "/certificates/google-cloud-vertex-ai.jpg",
          pdf: "/certificates/google-cloud-vertex-ai.pdf",
          desc: "Pelatihan implementasi Machine Learning di cloud menggunakan platform Google Cloud Vertex AI, pipeline MLOps, dan integrasi model cerdas ke aplikasi modern.",
          tags: ["Google Cloud", "Vertex AI", "Machine Learning", "Dicoding"]
        },
        {
          id: "flutter-a11y",
          title: "DevCoach 172: Flutter - Lokalisasi & Aksesibilitas",
          issuer: "Dicoding Indonesia",
          category: "mobile",
          date: "11 Oktober 2024",
          image: "/certificates/flutter-localization-accessibility.jpg",
          pdf: "/certificates/flutter-localization-accessibility.pdf",
          desc: "Teknik meningkatkan user experience pada aplikasi Flutter melalui integrasi multi-bahasa (l10n, i18n) dan kepatuhan standar aksesibilitas inklusif (a11y).",
          tags: ["Flutter", "Localization", "Accessibility (a11y)", "Dicoding"]
        },
        {
          id: "myskill-debug",
          title: "Troubleshooting & Debugging (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "21 Oktober 2026",
          hours: "4 Jam (4 Materi)",
          image: "/certificates/myskill-troubleshooting-debugging.jpg",
          pdf: "/certificates/myskill-troubleshooting-debugging.pdf",
          desc: "Teknik pemecahan masalah (root-cause analysis), penelusuran log error, debugging kode, serta optimasi stabilitas sistem aplikasi.",
          tags: ["Debugging", "Troubleshooting", "Error Handling", "MySkill"]
        },
        {
          id: "myskill-frontend-backend-integration",
          title: "Frontend & Backend Integration (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "29 Oktober 2026",
          hours: "4 Jam (4 Materi)",
          credential: "MS-20261029-4SVEzhYpczkcdczCbWoY",
          image: "/certificates/myskill-frontend-backend-integration.jpg",
          pdf: "/certificates/myskill-frontend-backend-integration.pdf",
          desc: "Spesialisasi integrasi Frontend dan Backend dari MySkill yang mencakup arsitektur integrasi sistem, komunikasi client-server, konsumsi API, otentikasi data, serta alur integrasi end-to-end aplikasi modern.",
          tags: ["Frontend", "Backend", "API Integration", "Fullstack", "MySkill"]
        },
        {
          id: "myskill-advanced-golang",
          title: "Backend - Advanced Golang (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "01 November 2026",
          hours: "10 Jam (10 Materi)",
          credential: "MS-20261101-xUKWrOO2gVMsWf252wuW",
          image: "/certificates/myskill-advanced-golang.jpg",
          pdf: "/certificates/myskill-advanced-golang.pdf",
          desc: "Spesialisasi tingkat lanjut pengembangan backend menggunakan Golang, mencakup perancangan arsitektur sistem berkinerja tinggi, konkurensi mendalam, optimasi query & database, scalable REST API, serta best practices backend engineering.",
          tags: ["Golang", "Advanced Backend", "Concurrency", "Database", "MySkill"]
        },
        {
          id: "myskill-website-development-fundamental",
          title: "Website Development Fundamental (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "28 November 2026",
          hours: "9 Jam (9 Materi)",
          credential: "MS-20261128-iIfuoA30Jxx4bpPfWTFz",
          image: "/certificates/myskill-website-development-fundamental.jpg",
          pdf: "/certificates/myskill-website-development-fundamental.pdf",
          desc: "Spesialisasi fundamental pengembangan website dari MySkill (Learning Path: Website & Apps Development) mencakup arsitektur web modern, fundamental frontend & backend, protokol komunikasi web, dan dasar-dasar perancangan aplikasi web.",
          tags: ["Web Development", "Frontend", "Backend", "HTML/CSS/JS", "MySkill"]
        },
        {
          id: "pertamina-internship",
          title: "Kerja Praktek (Internship) PT Kilang Pertamina Internasional RU II Dumai",
          issuer: "PT Kilang Pertamina Internasional RU II Dumai",
          category: "other",
          date: "Juli – Agustus 2025",
          image: "/certificates/pertamina-internship.jpg",
          pdf: "/certificates/pertamina-internship.pdf",
          desc: "Sertifikat resmi pelaksanaan Kerja Praktek industri selama 2 bulan di PT Kilang Pertamina Internasional RU II Dumai dalam tim Teknologi Informasi & Desain Sistem.",
          tags: ["Pertamina", "Magang Industri", "UI/UX", "Enterprise IT"]
        },
        {
          id: "toefl-test",
          title: "TOEFL Prediction Test - Skor 620",
          issuer: "Central Course (Kampung Inggris Pare)",
          category: "other",
          date: "11 Juli 2026",
          image: "/certificates/toefl-prediction-620.jpg",
          pdf: "/certificates/toefl-prediction-620.pdf",
          desc: "Pencapaian skor kemampuan bahasa Inggris TOEFL Prediction Test dengan skor total 620 (Listening: 62, Structure & Written: 65, Reading: 59).",
          tags: ["TOEFL", "Score 620", "English Proficiency", "Central Course"]
        }
      ]
    },
    contact: {
      title: "Hubungi Saya",
      intro: "Saya selalu terbuka untuk berdiskusi mengenai peluang karier, proyek kolaborasi, maupun pertanyaan seputar software engineering dan AI. Jangan ragu untuk menghubungi saya!",
      email: "Email",
      location: "Lokasi",
      locationVal: "Pekanbaru, Riau, Indonesia",
      nameLabel: "Nama Lengkap",
      namePlaceholder: "Masukkan nama Anda",
      emailLabel: "Alamat Email",
      emailPlaceholder: "nama@example.com",
      subjectLabel: "Subjek / Topik",
      subjectPlaceholder: "Subjek",
      messageLabel: "Pesan",
      messagePlaceholder: "Pesan",
      sendBtn: "Kirim Pesan"
    },
    footer: {
      copy: "© 2026 Dandi Pratama"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      certificate: "Certificates",
      contact: "Contact"
    },
    hero: {
      welcome: "WELCOME",
      title: "PORTFOLIO",
      name: "DANDI PRATAMA",
      subtitleLead: "SOFTWARE ENGINEER",
      scrollHint: "Scroll down",
      role: "SOFTWARE ENGINEER",
      subtitle: "Informatics Engineering Fresh Graduate from Universitas Islam Riau | Software Engineer | Backend Developer | Web & Mobile Developer",
      cvBtn: "📄 Download CV",
      contactBtn: "💬 Contact Me"
    },
    about: {
      title: "About Me",
      paragraph: "Fresh graduate in Informatics Engineering from Universitas Islam Riau (GPA 3.46), focusing on Backend Development. Experienced in building RESTful APIs and reporting systems using Golang, Java, and Node.js, as well as managing relational and NoSQL databases. Accustomed to using Docker, with an understanding of React.js, and gained proficiency in .NET and SQL Server at PT Pertamina RU II Dumai. A logical thinker and fast learner who is responsible and able to work both independently and in a team.",
      stats: [
        { value: "< 4 Yrs", label: "Study Duration Informatics UIR" },
        { value: "GPA 3.46 / 4.00", label: "Cumulative Grade Point Average" }
      ],
      highlights: [
        {
          icon: "🎓",
          title: "Education & Fast Graduation",
          desc: "Completed Bachelor of Engineering (S.T) in Informatics Engineering at Universitas Islam Riau in under 4 years."
        },
        {
          icon: "📜",
          title: "Bachelor Thesis Title",
          desc: "\"AI-Based Eyemate Application for Object Recognition with Voice & Text Guidance for Visually Impaired Users\" (developed for Android & iOS using YOLOv8)."
        }
      ],
      experienceBadge: "Experience",
      experienceTitle: "Experience",
      experienceSubtitle: "Professional experience and industrial internship track record",
      experiences: [
        {
          role: "Backend Developer",
          company: "SIOPLAS, SKIPM Pekanbaru Project (Capstone Project)",
          location: "Pekanbaru, Indonesia",
          period: "08 October 2025 – 17 January 2026",
          type: "Experience",
          icon: "💻",
          desc: "Developed the backend of the SIOPLAS application using Go (Golang) to support data management, task management, and operational reporting.",
          details: [
            "Developed the backend of the SIOPLAS application using Go (Golang) to support data management, task management, and operational reporting.",
            "Designed and developed RESTful APIs to enable communication between the backend and frontend applications.",
            "Designed and managed MySQL databases, including table structures, data relationships, and CRUD operations based on system requirements.",
            "Implemented business logic, data validation, request handling, and response management within the backend services.",
            "Developed task and reporting features to support administrative processes and work monitoring.",
            "Integrated AI functionality to summarize reports, making information more concise and efficient to review."
          ],
          skills: ["Go (Golang)", "RESTful API", "MySQL", "Database Management", "Business Logic", "AI Integration", "Backend Development"]
        },
        {
          role: "UI/UX Design Intern",
          company: "PT Pertamina Refinery Unit II Dumai",
          location: "Dumai, Indonesia",
          period: "01 July 2025 – 29 August 2025",
          type: "Internship",
          icon: "🎨",
          desc: "Designed UI/UX prototypes for field reporting systems and supported operational monitoring at the refinery facility.",
          details: [
            "Developing an AI Chatbot Project to provide Customer Service for handling request submissions for field workers",
            "Designing the Website UI/UX for the chatbot",
            "Studying the system used to build the project, using .NET with SQL Server as the database"  
          ],
          skills: ["Figma", "UI/UX Design", "Prototyping", "Data Management", "Field Operations", "CCTV Monitoring"]
        }
      ]
    },
    skills: {
      title: "Skills & Tech Stack",
      teamTitle: "Workplace & Team Skills",
      expLabel: "Experience:",
      team: [
        {
          title: "Team Collaboration & Communication",
          desc: "Experienced working in cross-functional developer teams, actively discussing system architecture, and communicating technical ideas accurately.",
          experience: "Team Projects & UIR Coursework",
          badge: "Team Player",
          icon: "👥"
        },
        {
          title: "Git & Version Control",
          desc: "Proficient in Git & GitHub workflows, branch management strategies, resolving merge conflicts, and conducting code reviews.",
          experience: "Multi-Project Development",
          badge: "Git Flow",
          icon: "🔀"
        },
        {
          title: "Problem Solving & Logic Analysis",
          desc: "Skilled in root-cause analysis, debugging complex issues, and optimizing algorithm efficiency & RESTful APIs.",
          experience: "Thesis Project & Backend Systems",
          badge: "Problem Solver",
          icon: "🧠"
        },
        {
          title: "Task Management & Team Collaboration",
          desc: "Disciplined in managing software workflows, prioritizing main features, and ensuring task completion according to target time while communicating with the team.",
          experience: "University Projects & Mobile Apps",
          badge: "Agile Mindset",
          icon: "⏱️"
        }
      ]
    },
    projects: {
      title: "Featured Projects",
      subtitle: "Browse featured applications or photo documentation collections",
      allCategory: "All",
      emptyState: "No items found in this category.",
      categories: {
        project: "Projects",
        docs: "Documentation"
      },
      modalTabs: {
        details: "Details & Specs",
        gallery: "Photo Collection",
        allPhotos: "Photo Collection & Gallery",
        photoCount: "photos",
        viewFullscreen: "View Fullscreen",
        closeFullscreen: "Close Fullscreen",
        prevPhoto: "Previous Photo",
        nextPhoto: "Next Photo",
        activeBadge: "Active View"
      },
      items: [
        {
          id: "eyemate",
          title: "EyeMate - AI Mobile Assistant",
          desc: "Intelligent real-time object detection mobile assistant powered by YOLOv8 for visually impaired users with interactive voice & text guidance.",
          details: [
            "Real-time object detection using YOLOv8 model integrated with FastAPI backend.",
            "Gemini Flash AI integration for ambient scene description and voice Q&A.",
            "Cross-platform mobile application interface (Android & iOS) built with Flutter.",
            "Local SQLite storage for offline caching and detection history."
          ]
        },
        {
          id: "absensiku",
          title: "Absensiku",
          desc: "Modern web and mobile attendance tracking system featuring Geo-tagging location validation and real-time attendance alerts.",
          details: [
            "Accurate presence verification based on GPS coordinates & Geo-fencing radius.",
            "High-performance RESTful API backend using Golang and MySQL database.",
            "Attendance management dashboard with automated recalculation and exportable reports.",
            "Secure authentication architecture with password encryption and JWT tokens."
          ]
        },
        {
          id: "Coffeshop-pku",
          title: "Coffee Shop & Ordering",
          desc: "Interactive landing page and online table ordering system for a specialty coffee shop with responsive desktop & mobile interfaces.",
          details: [
            "Modern visual layout with dynamic hero section and interactive menu catalog.",
            "Streamlined table ordering workflow (indoor/outdoor) and instant online booking.",
            "Mobile-friendly interface optimized for effortless smartphone browsing and orders.",
            "Smooth transition animations and responsive layouts built with HTML, CSS, and JS."
          ]
        },
        {
          id: "sioplas",
          title: "SIOPLAS",
          desc: "Digital information system for Pekanbaru Fishery and Marine Quarantine Office for submitting and tracking quarterly official reports.",
          details: [
            "Digitalized administrative archiving and quarterly reporting for government office.",
            "Robust and secure backend built with Laravel framework (PHP) and MySQL database.",
            "Multi-tiered role-based access control for operational staff, reviewers, and leadership.",
            "Real-time submission status tracking with automated document export capabilities."
          ]
        },
        {
          id: "webnesa",
          title: "WebNesa - Web Services Agency",
          desc: "Modern digital agency portfolio and landing page showcasing custom web development services, business solutions, and technology consulting.",
          details: [
            "Modern agency showcase layout with interactive multi-device project presentations.",
            "Direct WhatsApp contact integration to streamline business client lead conversion.",
            "High-performance optimization and complete responsiveness across mobile, tablet, and desktop.",
            "Professional UI/UX aesthetic combining contemporary typography and dark tech palette."
          ]
        },
        {
          id: "kafe-shukufuku",
          title: "Kafe Shukufuku - Japanese Specialty Coffee",
          desc: "A Japanese minimalist specialty coffee landing page featuring authentic menu showcases, customer reviews, and serene cafe branding.",
          details: [
            "Interactive landing page development built with TypeScript (.tsx) and React featuring structured, modular, and type-safe components.",
            "Clean Japanese-inspired minimalist aesthetic with elegant typography and a warm earth-tone palette.",
            "Comprehensive page layout covering About, Specialty Coffee Menu, Cafe Gallery, Customer Reviews, and Reservation Contact.",
            "Fully responsive multi-device design (desktop, tablet, mobile) optimized for smooth, fluid user browsing."
          ]
        },
        {
          id: "uiux-pertamina",
          title: "UI/UX Customer Service & Chatbot - Pertamina RU II Dumai",
          desc: "UI/UX system design for the Customer Service portal and interactive virtual Chatbot assistant for PT Kilang Pertamina Internasional RU II Dumai.",
          details: [
            "Dashboard Interface Design: Real-time monitoring of operational status, interaction metrics, and service analytics.",
            "Customer Interface Design: Intuitive self-service portal for visitors to discover information and initiate support.",
            "Admin Interface Design: Centralized management panel for ticketing queues, response configurations, and chat history logs.",
          ]
        },
        {
          id: "kinerjahub",
          title: "KinerjaHub - Employee Performance Dashboard",
          desc: "Employee performance management dashboard platform built with React.js and .NET to monitor work progress and track daily, monthly, and annual staff achievements measurably.",
          details: [
            "Modern, responsive web interface built with React.js featuring secure user authentication workflows.",
            "High-performance RESTful API backend engineered with .NET for structured performance evaluation data processing.",
            "Real-time monitoring of work progress alongside daily, monthly, and annual staff achievement summaries.",
            "Centralized dashboard designed to streamline objective and measurable employee performance reviews."
          ]
        }
      ]
    },
    certificates: {
      title: "Certificates & Licenses",
      subtitle: "Professional certifications, industry training courses, and verified technical credentials",
      filterAll: "All",
      categories: {
        all: "All",
        backend: "Backend & Dev",
        mobile: "Mobile Dev",
        cloud: "Cloud & AI",
        networking: "Networking",
        other: "Other"
      },
      viewOriginal: "Open Original PDF",
      previewLabel: "View Details",
      closeLabel: "Close",
      issuedBy: "Issuer",
      dateLabel: "Date",
      hoursLabel: "Duration",
      credentialLabel: "Credential ID",
      items: [
        {
          id: "ccna-intro",
          title: "CCNAv7: Introduction to Networks",
          issuer: "Cisco Networking Academy",
          category: "networking",
          date: "2024",
          image: "/certificates/ccna-intro-networks.jpg",
          pdf: "/certificates/ccna-intro-networks.pdf",
          desc: "Official Cisco Networking Academy certification covering network architecture, OSI/TCP-IP models, IPv4 & IPv6 addressing, subnetting, Ethernet switching, and fundamental router/switch configuration.",
          tags: ["Cisco", "CCNA", "Networking", "IPv4/IPv6", "Subnetting"]
        },
        {
          id: "myskill-golang",
          title: "Backend - Basic Golang (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "October 18, 2026",
          hours: "18 Hours (18 Courses)",
          image: "/certificates/myskill-basic-golang.jpg",
          pdf: "/certificates/myskill-basic-golang.pdf",
          desc: "Backend development specialization with Go (Golang), covering data structures, goroutines, RESTful API architecture, database operations, request validation, and middlewares.",
          tags: ["Golang", "Backend", "REST API", "Database", "MySkill"]
        },
        {
          id: "myskill-flutter",
          title: "Apps Development with Flutter (Specialization)",
          issuer: "MySkill",
          category: "mobile",
          date: "October 20, 2026",
          hours: "28 Hours (28 Courses)",
          image: "/certificates/myskill-flutter-development.jpg",
          pdf: "/certificates/myskill-flutter-development.pdf",
          desc: "Comprehensive 28-course mobile application development specialization for Android & iOS using Flutter & Dart, state management architecture, API integrations, and reactive UI patterns.",
          tags: ["Flutter", "Dart", "Mobile Dev", "Android & iOS", "MySkill"]
        },
        {
          id: "aws-cloud",
          title: "Cloud Practitioner Essentials (AWS Cloud Basics)",
          issuer: "Dicoding Indonesia & AWS",
          category: "cloud",
          date: "September 29, 2024",
          credential: "MRZMYKM6KZYQ",
          image: "/certificates/aws-cloud-practitioner.jpg",
          pdf: "/certificates/aws-cloud-practitioner.pdf",
          desc: "Fundamental understanding of AWS Cloud computing, global infrastructure, compute (EC2), storage (S3), database (RDS), networking (VPC), and shared security compliance models.",
          tags: ["AWS", "Cloud Computing", "Infrastructure", "Dicoding"]
        },
        {
          id: "google-cloud-ml",
          title: "DevCoach 171: Machine Learning & Vertex AI in Google Cloud",
          issuer: "Dicoding Indonesia & Google Cloud",
          category: "cloud",
          date: "October 04, 2024",
          image: "/certificates/google-cloud-vertex-ai.jpg",
          pdf: "/certificates/google-cloud-vertex-ai.pdf",
          desc: "Cloud machine learning engineering using Google Cloud Vertex AI, covering MLOps pipelines and intelligent model deployment into modern apps.",
          tags: ["Google Cloud", "Vertex AI", "Machine Learning", "Dicoding"]
        },
        {
          id: "flutter-a11y",
          title: "DevCoach 172: Flutter - Localization & Accessibility",
          issuer: "Dicoding Indonesia",
          category: "mobile",
          date: "October 11, 2024",
          image: "/certificates/flutter-localization-accessibility.jpg",
          pdf: "/certificates/flutter-localization-accessibility.pdf",
          desc: "Elevating mobile app user experience in Flutter through multi-language localization (l10n, i18n) and accessibility (a11y) compliance guidelines.",
          tags: ["Flutter", "Localization", "Accessibility (a11y)", "Dicoding"]
        },
        {
          id: "myskill-debug",
          title: "Troubleshooting & Debugging (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "October 21, 2026",
          hours: "4 Hours (4 Courses)",
          image: "/certificates/myskill-troubleshooting-debugging.jpg",
          pdf: "/certificates/myskill-troubleshooting-debugging.pdf",
          desc: "Systematic root-cause analysis, debugging strategies, error log tracking, and runtime diagnostics for robust software engineering.",
          tags: ["Debugging", "Troubleshooting", "Error Handling", "MySkill"]
        },
        {
          id: "myskill-frontend-backend-integration",
          title: "Frontend & Backend Integration (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "October 29, 2026",
          hours: "4 Hours (4 Courses)",
          credential: "MS-20261029-4SVEzhYpczkcdczCbWoY",
          image: "/certificates/myskill-frontend-backend-integration.jpg",
          pdf: "/certificates/myskill-frontend-backend-integration.pdf",
          desc: "Skill specialization in Frontend and Backend Integration from MySkill, covering integration architecture, client-server communication, API consumption, data authentication, and full-stack integration workflows.",
          tags: ["Frontend", "Backend", "API Integration", "Fullstack", "MySkill"]
        },
        {
          id: "myskill-advanced-golang",
          title: "Backend - Advanced Golang (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "November 01, 2026",
          hours: "10 Hours (10 Courses)",
          credential: "MS-20261101-xUKWrOO2gVMsWf252wuW",
          image: "/certificates/myskill-advanced-golang.jpg",
          pdf: "/certificates/myskill-advanced-golang.pdf",
          desc: "Advanced backend development specialization using Go (Golang), covering high-performance system architecture, deep concurrency patterns, query and database optimization, scalable RESTful APIs, and modern backend engineering best practices.",
          tags: ["Golang", "Advanced Backend", "Concurrency", "Database", "MySkill"]
        },
        {
          id: "myskill-website-development-fundamental",
          title: "Website Development Fundamental (Specialization)",
          issuer: "MySkill",
          category: "backend",
          date: "November 28, 2026",
          hours: "9 Hours (9 Courses)",
          credential: "MS-20261128-iIfuoA30Jxx4bpPfWTFz",
          image: "/certificates/myskill-website-development-fundamental.jpg",
          pdf: "/certificates/myskill-website-development-fundamental.pdf",
          desc: "Comprehensive website development fundamental specialization from MySkill (Website & Apps Development Learning Path) completed in 9 hours across 9 courses, covering modern web architecture, frontend and backend fundamentals, web protocols, and core web application development principles.",
          tags: ["Web Development", "Frontend", "Backend", "HTML/CSS/JS", "MySkill"]
        },
        {
          id: "pertamina-internship",
          title: "Industrial Internship at PT Kilang Pertamina Internasional RU II Dumai",
          issuer: "PT Kilang Pertamina Internasional RU II Dumai",
          category: "other",
          date: "July – August 2025",
          image: "/certificates/pertamina-internship.jpg",
          pdf: "/certificates/pertamina-internship.pdf",
          desc: "Official 2-month industrial internship completion certificate at PT Kilang Pertamina Internasional RU II Dumai within the Information Technology & Systems Design unit.",
          tags: ["Pertamina", "Industrial Internship", "UI/UX", "Enterprise IT"]
        },
        {
          id: "toefl-test",
          title: "TOEFL Prediction Test - Score 620",
          issuer: "Central Course (Kampung Inggris Pare)",
          category: "other",
          date: "July 11, 2026",
          image: "/certificates/toefl-prediction-620.jpg",
          pdf: "/certificates/toefl-prediction-620.pdf",
          desc: "English proficiency achievement certificate with an overall TOEFL Prediction Test score of 620 (Listening: 62, Structure & Written: 65, Reading: 59).",
          tags: ["TOEFL", "Score 620", "English Proficiency", "Central Course"]
        }
      ]
    },
    contact: {
      title: "Contact Me",
      intro: "I am always open to discussing career opportunities, software projects, or inquiries related to Software Engineering and AI. Feel free to reach out!",
      email: "Email",
      location: "Location",
      locationVal: "Pekanbaru, Riau, Indonesia",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your name",
      emailLabel: "Email Address",
      emailPlaceholder: "name@example.com",
      subjectLabel: "Subject / Topic",
      subjectPlaceholder: "Subject",
      messageLabel: "Message",
      messagePlaceholder: "Message",
      sendBtn: "Send Message"
    },
    footer: {
      copy: "© 2026 Dandi Pratama"
    }
  }
};
