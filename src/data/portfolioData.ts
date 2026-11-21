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
  projectNumber: string;
  category: "devops" | "web" | "system";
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
  featured?: boolean;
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

export interface RoadmapStage {
  phase: "Now" | "Next" | "Later";
  timeframe: string;
  focus: string;
  items: string[];
}

export interface CurrentlyLearningItem {
  skill: string;
  progress: number;
  note: string;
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
  toolsMarquee: {
    row1: string[];
    row2: string[];
  };
  currentlyLearning: CurrentlyLearningItem[];
  learningRoadmap: RoadmapStage[];
  futureTargets: TargetItem[];
}

export const heroPhotos = {
  now: "/photos/alvin-now.jpg",
  child: "/photos/alvin-child.jpg",
};

export const portfolioData: PortfolioData = {
  personalInfo: {
    fullName: "Alvin Satria Ghaza",
    brandMonogram: "ALSAGH",
    logoMark: "A.",
    role: "DevOps / Computer Engineering Student",
    headlineTagline: "Learn to adapt and grow. Change is the key to achieving success.",
    statusBadge: "Open to internships & collaboration",
    bioParagraphs: [
      "Saya adalah mahasiswa D3 Teknik Komputer di Politeknik Negeri Padang, Jurusan Teknologi Informasi. Memiliki dedikasi tinggi pada DevOps, cloud infrastructure, Linux systems, automation, networking, dan software engineering.",
      "Saya terus mengembangkan kompetensi teknis melalui pembelajaran intensif, eksplorasi sistem berbasis kontainer, dan pengerjaan proyek nyata. Fokus utama saya adalah membangun infrastruktur yang andal, scalable, dan terautomasi secara presisi.",
    ],
    institution: "Politeknik Negeri Padang",
    studyProgram: "D3 Teknik Komputer",
    interest: "DevOps & Cloud Infrastructure",
    location: "Padang, Sumatera Barat, Indonesia",
    cvPath: "/cv.pdf", // Taruh file cv.pdf asli di folder public/cv.pdf
    heroPortraitUrl: null, // Ganti di heroPhotos jika foto tersedia di /photos
    secondaryPortraitUrl: null,
  },

  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    whatsapp: "https://wa.me/6280000000000",
    telegram: "https://t.me/alvinsatriaghaza",
    email: "alvin.satriaghaza@example.com",
  },

  educationJourney: [
    {
      id: "edu-sd",
      stageCode: "STAGE_01",
      period: "[Tahun SD Placeholder]",
      title: "Sekolah Dasar (SD)",
      institution: "[Nama Sekolah Dasar Placeholder]",
      subtitle: "01 / Foundation",
      description: "Fondasi awal ketertarikan pada sains, logika dasar, dan eksplorasi perangkat komputer pertama kali.",
      image: null,
    },
    {
      id: "edu-smp",
      stageCode: "STAGE_02",
      period: "[Tahun SMP Placeholder]",
      title: "Sekolah Menengah Pertama (SMP)",
      institution: "[Nama SMP Placeholder]",
      subtitle: "02 / Exploration",
      description: "Memulai pemecahan masalah algoritma sederhana, eksplorasi sistem operasi, dan ketertarikan pada rekayasa teknologi.",
      image: null,
    },
    {
      id: "edu-sma",
      stageCode: "STAGE_03",
      period: "[Tahun SMA/SMK Placeholder]",
      title: "Sekolah Menengah Atas (SMA/SMK)",
      institution: "[Nama SMA/SMK Placeholder]",
      subtitle: "03 / Direction",
      description: "Memantapkan arah akademik dan minat mendalam menuju bidang rekayasa sistem komputer dan jaringan informasi.",
      image: null,
    },
    {
      id: "edu-pnp",
      stageCode: "STAGE_04 • ACTIVE",
      period: "[Tahun Masuk] — Sekarang",
      title: "Politeknik Negeri Padang",
      institution: "D3 Teknik Komputer — Jurusan Teknologi Informasi",
      subtitle: "04 / Current Node",
      description: "Fokus mendalami arsitektur sistem Linux, cloud computing, pipeline CI/CD, jaringan komputer, dan rekayasa perangkat lunak modern.",
      isActive: true,
      image: null,
    },
  ],

  internship: {
    title: "[Pengalaman Magang / Praktik Kerja Industri]",
    companyOrOrganization: "[Nama Instansi / Perusahaan Placeholder]",
    period: "[Periode Magang Placeholder]",
    description: "Slot khusus untuk mendokumentasikan peran, proyek sistem yang ditangani, serta dampak teknis yang dihasilkan selama magang.",
  },

  activities: [
    {
      id: "act-1",
      title: "[Dokumentasi Praktikum Sistem & Jaringan]",
      date: "[Bulan & Tahun Placeholder]",
      description: "Praktek konfigurasi switch/router, instalasi server Linux lokal, dan implementasi subnetting di laboratorium kampus.",
      image: null,
    },
    {
      id: "act-2",
      title: "[Workshop & Seminar Cloud Infrastructure]",
      date: "[Bulan & Tahun Placeholder]",
      description: "Partisipasi aktif dalam seminar industri teknologi seputar tren kontainerisasi, Kubernetes, dan cloud computing.",
      image: null,
    },
    {
      id: "act-3",
      title: "[Kegiatan Kolaborasi & Proyek Mahasiswa]",
      date: "[Bulan & Tahun Placeholder]",
      description: "Kolaborasi tim dalam pengembangan aplikasi terdistribusi dan simulasi otomatisasi pengujian sistem.",
      image: null,
    },
  ],

  projects: [
    {
      id: "proj-1",
      projectNumber: "01",
      title: "[DevOps Automation & Scalable CI/CD Pipeline]",
      category: "devops",
      description: "Rancang bangun alur kerja otomatisasi deployment berbasis GitHub Actions, Docker container orchestration, dan reverse proxy Nginx pada lingkungan Linux server.",
      technologies: ["Linux", "Docker", "CI/CD", "Bash", "Nginx"],
      githubUrl: "https://github.com",
      demoUrl: "#projects",
      featured: true,
      image: null,
    },
    {
      id: "proj-2",
      projectNumber: "02",
      title: "[Real-time Server Metric & System Dashboard]",
      category: "web",
      description: "Aplikasi web responsif untuk pemantauan kesehatan node server, penggunaan CPU/RAM, dan status latency jaringan secara real-time via REST API.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "REST API"],
      githubUrl: "https://github.com",
      demoUrl: "#projects",
      featured: false,
      image: null,
    },
    {
      id: "proj-3",
      projectNumber: "03",
      title: "[Cloud Network Topology & Automated Backup System]",
      category: "system",
      description: "Perancangan arsitektur jaringan virtual private, manajemen konfigurasi otomatis via scripting Python, dan backup snapshot periodik.",
      technologies: ["Cloud Computing", "Python", "Automation", "Networking"],
      githubUrl: "https://github.com",
      demoUrl: "#projects",
      featured: false,
      image: null,
    },
    {
      id: "proj-4",
      projectNumber: "04",
      title: "[Containerized Microservices Cluster Testbed]",
      category: "devops",
      description: "Eksperimen deployment microservices multi-kontainer dengan service discovery internal, health checks, dan log aggregation terpusat.",
      technologies: ["Docker Compose", "Linux", "Microservices", "Shell"],
      githubUrl: "https://github.com",
      demoUrl: "#projects",
      featured: false,
      image: null,
    },
  ],

  certificates: [
    {
      id: "cert-1",
      title: "[Linux System Administration & Shell Scripting]",
      issuer: "[Lembaga Penerbit / Organisasi Placeholder]",
      issueDate: "[Tanggal & Tahun Terbit]",
      summary: "Pengujian kompetensi dalam manajemen hak akses, pengelolaan proses daemon, automasi skrip Bash, dan konfigurasi keamanan server Linux.",
      skills: ["Linux", "Bash Scripting", "System Administration", "Security"],
      credentialUrl: "#",
      pdfUrl: "#",
      image: null,
      featured: true,
    },
    {
      id: "cert-2",
      title: "[Cloud Computing Architecture & Container Essentials]",
      issuer: "[Lembaga Penerbit / Organisasi Placeholder]",
      issueDate: "[Tanggal & Tahun Terbit]",
      summary: "Sertifikasi konsep cloud virtualization, manajemen image kontainer Docker, volume persistent, dan deployment pipeline.",
      skills: ["Docker", "Cloud Architecture", "DevOps Principles", "Virtualization"],
      credentialUrl: "#",
      pdfUrl: "#",
      image: null,
      featured: false,
    },
    {
      id: "cert-3",
      title: "[Modern Web Development & TypeScript Engineering]",
      issuer: "[Lembaga Penerbit / Organisasi Placeholder]",
      issueDate: "[Tanggal & Tahun Terbit]",
      summary: "Kompetensi rekayasa antarmuka web modern dengan arsitektur modular TypeScript, React ecosystem, dan integrasi API asinkron.",
      skills: ["TypeScript", "Next.js", "React", "Git Version Control"],
      credentialUrl: "#",
      pdfUrl: "#",
      image: null,
      featured: false,
    },
    {
      id: "cert-4",
      title: "[Computer Networking & Infrastructure Fundamentals]",
      issuer: "[Lembaga Penerbit / Organisasi Placeholder]",
      issueDate: "[Tanggal & Tahun Terbit]",
      summary: "Pemahaman mendalam mengenai protokol TCP/IP, routing, switching, VLAN, DNS, serta troubleshooting jaringan komputer.",
      skills: ["Networking", "TCP/IP", "DNS", "Routing & Switching"],
      credentialUrl: "#",
      pdfUrl: "#",
      image: null,
      featured: false,
    },
  ],

  techStack: [
    { name: "Linux", category: "devops", iconType: "terminal", badge: "Core OS" },
    { name: "Docker", category: "devops", iconType: "container", badge: "Container" },
    { name: "Git", category: "tools", iconType: "git", badge: "Version Control" },
    { name: "CI / CD", category: "devops", iconType: "workflow", badge: "Automation" },
    { name: "Networking", category: "devops", iconType: "network", badge: "Infrastructure" },
    { name: "TypeScript", category: "languages", iconType: "ts", badge: "Language" },
    { name: "Python", category: "languages", iconType: "python", badge: "Scripting" },
    { name: "Bash", category: "languages", iconType: "terminal", badge: "Automation" },
    { name: "Next.js", category: "frontend", iconType: "next", badge: "Framework" },
    { name: "React", category: "frontend", iconType: "react", badge: "Library" },
    { name: "Tailwind CSS", category: "frontend", iconType: "tailwind", badge: "Styling" },
    { name: "Nginx", category: "devops", iconType: "server", badge: "Web Server" },
  ],

  toolsMarquee: {
    row1: [
      "Linux Debian/Ubuntu",
      "Docker",
      "Git & GitHub",
      "Bash Scripting",
      "Nginx",
      "GitHub Actions",
      "Kubernetes (Exploring)",
      "TCP/IP Networking",
    ],
    row2: [
      "TypeScript",
      "Python",
      "Next.js App Router",
      "React",
      "Tailwind CSS v4",
      "Framer Motion",
      "RESTful APIs",
      "PostgreSQL",
    ],
  },

  currentlyLearning: [
    {
      skill: "Kubernetes Orchestration & Helm Charts",
      progress: 65,
      note: "Eksplorasi pods, services, ingress, dan deployment manifest (contoh nilai progres).",
    },
    {
      skill: "Terraform Infrastructure as Code (IaC)",
      progress: 50,
      note: "Penyusunan modul deklaratif untuk provisi resource cloud otomatis (contoh nilai progres).",
    },
    {
      skill: "Prometheus & Grafana Monitoring",
      progress: 58,
      note: "Eksport metrik server dan pembuatan visualisasi dashboard alerting (contoh nilai progres).",
    },
  ],

  learningRoadmap: [
    {
      phase: "Now",
      timeframe: "Semester Ini",
      focus: "Linux Mastery & Docker Fundamentals",
      items: [
        "Advanced Shell Scripting & Crontab Automation",
        "Multi-stage Docker Builds & Volume Management",
        "CI/CD Integration via GitHub Actions",
      ],
    },
    {
      phase: "Next",
      timeframe: "Semester Depan",
      focus: "Cloud Platforms & Infrastructure as Code",
      items: [
        "AWS / Google Cloud Foundations & IAM",
        "Terraform Provising & Config Management",
        "Reverse Proxy, SSL Automation, & Firewall Hardening",
      ],
    },
    {
      phase: "Later",
      timeframe: "Persiapan Karir",
      focus: "Production Kubernetes & Observability",
      items: [
        "Production-grade K8s Cluster Management",
        "Prometheus, Grafana, & Distributed Tracing",
        "DevOps / Site Reliability Engineering Roles",
      ],
    },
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
