import {
  siAnsible,
  siCaddy,
  siDocker,
  siGit,
  siGithub,
  siGithubactions,
  siGrafana,
  siLinux,
  siNginx,
  siPrometheus,
  siPython,
  siTraefikproxy,
  siVictoriametrics,
  siYaml,
} from "simple-icons";
import type { SimpleIcon } from "simple-icons";
import type { Language } from "@/i18n/translations";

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
  duration: number;
  title: string;
  institution: string;
  description: string;
  details: JourneyDetailKey[];
  location?: string;
  photos: [string, string];
  isActive?: boolean;
}

export type JourneyDetailKey =
  | "startedAtAgeSix"
  | "gradeSeven"
  | "boardingFocus"
  | "gradesEightToNine"
  | "gradesTenToTwelve"
  | "scienceProgram"
  | "collegeProgram"
  | "currentlyStudying";

export interface FutureTimelineItem {
  id: string;
  title: string;
  period: string;
  description: string;
  status: "planned";
}

export interface ActivityItem {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  location?: string;
  tags?: string[];
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  repositoryName: string;
  githubUrl: string;
  projectNumber?: string;
  category?: "devops" | "web" | "system";
  description?: string;
  technologies?: string[];
  year?: string;
  featured?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer?: string;
  issuerLogo?: CertificateIssuerLogo;
  category: CertificateCategory;
  issueDate?: string;
  eventDate?: string;
  description?: Partial<Record<Language, string>>;
  credentialUrl?: string;
  pdfPath: string;
  featured?: boolean;
  skills?: string[];
}

export type CertificateCategory =
  | "networkingSecurity"
  | "cloudDevops"
  | "programming"
  | "language"
  | "achievements";

export type CertificateIssuerLogo =
  | "aws"
  | "bnsp"
  | "cisco"
  | "komdigi"
  | "pnp"
  | "redhat"
  | "tplink"
  | "tahfiz"
  | "wisudaTahfizPondok";

export type LogLearningGroup =
  | "containers"
  | "versionControl"
  | "cicd"
  | "automation"
  | "monitoring"
  | "webServers"
  | "programming";

export type LogLearningStatus = "learning" | "exploring" | "handsOn";

export interface LogLearningItem {
  name: string;
  category: LogLearningGroup;
  documentationUrl: string;
  logo: SimpleIcon;
  description?: string;
  status?: LogLearningStatus;
}

export interface TechStackItem {
  name: string;
  category: "devops" | "languages" | "frontend" | "tools";
  iconType: string;
  badge?: string;
  status?: "learning" | "practicing" | "familiar";
}

export interface TargetItem {
  id: string;
  code: string;
  category: string;
  title: string;
  description: string;
}

export type PersonalGoalCategory = "academicCareer" | "learningDevelopment";

export interface PersonalGoal {
  id: string;
  title: string;
  category: PersonalGoalCategory;
  completed: boolean;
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
    cvPath: string | null;
    heroPortraitUrl: string | null;
    secondaryPortraitUrl: string | null;
  };
  socialLinks: {
    github: string;
    linkedin: string;
    instagram: string;
    whatsapp: string;
    whatsappDisplay: string;
    telegram: string;
    email: string;
  };
  educationJourney: EducationStage[];
  internship: {
    title: string;
    companyOrOrganization: string;
    period: string;
    description: string;
    duration: number;
    location: string;
    photos: string[];
  };
  activities: ActivityItem[];
  futureTimeline: FutureTimelineItem[];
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
  personalGoals: PersonalGoal[];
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
    cvPath: "/cv/alvin-satria-ghaza-cv.pdf",
    heroPortraitUrl: null, // Ganti di heroPhotos jika foto tersedia di /photos
    secondaryPortraitUrl: null,
  },

  socialLinks: {
    github: "https://github.com/alvin895",
    linkedin: "https://www.linkedin.com/in/alvin-satria-ghaza-65388a337/",
    instagram: "https://www.instagram.com/alvinsatriaghaza?evlk=MWFhdmh1NHIwMHZ4MA==",
    whatsapp: "https://wa.me/6281282782805",
    whatsappDisplay: "+62 853-8166-4788",
    telegram: "https://t.me/alvinsatriaghaza",
    email: "alvinsatriaghaza@gmail.com",
  },

  educationJourney: [
    {
      id: "edu-mis-assuudiyah",
      stageCode: "01",
      period: "2012 – 2018",
      duration: 6,
      title: "Elementary School",
      institution: "MIS Assu'udiyah",
      description: "I began my formal education at MIS Assu'udiyah. It marked the start of my learning journey, personal growth, and early educational experiences.",
      details: ["startedAtAgeSix"],
      location: "Pasar Muara Bungo, Bungo Regency, Jambi, Indonesia",
      photos: [
        "/images/journey/elementary-mis-assuudiyah/sd-school-building.jpg",
        "/images/journey/elementary-mis-assuudiyah/sd-class-group.jpg",
      ],
    },
    {
      id: "edu-dar-el-iman",
      stageCode: "02",
      period: "2018 – 2019",
      duration: 1,
      title: "Junior High School",
      institution: "Pondok Pesantren Dar el-Iman",
      description: "I completed my first year of junior high school at Pondok Pesantren Dar el-Iman, an Islamic boarding school focused on religious learning and Qur'an memorization.",
      details: ["gradeSeven", "boardingFocus"],
      location: "Padang, Indonesia",
      photos: [
        "/images/journey/junior-high-dar-el-iman/smp-darel-iman-school.jpg",
        "/images/journey/junior-high-dar-el-iman/smp-darel-iman-class-group.jpg",
      ],
    },
    {
      id: "edu-mti-junior-high",
      stageCode: "03",
      period: "2019 – 2021",
      duration: 2,
      title: "Junior High School",
      institution: "Madrasah Tarbiyah Islamiyah (MTI) Paninggahan",
      description: "I continued my junior high school education in grades 8 and 9 at MTI Paninggahan.",
      details: ["gradesEightToNine"],
      location: "Solok, Nagari Paninggahan, Indonesia",
      photos: [
        "/images/journey/junior-high-mti-paninggahan/smp-mti-paninggahan-school.jpg",
        "/images/journey/junior-high-mti-paninggahan/smp-mti-paninggahan-class-group.jpg",
      ],
    },
    {
      id: "edu-mti-senior-high",
      stageCode: "04",
      period: "2021 – 2024",
      duration: 3,
      title: "Senior High School",
      institution: "MTI Paninggahan",
      description: "I continued my senior high school education at MTI Paninggahan in the Science (IPA) program, completing secondary school before moving on to higher education.",
      details: ["gradesTenToTwelve", "scienceProgram"],
      location: "Solok, Nagari Paninggahan, Indonesia",
      photos: [
        "/images/journey/senior-high-mti-paninggahan/sma-mti-paninggahan-school.jpg",
        "/images/journey/senior-high-mti-paninggahan/sma-mti-paninggahan-class-group.jpg",
      ],
    },
    {
      id: "edu-politeknik-negeri-padang",
      stageCode: "05",
      period: "2024 – 2027",
      duration: 3,
      title: "College",
      institution: "Politeknik Negeri Padang",
      description: "I continued my higher education at Politeknik Negeri Padang in the Diploma 3 Computer Engineering program. I continue to develop my knowledge, experience, and interest in technology and DevOps.",
      details: ["collegeProgram", "currentlyStudying"],
      location: "Padang, West Sumatra, Indonesia",
      isActive: true,
      photos: [
        "/images/journey/college-politeknik-negeri-padang/college-pnp-campus.jpg",
        "/images/journey/college-politeknik-negeri-padang/college-pnp-student-group.jpg",
      ],
    },
  ],

  internship: {
    title: "Internship",
    companyOrOrganization: "Meteor Inovasi Digital",
    period: "10 August 2026 – 4 December 2026",
    description: "I am undertaking an internship at Meteor Inovasi Digital from 10 August 2026 to 4 December 2026.",
    duration: 5,
    location: "Tangerang, Indonesia",
    photos: [
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-01.jpg",
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-02.jpg",
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-03.jpg",
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-04.jpg",
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-05.jpg",
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-06.jpg",
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-07.jpg",
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-08.jpg",
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-09.jpg",
      "/images/journey/internship-meteor-inovasi-digital/internship-meteor-10.jpg",
    ],
  },

  activities: [
    {
      id: "activity-01",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-01.jpg",
    },
    {
      id: "activity-02",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-02.jpg",
    },
    {
      id: "activity-03",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-03.jpg",
    },
    {
      id: "activity-04",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-04.jpg",
    },
    {
      id: "activity-05",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-05.jpg",
    },
    {
      id: "activity-06",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-06.jpg",
    },
    {
      id: "activity-07",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-07.jpg",
    },
    {
      id: "activity-08",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-08.jpg",
    },
    {
      id: "activity-09",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-09.jpg",
    },
    {
      id: "activity-10",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-10.jpg",
    },
    {
      id: "activity-11",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-11.jpg",
    },
    {
      id: "activity-12",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-12.jpg",
    },
    {
      id: "activity-13",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-13.jpg",
    },
    {
      id: "activity-14",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-14.jpg",
    },
    {
      id: "activity-15",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-15.jpg",
    },
    {
      id: "activity-16",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-16.jpg",
    },
    {
      id: "activity-17",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-17.jpg",
    },
    {
      id: "activity-18",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-18.jpg",
    },
    {
      id: "activity-19",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-19.jpg",
    },
    {
      id: "activity-20",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-20.jpg",
    },
    {
      id: "activity-21",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-21.jpg",
    },
    {
      id: "activity-22",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-22.jpg",
    },
    {
      id: "activity-23",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-23.jpg",
    },
    {
      id: "activity-24",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-24.jpg",
    },
    {
      id: "activity-25",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-25.jpg",
    },
    {
      id: "activity-26",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-26.jpg",
    },
    {
      id: "activity-27",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-27.jpg",
    },
    {
      id: "activity-28",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-28.jpg",
    },
    {
      id: "activity-29",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-29.jpg",
    },
    {
      id: "activity-30",
      title: "",
      category: "",
      date: "",
      location: "",
      description: "",
      tags: [],
      image: "/images/journey/activities/activity-30.jpg",
    },
  ],

  futureTimeline: [],

  projects: [
    {
      id: "styleversepeeps-devops",
      title: "styleversepeeps-devops",
      repositoryName: "styleversepeeps-devops",
      githubUrl: "https://github.com/alvin895/styleversepeeps-devops",
      description:
        "DevOps implementation for StyleVersePeeps using Terraform, Ansible, Docker, Kubernetes, GitHub Actions, and Argo CD.",
      technologies: ["Python"],
    },
    {
      id: "devops-linux-lab",
      title: "devops-linux-lab",
      repositoryName: "devops-linux-lab",
      githubUrl: "https://github.com/alvin895/devops-linux-lab",
      description:
        "Hands-on Linux and Bash labs for my DevOps learning journey, including daily exercises, mini projects, troubleshooting, and documentation.",
    },
    {
      id: "devops-language-lab",
      title: "devops-language-lab",
      repositoryName: "devops-language-lab",
      githubUrl: "https://github.com/alvin895/devops-language-lab",
      description: "Hands-on learning lab for DevOps programming and configuration languages.",
    },
    {
      id: "alvin895-github-io",
      title: "alvin895.github.io",
      repositoryName: "alvin895.github.io",
      githubUrl: "https://github.com/alvin895/alvin895.github.io",
      description:
        "Personal DevOps Engineer portfolio built with Astro and deployed with GitHub Actions to GitHub Pages.",
      technologies: ["Astro"],
    },
    {
      id: "web-masjid",
      title: "Web_Masjid",
      repositoryName: "Web_Masjid",
      githubUrl: "https://github.com/alvin895/Web_Masjid",
      technologies: ["PHP"],
    },
    {
      id: "aplikasi-smartamal-flutter",
      title: "Aplikasi_Smartamal_flutter",
      repositoryName: "Aplikasi_Smartamal_flutter",
      githubUrl: "https://github.com/alvin895/Aplikasi_Smartamal_flutter",
      technologies: ["Dart"],
    },
    {
      id: "microservice-alvin1001",
      title: "Microservice-Alvin1001",
      repositoryName: "Microservice-Alvin1001",
      githubUrl: "https://github.com/alvin895/Microservice-Alvin1001",
      technologies: ["Java"],
    },
    {
      id: "web-sistem-jurusanti",
      title: "Web_SistemJurusanTi",
      repositoryName: "Web_SistemJurusanTi",
      githubUrl: "https://github.com/alvin895/Web_SistemJurusanTi",
      technologies: ["PHP"],
    },
    {
      id: "webtokobajupeeps-alvin",
      title: "WEBTOKOBAJUPEEPS_Alvin",
      repositoryName: "WEBTOKOBAJUPEEPS_Alvin",
      githubUrl: "https://github.com/alvin895/WEBTOKOBAJUPEEPS_Alvin",
      technologies: ["PHP"],
    },
  ],

  certificates: [
    {
      id: "cert-cisco-network-defense",
      title: "Network Defense Certificate",
      issuer: "Cisco Networking Academy",
      issuerLogo: "cisco",
      category: "networkingSecurity",
      pdfPath:
        "/certificates/Network_Defense_certificate_alvinsatriaghaza-gmail-com_c94e5b52-b1d6-4ef7-9458-c8c11ef2317a.pdf",
    },
    {
      id: "cert-aws-cloud-foundations",
      title: "AWS Academy Graduate — Cloud Foundations",
      issuer: "Amazon Web Services (AWS)",
      issuerLogo: "aws",
      category: "cloudDevops",
      issueDate: "December 2025",
      featured: true,
      pdfPath: "/certificates/Sertifikat AWS_Academy_Cloud Foundations.pdf",
    },
    {
      id: "cert-redhat-system-administration-ii-rh134",
      title: "Red Hat System Administration II (RH134 — RHA), Version 9.3",
      issuer: "Red Hat",
      issuerLogo: "redhat",
      category: "cloudDevops",
      pdfPath: "/certificates/Sertifikat Red Hat System Administration II (RH134 - RHA).pdf",
    },
    {
      id: "cert-bnsp-junior-mobile-programmer",
      title: "Junior Mobile Programmer — Competition",
      issuer: "BNSP",
      issuerLogo: "bnsp",
      category: "programming",
      pdfPath: "/certificates/Sertifikat Kompetisi Junior Mobile Programmer.pdf",
    },
    {
      id: "cert-omada-ocna-routing-switching",
      title: "Omada Certified Network Administrator (OCNA) — Routing & Switching",
      issuer: "TP-Link Omada",
      issuerLogo: "tplink",
      category: "networkingSecurity",
      pdfPath:
        "/certificates/Omada Certificate_A4_OCNA Routing & Switching_Alvin Satria Ghaza.pdf",
    },
    {
      id: "cert-omada-ocna-wireless",
      title: "Omada Certified Network Administrator (OCNA) — Wireless",
      issuer: "TP-Link Omada",
      issuerLogo: "tplink",
      category: "networkingSecurity",
      pdfPath: "/certificates/Omada Certificate_A4_OCNA Wireless_Alvin Ghaza (1).pdf",
    },
    {
      id: "cert-vigi-vcsa",
      title: "VIGI Certified Security Administrator (VCSA)",
      issuer: "TP-Link VIGI",
      issuerLogo: "tplink",
      category: "networkingSecurity",
      pdfPath: "/certificates/VIGI Certificates_A4 size_VCSA_Alvin Ghaza (1).pdf",
    },
    {
      id: "cert-mobile-programming-training",
      title: "Mobile Programming Training Certificate",
      issuer: "Komdigi / Digitalent",
      issuerLogo: "komdigi",
      category: "programming",
      issueDate: "July 16, 2025",
      pdfPath: "/certificates/Sertifikat Pelatihan Mobile.pdf",
    },
    {
      id: "cert-arabic-language",
      title: "Arabic Language Certificate",
      issuer: "Politeknik Negeri Padang",
      issuerLogo: "pnp",
      category: "language",
      pdfPath: "/certificates/Sertifikat bahasa arab.pdf",
    },
    {
      id: "cert-mandarin-language",
      title: "Mandarin Language Certificate",
      issuer: "Politeknik Negeri Padang",
      issuerLogo: "pnp",
      category: "language",
      pdfPath: "/certificates/Sertifikat bahasa Mandarin.pdf",
    },
    {
      id: "cert-tahfiz-tahsin-ulul-albab",
      title: "Tahfiz and Tahsin Program Certificate",
      issuer: "Rumah Tahfizh Qur'an Ulul Al-Bab, Paninggahan",
      issuerLogo: "tahfiz",
      category: "achievements",
      issueDate: "February 6, 2023",
      pdfPath: "/certificates/Sertifikat Rumah Tahfidz.pdf",
    },
    {
      id: "cert-mtq-tahfiz-5-juz-second-place",
      title: "Second Place — Tahfiz 5 Juz Non-Tilawah",
      issuer: "MTQ Nasional XL Tingkat Kecamatan Junjung Sirih",
      issuerLogo: "tahfiz",
      category: "achievements",
      eventDate: "July 27–28, 2024",
      pdfPath:
        "/certificates/Sertifikat Tahfiz 5 juz non tilawah MTQ nasional XL Tingkat Kec.junjung sirih.pdf",
    },
    {
      id: "cert-wisuda-1000-tahfidz",
      title: "Wisuda 1000 Tahfidz",
      issuer: "Bupati Solok",
      issuerLogo: "tahfiz",
      category: "achievements",
      issueDate: "September 3, 2019",
      pdfPath: "/certificates/Sertifikat Wisuda 1000 Tahfizd.pdf",
    },
    {
      id: "cert-wisuda-tahfiz-pondok-5-juz",
      title: "Wisuda Tahfiz Pondok — 5 Juz",
      issuer: "Madrasah Tarbiyah Islamiyah Paninggahan",
      issuerLogo: "wisudaTahfizPondok",
      category: "achievements",
      issueDate: "June 14, 2022",
      pdfPath: "/certificates/Sertifikat wisuda pondok 5juz.pdf",
    },
    {
      id: "cert-wisuda-tahfiz-quran-5-juz",
      title: "Wisuda Tahfiz Qur'an — 5 Juz",
      issuer: "Rumah Tahfizh Qur'an Ulul Al-Bab",
      issuerLogo: "tahfiz",
      category: "achievements",
      issueDate: "August 4, 2022",
      pdfPath: "/certificates/Sertifikat Wisuda Tahfiz Quran 5 juz.pdf",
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

  personalGoals: [
    { id: "goal-01", title: "Menyelesaikan laporan magang", category: "academicCareer", completed: false },
    { id: "goal-02", title: "Membuat dan menyelesaikan Tugas Akhir (TA)", category: "academicCareer", completed: false },
    { id: "goal-03", title: "Menyelesaikan studi dan wisuda tepat waktu", category: "academicCareer", completed: false },
    { id: "goal-04", title: "Mendapatkan pekerjaan di bidang DevOps", category: "academicCareer", completed: false },
    { id: "goal-05", title: "Membangun karier profesional sebagai DevOps Engineer", category: "academicCareer", completed: false },
    { id: "goal-06", title: "Menyelesaikan course dan lab di Google Skills", category: "learningDevelopment", completed: false },
    { id: "goal-07", title: "Mempelajari Kubernetes", category: "learningDevelopment", completed: false },
    { id: "goal-08", title: "Mempelajari teknologi dan materi yang berkaitan dengan DevOps", category: "learningDevelopment", completed: false },
    { id: "goal-09", title: "Membuat proyek end-to-end", category: "learningDevelopment", completed: false },
    { id: "goal-10", title: "Mencari sertifikasi yang relevan dan mengikuti ujiannya", category: "learningDevelopment", completed: false },
  ],
};

const logLearning: LogLearningItem[] = [
  { name: "Docker", category: "containers", documentationUrl: "https://docs.docker.com/", logo: siDocker },
  { name: "Linux", category: "containers", documentationUrl: "https://docs.kernel.org/", logo: siLinux },
  { name: "Git", category: "versionControl", documentationUrl: "https://git-scm.com/doc", logo: siGit },
  { name: "GitHub", category: "versionControl", documentationUrl: "https://docs.github.com/", logo: siGithub },
  {
    name: "GitHub Actions",
    category: "cicd",
    documentationUrl: "https://docs.github.com/en/actions",
    logo: siGithubactions,
  },
  { name: "Ansible", category: "automation", documentationUrl: "https://docs.ansible.com/", logo: siAnsible },
  {
    name: "Grafana",
    category: "monitoring",
    documentationUrl: "https://grafana.com/docs/grafana/latest/",
    logo: siGrafana,
  },
  {
    name: "Prometheus",
    category: "monitoring",
    documentationUrl: "https://prometheus.io/docs/",
    logo: siPrometheus,
  },
  {
    name: "Grafana Alloy",
    category: "monitoring",
    documentationUrl: "https://grafana.com/docs/alloy/latest/",
    logo: siGrafana,
  },
  {
    name: "VictoriaMetrics",
    category: "monitoring",
    documentationUrl: "https://docs.victoriametrics.com/",
    logo: siVictoriametrics,
  },
  {
    name: "Traefik",
    category: "webServers",
    documentationUrl: "https://doc.traefik.io/traefik/",
    logo: siTraefikproxy,
  },
  { name: "Caddy", category: "webServers", documentationUrl: "https://caddyserver.com/docs/", logo: siCaddy },
  { name: "Nginx", category: "webServers", documentationUrl: "https://nginx.org/en/docs/", logo: siNginx },
  { name: "YAML", category: "programming", documentationUrl: "https://yaml.org/spec/1.2.2/", logo: siYaml },
  { name: "Python", category: "programming", documentationUrl: "https://docs.python.org/3/", logo: siPython },
];

export const availableLogContent = {
  certificates: portfolioData.certificates,
  projects: portfolioData.projects,
  learning: logLearning,
};
