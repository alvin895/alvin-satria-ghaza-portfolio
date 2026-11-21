export interface SocialLink {
  name: string;
  url: string;
  iconName: "github" | "linkedin" | "instagram" | "whatsapp" | "telegram" | "mail";
  label: string;
}

export interface EducationStage {
  id: string;
  stageCode: string;
  period: string;
  title: string;
  institution: string;
  subtitle: string;
  description: string;
  isActive?: boolean;
  image?: string | null;
}

export interface ActivityItem {
  id: string;
  title: string;
  date: string;
  description: string;
  image?: string | null;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  image?: string | null;
  featured?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  summary: string;
  skills: string[];
  credentialUrl?: string;
  pdfUrl?: string;
  image?: string | null;
}

export interface TechStackItem {
  name: string;
  category: "devops" | "languages" | "frontend" | "tools";
  iconType: string;
  badge?: string;
}

export interface TargetItem {
  id: string;
  code: string;
  category: string;
  title: string;
  description: string;
}

export interface PortfolioData {
  personalInfo: {
    fullName: string;
    brandMonogram: string;
    logoMark: string;
    role: string;
    headlineTagline: string;
    statusBadge: string;
    bioParagraphs: string[];
    institution: string;
    studyProgram: string;
    interest: string;
    location: string;
    cvPath: string;
    heroPortraitUrl: string | null;
    secondaryPortraitUrl: string | null;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    instagram: string;
    whatsapp: string;
    telegram: string;
    email: string;
  };
  educationJourney: EducationStage[];
  internship: {
    title: string;
    companyOrOrganization: string;
    period: string;
    description: string;
  };
  activities: ActivityItem[];
  projects: ProjectItem[];
  certificates: CertificateItem[];
  techStack: TechStackItem[];
  futureTargets: TargetItem[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    fullName: "Alvin Satria Ghaza",
    brandMonogram: "ALSAGH",
    logoMark: "A.",
    role: "DevOps / Computer Engineering Student",
    headlineTagline: "Learn to adapt and grow. Change is the key to achieving success.",
    statusBadge: "D3 Teknik Komputer — Politeknik Negeri Padang",
    bioParagraphs: [
      "Saya adalah mahasiswa D3 Teknik Komputer di Politeknik Negeri Padang, Jurusan Teknologi Informasi. Saya memiliki ketertarikan mendalam pada DevOps, cloud infrastructure, Linux environment, automation, networking, dan software engineering.",
      "Saya terus mengembangkan kemampuan melalui pembelajaran mandiri, eksperimen terarah, dan berbagai project praktis. Fokus saya adalah memahami bagaimana sebuah sistem dirancang, dibangun, dideploy, dan dikelola secara andal (reliable) serta berskala.",
    ],
    institution: "Politeknik Negeri Padang",
    studyProgram: "D3 Teknik Komputer",
    interest: "DevOps & Cloud Infrastructure",
    location: "Padang, Sumatera Barat, Indonesia",
    cvPath: "/cv.pdf", // Taruh file cv.pdf asli di folder public/cv.pdf
    heroPortraitUrl: null, // Ganti dengan path foto hero (misal: '/images/hero-portrait.jpg') jika sudah tersedia
    secondaryPortraitUrl: null, // Ganti dengan path foto profil kedua (misal: '/images/about-portrait.jpg')
  },

  socialLinks: {
    github: "https://github.com", // Ganti dengan akun GitHub Alvin
    linkedin: "https://linkedin.com", // Ganti dengan tautan LinkedIn Alvin
    instagram: "https://instagram.com", // Ganti dengan akun Instagram Alvin
    whatsapp: "https://wa.me/6280000000000", // Ganti dengan nomor WhatsApp Alvin
    telegram: "https://t.me/alvinsatriaghaza", // Ganti dengan username Telegram Alvin
    email: "mailto:alvin@example.com", // Ganti dengan email Alvin
  },

  educationJourney: [
    {
      id: "edu-sd",
      stageCode: "STAGE_01",
      period: "[Tahun SD Placeholder]",
      title: "Sekolah Dasar (SD)",
      institution: "[Nama Sekolah Dasar Placeholder]",
      subtitle: "01 / Foundation",
      description: "Masa awal eksplorasi logika dasar, rasa ingin tahu terhadap cara kerja komputer, dan pengenalan teknologi.",
      image: null,
    },
    {
      id: "edu-smp",
      stageCode: "STAGE_02",
      period: "[Tahun SMP Placeholder]",
      title: "Sekolah Menengah Pertama (SMP)",
      institution: "[Nama SMP Placeholder]",
      subtitle: "02 / Exploration",
      description: "Mulai mengenal pemecahan masalah secara terstruktur, pengoperasian komputer tingkat lanjut, dan ketertarikan pada sistem.",
      image: null,
    },
    {
      id: "edu-sma",
      stageCode: "STAGE_03",
      period: "[Tahun SMA/SMK Placeholder]",
      title: "Sekolah Menengah Atas (SMA/SMK)",
      institution: "[Nama SMA/SMK Placeholder]",
      subtitle: "03 / Direction",
      description: "Memantapkan minat dan tekad untuk terjun ke bidang teknologi informasi, rekayasa komputer, dan jaringan.",
      image: null,
    },
    {
      id: "edu-pnp",
      stageCode: "STAGE_04 • ACTIVE",
      period: "[Tahun Masuk] — Sekarang",
      title: "Politeknik Negeri Padang",
      institution: "D3 Teknik Komputer — Jurusan Teknologi Informasi",
      subtitle: "04 / Current Node",
      description: "Mendalami Linux, arsitektur komputer, jaringan, cloud infrastructure, automation, serta metodologi software engineering modern.",
      isActive: true,
      image: null,
    },
  ],

  internship: {
    title: "[Pengalaman Magang / Praktik Kerja Placeholder]",
    companyOrOrganization: "[Nama Instansi / Perusahaan Placeholder]",
    period: "[Periode Magang Placeholder]",
    description: "Slot khusus untuk mendeskripsikan pengalaman magang, proyek yang ditangani, dan dampak yang dihasilkan setelah pelaksanaan magang.",
  },

  activities: [
    {
      id: "act-1",
      title: "[Dokumentasi Kegiatan 01]",
      date: "[Bulan & Tahun Placeholder]",
      description: "Dokumentasi kegiatan akademik, praktikum sistem jaringan, atau workshop teknologi di kampus.",
      image: null,
    },
    {
      id: "act-2",
      title: "[Dokumentasi Kegiatan 02]",
      date: "[Bulan & Tahun Placeholder]",
      description: "Partisipasi dalam seminar, kompetisi teknologi, atau proyek kolaborasi tim.",
      image: null,
    },
    {
      id: "act-3",
      title: "[Dokumentasi Kegiatan 03]",
      date: "[Bulan & Tahun Placeholder]",
      description: "Aktivitas organisasi kemahasiswaan atau pelatihan mandiri di bidang cloud computing.",
      image: null,
    },
  ],

  projects: [
    {
      id: "proj-1",
      title: "[Project 01 — DevOps Automation & CI/CD Pipeline]",
      description: "Implementasi otomasi deployment aplikasi menggunakan Docker container, Linux server, dan pipeline continuous integration.",
      technologies: ["Linux", "Docker", "CI/CD", "Bash", "Nginx"],
      githubUrl: "https://github.com",
      demoUrl: "#showcase",
      featured: true,
      image: null,
    },
    {
      id: "proj-2",
      title: "[Project 02 — Web Application & System Monitor]",
      description: "Aplikasi web modern untuk pemantauan metrik server secara real-time dengan antarmuka yang responsif dan terintegrasi API.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
      githubUrl: "https://github.com",
      demoUrl: "#showcase",
      featured: true,
      image: null,
    },
    {
      id: "proj-3",
      title: "[Project 03 — Cloud Infrastructure Architecture]",
      description: "Perancangan topologi jaringan virtual, manajemen konfigurasi server, dan sistem backup otomatis pada private cloud.",
      technologies: ["Cloud Computing", "Networking", "Python", "Automation"],
      githubUrl: "https://github.com",
      demoUrl: "#showcase",
      featured: false,
      image: null,
    },
  ],

  certificates: [
    {
      id: "cert-1",
      title: "[Sertifikat 01 — Linux Administration & Fundamentals]",
      issuer: "[Lembaga Penerbit / Organisasi Placeholder]",
      issueDate: "[Tanggal & Tahun Terbit]",
      summary: "Sertifikasi keahlian dasar administrasi sistem Linux, manajemen user, izin berkas, dan scripting shell.",
      skills: ["Linux", "Bash Scripting", "System Administration"],
      credentialUrl: "#",
      pdfUrl: "#",
      image: null,
    },
    {
      id: "cert-2",
      title: "[Sertifikat 02 — Cloud Computing & DevOps Essentials]",
      issuer: "[Lembaga Penerbit / Organisasi Placeholder]",
      issueDate: "[Tanggal & Tahun Terbit]",
      summary: "Pelatihan dan sertifikasi konsep cloud infrastructure, containerization, dan alur kerja continuous integration.",
      skills: ["Docker", "Cloud Architecture", "DevOps Principles"],
      credentialUrl: "#",
      pdfUrl: "#",
      image: null,
    },
    {
      id: "cert-3",
      title: "[Sertifikat 03 — Software Engineering & Web Development]",
      issuer: "[Lembaga Penerbit / Organisasi Placeholder]",
      issueDate: "[Tanggal & Tahun Terbit]",
      summary: "Sertifikasi penyelesaian program pelatihan pengembangan aplikasi modern berbasis TypeScript dan arsitektur web.",
      skills: ["TypeScript", "Frontend Engineering", "Git Version Control"],
      credentialUrl: "#",
      pdfUrl: "#",
      image: null,
    },
  ],

  techStack: [
    { name: "Linux", category: "devops", iconType: "terminal", badge: "Core" },
    { name: "Docker", category: "devops", iconType: "container", badge: "Core" },
    { name: "Git", category: "tools", iconType: "git", badge: "Core" },
    { name: "TypeScript", category: "languages", iconType: "ts", badge: "Frontend" },
    { name: "JavaScript", category: "languages", iconType: "js", badge: "Frontend" },
    { name: "Python", category: "languages", iconType: "python", badge: "Scripting" },
    { name: "Next.js", category: "frontend", iconType: "next", badge: "Framework" },
    { name: "React", category: "frontend", iconType: "react", badge: "Library" },
    { name: "Tailwind CSS", category: "frontend", iconType: "tailwind", badge: "Styling" },
    { name: "CI / CD", category: "devops", iconType: "workflow", badge: "Pipeline" },
    { name: "Networking", category: "devops", iconType: "network", badge: "Infra" },
    { name: "HTML5 / CSS3", category: "frontend", iconType: "web", badge: "Markup" },
  ],

  futureTargets: [
    {
      id: "target-1",
      code: "TARGET_01",
      category: "Career",
      title: "Work at Google Abroad",
      description: "Membangun keahlian rekayasa cloud dan DevOps bertaraf internasional, serta mewujudkan cita-cita berkarier di Google secara global.",
    },
    {
      id: "target-2",
      code: "TARGET_02",
      category: "Personal",
      title: "Make My Family Proud",
      description: "Membanggakan dan membahagiakan keluarga tercinta melalui dedikasi kerja keras, integritas diri, dan pencapaian bermakna.",
    },
    {
      id: "target-3",
      code: "TARGET_03",
      category: "Life",
      title: "Become a Successful Person",
      description: "Terus adaptif, gigih belajar tanpa henti, dan menciptakan dampak positif yang nyata bagi perkembangan teknologi dan sesama.",
    },
    {
      id: "target-4",
      code: "TARGET_04",
      category: "Engineering",
      title: "Master Cloud & DevOps",
      description: "Menguasai perancangan infrastruktur cloud tangguh, otomatisasi proses deployment, dan orkestrasi sistem berskala tinggi.",
    },
  ],
};
