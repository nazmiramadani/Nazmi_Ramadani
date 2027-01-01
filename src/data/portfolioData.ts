export interface NavItem {
  id: 'home' | 'about' | 'portfolio' | 'contact'
  label: string
  href: string
}

export interface EducationItem {
  id: string
  institution: string
  degree: string
  period: string
  description: string
  /** Ganti dengan path logo lokal nanti, misal: "/images/logo-unmul.png" */
  logo?: string
  logoLabel: string
}

export interface OrganizationItem {
  id: string
  name: string
  role: string
  period: string
  description: string
  /** Ganti dengan path logo lokal nanti, misal: "/images/logo-org.png" */
  logo?: string
  logoLabel: string
}

export interface ProjectItem {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  techStack: string[]
  demoUrl: string
  repoUrl: string
  year: string
  role: string
  /** Ganti dengan path gambar lokal nanti, misal: "/images/projects/project-1.jpg" */
  image?: string
}

export interface CertificateItem {
  id: string
  label: string
  issuer: string
  year: string
  /** Ganti dengan path gambar sertifikat lokal nanti, misal: "/images/certificates/cert-1.jpg" */
  image?: string
}

export interface AwardItem {
  id: string
  label: string
  organizer: string
  year: string
  /** Ganti dengan path gambar penghargaan lokal nanti, misal: "/images/awards/award-1.jpg" */
  image?: string
}

export interface SocialLinkItem {
  id: 'instagram' | 'tiktok' | 'github'
  platform: string
  handle: string
  url: string
}

export interface CommentItem {
  id: string
  name: string
  message: string
  createdAt: string
  likes: number
  likedByMe?: boolean
}

export const SITE_CONFIG = {
  brandName: 'Nazmi Ramadani',
  fullName: 'Nazmi Ramadani',
  greeting: "Hi, I'm Nazmi Ramadani",
  roleSubtitle: 'Lorem ipsum dolor sit amet consectetur adipiscing',
  heroHeadline: 'WELCOME TO MY PORTFOLIO',
  heroTransitionLabel: 'PORTFOLIO',
  aboutParagraphs: [
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
  ],
  location: 'Indonesia',
  /** Foto latar belakang di bagian Home / Hero */
  heroBackground: '/images/hero-bg.jpg',
  /** Foto profil Nazmi Ramadani */
  profilePhoto: '/images/foto-saya.jpg',
  /** Ganti dengan path foto untuk bagian Contact nanti, misal: "/images/contact-photo.jpg" */
  contactPhoto: '',
  copyrightText: '© 2027 Nazmi Ramadani. All rights reserved.',
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'edu-1',
    institution: 'Universitas Mulawarman',
    degree: 'Mahasiswa',
    period: '2025 – Now',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    logo: '/images/logo-unmul.jpg',
    logoLabel: 'Logo Univ',
  },
  {
    id: 'edu-2',
    institution: 'SMAN 1 Barabai',
    degree: 'Siswa',
    period: '2022 – 2025',
    description:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    logo: '/images/logo-sma.jpg',
    logoLabel: 'Logo Sekolah',
  },
]

export const ORGANIZATION_LIST: OrganizationItem[] = [
  {
    id: 'org-1',
    name: 'INFORSA',
    role: 'Staff Department Human Resources Development (HRD)',
    period: '2026',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse.',
    logo: '/images/logo-inforsa.jpg',
    logoLabel: 'Logo Organisasi',
  },
  {
    id: 'org-2',
    name: 'UKM Bulutangkis Unmul',
    role: 'Ketua UKM',
    period: '2027 – Now',
    description:
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Excepteur sint occaecat cupidatat non proident.',
    logo: '/images/logo-ukm-bulutangkis.png',
    logoLabel: 'Logo Organisasi',
  },
]

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'Lorem Ipsum Project One',
    shortDescription:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.',
    fullDescription:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    techStack: ['Lorem', 'Ipsum', 'Dolor', 'Sit Amet'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2026',
    role: 'Lorem Ipsum',
    image: '',
  },
  {
    id: 'proj-2',
    title: 'Lorem Ipsum Project Two',
    shortDescription:
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
    fullDescription:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    techStack: ['Lorem', 'Ipsum', 'Consectetur'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2026',
    role: 'Lorem Ipsum',
    image: '',
  },
  {
    id: 'proj-3',
    title: 'Lorem Ipsum Project Three',
    shortDescription:
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.',
    fullDescription:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.',
    techStack: ['Lorem', 'Ipsum', 'Adipiscing', 'Elit'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2025',
    role: 'Lorem Ipsum',
    image: '',
  },
  {
    id: 'proj-4',
    title: 'Lorem Ipsum Project Four',
    shortDescription:
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.',
    fullDescription:
      'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    techStack: ['Lorem', 'Ipsum', 'Tempor'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2025',
    role: 'Lorem Ipsum',
    image: '',
  },
  {
    id: 'proj-5',
    title: 'Lorem Ipsum Project Five',
    shortDescription:
      'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    fullDescription:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
    techStack: ['Lorem', 'Ipsum', 'Magna', 'Aliqua'],
    demoUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    year: '2024',
    role: 'Lorem Ipsum',
    image: '',
  },
]

export const CERTIFICATES_LIST: CertificateItem[] = [
  { id: 'cert-1', label: 'Lorem Ipsum Certificate 1', issuer: 'Lorem Ipsum', year: '2026', image: '' },
  { id: 'cert-2', label: 'Lorem Ipsum Certificate 2', issuer: 'Lorem Ipsum', year: '2025', image: '' },
  { id: 'cert-3', label: 'Lorem Ipsum Certificate 3', issuer: 'Lorem Ipsum', year: '2025', image: '' },
  { id: 'cert-4', label: 'Lorem Ipsum Certificate 4', issuer: 'Lorem Ipsum', year: '2024', image: '' },
  { id: 'cert-5', label: 'Lorem Ipsum Certificate 5', issuer: 'Lorem Ipsum', year: '2024', image: '' },
]

export const AWARDS_LIST: AwardItem[] = [
  { id: 'award-1', label: 'Lorem Ipsum Award 1', organizer: 'Lorem Ipsum', year: '2026', image: '' },
  { id: 'award-2', label: 'Lorem Ipsum Award 2', organizer: 'Lorem Ipsum', year: '2025', image: '' },
  { id: 'award-3', label: 'Lorem Ipsum Award 3', organizer: 'Lorem Ipsum', year: '2025', image: '' },
  { id: 'award-4', label: 'Lorem Ipsum Award 4', organizer: 'Lorem Ipsum', year: '2024', image: '' },
]

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    platform: 'Instagram',
    handle: '@nramadani__',
    url: 'https://www.instagram.com/nramadani__',
  },
  {
    id: 'tiktok',
    platform: 'TikTok',
    handle: '@rmadni._',
    url: 'https://www.tiktok.com/@rmadni._',
  },
  {
    id: 'github',
    platform: 'GitHub',
    handle: 'github.com/nazmiramadani',
    url: 'https://github.com/nazmiramadani',
  },
]

export const INITIAL_COMMENTS: CommentItem[] = [
  {
    id: 'cmt-1',
    name: 'Lorem Ipsum',
    message: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 3,
    likedByMe: false,
  },
  {
    id: 'cmt-2',
    name: 'Dolor Sit Amet',
    message: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 1,
    likedByMe: false,
  },
  {
    id: 'cmt-3',
    name: 'Consectetur Elit',
    message: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
    createdAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000).toISOString(),
    likes: 2,
    likedByMe: false,
  },
]
