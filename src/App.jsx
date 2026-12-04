import React, { useState, useEffect, useRef } from 'react';
import {
  Menu,
  Calendar,
  MapPin,
  Sparkles,
  Download,
  ExternalLink,
  Mail,
  Phone,
  Linkedin,
  Wifi,
  Server,
  Shield,
  Terminal,
  Award,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Lock,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  Save,
  RotateCcw,
  Eye,
  Printer,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Camera,
  Palette,
  Upload,
  Check,
  X,
  ArrowUpRight,
  Radio,
  Cpu,
  Layers,
  Globe,
  Heart,
  FileText,
  UserCheck,
  ArrowLeft,
  ArrowRight,
  Home,
  LayoutGrid,
  List,
  GripVertical,
  Volume2,
  VolumeX,
  Copy,
  Power
} from 'lucide-react';
import { WeddingApp } from './components/WeddingApp';
import { WeddingAdminCMS } from './components/WeddingAdminCMS';
import { PortalWelcomePage } from './components/PortalWelcomePage';
import { PortalAdminCMS } from './components/PortalAdminCMS';
import { DateInvitePage } from './components/DateInvitePage';
import { DateAdminCMS } from './components/DateAdminCMS';
import { INITIAL_WEDDING_DATA } from './data/weddingInitialData';
import { INITIAL_PORTAL_DATA, DEFAULT_SITE_SETTINGS } from './data/portalInitialData';
import { INITIAL_DATE_DATA } from './data/dateInitialData';

// ============================================================================
// 1. CURATED WARM PASTEL COLOR SCHEMES
// ============================================================================
const PASTEL_THEMES = {
  matcha: {
    id: 'matcha',
    name: 'Matcha & Sage',
    subtitle: 'Warm Cream & Pastel Sage',
    swatches: ['#FDFBF7', '#E8F0EA', '#689575', '#E07A5F'],
    pageBg: 'bg-[#FDFBF7]',
    sectionAltBg: 'bg-[#F3EFE6]',
    accentSectionBg: 'bg-[#689575]',
    cardBg: 'bg-[#FFFEFA]',
    cardBorder: 'border-[#D8D2C5]',
    accentStroke: '#52796F',
    highlightBg: 'bg-[#2F3E35] text-[#F9F6F0]',
    highlightSoft: 'bg-[#E3EFE7] text-[#2F4F3E] border border-[#B8D4C2]',
    primaryBtn: 'bg-[#52796F] hover:bg-[#3F6158] text-white',
    secondaryBtn: 'bg-[#F2ECE1] hover:bg-[#E6DEC8] text-stone-800 border-2 border-stone-700',
    accentText: 'text-[#486E62]',
    badgeBg: 'bg-[#E6F0EA] text-[#3B5E52] border-[#C2D9CC]',
    featuredBg: 'bg-[#E9F2EC] border-2 border-stone-800',
    featuredTag: 'bg-[#52796F] text-white',
    waveColor: '#F3EFE6',
    blob1: 'bg-[#D2E5D8]',
    blob2: 'bg-[#F7E3CE]',
    noteHeader: 'bg-[#364940]',
    noteBody: 'bg-[#26352E]'
  },
  rose: {
    id: 'rose',
    name: 'Dusty Rose',
    subtitle: 'Soft Blush & Warm Cream',
    swatches: ['#FFFDFB', '#FCEEF0', '#C97A8B', '#6D597A'],
    pageBg: 'bg-[#FFFDFB]',
    sectionAltBg: 'bg-[#F8F1EC]',
    accentSectionBg: 'bg-[#B56576]',
    cardBg: 'bg-[#FFFFFF]',
    cardBorder: 'border-[#E8D8D8]',
    accentStroke: '#B56576',
    highlightBg: 'bg-[#4A2E35] text-[#FFF9FA]',
    highlightSoft: 'bg-[#FCEEF0] text-[#8E4656] border border-[#F0D0D6]',
    primaryBtn: 'bg-[#B56576] hover:bg-[#9E5263] text-white',
    secondaryBtn: 'bg-[#F8EFEA] hover:bg-[#EFE2DA] text-stone-800 border-2 border-stone-700',
    accentText: 'text-[#A85567]',
    badgeBg: 'bg-[#FCEEF0] text-[#8E4656] border-[#EBCFD4]',
    featuredBg: 'bg-[#FDF0F2] border-2 border-stone-800',
    featuredTag: 'bg-[#B56576] text-white',
    waveColor: '#F8F1EC',
    blob1: 'bg-[#FADCE1]',
    blob2: 'bg-[#F7E8D0]',
    noteHeader: 'bg-[#4A353B]',
    noteBody: 'bg-[#332428]'
  },
  sky: {
    id: 'sky',
    name: 'Cloud & Periwinkle',
    subtitle: 'Pastel Sky Blue & Warm Paper',
    swatches: ['#F9FBFD', '#E6F0FA', '#5B8FB9', '#F4A261'],
    pageBg: 'bg-[#FBFaf7]',
    sectionAltBg: 'bg-[#EEF3F8]',
    accentSectionBg: 'bg-[#5B8FB9]',
    cardBg: 'bg-[#FFFFFF]',
    cardBorder: 'border-[#D4E0EC]',
    accentStroke: '#4A7DA5',
    highlightBg: 'bg-[#263A4D] text-[#F5FAFF]',
    highlightSoft: 'bg-[#E6F0FA] text-[#345B7A] border border-[#BDD6ED]',
    primaryBtn: 'bg-[#4A7DA5] hover:bg-[#3A668A] text-white',
    secondaryBtn: 'bg-[#EEF3F8] hover:bg-[#DCE7F2] text-stone-800 border-2 border-stone-700',
    accentText: 'text-[#417298]',
    badgeBg: 'bg-[#E6F0FA] text-[#355C7D] border-[#C4DBF0]',
    featuredBg: 'bg-[#EBF3FA] border-2 border-stone-800',
    featuredTag: 'bg-[#4A7DA5] text-white',
    waveColor: '#EEF3F8',
    blob1: 'bg-[#D6E8F7]',
    blob2: 'bg-[#FDE8D7]',
    noteHeader: 'bg-[#2F4152]',
    noteBody: 'bg-[#212E3B]'
  },
  lavender: {
    id: 'lavender',
    name: 'Lilac & Butter',
    subtitle: 'Pastel Lavender & Oat Milk',
    swatches: ['#FDFBF9', '#F2ECF7', '#8E77A6', '#E5989B'],
    pageBg: 'bg-[#FDFBF9]',
    sectionAltBg: 'bg-[#F3EFF6]',
    accentSectionBg: 'bg-[#7F6799]',
    cardBg: 'bg-[#FFFFFF]',
    cardBorder: 'border-[#DFD6E8]',
    accentStroke: '#77628C',
    highlightBg: 'bg-[#362B42] text-[#FAF7FC]',
    highlightSoft: 'bg-[#F2ECF7] text-[#5B4670] border border-[#D8C9E6]',
    primaryBtn: 'bg-[#77628C] hover:bg-[#614E75] text-white',
    secondaryBtn: 'bg-[#F4F0F7] hover:bg-[#E7DFF0] text-stone-800 border-2 border-stone-700',
    accentText: 'text-[#6D5684]',
    badgeBg: 'bg-[#F2ECF7] text-[#5B4670] border-[#DBCDE8]',
    featuredBg: 'bg-[#F4EFF9] border-2 border-stone-800',
    featuredTag: 'bg-[#77628C] text-white',
    waveColor: '#F3EFF6',
    blob1: 'bg-[#E6DBF2]',
    blob2: 'bg-[#F9E6D8]',
    noteHeader: 'bg-[#3E334A]',
    noteBody: 'bg-[#2B2334]'
  },
  peach: {
    id: 'peach',
    name: 'Apricot & Espresso',
    subtitle: 'Warm Terracotta & Cream',
    swatches: ['#FDF9F6', '#FBECE6', '#D68C72', '#52796F'],
    pageBg: 'bg-[#FDF9F6]',
    sectionAltBg: 'bg-[#F6EDE8]',
    accentSectionBg: 'bg-[#C87D64]',
    cardBg: 'bg-[#FFFFFF]',
    cardBorder: 'border-[#E8D7CE]',
    accentStroke: '#C87D64',
    highlightBg: 'bg-[#422E27] text-[#FFF8F5]',
    highlightSoft: 'bg-[#FBECE6] text-[#8C4D38] border border-[#EBCBC0]',
    primaryBtn: 'bg-[#C87D64] hover:bg-[#B06950] text-white',
    secondaryBtn: 'bg-[#F6EDE8] hover:bg-[#EBDDD5] text-stone-800 border-2 border-stone-700',
    accentText: 'text-[#B56A50]',
    badgeBg: 'bg-[#FBECE6] text-[#8C4D38] border-[#EBCBC0]',
    featuredBg: 'bg-[#FCF0EB] border-2 border-stone-800',
    featuredTag: 'bg-[#C87D64] text-white',
    waveColor: '#F6EDE8',
    blob1: 'bg-[#F9DFD4]',
    blob2: 'bg-[#E2EFE7]',
    noteHeader: 'bg-[#473630]',
    noteBody: 'bg-[#332622]'
  }
};


// ============================================================================
// 1B. CATTLEYA DOODLE LOADING SCREEN (AESTHETIC PASTEL PINK ORCHID ART)
// ============================================================================
function CattleyaLoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 bg-[#FDFBF7] flex flex-col items-center justify-center p-4 select-none animate-in fade-in duration-300">
      <div className="relative flex flex-col items-center text-center">
        {/* Soft pastel ambient glow */}
        <div className="absolute w-56 h-56 rounded-full bg-rose-200/40 blur-3xl animate-pulse pointer-events-none" />

        {/* Hand-drawn Cattleya Orchid Blossom Doodle */}
        <div className="relative animate-float-slow transition-transform hover:scale-105 duration-300">
          <svg viewBox="0 0 200 200" className="w-32 h-32 sm:w-36 sm:h-36 mx-auto drop-shadow-sm" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Top Dorsal Sepal */}
            <path d="M100 80 C94 54, 88 28, 100 18 C112 28, 106 54, 100 80 Z" fill="#FDEEF0" stroke="#C97A8B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            
            {/* Bottom Left Lateral Sepal */}
            <path d="M92 95 C74 110, 48 135, 46 152 C58 150, 78 130, 92 105 Z" fill="#FDEEF0" stroke="#C97A8B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            
            {/* Bottom Right Lateral Sepal */}
            <path d="M108 95 C126 110, 152 135, 154 152 C142 150, 122 130, 108 105 Z" fill="#FDEEF0" stroke="#C97A8B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            
            {/* Left Big Wavy Cattleya Petal */}
            <path d="M90 85 C65 68, 28 65, 20 80 C14 95, 38 108, 85 95 C75 88, 82 82, 90 85 Z" fill="#FCE7EB" stroke="#B56576" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            
            {/* Right Big Wavy Cattleya Petal */}
            <path d="M110 85 C135 68, 172 65, 180 80 C186 95, 162 108, 115 95 C125 88, 118 82, 110 85 Z" fill="#FCE7EB" stroke="#B56576" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            
            {/* Cattleya Ruffled Lip (Labellum) */}
            <path d="M88 92 C82 105, 74 125, 82 142 C88 155, 112 155, 118 142 C126 125, 118 105, 112 92 C108 88, 92 88, 88 92 Z" fill="#F7D2DA" stroke="#A85567" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            
            {/* Wavy Lip Frills */}
            <path d="M80 138 C85 148, 95 156, 100 157 C105 156, 115 148, 120 138" stroke="#A85567" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            
            {/* Golden Inner Throat / Column */}
            <ellipse cx="100" cy="112" rx="9" ry="14" fill="#FDF3D0" stroke="#E5A962" strokeWidth="2" strokeLinecap="round" />
            <path d="M98 102 C99 108, 101 108, 102 102" stroke="#C97A8B" strokeWidth="2" strokeLinecap="round" fill="none" />
            
            {/* Delicate Hand-drawn Vein Doodles */}
            <path d="M100 32 Q100 52 100 72" stroke="#E8B8C2" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 4" />
            <path d="M38 82 Q65 83 80 87" stroke="#E8B8C2" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 4" />
            <path d="M162 82 Q135 83 120 87" stroke="#E8B8C2" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 4" />
            
            {/* Cute Doodle Sparkles */}
            <path d="M42 42 L45 32 L48 42 L58 45 L48 48 L45 58 L42 48 L32 45 Z" fill="#E5989B" />
            <path d="M155 45 L157 37 L159 45 L167 47 L159 49 L157 57 L155 49 L147 47 Z" fill="#F4A261" opacity="0.85" />
            <circle cx="34" cy="115" r="2.5" fill="#D97F8C" opacity="0.75" />
            <circle cx="168" cy="120" r="2.5" fill="#D97F8C" opacity="0.75" />
            <circle cx="100" cy="175" r="2" fill="#E5989B" opacity="0.8" />
          </svg>
        </div>

        {/* Cattleya Aesthetic Label & Dots */}
        <div className="mt-4 space-y-1.5">
          <h2 className="font-doodle text-3xl sm:text-4xl font-black text-stone-900 tracking-wide">
            Cattleya
          </h2>
          <div className="flex items-center justify-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-400 animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-bounce" style={{ animationDelay: '150ms' }} />
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <p className="font-mono-code text-[11px] text-stone-500 uppercase tracking-widest pt-1">
            Ado • Network & Wireless Lab
          </p>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. INITIAL DATA FOR MARDONIUS RIEL LUHULIMA
// ============================================================================
const INITIAL_RIEL_DATA = {
  themeId: 'matcha',
  sectionOrder: ['featured', 'works', 'partof', 'matrix'],
  sectionTitles: {
    profile: 'Hero & Profile',
    theme: 'Pastel Themes',
    featured: 'Featured Role (BPJAMSOSTEK)',
    works: 'Work Experiences',
    partof: 'Education & Certs',
    matrix: 'Tech & Skill Matrix'
  },
  experienceLayout: 'grid',
  sectionLayouts: {
    works: 'grid',
    partof: 'grid',
    matrix: 'grid'
  },
  customSections: [],
  profile: {
    showHeroPhoto: true,
    showPhotoOverlay: false,
    showPhotoBadges: true,
    photoTapeLabel: 'ADO / RIEL',
    photoBadge1: 'Cisco 3504 & AP1832i',
    photoBadge2: 'Aruba WLC & AP-315',
    tabTitle: 'Mardonius Riel',
    name: 'Mardonius Riel Luhulima',
    shortName: 'Mardonius Riel',
    role: 'Onsite Network & Wireless Engineer',
    company: 'PT Sisindokom Lintasbuana (On-Site: BPJAMSOSTEK)',
    subline: 'Network & Wireless Operations Engineer @ BPJAMSOSTEK',
    passionTag: '@EnterpriseWireless',
    passionLead: 'I am passionate about',
    passionSub: 'Designing and managing resilient high-density wireless networks, enterprise routing & switching, and maintaining 99.9% uptime in critical production environments.',
    statusLabel: 'Active Deployment',
    statusBadge: 'Onsite @ BPJAMSOSTEK — PT Sisindokom Lintasbuana',
    cvPdfUrl: '/uploads/Mardonius_Riel_Resume_Network.pdf',
    cvFileName: 'Mardonius_Riel_luhulima-resume_Network.pdf',
    statusPopupTitle: 'Active Onsite Operations',
    statusPopupApp: 'BPJAMSOSTEK Wireless Infrastructure',
    statusPopupLine1: 'Handling Cisco WLC 3504 & AP1832i',
    statusPopupLine2: 'Managing Aruba Controller & AP-315',
    city: 'Jakarta, Indonesia',
    phone: '+6282223402584',
    email: 'riel.mardonius@gmail.com',
    linkedin: 'https://linkedin.com/in/mardonius-riel-1952981a2',
    avatarUrl: '/uploads/riel-avatar.jpg',
    noteFile: 'riel-onsite.log',
    noteHeading: 'Currently busy doing:',
    noteSubheading: '(onsite wireless & network ops) - 100%',
    noteItems: [
      'Onsite Engineer @ BPJAMSOSTEK (via Sisindokom)',
      'Handling Cisco WLC 3504 & Aironet AP1832i',
      'Managing Aruba Wireless Controller & AP-315',
      'Multi-vendor Routing, Switching & Security'
    ],
    footerQuote: 'Belajar merancang jaringan yang stabil, aman, dan nyaman dipakai semua orang — satu Access Point pada satu waktu.'
  },
  featured: {
    tagDate: 'Present • Onsite Operations',
    title: 'BPJAMSOSTEK Enterprise Wireless & Network Operations',
    subtitle: 'PT Sisindokom Lintasbuana • Powered by Cisco WLC 3504 & Aruba Mobility',
    summary: 'Serving as Onsite Engineer at BPJAMSOSTEK under PT Sisindokom Lintasbuana. Directly responsible for managing, optimizing, and troubleshooting high-density enterprise wireless networks across Cisco Wireless Controller (WLC) 3504 with Cisco Aironet AP1832i access points, alongside Aruba Wireless Controllers and Aruba AP-315 deployments.',
    tags: [
      'Cisco WLC 3504',
      'Cisco AP 1832i',
      'Aruba Wireless Controller',
      'Aruba AP-315',
      'Enterprise Roaming',
      'VLAN & 802.1X',
      'BPJAMSOSTEK Onsite'
    ],
    metrics: [
      { label: 'Cisco WLC & AP', value: '3504 + AP1832i' },
      { label: 'Aruba Mobility', value: 'WLC + AP-315' },
      { label: 'Certifications', value: 'CCNA • MTCNA • MTCWE' }
    ]
  },
  works: [
    {
      id: 'work-sisindokom',
      company: 'PT Sisindokom Lintasbuana — On-Site: BPJAMSOSTEK',
      role: 'Onsite Network & Wireless Engineer',
      location: 'Jakarta, Indonesia',
      period: 'Present',
      category: 'Enterprise & Onsite',
      highlight: true,
      description: 'Onsite Engineer at BPJAMSOSTEK responsible for day-to-day enterprise wireless infrastructure operations, RF optimization, client roaming stability, and L2/L3 network troubleshooting. Directly handling Cisco WLC 3504 and Cisco AP1832i access points as well as Aruba Wireless Controllers and Aruba AP-315.',
      tags: ['Cisco WLC 3504', 'Cisco AP1832i', 'Aruba Controller', 'Aruba AP-315', 'Enterprise WLAN', 'Troubleshooting']
    },
    {
      id: 'work-compnet',
      company: 'Nusantara Compnet Integrator',
      role: '1st Level Network Engineer',
      location: 'Jakarta, Indonesia',
      period: 'Apr 2024 – 2025',
      category: 'Enterprise & Onsite',
      highlight: true,
      description: 'First Level Network Engineer at Compnet, providing technical support and resolving customer network issues. Focused on wireless network troubleshooting across multiple vendors including Cisco, Aruba, Ubiquiti (UBNT), and MikroTik. Experienced in handling routing & switching as well as network security and firewall systems such as Cisco ISE, Fortinet, and Cisco Wireless LAN Controllers (WLC 5500 and 9800 series).',
      tags: ['Cisco WLC 5500/9800', 'Cisco ISE', 'Fortinet', 'Aruba', 'Ubiquiti', 'MikroTik']
    },
    {
      id: 'work-robopark',
      company: 'Robopark x Duta Wacana Christian University',
      role: 'Network Engineer',
      location: 'Yogyakarta, Indonesia',
      period: 'Nov 2023',
      category: 'Academic & IoT',
      highlight: false,
      description: 'Implementation included configuring and installing four access points strategically positioned to provide seamless, low-latency wireless connectivity for IoT devices and robots within the exhibition and arena room.',
      tags: ['Wireless AP Deployment', 'IoT Connectivity', 'Robotics Network', 'RF Positioning']
    },
    {
      id: 'work-ukdw-ptmp',
      company: 'Duta Wacana Christian University (4-Building PtMP)',
      role: 'Network Engineer',
      location: 'Yogyakarta, Indonesia',
      period: 'Jan 2023 – Mar 2023',
      category: 'Campus & ISP',
      highlight: true,
      description: 'Created Point-to-Multipoint (PtMP) wireless topology across 4 buildings in UKDW using Wireless technology, authored Requirement and Specification Documents (Proposal), and conducted Roleplay & Client Meeting simulations. Notable Services: DHCPv4-Server, DHCPv6-Server, IPv6, OSPF, Load Balancer, Port Forwarding, EoIP, Failover, PPTP, L2TP.',
      tags: ['PtMP Wireless', 'OSPF', 'IPv6 & DHCPv6', 'Load Balancer', 'EoIP / PPTP / L2TP', 'Failover']
    },
    {
      id: 'work-bpkad',
      company: 'Badan Pengelolaan Keuangan dan Aset Daerah (BPKAD)',
      role: 'Network Engineer',
      location: 'Papua, Indonesia',
      period: 'Oct 2021 – Dec 2023',
      category: 'Government & WAN',
      highlight: true,
      description: 'In 2021, established Point-to-Point wireless connections between various buildings using MikroTik devices. In 2022, installed an office internet network at BPKAD incorporating routers, access points, CCTV systems, Radius Server, and IPv6. In 2023, implemented Load Balancing across three ISPs using MikroTik devices with the PCC (Per Connection Classifier) method.',
      tags: ['MikroTik PtP', '3-ISP PCC Load Balancing', 'RADIUS Server', 'IPv6', 'CCTV & AP']
    },
    {
      id: 'work-ukdw-lecturer',
      company: 'Duta Wacana Christian University',
      role: 'Assistant Lecturer',
      location: 'Yogyakarta, Indonesia',
      period: 'Feb 2021 – Dec 2023',
      category: 'Academic & IoT',
      highlight: false,
      description: 'Taught several undergraduate practicum courses including Computer Networking, LAN Infrastructure, Wireless Networking, and Network Automation.',
      tags: ['Computer Networking', 'LAN Infrastructure', 'Wireless Networking', 'Network Automation']
    },
    {
      id: 'work-dwtc',
      company: 'Duta Wacana Training Center',
      role: 'Network Engineer & Lab Administrator',
      location: 'Yogyakarta, Indonesia',
      period: 'Jan 2019 – Nov 2023',
      category: 'Academic & IoT',
      highlight: false,
      description: 'Over the span of more than four years, effectively managed the maintenance of 9 computer labs, each equipped with over 400 units of PCs. Responsibilities included software installation, PC assembly, CCTV installation, and bandwidth management.',
      tags: ['9 Labs (400+ PCs)', 'Bandwidth Management', 'CCTV Installation', 'Lab Infrastructure']
    },
    {
      id: 'work-rsud',
      company: 'Rumah Sakit Umum Daerah (RSUD) Pulang Pisau',
      role: 'Network Engineer',
      location: 'Kalimantan, Indonesia',
      period: 'Jul 2019 – Oct 2019',
      category: 'Government & WAN',
      highlight: false,
      description: 'Implemented a comprehensive hospital network setup involving deploying key elements such as a DHCP server for automatic IP allocation, access points for wireless access, and configuring DDNS for Indihome to manage dynamic public IP addresses.',
      tags: ['Hospital Network', 'DHCP Server', 'Wireless AP', 'DDNS Indihome']
    },
    {
      id: 'work-bina-niaga',
      company: 'Koperasi Bina Niaga',
      role: 'Network Engineer',
      location: 'Pati, Indonesia',
      period: 'Jan 2018',
      category: 'Government & WAN',
      highlight: false,
      description: 'Implemented Wireless Point-to-Point connectivity with the NV2 Protocol, along with setting up VPN Point-to-Point Tunneling Protocol (PPTP) using MikroTik devices, and establishing automated Failover mechanisms.',
      tags: ['MikroTik NV2 PtP', 'PPTP VPN', 'Automated Failover']
    }
  ],
  clients: [
    { name: 'BPJAMSOSTEK', role: 'Onsite Wireless & Network Ops', badge: 'Enterprise' },
    { name: 'PT Sisindokom Lintasbuana', role: 'IT & Network Integrator', badge: 'Current Employer' },
    { name: 'Nusantara Compnet Integrator', role: 'Multi-Vendor Network Support', badge: 'System Integrator' },
    { name: 'UKDW Yogyakarta', role: 'Campus PtMP & Teaching Lab', badge: 'University' },
    { name: 'BPKAD Papua', role: '3-ISP PCC & Inter-Building PtP', badge: 'Government' },
    { name: 'RSUD Pulang Pisau', role: 'Hospital LAN, WLAN & DDNS', badge: 'Healthcare' },
    { name: 'Cisco Enterprise', role: 'WLC 3504, 5500, 9800, AP1832i, ISE', badge: 'Vendor' },
    { name: 'Aruba Networks', role: 'Aruba WLC & AP-315 Mobility', badge: 'Vendor' },
    { name: 'MikroTik RouterOS', role: 'MTCNA & MTCWE • PCC, OSPF, NV2', badge: 'Vendor' },
    { name: 'Fortinet & Ubiquiti', role: 'FortiGate Security & UniFi WLAN', badge: 'Vendor' }
  ],
  partOf: [
    {
      id: 'edu-ukdw',
      name: 'Universitas Kristen Duta Wacana (UKDW)',
      subtitle: 'Yogyakarta, Indonesia',
      desc: 'Earned Bachelor of Computer Science (S.Kom.) with GPA 3.27 / 4.00. Active as Network Engineer at Duta Wacana Training Center (400+ PCs across 9 labs) and Assistant Lecturer for Computer Networking, LAN, Wireless, and Network Automation.',
      year: 'Aug 2018 – Apr 2024',
      full: true,
      positions: ['Bachelor of Computer Science (S.Kom.)', 'GPA 3.27 / 4.00', 'Assistant Lecturer']
    },
    {
      id: 'cert-ccna',
      name: 'CCNA — Cisco Certified Network Associate',
      subtitle: 'Cisco Systems Certification',
      desc: 'Validated expertise in enterprise IPv4/IPv6 routing & switching, wireless LAN controllers (WLC 3504, 5500, 9800), access points (AP1832i), network access security, and automation.',
      year: 'Certified',
      full: false,
      positions: ['CCNA Certified', 'Cisco Enterprise & Wireless']
    },
    {
      id: 'cert-mtcna',
      name: 'MTCNA — MikroTik Certified Network Associate',
      subtitle: 'MikroTik Certification',
      desc: 'Certified in RouterOS routing, firewall, QoS bandwidth management, PCC multi-ISP load balancing, RADIUS, DHCPv4/v6, and VPN tunneling (EoIP, PPTP, L2TP).',
      year: 'Certified',
      full: false,
      positions: ['MTCNA Certified', 'RouterOS Engineer']
    },
    {
      id: 'cert-mtcwe',
      name: 'MTCWE — MikroTik Certified Wireless Engineer',
      subtitle: 'MikroTik Wireless Specialist',
      desc: 'Specialized certification in Point-to-Point (PtP) and Point-to-Multipoint (PtMP) wireless bridging, NV2 TDMA protocol, RF spectrum planning, and wireless link optimization.',
      year: 'Certified',
      full: false,
      positions: ['MTCWE Certified', 'RF & PtP/PtMP Specialist']
    }
  ],
  about: {
    noteTitle: 'onsite-todo.txt',
    noteHeading: 'Daily Engineer Checklist:',
    noteSubheading: 'On-site at BPJAMSOSTEK:',
    todos: [
      { text: 'Check Cisco WLC 3504 & AP1832i health', done: true },
      { text: 'Monitor Aruba Controller & AP-315 RF load', done: true },
      { text: 'Optimize roaming & channel interference', done: true },
      { text: 'Blaming DNS without checking physical layer', strike: true, note: '/ never skip L1-L2!' },
      { text: 'Document topology & automate CLI checks', done: false }
    ],
    bioHeader: 'Enterprise Network & Wireless Engineer based in Jakarta, Indonesia.',
    bioParagraphs: [
      'I graduated with a Bachelor of Computer Science (S.Kom., GPA 3.27/4.00) from Universitas Kristen Duta Wacana (UKDW), Yogyakarta, where I spent over 4 years maintaining 9 campus computer labs and teaching networking courses.',
      'Currently, I work at PT Sisindokom Lintasbuana as an Onsite Engineer at BPJAMSOSTEK. My daily focus revolves around managing high-density enterprise wireless networks — specifically operating Cisco Wireless Controller (WLC) 3504 with Cisco Aironet AP1832i access points, as well as Aruba Wireless Controllers and Aruba AP-315.',
      'Previously at Nusantara Compnet Integrator, BPKAD Papua, and UKDW, I handled multi-vendor wireless & security ecosystems including Cisco WLC 5500/9800, Cisco ISE, Fortinet, Ubiquiti, and MikroTik 3-ISP PCC load balancing.'
    ],
    skillColumns: [
      {
        level: 'Enterprise Wireless',
        items: [
          'Cisco WLC 3504',
          'Cisco Aironet AP1832i',
          'Aruba Wireless Controller',
          'Aruba AP-315',
          'Cisco WLC 5500 & 9800',
          'Ubiquiti (UBNT) UniFi',
          'MikroTik NV2 PtP / PtMP'
        ]
      },
      {
        level: 'Routing & Switching',
        items: [
          'Cisco IOS / Catalyst',
          'MikroTik RouterOS',
          'OSPF Dynamic Routing',
          '3-ISP PCC Load Balancing',
          'VLAN, Trunking & LACP',
          'DHCPv4, DHCPv6 & IPv6',
          'Failover & DDNS'
        ]
      },
      {
        level: 'Security & Access',
        items: [
          'Cisco ISE (Identity Services)',
          'Fortinet FortiGate Firewall',
          'RADIUS Authentication',
          'PPTP, L2TP & EoIP Tunnels',
          '802.1X Enterprise Auth',
          'Port Forwarding & NAT'
        ]
      },
      {
        level: 'Systems & Languages',
        items: [
          'Linux Administration',
          'Network Automation',
          'PC Lab & CCTV Systems',
          'Requirement & Proposal Docs',
          'Indonesian (Native)',
          'English (Intermediate)'
        ]
      }
    ],
    footnotes: [
      '[1] Currently onsite at BPJAMSOSTEK (via PT Sisindokom Lintasbuana), ensuring seamless wireless roaming and high availability across Cisco WLC 3504 + AP1832i and Aruba Controller + AP-315 clusters.',
      '[2] Certified in CCNA (Cisco Certified Network Associate), MTCNA (MikroTik Certified Network Associate), and MTCWE (MikroTik Certified Wireless Engineer).'
    ]
  },
  prototypes: [
    {
      id: 'proto-cisco-3504',
      slug: 'cisco-3504-ap1832i',
      title: 'Cisco WLC 3504 & AP1832i High-Density RF Tuning',
      status: 'Production @ BPJAMSOSTEK',
      lang: 'AireOS / Cisco WLC',
      code: `# Cisco WLC 3504 — AP1832i High-Density Floor Config
config 802.11a disable network
config 802.11a channelwidth 40
config 802.11a txPower global auto
config 802.11a cleanair enable network
config wlan band-select allow enable 1
config wlan ccx aironetIeSupport enable 1

# Verify joined Cisco AP1832i radios & client distribution
show ap summary
show ap auto-rf 802.11a AP1832i-BPJSTK-FL12
show client summary wlan 1`,
      points: [
        'Configured 5GHz band-select and CleanAir spectrum intelligence on Cisco WLC 3504 for Cisco Aironet AP1832i access points.',
        'Optimized transmit power and 40MHz channel bonding to prevent co-channel interference in high-density office floors at BPJAMSOSTEK.',
        'Monitored AP join states, CAPWAP tunnel stability, and seamless fast-roaming across floors.'
      ],
      tags: ['Cisco WLC 3504', 'AP1832i', 'CleanAir', '5GHz Roaming', 'BPJAMSOSTEK']
    },
    {
      id: 'proto-aruba-315',
      slug: 'aruba-wlc-ap315',
      title: 'Aruba Wireless Controller & AP-315 ARM Profile',
      status: 'Production @ BPJAMSOSTEK',
      lang: 'ArubaOS CLI',
      code: `# Aruba Mobility Controller — AP-315 ARM & ClientMatch
rf arm-profile "BPJSTK-ARM-5G"
  assignment auto
  allowed-bands 5ghz
  min-tx-power 9
  max-tx-power 18
  client-match
  client-aware
!
ap-group "BPJSTK-OFFICE-AP315"
  virtual-ap "CORP-WIFI-VAP"
  dot11a-radio-profile "BPJSTK-5G-RADIO"
  dot11g-radio-profile "BPJSTK-2G-RADIO"

show ap active | include 315
show ap arm rf-summary ap-name AP315-LOBBY-01`,
      points: [
        'Managed Aruba Wireless Controller and Aruba AP-315 clusters with Adaptive Radio Management (ARM) and ClientMatch enabled.',
        'Balanced client load across dual-band 802.11ac Wave 2 radios on Aruba AP-315 to eliminate sticky clients.',
        'Performed real-time RF health diagnostics, noise floor checks, and VLAN enforcement.'
      ],
      tags: ['Aruba Controller', 'Aruba AP-315', 'ARM & ClientMatch', '802.11ac Wave 2']
    },
    {
      id: 'proto-mikrotik-pcc',
      slug: 'mikrotik-3isp-pcc',
      title: '3-ISP PCC Load Balancing & Failover Architecture',
      status: 'Deployed @ BPKAD Papua',
      lang: 'RouterOS v7',
      code: `# MikroTik 3-ISP Per Connection Classifier (PCC)
/ip firewall mangle
add chain=prerouting in-interface=BR-LAN dst-address-type=!local \
    per-connection-classifier=both-addresses-and-ports:3/0 \
    action=mark-connection new-connection-mark=ISP1_CONN passthrough=yes
add chain=prerouting in-interface=BR-LAN dst-address-type=!local \
    per-connection-classifier=both-addresses-and-ports:3/1 \
    action=mark-connection new-connection-mark=ISP2_CONN passthrough=yes
add chain=prerouting in-interface=BR-LAN dst-address-type=!local \
    per-connection-classifier=both-addresses-and-ports:3/2 \
    action=mark-connection new-connection-mark=ISP3_CONN passthrough=yes

/ip route
add dst-address=0.0.0.0/0 gateway=10.11.1.1 routing-table=to_ISP1 check-gateway=ping
add dst-address=0.0.0.0/0 gateway=10.12.1.1 routing-table=to_ISP2 check-gateway=ping
add dst-address=0.0.0.0/0 gateway=10.13.1.1 routing-table=to_ISP3 check-gateway=ping`,
      points: [
        'Engineered 3-ISP load balancing at BPKAD Papua using MikroTik PCC to aggregate bandwidth across three upstream providers.',
        'Combined with automated gateway ping health-checks for zero-downtime failover and RADIUS user authentication.',
        'Supported inter-building Point-to-Point links, CCTV traffic, and IPv6 deployment.'
      ],
      tags: ['MikroTik', 'PCC 3-ISP', 'Failover', 'BPKAD Papua', 'MTCNA / MTCWE']
    }
  ]
};

// ============================================================================
// 3. ART ACCENT COMPONENTS (CLEAN, WARM, ORGANIC)
// ============================================================================
const SparkleIcon = ({ className = 'w-6 h-6', color = 'currentColor' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      d="M20 3C20.8 12.5 26.5 18.2 37 20C26.5 21.8 20.8 27.5 20 37C19.2 27.5 13.5 21.8 3 20C13.5 18.2 19.2 12.5 20 3Z"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={color}
      fillOpacity="0.18"
    />
  </svg>
);

const SquiggleLine = ({ className = 'w-44 h-4', color = 'currentColor' }) => (
  <svg viewBox="0 0 220 20" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
    <path
      d="M4 12C22 3 38 19 56 10C74 1 90 18 108 9C126 0 144 18 162 9C180 0 198 17 216 8"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

const PaperTape = ({ className = '' }) => (
  <div
    className={`w-28 h-6 bg-amber-100/80 border border-stone-400/50 shadow-2xs pointer-events-none select-none rounded-xs ${className}`}
    style={{
      backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 6px, rgba(120,113,108,0.08) 6px, rgba(120,113,108,0.08) 12px)'
    }}
  />
);


// ============================================================================
// 2B. INITIAL DATA FOR ADINDA PERMATASIWI (MARKETING & BRAND PARTNERSHIPS)
// ============================================================================
const INITIAL_ADINDA_DATA = {
  "domain": "adindapermatasiwi.com",
  "sectionOrder": ["adinda_metrics", "adinda_events", "adinda_experiences", "adinda_education"],
  "sectionTitles": {
    "adinda_profile": "Hero & Profile (Dinda)",
    "adinda_metrics": "Highlight & Metrik Kampanye",
    "adinda_experiences": "Work Experiences",
    "adinda_events": "Event & Brand Activations",
    "adinda_education": "Education & Skills"
  },
  "themeId": "rose",
  "sectionLayouts": {
    "adinda_metrics": "grid",
    "adinda_events": "grid",
    "adinda_experiences": "grid",
    "adinda_education": "grid"
  },
  "customSections": [],
  "roundedStyle": "rounded-3xl",
  "showPastelBlobs": true,
  "profile": {
    "showHeroPhoto": true,
    "showPhotoOverlay": false,
    "showPhotoBadges": true,
    "photoTapeLabel": "ADINDA",
    "photoBadge1": "UPNVJ (GPA 3.83/4.00)",
    "photoBadge2": "80+ Brand Partners",
    "tabTitle": "Adinda Permatasiwi",
    "name": "Adinda Permatasiwi",
    "role": "Event & Partnership Officer \u2022 Marketing Management",
    "degreeBadge": "S.M. Marketing Management \u2014 UPN Veteran Jakarta (GPA 3.83/4.00)",
    "tagline": "Marketing professional with a Bachelor's degree in Marketing Management and experience in strategic partnerships, marketing communications, and brand activations. Proficient in building B2B relationships, managing stakeholder collaborations, and executing integrated marketing initiatives to strengthen brand awareness and audience engagement.",
    "city": "Jakarta Selatan, Indonesia",
    "phone": "+62 81806730365",
    "email": "dindapermatasiwi@gmail.com",
    "linkedin": "https://linkedin.com/in/adindapermatasiwi/",
    "availability": "Strategic Brand Partnership & Event Collaboration",
    "avatarUrl": "/uploads/adinda-avatar.jpg",
    "avatarZoom": 1,
    "avatarPosY": 50,
    "stats": [
      {
        "label": "Brand, Community & Corp Partners",
        "value": "80+ Partners"
      },
      {
        "label": "End-to-End Events & Activations",
        "value": "60+ Events"
      },
      {
        "label": "Bachelor of Marketing GPA",
        "value": "3.83 / 4.00"
      },
      {
        "label": "LazMall Campaign Impact",
        "value": "+9% GMV & 9.9% CTR"
      }
    ],
    "partnerBrands": [
      "PT. Kopi Kina Indonesia",
      "Lazada (LazMall)",
      "Harisenin.com",
      "Startup @kuncie",
      "80+ Local & Corporate Brands",
      "South Jakarta Creative Communities",
      "F&B & Lifestyle Partners",
      "HIMA Manajemen UPNVJ"
    ],
    "experiences": [
      {
        "id": "exp-d1",
        "company": "PT. Kopi Kina Indonesia",
        "role": "Event & Partnership Officer",
        "location": "South Jakarta",
        "period": "Nov 2024 \u2013 Present",
        "highlights": [
          "Developed and executed strategic partnership initiatives with 80+ brands, communities, and corporate clients through targeted outreach, relationship building, collaboration, and negotiation.",
          "Managed end-to-end partnership and marketing activations with 60+ events, including partnership proposals, client communication, collaboration agreements, cross-functional coordination, and partnership management.",
          "Analyzed event and partnership performance reports through post-event data analysis and stakeholder feedback to strengthen brand engagement, optimize collaborations, and support future marketing strategies."
        ]
      },
      {
        "id": "exp-d2",
        "company": "PT Ecart Webportal Indonesia (Lazada)",
        "role": "Business Operation Intern: Campaign & Onsite Channel",
        "location": "South Jakarta",
        "period": "Feb 2023 \u2013 Jun 2023",
        "highlights": [
          "Organized end-to-end campaigns on the LazMall channel including conceptualizing, arranging with KAM & Brand, preparing wireframes, monitoring, reporting, and other campaign requirements such as BMO Daily Sale, BMO Takeover, and Brand Box.",
          "Handled campaign BMO Daily Sale in May and succeeded in increasing a GMV Share of around 9% and achieved a UV CTR of around 9.90%.",
          "Assisted to set up campaign banner assets (Popup, Slider, Header Banner, etc.) that went live daily on the LazMall channel page."
        ]
      },
      {
        "id": "exp-d3",
        "company": "PT Karya Kaya Bahagia (Harisenin.com)",
        "role": "Program & Event Marketing Intern",
        "location": "Jakarta",
        "period": "Oct 2022 \u2013 Dec 2022",
        "highlights": [
          "Organized end-to-end program events including administration, approaching speakers, media and content preparation, monitoring, reporting, and other program requirements.",
          "Brainstormed program event ideas based on participants\u2019 needs and market research on social media.",
          "Handled project of Career Exploration \"Get to Know: Startup Industry\" and succeeded in inviting the speaker from Startup @kuncie to the event, reaching 250+ registrants with 80.02% target achievement."
        ]
      }
    ],
    "organizations": [
      {
        "id": "org-d1",
        "organization": "Himpunan Mahasiswa S1 Manajemen UPN Veteran Jakarta",
        "role": "Staff of Student Development",
        "location": "Jakarta, Indonesia",
        "period": "Jan 2023 \u2013 Jan 2024",
        "highlights": [
          "Executed end-to-end program of Virtual Learning for students preparing for mid-term exams and final exams.",
          "Handled program \"Intrintsik: Academic Relation Information\" and established 10+ content pieces on social media.",
          "Participated actively in 5+ universal work programs that organized and built good relations with the public and Head of Undergraduate Program Management."
        ]
      }
    ],
    "educations": [
      {
        "id": "edu-d1",
        "institution": "Universitas Pembangunan Nasional Veteran Jakarta",
        "degree": "Bachelor of Marketing Management",
        "location": "Jakarta, Indonesia",
        "period": "Sep 2020 \u2013 Jan 2024",
        "gpa": "3.83 / 4.00",
        "description": "Fokus pada Manajemen Pemasaran Strategis, Komunikasi Pemasaran Terpadu, Brand Activation, dan Negosiasi B2B."
      }
    ],
    "softSkills": [
      "Strategic & Critical Thinking",
      "Interpersonal Communication",
      "Attention to Detail",
      "Creative Concepting",
      "Negotiation"
    ],
    "hardSkills": [
      "Canva",
      "Google Workspace (G-Suite)",
      "Microsoft Excel (Pivot Table, VLOOKUP)",
      "Partnership Proposal & MoU",
      "End-to-End Event Activation",
      "Campaign Wireframing"
    ],
    "languages": [
      {
        "id": "lang-1",
        "name": "Indonesian",
        "level": "Native"
      },
      {
        "id": "lang-2",
        "name": "English",
        "level": "Intermediate"
      }
    ]
  },
  "events": [
    {
      "id": "ev-dinda-101",
      "judul": "Kopi Kina Strategic Brand & Community Pop-Up Activations",
      "tanggal": "Nov 2024 \u2013 Sekarang (60+ Rangkaian Event)",
      "tanggalRaw": "2025-11-15",
      "tkp": "Kopi Kina Flagship & Partner Venues \u2014 Senopati / Tebet, Jakarta Selatan",
      "kategori": "Brand Activation",
      "featured": true,
      "brandPartners": [
        "PT. Kopi Kina Indonesia",
        "80+ Brand & Corporate Partners",
        "Komunitas Kreatif Jaksel"
      ],
      "tentang": "Mengembangkan dan mengeksekusi inisiatif kolaborasi strategis bersama 80+ brand lokal, komunitas kreatif, serta klien korporat melalui pendekatan B2B outreach, negosiasi MoU, dan aktivasi bersama. Mengelola end-to-end lebih dari 60+ event aktivasi pemasaran mulai dari penyusunan proposal partnership, koordinasi lintas divisi, hingga analisis laporan performa pasca-acara.",
      "fotos": [
        {
          "id": "img-d101-1",
          "url": "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80",
          "caption": "Suasana kolaborasi brand pop-up & aktivasi komunitas di Kopi Kina Jakarta Selatan"
        },
        {
          "id": "img-d101-2",
          "url": "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80",
          "caption": "Sesi creative workshop dan aktivasi produk bersama mitra brand"
        },
        {
          "id": "img-d101-3",
          "url": "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=80",
          "caption": "Diskusi & negosiasi kemitraan strategis bersama para founder brand dan komunitas"
        }
      ]
    },
    {
      "id": "ev-dinda-102",
      "judul": "LazMall BMO Daily Sale, Takeover & Mega Brand Box Campaign",
      "tanggal": "Mei 2023 (Periode Kampanye Feb \u2013 Jun 2023)",
      "tanggalRaw": "2023-05-18",
      "tkp": "Lazada Indonesia HQ (Capital Place, Jakarta Selatan) & Kanal Digital LazMall",
      "kategori": "Corporate Conference",
      "featured": true,
      "brandPartners": [
        "Lazada Indonesia",
        "LazMall Flagship Brands",
        "Key Account Managers (KAM)"
      ],
      "tentang": "Mengorganisir kampanye end-to-end pada kanal eksklusif LazMall meliputi pembuatan konsep bersama Key Account Manager (KAM) & Brand, penyusunan wireframe halaman kampanye, kurasi aset banner harian (Popup, Slider, Header Banner), serta pemantauan performa real-time. Berhasil meningkatkan GMV Share sekitar ~9% serta mencapai UV CTR sebesar 9.90%.",
      "fotos": [
        {
          "id": "img-d102-1",
          "url": "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=80",
          "caption": "Koordinasi persiapan kampanye BMO Daily Sale & Brand Box bersama tim KAM Lazada"
        },
        {
          "id": "img-d102-2",
          "url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=80",
          "caption": "Monitoring metrik GMV Share (+9%) dan UV CTR (9.90%) pada halaman utama LazMall"
        }
      ]
    },
    {
      "id": "ev-dinda-103",
      "judul": "Career Exploration Event: \"Get to Know: Startup Industry\" x Kuncie",
      "tanggal": "Desember 2022",
      "tanggalRaw": "2022-12-10",
      "tkp": "Harisenin.com Main Hall & Live Interactive Venue \u2014 Jakarta",
      "kategori": "Festival & Expo",
      "featured": false,
      "brandPartners": [
        "Harisenin.com",
        "Startup @kuncie",
        "Media Partner Kampus"
      ],
      "tentang": "Merancang ide program berdasarkan riset pasar media sosial dan kebutuhan peserta, dilanjutkan dengan eksekusi end-to-end mulai dari administrasi, mengundang pembicara utama dari Startup @kuncie, penyiapan materi media & konten promosi, hingga evaluasi acara. Sukses menjangkau 250+ pendaftar dengan tingkat pencapaian target 80.02%.",
      "fotos": [
        {
          "id": "img-d103-1",
          "url": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
          "caption": "Sesi pemaparan industri startup bersama pembicara tamu dari @kuncie"
        }
      ]
    },
    {
      "id": "ev-dinda-104",
      "judul": "Program \"Intrintsik: Academic Relation\" & Virtual Learning UPNVJ",
      "tanggal": "Januari 2023 \u2013 Januari 2024",
      "tanggalRaw": "2023-11-20",
      "tkp": "Kampus UPN Veteran Jakarta \u2014 Pondok Labu, Jakarta Selatan",
      "kategori": "Community Gathering",
      "featured": false,
      "brandPartners": [
        "HIMA S1 Manajemen UPNVJ",
        "Kaprodi S1 Manajemen"
      ],
      "tentang": "Mengeksekusi program pembelajaran terpadu (Virtual Learning) bagi mahasiswa S1 Manajemen menjelang UTS dan UAS, serta memimpin program komunikasi \"Intrintsik: Academic Relation Information\" dengan menerbitkan 10+ konten edukatif di media sosial.",
      "fotos": [
        {
          "id": "img-d104-1",
          "url": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
          "caption": "Kolaborasi tim Student Development HIMA S1 Manajemen UPN Veteran Jakarta"
        }
      ]
    }
  ],
  "featuredCampaign": {
    "platform": "Lazada Indonesia • LazMall Campaign",
    "period": "Periode Kampanye Feb – Jun 2023",
    "title": "LazMall BMO Daily Sale, Takeover & Mega Brand Box Campaign",
    "desc": "Mengorganisir kampanye end-to-end pada kanal eksklusif LazMall meliputi pembuatan konsep bersama Key Account Manager (KAM) & Brand, penyusunan wireframe halaman kampanye, kurasi aset banner harian, serta pemantauan performa real-time. Berhasil meningkatkan GMV Share sekitar ~9% serta mencapai UV CTR sebesar 9.90%.",
    "tags": [
      "Lazada Indonesia",
      "LazMall Flagship Brands",
      "Key Account Managers (KAM)",
      "Brand Box Activation"
    ],
    "imageUrl": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    "imageCaption": "LazMall Brand Box & Creative Campaign Wireframing",
    "showImage": true
  },
  "metrics": [
    { "value": "+9%", "label": "Kenaikan GMV Share", "sub": "LazMall Mega Brand Box" },
    { "value": "9.90%", "label": "UV CTR Performance", "sub": "Daily Campaign Page" },
    { "value": "80+", "label": "Mitra Brand & B2B", "sub": "Kolaborasi Brand & Pop-up" },
    { "value": "3.83", "label": "IPK Kelulusan (4.00)", "sub": "S.M. Manajemen UPNVJ" }
  ]
};

// ============================================================================
// 4. MAIN APPLICATION COMPONENT
// ============================================================================
const STORAGE_KEY = 'mardonius_riel_clean_pastel_v3';

// Helper for dynamic reordering of arrays (forward/backward & up/down)
const moveItem = (arr, index, direction) => {
  if (!arr || !Array.isArray(arr)) return arr || [];
  const targetIndex = index + direction;
  if (targetIndex < 0 || targetIndex >= arr.length) return arr;
  const newArr = [...arr];
  const [removed] = newArr.splice(index, 1);
  newArr.splice(targetIndex, 0, removed);
  return newArr;
};

// ============================================================================
// COMPACT EXPERIENCE GRID + DETAIL MODAL (mobile: 2-col tiles, tap for detail)
// ============================================================================
const EXP_ACCENTS = {
  riel: {
    text: 'text-emerald-800',
    badge: 'bg-emerald-50 text-emerald-950',
    dot: 'bg-emerald-600',
    btn: 'bg-emerald-700 hover:bg-emerald-800 text-white'
  },
  adinda: {
    text: 'text-rose-800',
    badge: 'bg-rose-50 text-rose-950',
    dot: 'bg-rose-600',
    btn: 'bg-rose-600 hover:bg-rose-700 text-white'
  }
};

function CompactExpList({ items, layout, theme, accent = 'riel', onOpen }) {
  const defaultA = EXP_ACCENTS[accent] || EXP_ACCENTS.riel;
  const a = theme ? {
    text: theme.accentText,
    badge: `${theme.highlightSoft} border border-stone-800`,
    dot: theme.primaryBtn.split(' ')[0],
    btn: theme.primaryBtn
  } : defaultA;

  if (layout === 'timeline') {
    return (
      <div className="relative pl-5 sm:pl-8 border-l-2 border-stone-800 space-y-3 sm:space-y-6 my-4 ml-2 sm:ml-3">
        {items.map((it, idx) => (
          <div key={it.id || idx} className="relative">
            <div className={`absolute -left-[27px] sm:-left-[39px] top-4 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 border-stone-900 ${a.dot}`} />
            <button
              type="button"
              onClick={() => onOpen(it)}
              className="w-full text-left bg-white border-2 border-stone-800 rounded-2xl p-3.5 sm:p-5 doodle-shadow hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-black border border-stone-800 ${a.badge}`}>
                  {it.period}
                </span>
                <span className="hidden sm:flex text-xs font-semibold text-stone-500 items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{it.location}</span>
                </span>
              </div>
              <h3 className="text-sm sm:text-xl font-black text-stone-900 mt-2 leading-snug">{it.company}</h3>
              <p className={`text-xs sm:text-sm font-extrabold ${a.text}`}>{it.role}</p>
              <p className="hidden sm:block text-sm text-stone-700 leading-relaxed mt-2 line-clamp-3">{it.summary}</p>
              <span className={`sm:hidden mt-1.5 inline-flex items-center gap-1 text-[11px] font-black ${a.text}`}>
                Lihat detail <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          </div>
        ))}
      </div>
    );
  }

  // GRID ("Model Kotak"): 2 kolom kecil di HP, kartu lengkap di desktop
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6">
      {items.map((it, idx) => (
        <button
          key={it.id || idx}
          type="button"
          onClick={() => onOpen(it)}
          className="group text-left bg-white border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 doodle-shadow hover:-translate-y-1 transition-all flex flex-col justify-between cursor-pointer min-h-[150px] sm:min-h-0"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2 sm:mb-3">
              <span className={`px-2 sm:px-3.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-black border border-stone-800 ${a.badge}`}>
                {it.period}
              </span>
              <span className="hidden sm:flex text-xs font-semibold text-stone-500 items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{it.location}</span>
              </span>
            </div>
            <h3 className="text-sm sm:text-2xl font-black text-stone-900 leading-snug tracking-tight ">
              {it.company}
            </h3>
            <div className={`text-[11px] sm:text-base font-extrabold ${a.text} mt-1 sm:mb-3 `}>
              {it.role}
            </div>
            <p className="hidden sm:block text-sm text-stone-700 leading-relaxed line-clamp-4">
              {it.summary}
            </p>
          </div>

          {/* Desktop: tags | Mobile: tap hint */}
          <div className="hidden sm:flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-dashed border-stone-300">
            {(it.tags || []).slice(0, 6).map((t, i) => (
              <span key={i} className="px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-800 text-[11px] font-mono-code font-bold text-stone-800">
                {t}
              </span>
            ))}
          </div>
          <span className={`sm:hidden mt-2.5 pt-2 border-t border-dashed border-stone-300 flex items-center justify-between text-[11px] font-black ${a.text}`}>
            <span>Detail</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </button>
      ))}
    </div>
  );
}

function EduDetailModal({ item, theme, onClose }) {
  if (!item) return null;
  const badgeCls = theme ? `${theme.highlightSoft} border border-stone-800` : 'border border-stone-800 bg-emerald-100 text-emerald-950';
  const iconCls = theme ? `${theme.primaryBtn.split(' ')[0]} text-white` : 'bg-emerald-700 text-white';
  const btnCls = theme ? theme.primaryBtn : 'bg-emerald-700 hover:bg-emerald-800 text-white';
  return (
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overscroll-contain animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        data-lenis-prevent="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[85vh] overflow-y-auto bg-white border-2 border-stone-900 rounded-t-3xl sm:rounded-3xl p-5 sm:p-7 doodle-shadow-lg overscroll-contain touch-pan-y"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div className="sm:hidden mx-auto mb-3 w-12 h-1.5 rounded-full bg-stone-300" />
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-xs font-black ${badgeCls}`}>
              {item.year || 'Akademik & Sertifikasi'}
            </span>
            {item.full && (
              <span className="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-amber-100 text-amber-950 border border-stone-800">
                Gelar Akademik
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 border-2 border-stone-800 cursor-pointer touch-manipulation"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex items-center gap-3 mt-3">
          <div className={`w-10 h-10 rounded-xl ${iconCls} border-2 border-stone-900 flex items-center justify-center shrink-0`}>
            {item.full ? <GraduationCap className="w-5 h-5 text-white" /> : <Award className="w-5 h-5 text-white" />}
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-black text-stone-900 leading-snug">{item.name}</h3>
            <p className="text-xs sm:text-sm font-extrabold text-stone-600">{item.subtitle}</p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-dashed border-stone-300 text-sm text-stone-700 leading-relaxed">
          <p>{item.desc}</p>
        </div>

        {Array.isArray(item.positions) && item.positions.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-dashed border-stone-200">
            {item.positions.map((pos, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-xl text-xs font-extrabold border border-stone-800 bg-stone-100 text-stone-800"
              >
                {pos}
              </span>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className={`mt-5 w-full py-3 rounded-2xl text-sm font-extrabold border-2 border-stone-900 doodle-shadow ${btnCls} cursor-pointer touch-manipulation`}
        >
          Tutup Detail
        </button>
      </div>
    </div>
  );
}

function ExpDetailModal({ item, theme, onClose }) {
  if (!item) return null;
  const defaultA = EXP_ACCENTS[item.accent] || EXP_ACCENTS.riel;
  const a = theme ? {
    text: theme.accentText,
    badge: `${theme.highlightSoft} border border-stone-800`,
    dot: theme.primaryBtn.split(' ')[0],
    btn: theme.primaryBtn
  } : defaultA;
  return (
    <div
      data-lenis-prevent="true"
      className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6 overscroll-contain animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        data-lenis-prevent="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-xl max-h-[85vh] overflow-y-auto bg-white border-2 border-stone-900 rounded-t-3xl sm:rounded-3xl p-5 sm:p-7 doodle-shadow-lg overscroll-contain touch-pan-y"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div className="sm:hidden mx-auto mb-3 w-12 h-1.5 rounded-full bg-stone-300" />
        <div className="flex items-start justify-between gap-3">
          <span className={`px-3 py-1 rounded-full text-xs font-black border border-stone-800 ${a.badge}`}>
            {item.period}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 border-2 border-stone-800 cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <h3 className="text-xl sm:text-2xl font-black text-stone-900 mt-3 leading-snug">{item.company}</h3>
        <p className={`text-sm font-extrabold ${a.text} mt-0.5`}>{item.role}</p>
        {item.location && (
          <p className="text-xs font-semibold text-stone-500 flex items-center gap-1 mt-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>{item.location}</span>
          </p>
        )}

        <div className="mt-4 pt-4 border-t border-dashed border-stone-300 text-sm text-stone-700 leading-relaxed">
          {Array.isArray(item.highlights) && item.highlights.length > 0 ? (
            <ul className="space-y-2">
              {item.highlights.map((h, i) => (
                <li key={i} className="flex gap-2">
                  <span className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${a.dot}`} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>{item.summary}</p>
          )}
        </div>

        {(item.tags || []).length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {item.tags.map((t, i) => (
              <span key={i} className="px-2.5 py-1 rounded-lg bg-stone-100 border border-stone-800 text-[11px] font-mono-code font-bold text-stone-800">
                {t}
              </span>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className={`mt-5 w-full py-3 rounded-2xl text-sm font-extrabold border-2 border-stone-900 doodle-shadow ${a.btn} cursor-pointer`}
        >
          Tutup
        </button>
      </div>
    </div>
  );
}



// ============================================================================
// WEDDING PUBLIC INVITATION COMPONENT (<WeddingApp />)
// Scoped, Responsive Mobile & Desktop, Doodle & Royal Switcher
// ============================================================================
// ============================================================================
// WEDDING PUBLIC INVITATION COMPONENT (<WeddingApp />)
// Warm Pastel Sketchbook / Doodle Theme, Fluid Mobile, Autoplay Music, Lightbox, RSVP
// ============================================================================

export default function App() {
  // Loading Screen State (Cattleya Doodle)
  const [isLoading, setIsLoading] = useState(true);

  // Check URL for /admin, /ado, or /adin routes
  const [routePath, setRoutePath] = useState(() => {
    const p = window.location.pathname.toLowerCase();
    if (p.startsWith('/nikah')) return '/nikah';
    if (p.startsWith('/date')) return '/date';
    if (p === '/admin') return '/admin';
    if (p.startsWith('/adin')) return '/adin';
    if (p.startsWith('/ado')) return '/ado';
    return '/';
  });

  // Server-side Admin authentication state (verified via HttpOnly signed cookie)
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    if (routePath !== '/admin') {
      setIsCheckingSession(false);
      return;
    }
    let active = true;
    setIsCheckingSession(true);
    fetch('/api/admin/session', { credentials: 'same-origin' })
      .then((res) => {
        if (!active) return;
        setIsAdminAuthenticated(res.ok);
      })
      .catch(() => {
        if (!active) return;
        setIsAdminAuthenticated(false);
      })
      .finally(() => {
        if (active) setIsCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, [routePath]);

  // Main Portfolio Data State (Riel)
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.profile && Array.isArray(parsed.works)) {
          if (!parsed.sectionOrder || !Array.isArray(parsed.sectionOrder) || parsed.sectionOrder.length === 0) {
            parsed.sectionOrder = ['featured', 'works', 'partof', 'matrix'];
          }
          return parsed;
        }
      }
    } catch (e) {
      console.warn(e);
    }
    return INITIAL_RIEL_DATA;
  });

  // Active Portfolio Switcher: 'riel' (Ado) | 'adinda' (Dinda)
  const [activePerson, setActivePerson] = useState(() => {
    try {
      const path = window.location.pathname.toLowerCase();
      const search = window.location.search.toLowerCase();
      if (path.startsWith('/adin') || search.includes('adin') || search.includes('dinda')) {
        return 'adinda';
      }
    } catch (e) {}
    return 'riel';
  });

  // Switch person helper with /ado and /adin routes
  const switchPerson = (target) => {
    if (target === 'adinda') {
      setActivePerson('adinda');
      setRoutePath('/adin');
      try {
        window.history.pushState({}, '', '/adin');
      } catch (e) {}
    } else {
      setActivePerson('riel');
      setRoutePath('/ado');
      try {
        window.history.pushState({}, '', '/ado');
      } catch (e) {}
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [adminActivePerson, setAdminActivePerson] = useState('riel');

  // Adinda Portfolio Data State
  const [adindaData, setAdindaData] = useState(() => {
    try {
      const saved = localStorage.getItem('adinda_portfolio_clean_v4');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.profile) {
          if (!parsed.sectionOrder || !Array.isArray(parsed.sectionOrder) || parsed.sectionOrder.length === 0) {
            parsed.sectionOrder = ['adinda_metrics', 'adinda_events', 'adinda_experiences', 'adinda_education'];
          }
          return parsed;
        }
      }
    } catch (e) {}
    return INITIAL_ADINDA_DATA;
  });

  // Wedding Invitation Data State (/nikah)
  const [weddingData, setWeddingData] = useState(() => {
    try {
      const saved = localStorage.getItem('wedding_data_clean') || localStorage.getItem('wedding_portfolio_data');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.couple || parsed.greetingText)) return parsed;
      }
    } catch (e) {}
    return INITIAL_WEDDING_DATA;
  });

  // Portal Welcome Page State (/)
  const [portalData, setPortalData] = useState(() => {
    try {
      const saved = localStorage.getItem('portal_data_clean_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.hero || parsed.avatars)) return parsed;
      }
    } catch (e) {}
    return INITIAL_PORTAL_DATA;
  });

  // Secret Date Invite Page State (/date)
  const [dateData, setDateData] = useState(() => {
    try {
      const saved = localStorage.getItem('date_invite_data_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.ask || parsed.form)) return parsed;
      }
    } catch (e) {}
    return INITIAL_DATE_DATA;
  });

  // Global Enable / Disable Website Visibility Settings
  const [siteSettings, setSiteSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('site_settings_clean_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return { ...DEFAULT_SITE_SETTINGS, ...parsed };
        }
      }
    } catch (e) {}
    return DEFAULT_SITE_SETTINGS;
  });
  const [showDisabledConfig, setShowDisabledConfig] = useState(false);


  // Preserve full bundle from MongoDB
  const [fullBundle, setFullBundle] = useState({});
  const [toast, setToast] = useState(null);
  const [showAllWorks, setShowAllWorks] = useState(true);
  const [workFilter, setWorkFilter] = useState('All');
  const [showCvModal, setShowCvModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedExp, setSelectedExp] = useState(null);
  const [selectedEdu, setSelectedEdu] = useState(null);
    const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  const handlePhotoTouchStart = (e) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handlePhotoTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handlePhotoTouchEnd = () => {
    if (!touchStartX || !touchEndX || !selectedEvent || !selectedEvent.fotos || selectedEvent.fotos.length <= 1) return;
    const distance = touchStartX - touchEndX;
    const minSwipeDistance = 35;
    if (distance > minSwipeDistance) {
      // Swiped Left -> Next Photo
      setActivePhotoIdx((prev) => (prev < selectedEvent.fotos.length - 1 ? prev + 1 : 0));
    } else if (distance < -minSwipeDistance) {
      // Swiped Right -> Previous Photo
      setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : selectedEvent.fotos.length - 1));
    }
  };
  const [showStatusCard, setShowStatusCard] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [draggedSectionIdx, setDraggedSectionIdx] = useState(null);
  const [dragOverSectionIdx, setDragOverSectionIdx] = useState(null);
  const [draggedExpIdx, setDraggedExpIdx] = useState(null);
  const [dragOverExpIdx, setDragOverExpIdx] = useState(null);
  const [draggedEventIdx, setDraggedEventIdx] = useState(null);
  const [dragOverEventIdx, setDragOverEventIdx] = useState(null);
  const [adminTab, setAdminTab] = useState('profile');
  const [adminProfileTarget, setAdminProfileTarget] = useState('riel');
  const [experienceLayout, setExperienceLayout] = useState('grid');
  const [adindaExperienceLayout, setAdindaExperienceLayout] = useState('grid');

  useEffect(() => {
    if (data && data.experienceLayout) {
      setExperienceLayout(data.experienceLayout);
    }
  }, [data?.experienceLayout]);

  useEffect(() => {
    if (adindaData && adindaData.experienceLayout) {
      setAdindaExperienceLayout(adindaData.experienceLayout);
    }
  }, [adindaData?.experienceLayout]);

  // Lusion-style Inertial Smooth Momentum Scroll (Lenis) - Bypasses /admin completely
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (routePath === '/admin') {
      // In admin dashboard, fully destroy Lenis so native scrolling works 100% on all textareas & forms
      if (window.__lenis) {
        window.__lenis.destroy();
        window.__lenis = null;
      }
      document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
      return;
    }

    let lenisInstance;
    if (window.Lenis) {
      lenisInstance = new window.Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.4,
        lerp: 0.08,
      });
      window.__lenis = lenisInstance;

      let rafId;
      function raf(time) {
        lenisInstance.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      const handleAnchorClick = (e) => {
        const target = e.target.closest('a[href^="#"]');
        if (target) {
          const hash = target.getAttribute('href');
          if (hash && hash !== '#') {
            const elem = document.querySelector(hash);
            if (elem) {
              e.preventDefault();
              lenisInstance.scrollTo(elem, { offset: -60, duration: 1.2 });
            }
          }
        }
      };
      document.addEventListener('click', handleAnchorClick);

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        document.removeEventListener('click', handleAnchorClick);
        if (lenisInstance) lenisInstance.destroy();
        window.__lenis = null;
        document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
      };
    }
  }, [routePath]);

  // Lock background page scroll & pause Lenis whenever ANY modal is open (public site only)
  useEffect(() => {
    const isAnyModalOpen = Boolean(showCvModal || selectedEvent || selectedExp || selectedEdu);
    if (isAnyModalOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
      if (window.__lenis && routePath !== '/admin') {
        window.__lenis.stop();
      }
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.touchAction = '';
      if (window.__lenis && routePath !== '/admin') {
        window.__lenis.start();
      }
    }
    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.touchAction = '';
      if (window.__lenis && routePath !== '/admin') {
        window.__lenis.start();
      }
    };
  }, [showCvModal, selectedEvent, selectedExp, selectedEdu, routePath]);

  // Synchronize document.title and dynamic favicon per profile (just name, no 'Portfolio' text, fully editable in Admin)
  useEffect(() => {
    let title = '';
    let iconSvg = '';

    if (routePath.startsWith('/nikah')) {
      title = 'Ado & Dinda — The Wedding';
      iconSvg = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="%23FEF3C7" stroke="%23D97706" stroke-width="6"/><text x="50" y="66" font-size="50" text-anchor="middle">💍</text></svg>`;
    } else if (routePath.startsWith('/date')) {
      title = dateData?.seo?.tabTitle?.trim() || 'Psst... ada pertanyaan buat kamu 💙';
      iconSvg = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="%23EAF2FC" stroke="%234A7BD0" stroke-width="6"/><text x="50" y="66" font-size="50" text-anchor="middle">💙</text></svg>`;
    } else if (routePath === '/') {
      title = portalData?.seo?.tabTitle?.trim() || 'Portal — Ado & Dinda';
      iconSvg = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="%23FDFBF7" stroke="%231C1917" stroke-width="6"/><text x="50" y="66" font-size="50" text-anchor="middle">💌</text></svg>`;
    } else if (routePath === '/admin') {
      const targetName = adminProfileTarget === 'riel'
        ? (data?.profile?.tabTitle || data?.profile?.shortName || 'Mardonius Riel')
        : adminProfileTarget === 'adinda'
        ? (adindaData?.profile?.tabTitle || adindaData?.profile?.name || 'Adinda Permatasiwi')
        : adminProfileTarget === 'nikah'
        ? 'Undangan Pernikahan'
        : adminProfileTarget === 'date'
        ? 'Ajakan Date (/date)'
        : 'Portal Utama';
      title = `CMS Admin — ${targetName}`;
      iconSvg = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="%23F5F5F4" stroke="%231C1917" stroke-width="6"/><text x="50" y="65" font-size="50" text-anchor="middle">⚙️</text></svg>`;
    } else if (routePath === '/adin' || (routePath !== '/ado' && activePerson === 'adinda')) {
      title = adindaData?.profile?.tabTitle?.trim() || adindaData?.profile?.name?.trim() || 'Adinda Permatasiwi';
      iconSvg = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="%23FFE4E6" stroke="%23E11D48" stroke-width="6"/><text x="50" y="66" font-size="50" text-anchor="middle">🌸</text></svg>`;
    } else {
      title = data?.profile?.tabTitle?.trim() || data?.profile?.shortName?.trim() || data?.profile?.name?.trim() || 'Mardonius Riel';
      iconSvg = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="%23E8F0EA" stroke="%232D6A4F" stroke-width="6"/><text x="50" y="66" font-size="50" text-anchor="middle">⚡</text></svg>`;
    }

    document.title = title;

    try {
      let link = document.querySelector("link[rel*='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = iconSvg;
    } catch (e) {}
  }, [routePath, activePerson, adminProfileTarget, data?.profile?.name, data?.profile?.shortName, adindaData?.profile?.name, portalData?.seo?.tabTitle]);

  const avatarInputRef = useRef(null);
  const eventPhotoInputRef = useRef(null);
  const campaignPhotoInputRef = useRef(null);
  const nikahAudioRef = useRef(null);
  const nikahManualPauseRef = useRef(false);
  const [enteredNikahFromPortal, setEnteredNikahFromPortal] = useState(false);
  const [targetEventIdxForUpload, setTargetEventIdxForUpload] = useState(null);

  // Loading Screen Timer (Cattleya Orchid Doodle)
  useEffect(() => {
    const t = setTimeout(() => {
      setIsLoading(false);
    }, 950);
    return () => clearTimeout(t);
  }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Sync with browser back/forward buttons (/nikah, /ado, /adin, /admin, /)
  useEffect(() => {
    const onPop = () => {
      const p = window.location.pathname.toLowerCase();
      if (p.startsWith('/nikah')) {
        setRoutePath('/nikah');
      } else {
        setEnteredNikahFromPortal(false);
        const audio = nikahAudioRef.current;
        if (audio && !audio.paused) {
          audio.pause();
        }
        if (p === '/admin') {
          setRoutePath('/admin');
        } else if (p.startsWith('/date')) {
          setRoutePath('/date');
        } else if (p.startsWith('/adin') || p.includes('dinda')) {
          setRoutePath('/adin');
          setActivePerson('adinda');
        } else if (p.startsWith('/ado')) {
          setRoutePath('/ado');
          setActivePerson('riel');
        } else {
          setRoutePath('/');
        }
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Secret keyboard shortcut to navigate to /admin (Ctrl + Shift + A)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        navigateTo('/admin');
        showToast('Secret shortcut: Masuk ke halaman /admin');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateTo = (path) => {
    const clean = String(path || '').toLowerCase();
    try {
      window.history.pushState({}, '', path);
    } catch (e) {}
    if (clean.startsWith('/nikah')) {
      nikahManualPauseRef.current = false;
      setEnteredNikahFromPortal(true);
      const audio = nikahAudioRef.current;
      if (audio) {
        audio.volume = 0.72;
        audio.muted = false;
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      }
    } else {
      setEnteredNikahFromPortal(false);
      const audio = nikahAudioRef.current;
      if (audio && !audio.paused) {
        audio.pause();
      }
    }

    if (clean.startsWith('/adin') || clean.includes('dinda')) {
      setActivePerson('adinda');
    } else if (clean.startsWith('/ado') || clean.includes('riel')) {
      setActivePerson('riel');
    }

    setRoutePath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Synchronize activePerson whenever routePath changes
  useEffect(() => {
    if (routePath.startsWith('/adin')) {
      setActivePerson('adinda');
    } else if (routePath.startsWith('/ado')) {
      setActivePerson('riel');
    }
  }, [routePath]);

  // Load from MongoDB backend on mount
  useEffect(() => {
    fetch('/api/portfolio/bundle')
      .then((r) => (r.ok ? r.json() : null))
      .then((bundle) => {
        if (!bundle) return;
        setFullBundle(bundle);
        if (bundle.rielEmptywork && bundle.rielEmptywork.profile) {
          const rData = { ...bundle.rielEmptywork };
          if (!rData.sectionOrder || !Array.isArray(rData.sectionOrder) || rData.sectionOrder.length === 0) {
            rData.sectionOrder = ['featured', 'works', 'partof', 'matrix'];
          }
          if (!rData.customSections || !Array.isArray(rData.customSections)) {
            rData.customSections = [];
          }
          setData(rData);
        } else if (bundle.ado && bundle.ado.profile && bundle.ado.profile.avatarUrl) {
          setData((prev) => ({
            ...prev,
            profile: {
              ...prev.profile,
              avatarUrl: bundle.ado.profile.avatarUrl || prev.profile.avatarUrl
            }
          }));
        }
        if (bundle.adinda && bundle.adinda.profile) {
          const aData = { ...bundle.adinda };
          if (!aData.sectionOrder || !Array.isArray(aData.sectionOrder) || aData.sectionOrder.length === 0) {
            aData.sectionOrder = ['adinda_metrics', 'adinda_events', 'adinda_experiences', 'adinda_education'];
          }
          if (!aData.customSections || !Array.isArray(aData.customSections)) {
            aData.customSections = [];
          }
          setAdindaData(aData);
        }
        if (bundle.wedding && bundle.wedding.couple) {
          setWeddingData(bundle.wedding);
        }
        if (bundle.portal && (bundle.portal.hero || bundle.portal.avatars)) {
          setPortalData(bundle.portal);
        }
        if (bundle.dateInvite && (bundle.dateInvite.ask || bundle.dateInvite.form)) {
          setDateData(bundle.dateInvite);
        }
        if (bundle.siteSettings && typeof bundle.siteSettings === 'object') {
          setSiteSettings({ ...DEFAULT_SITE_SETTINGS, ...bundle.siteSettings });
        }
      })
      .catch(() => {});
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem('adinda_portfolio_clean_v4', JSON.stringify(adindaData));
    } catch (e) {}
  }, [adindaData]);

  useEffect(() => {
    try {
      localStorage.setItem('portal_data_clean_v1', JSON.stringify(portalData));
    } catch (e) {}
  }, [portalData]);

  useEffect(() => {
    try {
      localStorage.setItem('date_invite_data_v1', JSON.stringify(dateData));
    } catch (e) {}
  }, [dateData]);

  useEffect(() => {
    try {
      localStorage.setItem('site_settings_clean_v1', JSON.stringify(siteSettings));
    } catch (e) {}
  }, [siteSettings]);

  // Optional auto-redirect from '/' when Portal Utama is disabled and redirectWhenPortalDisabled is enabled
  useEffect(() => {
    if (routePath === '/' && siteSettings?.portal === false && siteSettings?.redirectWhenPortalDisabled) {
      const fallback = siteSettings.ado !== false ? '/ado' : siteSettings.adin !== false ? '/adin' : siteSettings.nikah !== false ? '/nikah' : null;
      if (fallback) navigateTo(fallback);
    }
  }, [routePath, siteSettings?.portal, siteSettings?.redirectWhenPortalDisabled, siteSettings?.ado, siteSettings?.adin, siteSettings?.nikah]);

  const handleToggleSiteStatus = async (siteKey, siteLabel) => {
    const nextVal = !(siteSettings[siteKey] !== false);
    const nextSettings = { ...DEFAULT_SITE_SETTINGS, ...siteSettings, [siteKey]: nextVal };
    setSiteSettings(nextSettings);
    await saveToBackend(data, adindaData, weddingData, portalData, true, nextSettings);
    showToast(`${siteLabel} sekarang ${nextVal ? 'DIAKTIFKAN ✅' : 'DINONAKTIFKAN ⛔'}`);
  };

  const handleSaveSiteSettingsConfig = async (customSettings = null) => {
    const merged = { ...DEFAULT_SITE_SETTINGS, ...(customSettings || siteSettings) };
    setSiteSettings(merged);
    await saveToBackend(data, adindaData, weddingData, portalData, true, merged);
    showToast('Pengaturan status & pesan website tersimpan ke MongoDB!');
  };

  // Persist to MongoDB Backend (Supports Riel, Adinda, Wedding, Portal, DateInvite & Site Visibility)
  const saveToBackend = async (nextRielData, nextAdindaData, nextWeddingData = null, nextPortalData = null, silent = false, nextSiteSettings = null, nextDateData = null) => {
    if (typeof nextWeddingData === 'boolean') {
      silent = nextWeddingData;
      nextWeddingData = null;
      nextPortalData = null;
    } else if (typeof nextPortalData === 'boolean') {
      silent = nextPortalData;
      nextPortalData = null;
    }
    if (nextWeddingData) {
      setWeddingData(nextWeddingData);
      try {
        localStorage.setItem('wedding_data_clean', JSON.stringify(nextWeddingData));
      } catch (e) {}
    }
    if (nextPortalData) {
      setPortalData(nextPortalData);
      try {
        localStorage.setItem('portal_data_clean_v1', JSON.stringify(nextPortalData));
      } catch (e) {}
    }
    if (nextDateData) {
      setDateData(nextDateData);
      try {
        localStorage.setItem('date_invite_data_v1', JSON.stringify(nextDateData));
      } catch (e) {}
    }
    if (nextSiteSettings) {
      setSiteSettings(nextSiteSettings);
      try {
        localStorage.setItem('site_settings_clean_v1', JSON.stringify(nextSiteSettings));
      } catch (e) {}
    }
    if (nextRielData) {
      setData(nextRielData);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRielData));
      } catch (e) {}
    }
    if (nextAdindaData) {
      setAdindaData(nextAdindaData);
      try {
        localStorage.setItem('adinda_portfolio_clean_v4', JSON.stringify(nextAdindaData));
      } catch (e) {}
    }
    try {
      const payload = {
        ...fullBundle,
        rielEmptywork: nextRielData || data,
        adinda: nextAdindaData || adindaData,
        wedding: nextWeddingData || weddingData,
        portal: nextPortalData || portalData,
        dateInvite: nextDateData || dateData,
        siteSettings: nextSiteSettings || siteSettings
      };
      setFullBundle(payload);
      const putRes = await fetch('/api/portfolio/bundle', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (putRes.status === 401) {
        setIsAdminAuthenticated(false);
        showToast('Sesi admin habis atau belum login. Silakan login ulang.', 'error');
        return;
      }
      if (!putRes.ok) {
        throw new Error('Save failed');
      }
      if (nextWeddingData) {
        await fetch('/api/portfolio/wedding', {
          method: 'PUT',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(nextWeddingData)
        }).catch(() => {});
      }
      if (nextPortalData) {
        await fetch('/api/portfolio/portal', {
          method: 'PUT',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(nextPortalData)
        }).catch(() => {});
      }
      if (!silent) showToast('Tersimpan ke MongoDB Database!');
    } catch (e) {
      if (!silent) showToast('Tersimpan di browser (Lokal)', 'warn');
    }
  };

  // Upload CV Document (PDF / DOC) - Supports both Riel and Adinda
  const handleCvUpload = async (e, targetPerson = 'riel') => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      showToast('Mengupload file CV ke server...', 'info');
      const formData = new FormData();
      formData.append('photos', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      const result = await res.json();
      if (result.uploaded && result.uploaded.length > 0) {
        const fileUrl = result.uploaded[0].url;
        if (targetPerson === 'adinda') {
          const nextAdinda = {
            ...adindaData,
            profile: {
              ...adindaData.profile,
              cvPdfUrl: fileUrl,
              cvFileName: file.name
            }
          };
          setAdindaData(nextAdinda);
          saveToBackend(data, nextAdinda);
          showToast(`File CV ${file.name} untuk Dinda berhasil di-upload dan aktif!`);
        } else {
          const nextData = {
            ...data,
            profile: {
              ...data.profile,
              cvPdfUrl: fileUrl,
              cvFileName: file.name
            }
          };
          setData(nextData);
          saveToBackend(nextData, adindaData);
          showToast(`File CV ${file.name} untuk Ado berhasil di-upload dan aktif!`);
        }
      } else {
        showToast('Gagal memproses file upload', 'warn');
      }
    } catch (err) {
      showToast('Gagal upload file CV: ' + err.message, 'warn');
    }
  };

  // Current Date
  const now = new Date();
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const currentMonthName = monthNames[now.getMonth()];
  const currentYearNum = now.getFullYear();

  // Dynamic Theme: Riel and Dinda have independent themes, flexible per profile!
  const currentPersona = (routePath === '/admin')
    ? adminProfileTarget
    : (routePath === '/adin' ? 'adinda' : routePath === '/ado' ? 'riel' : activePerson);

  const activeThemeId = (currentPersona === 'adinda')
    ? (adindaData?.themeId || 'rose')
    : (data?.themeId || 'matcha');

  const theme = PASTEL_THEMES[activeThemeId] || ((currentPersona === 'adinda') ? PASTEL_THEMES.rose : PASTEL_THEMES.matcha);

  // Layout helpers for dynamic Kotak vs Timeline (Admin-controlled only)
  const getRielLayout = (secId) => {
    if (data?.sectionLayouts?.[secId]) return data.sectionLayouts[secId];
    if (secId === 'works') return data.experienceLayout || 'grid';
    return 'grid';
  };

  const setRielLayout = (secId, layout) => {
    const nextLayouts = { ...(data?.sectionLayouts || {}), [secId]: layout };
    const next = { ...data, sectionLayouts: nextLayouts };
    if (secId === 'works') next.experienceLayout = layout;
    setData(next);
    setExperienceLayout(layout);
    saveToBackend(next, adindaData, true);
    showToast(`Format tampilan "${data.sectionTitles?.[secId] || secId}" diubah ke Model ${layout === 'grid' ? 'Kotak' : 'Timeline'}!`);
  };

  const getDindaLayout = (secId) => {
    if (adindaData?.sectionLayouts?.[secId]) return adindaData.sectionLayouts[secId];
    if (secId === 'adinda_experiences') return adindaData.experienceLayout || 'grid';
    return 'grid';
  };

  const setDindaLayout = (secId, layout) => {
    const nextLayouts = { ...(adindaData?.sectionLayouts || {}), [secId]: layout };
    const next = { ...adindaData, sectionLayouts: nextLayouts };
    if (secId === 'adinda_experiences') next.experienceLayout = layout;
    setAdindaData(next);
    setAdindaExperienceLayout(layout);
    saveToBackend(data, next, true);
    showToast(`Format tampilan "${adindaData.sectionTitles?.[secId] || secId}" diubah ke Model ${layout === 'grid' ? 'Kotak' : 'Timeline'}!`);
  };

  // Handle Admin Login (Verified Server-Side via HttpOnly Cookie)
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: loginUsername.trim(),
          password: loginPassword,
        }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        setIsAdminAuthenticated(true);
        setLoginPassword('');
        setLoginError('');
        showToast('Login berhasil! Sesi aman terenkripsi.');
      } else {
        setLoginError(body.error || 'Username atau password salah!');
      }
    } catch (_) {
      setLoginError('Gagal terhubung ke server.');
    }
  };

  const handleAdminLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'same-origin' });
    } catch (_) {}
    setIsAdminAuthenticated(false);
    setLoginUsername('');
    setLoginPassword('');
    showToast('Berhasil logout dari Admin.');
  };

  // Avatar Upload handler
  const handleAvatarFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('photos', file);
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      if (res.ok) {
        const result = await res.json();
        if (result.uploaded && result.uploaded[0] && result.uploaded[0].url) {
          const avatarUrl = result.uploaded[0].url;
          if (adminProfileTarget === 'adinda') {
            const next = {
              ...adindaData,
              profile: { ...adindaData.profile, avatarUrl }
            };
            setAdindaData(next);
            await saveToBackend(data, next);
            showToast('Foto profil Dinda berhasil diperbarui!');
          } else {
            const next = {
              ...data,
              profile: { ...data.profile, avatarUrl }
            };
            setData(next);
            await saveToBackend(next, adindaData);
            showToast('Foto profil Ado berhasil diperbarui!');
          }
          return;
        }
      }
    } catch (err) {}
    const reader = new FileReader();
    reader.onload = () => {
      const avatarUrl = reader.result;
      if (adminProfileTarget === 'adinda') {
        const next = {
          ...adindaData,
          profile: { ...adindaData.profile, avatarUrl }
        };
        setAdindaData(next);
        saveToBackend(data, next);
      } else {
        const next = {
          ...data,
          profile: { ...data.profile, avatarUrl }
        };
        setData(next);
        saveToBackend(next, adindaData);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleEventPhotoFile = (e) => {
    const file = e.target.files?.[0];
    if (!file || targetEventIdxForUpload === null) return;
    const reader = new FileReader();
    reader.onload = () => {
      const photoUrl = reader.result;
      const nextEvents = [...(adindaData.events || [])];
      const targetEv = nextEvents[targetEventIdxForUpload];
      if (targetEv) {
        const nextFotos = [...(targetEv.fotos || [])];
        nextFotos.push({
          url: photoUrl,
          caption: 'Dokumentasi ' + (targetEv.judul || 'Event')
        });
        nextEvents[targetEventIdxForUpload] = { ...targetEv, fotos: nextFotos };
        const updated = { ...adindaData, events: nextEvents };
        setAdindaData(updated);
        saveToBackend(data, updated, true);
        showToast('Foto berhasil ditambahkan ke galeri event!');
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleCampaignPhotoFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const photoUrl = reader.result;
      const updated = {
        ...adindaData,
        featuredCampaign: {
          ...(adindaData.featuredCampaign || {}),
          imageUrl: photoUrl,
          showImage: true
        }
      };
      setAdindaData(updated);
      saveToBackend(data, updated, true);
      showToast('Foto kampanye berhasil diupload!');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // Filtered Works
  const workCategories = ['All', 'Enterprise & Onsite', 'Government & WAN', 'Campus & ISP', 'Academic & IoT'];
  const filteredWorks = data.works.filter((w) =>
    workFilter === 'All' ? true : w.category === workFilter
  );
  const displayedWorks = showAllWorks ? filteredWorks : filteredWorks.slice(0, 4);

  const sharedNikahAudio = (
    <audio
      key="shared-nikah-audio"
      id="nikah-bg-audio"
      ref={nikahAudioRef}
      src={weddingData?.musicUrl || '/uploads/nikah/flowers.mp3'}
      preload="auto"
      loop
      playsInline
    />
  );

  const renderDisabledSiteNotice = (siteLabel) => {
    const activeLinks = [
      siteSettings.portal !== false && { path: '/', label: '🏠 Portal Utama (/)' },
      siteSettings.ado !== false && { path: '/ado', label: '⚡ Portofolio Ado (/ado)' },
      siteSettings.adin !== false && { path: '/adin', label: '🌸 Portofolio Dinda (/adin)' },
      siteSettings.nikah !== false && { path: '/nikah', label: '💍 Undangan Nikah (/nikah)' }
    ].filter(Boolean);

    return (
      <div className="min-h-screen bg-[#FDFBF7] bg-doodle-grid text-stone-800 flex items-center justify-center p-4 sm:p-8">
        <div className="max-w-lg w-full p-6 sm:p-8 rounded-3xl bg-white border-[3px] border-stone-900 doodle-shadow-lg text-center space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-100 border-2 border-stone-900 doodle-shadow flex items-center justify-center text-rose-600">
            <Power className="w-8 h-8" />
          </div>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 border-2 border-stone-900 text-xs font-black text-stone-900">
            {siteLabel}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-stone-900 leading-tight">
            {siteSettings.disabledTitle || DEFAULT_SITE_SETTINGS.disabledTitle}
          </h1>
          <p className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed">
            {siteSettings.disabledMessage || DEFAULT_SITE_SETTINGS.disabledMessage}
          </p>
          {activeLinks.length > 0 ? (
            <div className="pt-3 border-t-2 border-stone-200 space-y-2.5">
              <p className="text-[11px] font-black uppercase tracking-wider text-stone-400">
                Halaman yang Sedang Aktif:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {activeLinks.map((item) => (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => navigateTo(item.path)}
                    className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-emerald-700 text-white text-xs font-black border-2 border-stone-900 doodle-shadow cursor-pointer transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <p className="pt-2 text-xs font-bold text-stone-400">
              Semua halaman publik sedang nonaktif sementara.
            </p>
          )}
        </div>
      </div>
    );
  };

  // ==========================================================================
  // RENDER: /date ROUTE (SECRET CUTE DATE INVITATION PAGE)
  // ==========================================================================
  if (routePath.startsWith('/date')) {
    if (siteSettings.date === false) {
      return renderDisabledSiteNotice('💙 Ajakan Date (/date)');
    }
    return (
      <DateInvitePage
        dateData={dateData}
        fallbackWaPhone={data?.profile?.phone || ''}
      />
    );
  }

  // ==========================================================================
  // RENDER: /nikah ROUTE (WEDDING INVITATION WEBSITE)
  // ==========================================================================
  if (routePath.startsWith('/nikah')) {
    if (siteSettings.nikah === false) {
      return renderDisabledSiteNotice('💍 Undangan Pernikahan (/nikah)');
    }
    return (
      <>
        {sharedNikahAudio}
        <WeddingApp
          data={weddingData}
          navigateTo={navigateTo}
          audioRef={nikahAudioRef}
          manualPauseRef={nikahManualPauseRef}
          autoOpen={enteredNikahFromPortal}
          showHomeButton={siteSettings.portal !== false}
        />
      </>
    );
  }

  // ==========================================================================
  // RENDER: / ROOT PORTAL WELCOME PAGE (CUTE 2-BUTTON LANDING)
  // ==========================================================================
  if (routePath === '/') {
    if (siteSettings.portal === false) {
      return renderDisabledSiteNotice('🏠 Portal Utama (/)');
    }
    return (
      <>
        {sharedNikahAudio}
        <PortalWelcomePage
          navigateTo={navigateTo}
          portalData={portalData}
          weddingData={weddingData}
          rielData={data}
          adindaData={adindaData}
          siteSettings={siteSettings}
        />
      </>
    );
  }

  // ==========================================================================
  // RENDER: /admin ROUTE (SECRET CMS DASHBOARD)
  // ==========================================================================

  if (routePath === '/admin') {
    return (
      <div data-lenis-prevent="true" className={`min-h-screen ${theme.pageBg} bg-doodle-grid text-stone-800 pb-20`}>
        {/* Cattleya Doodle Loading Screen */}
        {isLoading && <CattleyaLoadingScreen />}

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-amber-50 px-5 py-3 rounded-2xl border-2 border-stone-700 doodle-shadow flex items-center gap-2.5 text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{toast.msg}</span>
          </div>
        )}

        {/* Top Bar */}
        <nav className={`sticky top-0 z-40 ${theme.cardBg}/95 backdrop-blur-md border-b-2 border-stone-800 px-4 sm:px-8 py-3.5`}>
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${theme.primaryBtn} flex items-center justify-center font-black text-lg border-2 border-stone-800 doodle-shadow`}>
                {adminProfileTarget === 'riel' ? 'MR' : adminProfileTarget === 'adinda' ? 'AP' : adminProfileTarget === 'nikah' ? '💍' : adminProfileTarget === 'date' ? '💙' : '🏠'}
              </div>
              <div>
                <h1 className="font-extrabold text-stone-900 text-base sm:text-lg flex items-center gap-2">
                  <span>Portfolio CMS</span>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full border border-stone-700 font-mono-code font-bold ${theme.highlightSoft}`}>
                    {adminProfileTarget === 'riel'
                      ? '⚡ Mardonius Riel (Ado)'
                      : adminProfileTarget === 'adinda'
                      ? '🌸 Adinda Permatasiwi (Dinda)'
                      : adminProfileTarget === 'nikah'
                      ? '💍 Undangan Nikah (/nikah)'
                      : adminProfileTarget === 'date'
                      ? '💙 Ajakan Date (/date)'
                      : '🏠 Portal Utama (/)'}
                  </span>
                </h1>
                <p className="text-xs text-stone-500">Kelola isi website & sinkronisasi otomatis ke MongoDB</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  navigateTo(
                    adminProfileTarget === 'riel'
                      ? '/ado'
                      : adminProfileTarget === 'adinda'
                      ? '/adin'
                      : adminProfileTarget === 'nikah'
                      ? '/nikah'
                      : '/'
                  )
                }
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold ${theme.secondaryBtn} doodle-shadow flex items-center gap-1.5 cursor-pointer`}
              >
                <Eye className="w-4 h-4" />
                <span>
                  Lihat Website (
                  {adminProfileTarget === 'riel'
                    ? '/ado'
                    : adminProfileTarget === 'adinda'
                    ? '/adin'
                    : adminProfileTarget === 'nikah'
                    ? '/nikah'
                    : '/'}
                  )
                </span>
              </button>
              {isAdminAuthenticated && (
                <button
                  type="button"
                  onClick={handleAdminLogout}
                  className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-rose-100 hover:bg-rose-200 text-rose-900 border-2 border-stone-800 doodle-shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              )}
            </div>
          </div>
        </nav>

        {/* LOGIN GATE IF NOT AUTHENTICATED */}
        {!isAdminAuthenticated ? (
          <div className="max-w-md mx-auto mt-16 px-4">
            <div className={`relative ${theme.cardBg} border-2 border-stone-800 rounded-3xl p-8 doodle-shadow-lg`}>
              <PaperTape className="absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-2" />
              <div className="flex items-center justify-between mb-6 mt-2">
                <div className="flex items-center gap-2">
                  <Lock className={`w-6 h-6 ${theme.accentText}`} />
                  <h2 className="text-2xl font-black text-stone-900">Admin Login</h2>
                </div>
                <div className="flex gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 border border-stone-800" />
                  <span className="w-3.5 h-3.5 rounded-full bg-amber-400 border border-stone-800" />
                  <span className="w-3.5 h-3.5 rounded-full bg-rose-500 border border-stone-800" />
                </div>
              </div>

              <p className="text-sm text-stone-600 mb-6">
                Masukkan kredensial admin untuk mengelola portofolio <strong className="text-stone-900">Mardonius Riel</strong> dan <strong className="text-stone-900">Adinda Permatasiwi</strong>.
              </p>

              {loginError && (
                <div className="mb-4 p-3.5 rounded-2xl bg-rose-100 border-2 border-rose-800 text-rose-900 text-xs font-bold">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleAdminLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-stone-700 mb-1.5">
                    Username
                  </label>
                  <input
                    type="text"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    placeholder="Username..."
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-semibold focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-stone-700 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Password..."
                    className="w-full px-4 py-3 rounded-xl bg-stone-50 border-2 border-stone-800 text-sm font-semibold focus:outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className={`w-full py-3.5 rounded-xl font-extrabold text-sm ${theme.primaryBtn} doodle-shadow flex items-center justify-center gap-2 cursor-pointer mt-2`}
                >
                  <Lock className="w-4 h-4" />
                  <span>Masuk ke Dashboard CMS</span>
                </button>
              </form>

              <p className="mt-5 text-center text-xs text-stone-500 font-medium">
                Portfolio CMS — Private Access
              </p>
            </div>
          </div>
        ) : (
          /* AUTHENTICATED CMS DASHBOARD */
          <div className="max-w-6xl mx-auto px-4 sm:px-8 mt-8">
            {/* Hidden Inputs for File Uploads */}
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarFileChange}
              className="hidden"
            />
            <input
              ref={eventPhotoInputRef}
              type="file"
              accept="image/*"
              onChange={handleEventPhotoFile}
              className="hidden"
            />
            <input
              ref={campaignPhotoInputRef}
              type="file"
              accept="image/*"
              onChange={handleCampaignPhotoFile}
              className="hidden"
            />

            {/* GLOBAL WEBSITE ENABLE / DISABLE CONTROLS */}
            <div className="mb-5 p-3.5 sm:p-4 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-xs sm:text-sm font-black text-stone-900 flex items-center gap-2">
                    <Power className="w-4 h-4 text-emerald-600" />
                    <span>Status Aktif Website (Enable / Disable)</span>
                  </h2>
                  <p className="text-[11px] text-stone-500">
                    Aktifkan atau nonaktifkan masing-masing website secara fleksibel. Website nonaktif otomatis tersembunyi di Portal & menampilkan info nonaktif jika diakses langsung.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDisabledConfig((prev) => !prev)}
                  className="self-start sm:self-auto px-3 py-1.5 rounded-xl text-[11px] font-black bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 cursor-pointer whitespace-nowrap"
                >
                  {showDisabledConfig ? 'Tutup Pengaturan Pesan ▲' : '⚙️ Atur Pesan Nonaktif ▼'}
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-5 gap-2.5">
                {[
                  { key: 'portal', label: 'Portal Utama', path: '/', emoji: '🏠' },
                  { key: 'nikah', label: 'Undangan Nikah', path: '/nikah', emoji: '💍' },
                  { key: 'ado', label: 'Portofolio Ado', path: '/ado', emoji: '⚡' },
                  { key: 'adin', label: 'Portofolio Dinda', path: '/adin', emoji: '🌸' },
                  { key: 'date', label: 'Ajakan Date', path: '/date', emoji: '💙' }
                ].map((site) => {
                  const isOn = siteSettings[site.key] !== false;
                  return (
                    <button
                      key={site.key}
                      type="button"
                      onClick={() => handleToggleSiteStatus(site.key, `${site.emoji} ${site.label} (${site.path})`)}
                      data-testid={`site-toggle-${site.key}`}
                      className={`p-2.5 sm:p-3 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        isOn
                          ? 'bg-emerald-50/80 border-stone-900 hover:bg-emerald-100/80 doodle-shadow'
                          : 'bg-stone-100 border-stone-400 hover:bg-rose-50/70 opacity-85'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-black text-stone-900 truncate">
                          {site.emoji} {site.label}
                        </div>
                        <div className="text-[10px] font-mono text-stone-500 truncate">{site.path}</div>
                      </div>
                      <span
                        className={`shrink-0 px-2 py-1 rounded-lg text-[10px] font-black border ${
                          isOn
                            ? 'bg-emerald-600 text-white border-stone-900'
                            : 'bg-rose-600 text-white border-rose-800'
                        }`}
                      >
                        {isOn ? 'ON' : 'OFF'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {showDisabledConfig && (
                <div className="mt-3 pt-3 border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-1">
                      Judul Halaman Saat Website Nonaktif
                    </label>
                    <input
                      type="text"
                      value={siteSettings.disabledTitle || ''}
                      onChange={(e) => setSiteSettings({ ...siteSettings, disabledTitle: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold text-stone-800 bg-white outline-none focus:border-stone-900"
                      placeholder="Website Sedang Dinonaktifkan"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-1">
                      Pesan Untuk Pengunjung
                    </label>
                    <input
                      type="text"
                      value={siteSettings.disabledMessage || ''}
                      onChange={(e) => setSiteSettings({ ...siteSettings, disabledMessage: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium text-stone-800 bg-white outline-none focus:border-stone-900"
                      placeholder="Halaman ini sementara dinonaktifkan..."
                    />
                  </div>
                  <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-stone-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(siteSettings.redirectWhenPortalDisabled)}
                        onChange={(e) => setSiteSettings({ ...siteSettings, redirectWhenPortalDisabled: e.target.checked })}
                        className="rounded border-stone-400"
                      />
                      <span>Jika Portal (/) OFF, langsung alihkan pengunjung ke website aktif pertama</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => handleSaveSiteSettingsConfig()}
                      className="px-4 py-1.5 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-black border border-stone-900 cursor-pointer self-start sm:self-auto"
                    >
                      Simpan Pengaturan Pesan
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* MASTER PERSONA SWITCHER & GLOBAL SAVE BUTTON */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-6 p-3 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow-lg">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAdminProfileTarget('riel');
                    setAdminTab('profile');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 ${
                    adminProfileTarget === 'riel'
                      ? 'bg-stone-900 text-white doodle-shadow'
                      : 'bg-stone-100 text-stone-700 hover:text-stone-900 hover:bg-stone-200'
                  }`}
                >
                  <span>⚡ Portofolio Mardonius Riel (Ado)</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${siteSettings.ado !== false ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                    {siteSettings.ado !== false ? 'Aktif' : 'Off'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAdminProfileTarget('adinda');
                    setAdminTab('adinda_profile');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 ${
                    adminProfileTarget === 'adinda'
                      ? `${theme.primaryBtn} doodle-shadow`
                      : 'bg-stone-100 text-stone-700 hover:text-stone-900 hover:bg-stone-200'
                  }`}
                >
                  <span>🌸 Portofolio Adinda Permatasiwi (Dinda)</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${siteSettings.adin !== false ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                    {siteSettings.adin !== false ? 'Aktif' : 'Off'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAdminProfileTarget('nikah');
                    setAdminTab('nikah_main');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 ${
                    adminProfileTarget === 'nikah'
                      ? 'bg-amber-500 text-stone-900 border-2 border-stone-900 doodle-shadow'
                      : 'bg-stone-100 text-stone-700 hover:text-stone-900 hover:bg-stone-200'
                  }`}
                >
                  <span>💍 Undangan Pernikahan (/nikah)</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${siteSettings.nikah !== false ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                    {siteSettings.nikah !== false ? 'Aktif' : 'Off'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAdminProfileTarget('portal');
                    setAdminTab('portal_main');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 ${
                    adminProfileTarget === 'portal'
                      ? 'bg-rose-500 text-white border-2 border-stone-900 doodle-shadow'
                      : 'bg-stone-100 text-stone-700 hover:text-stone-900 hover:bg-stone-200'
                  }`}
                >
                  <span>🏠 Portal Utama (/)</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${siteSettings.portal !== false ? 'bg-emerald-500 text-white' : 'bg-stone-800 text-rose-200'}`}>
                    {siteSettings.portal !== false ? 'Aktif' : 'Off'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAdminProfileTarget('date');
                    setAdminTab('date_main');
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center gap-2 ${
                    adminProfileTarget === 'date'
                      ? 'bg-sky-600 text-white border-2 border-stone-900 doodle-shadow'
                      : 'bg-stone-100 text-stone-700 hover:text-stone-900 hover:bg-stone-200'
                  }`}
                >
                  <span>💙 Ajakan Date (/date)</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-black ${siteSettings.date !== false ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                    {siteSettings.date !== false ? 'Aktif' : 'Off'}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2 self-end md:self-auto">
                {adminProfileTarget === 'date' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('Reset seluruh isi halaman /date ke format awal?')) {
                          saveToBackend(data, adindaData, weddingData, portalData, false, siteSettings, INITIAL_DATE_DATA);
                          showToast('Data /date di-reset ke default.');
                        }
                      }}
                      className="px-3 py-2 rounded-xl text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset /date</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.open('/date', '_blank')}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-sky-500 hover:bg-sky-600 text-white border-2 border-stone-800 doodle-shadow flex items-center gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Preview /date ↗</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => saveToBackend(data, adindaData, weddingData, portalData, false, siteSettings, dateData)}
                      className="px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-stone-900 doodle-shadow flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Simpan /date</span>
                    </button>
                  </>
                ) : adminProfileTarget === 'portal' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('Reset seluruh isi Portal Utama (/) ke format awal?')) {
                          saveToBackend(data, adindaData, weddingData, INITIAL_PORTAL_DATA);
                          showToast('Data Portal Utama di-reset ke default.');
                        }
                      }}
                      className="px-3 py-2 rounded-xl text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Portal</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.open('/', '_blank')}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-500 text-stone-900 border-2 border-stone-800 doodle-shadow flex items-center gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Preview / ↗</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => saveToBackend(data, adindaData, weddingData, portalData)}
                      className="px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-stone-900 doodle-shadow flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Simpan Portal Utama</span>
                    </button>
                  </>
                ) : adminProfileTarget === 'nikah' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('Reset seluruh isi undangan pernikahan ke format awal?')) {
                          saveToBackend(data, adindaData, INITIAL_WEDDING_DATA);
                          showToast('Data undangan pernikahan di-reset ke default.');
                        }
                      }}
                      className="px-3 py-2 rounded-xl text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Undangan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.open('/nikah', '_blank')}
                      className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-400 hover:bg-amber-500 text-stone-900 border-2 border-stone-800 doodle-shadow flex items-center gap-1.5 cursor-pointer"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Preview /nikah ↗</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => saveToBackend(data, adindaData, weddingData)}
                      className="px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-stone-900 doodle-shadow flex items-center gap-2 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Simpan Undangan Nikah</span>
                    </button>
                  </>
                ) : (
                  <>
                <button
                  type="button"
                  onClick={() => {
                    if (adminProfileTarget === 'riel') {
                      if (window.confirm('Reset data Mardonius Riel ke default?')) {
                        saveToBackend(INITIAL_RIEL_DATA, adindaData);
                      }
                    } else {
                      if (window.confirm('Reset data Adinda Permatasiwi ke default?')) {
                        saveToBackend(data, INITIAL_ADINDA_DATA);
                      }
                    }
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-bold bg-amber-100 hover:bg-amber-200 text-amber-900 border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer"
                  title="Reset data persona yang sedang aktif ke nilai default"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Default ({adminProfileTarget === 'riel' ? 'Ado' : 'Dinda'})</span>
                </button>
                <button
                  type="button"
                  onClick={() => saveToBackend(data, adindaData)}
                  className="px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-stone-900 doodle-shadow flex items-center gap-2 cursor-pointer"
                  title="Simpan seluruh perubahan Ado dan Dinda langsung ke MongoDB"
                >
                  <Save className="w-4 h-4" />
                  <span>Simpan Semua ke MongoDB</span>
                </button>
                  </>
                )}
              </div>
            </div>

            {/* Admin Content for Portal vs Wedding vs Date vs Portfolios */}
            {adminProfileTarget === 'date' ? (
              <DateAdminCMS
                dateData={dateData}
                setDateData={setDateData}
                saveDateToBackend={(next) => saveToBackend(data, adindaData, weddingData, portalData, false, siteSettings, next || dateData)}
                showToast={showToast}
              />
            ) : adminProfileTarget === 'portal' ? (
              <PortalAdminCMS
                portalData={portalData}
                setPortalData={setPortalData}
                savePortalToBackend={(next) => saveToBackend(data, adindaData, weddingData, next || portalData)}
                rielData={data}
                adindaData={adindaData}
                weddingData={weddingData}
                showToast={showToast}
              />
            ) : adminProfileTarget === 'nikah' ? (
              <WeddingAdminCMS
                weddingData={weddingData}
                setWeddingData={setWeddingData}
                saveWeddingToBackend={(next) => saveToBackend(data, adindaData, next || weddingData)}
                showToast={showToast}
                navigateTo={navigateTo}
              />
            ) : (
              <>
            {/* Dynamic Admin Navigation Tabs (Numbers, order & titles dynamically editable) */}
            {(() => {
              const dindaSecOrder = (adindaData.sectionOrder && adindaData.sectionOrder.length > 0)
                ? adindaData.sectionOrder
                : ['adinda_metrics', 'adinda_events', 'adinda_experiences', 'adinda_education'];
              const rielSecOrder = (data.sectionOrder && data.sectionOrder.length > 0)
                ? data.sectionOrder
                : ['featured', 'works', 'partof', 'matrix'];

              const defaultTitles = adminProfileTarget === 'adinda' ? {
                adinda_profile: 'Hero & Profile (Dinda)',
                adinda_metrics: 'Highlight & Metrik Kampanye',
                adinda_experiences: 'Work Experiences',
                adinda_events: 'Event & Brand Activations',
                adinda_education: 'Education & Skills'
              } : {
                profile: 'Hero & Profile',
                theme: 'Pastel Themes',
                featured: 'Featured Role (BPJAMSOSTEK)',
                works: 'Work Experiences',
                partof: 'Education & Certs',
                matrix: 'Tech & Skill Matrix'
              };

              const getTitle = (id) => {
                if (adminProfileTarget === 'adinda') {
                  return adindaData.sectionTitles?.[id] || defaultTitles[id] || id;
                }
                return data.sectionTitles?.[id] || defaultTitles[id] || id;
              };

              const handleUpdateTitle = (id, val) => {
                if (adminProfileTarget === 'adinda') {
                  const nextTitles = { ...(adindaData.sectionTitles || defaultTitles), [id]: val };
                  const nextAdinda = { ...adindaData, sectionTitles: nextTitles };
                  setAdindaData(nextAdinda);
                  saveToBackend(data, nextAdinda, true);
                } else {
                  const nextTitles = { ...(data.sectionTitles || defaultTitles), [id]: val };
                  const nextRiel = { ...data, sectionTitles: nextTitles };
                  setData(nextRiel);
                  saveToBackend(nextRiel, adindaData, true);
                }
              };

              const dynamicTabs = adminProfileTarget === 'adinda' ? [
                { id: 'adinda_profile', label: `1. ${getTitle('adinda_profile')}` },
                { id: 'adinda_theme', label: `2. Pastel Themes (Dinda)` },
                ...dindaSecOrder.map((secId, i) => {
                  const count = secId === 'adinda_events'
                    ? (adindaData.events || []).length
                    : secId === 'adinda_experiences'
                    ? (adindaData.profile.experiences || []).length
                    : null;
                  return {
                    id: secId,
                    label: `${i + 3}. ${getTitle(secId)}${count !== null ? ` (${count})` : ''}`
                  };
                })
              ] : [
                { id: 'profile', label: `1. ${getTitle('profile')}` },
                { id: 'theme', label: `2. ${getTitle('theme')}` },
                ...rielSecOrder.map((secId, i) => {
                  const count = secId === 'works'
                    ? data.works.length
                    : secId === 'partof'
                    ? data.partOf.length
                    : null;
                  return {
                    id: secId,
                    label: `${i + 3}. ${getTitle(secId)}${count !== null ? ` (${count})` : ''}`
                  };
                })
              ];

              const customList = adminProfileTarget === 'adinda' ? (adindaData.customSections || []) : (data.customSections || []);

              const defaultSectionsMeta = adminProfileTarget === 'adinda' ? {
                adinda_metrics: { desc: '4 Kotak Statistik & Featured Card', badge: 'Metrik' },
                adinda_events: { desc: 'Galeri Foto & Aktivasi Brand', badge: `${(adindaData.events || []).length} Event` },
                adinda_experiences: { desc: 'Riwayat Karir & Kepemimpinan', badge: `${(adindaData.profile.experiences || []).length} Karir` },
                adinda_education: { desc: 'Pendidikan Akademik & Keahlian', badge: 'Akademik' }
              } : {
                featured: { desc: 'BPJAMSOSTEK Wireless Operations', badge: 'BPJS' },
                works: { desc: 'Riwayat Karir Onsite Network', badge: `${data.works.length} Karir` },
                partof: { desc: 'Pendidikan & Lisensi Sertifikasi', badge: `${data.partOf.length} Item` },
                matrix: { desc: 'Matriks Keahlian & Kontroller', badge: 'Matriks' }
              };

              const currentSectionsMeta = { ...defaultSectionsMeta };
              customList.forEach((cs) => {
                currentSectionsMeta[cs.id] = {
                  desc: cs.subtitle || 'Section Kustom Fleksibel (Template)',
                  badge: cs.badge || 'KUSTOM',
                  isCustom: true
                };
              });

              const handleAddCustomSection = () => {
                const newId = `custom_${Date.now()}`;
                const customCount = customList.length + 1;
                const newTitle = `Section Baru #${customCount}`;
                const newSec = {
                  id: newId,
                  title: newTitle,
                  subtitle: 'Deskripsi sub-judul kustom yang dapat diedit fleksibel.',
                  badge: 'KUSTOM',
                  layout: 'grid',
                  items: [
                    {
                      id: `item_${Date.now()}_1`,
                      title: 'Contoh Item / Proyek Pertama',
                      subtitle: 'Peran / Klien / Kategori',
                      date: '2024 - Sekarang',
                      description: 'Tuliskan deskripsi lengkap atau poin-poin pencapaian di sini.\nFleksibel seperti WordPress!',
                      tags: 'Template, Portofolio, Kustom',
                      image: '',
                      link: ''
                    }
                  ]
                };

                if (adminProfileTarget === 'adinda') {
                  const nextCustom = [...(adindaData.customSections || []), newSec];
                  const nextOrder = [...dindaSecOrder, newId];
                  const nextTitles = { ...(adindaData.sectionTitles || defaultTitles), [newId]: newTitle };
                  const nextLayouts = { ...(adindaData.sectionLayouts || {}), [newId]: 'grid' };
                  const nextAdinda = { ...adindaData, customSections: nextCustom, sectionOrder: nextOrder, sectionTitles: nextTitles, sectionLayouts: nextLayouts };
                  setAdindaData(nextAdinda);
                  saveToBackend(data, nextAdinda, true);
                } else {
                  const nextCustom = [...(data.customSections || []), newSec];
                  const nextOrder = [...rielSecOrder, newId];
                  const nextTitles = { ...(data.sectionTitles || defaultTitles), [newId]: newTitle };
                  const nextLayouts = { ...(data.sectionLayouts || {}), [newId]: 'grid' };
                  const nextRiel = { ...data, customSections: nextCustom, sectionOrder: nextOrder, sectionTitles: nextTitles, sectionLayouts: nextLayouts };
                  setData(nextRiel);
                  saveToBackend(nextRiel, adindaData, true);
                }
                setAdminTab(newId);
                showToast(`Section "${newTitle}" berhasil ditambahkan! Silakan edit kontennya.`);
              };

              const handleDeleteCustomSection = (secId) => {
                if (!window.confirm('Apakah kamu yakin ingin menghapus section ini beserta seluruh isinya?')) return;
                if (adminProfileTarget === 'adinda') {
                  const nextCustom = (adindaData.customSections || []).filter(s => s.id !== secId);
                  const nextOrder = (adindaData.sectionOrder || []).filter(id => id !== secId);
                  const nextTitles = { ...(adindaData.sectionTitles || {}) };
                  delete nextTitles[secId];
                  const nextAdinda = { ...adindaData, customSections: nextCustom, sectionOrder: nextOrder, sectionTitles: nextTitles };
                  setAdindaData(nextAdinda);
                  saveToBackend(data, nextAdinda, true);
                } else {
                  const nextCustom = (data.customSections || []).filter(s => s.id !== secId);
                  const nextOrder = (data.sectionOrder || []).filter(id => id !== secId);
                  const nextTitles = { ...(data.sectionTitles || {}) };
                  delete nextTitles[secId];
                  const nextRiel = { ...data, customSections: nextCustom, sectionOrder: nextOrder, sectionTitles: nextTitles };
                  setData(nextRiel);
                  saveToBackend(nextRiel, adindaData, true);
                }
                setAdminTab(adminProfileTarget === 'adinda' ? 'adinda_profile' : 'profile');
                showToast('Section kustom berhasil dihapus!');
              };

              const currentActiveOrder = adminProfileTarget === 'adinda' ? dindaSecOrder : rielSecOrder;

              const handleShiftSection = (idx, dir) => {
                if (adminProfileTarget === 'adinda') {
                  const nextOrder = moveItem(dindaSecOrder, idx, dir);
                  const nextAdinda = { ...adindaData, sectionOrder: nextOrder };
                  setAdindaData(nextAdinda);
                  saveToBackend(data, nextAdinda, true);
                  showToast('Urutan section Adinda berhasil dipindahkan!');
                } else {
                  const nextOrder = moveItem(rielSecOrder, idx, dir);
                  const nextRiel = { ...data, sectionOrder: nextOrder };
                  setData(nextRiel);
                  saveToBackend(nextRiel, adindaData, true);
                  showToast('Urutan section Ado berhasil dipindahkan!');
                }
              };

              const handleSectionDrop = (fromIdx, toIdx) => {
                if (fromIdx === null || toIdx === null || fromIdx === toIdx) return;
                if (adminProfileTarget === 'adinda') {
                  const currentOrder = [...dindaSecOrder];
                  const [moved] = currentOrder.splice(fromIdx, 1);
                  currentOrder.splice(toIdx, 0, moved);
                  const nextAdinda = { ...adindaData, sectionOrder: currentOrder };
                  setAdindaData(nextAdinda);
                  saveToBackend(data, nextAdinda, true);
                  showToast('Urutan section berhasil diubah via Drag & Drop!');
                } else {
                  const currentOrder = [...rielSecOrder];
                  const [moved] = currentOrder.splice(fromIdx, 1);
                  currentOrder.splice(toIdx, 0, moved);
                  const nextRiel = { ...data, sectionOrder: currentOrder };
                  setData(nextRiel);
                  saveToBackend(nextRiel, adindaData, true);
                  showToast('Urutan section berhasil diubah via Drag & Drop!');
                }
              };

              return (
                <div className="space-y-4 mb-8">
                  {/* Tab Navigation Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    {dynamicTabs.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setAdminTab(t.id)}
                        className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold border-2 border-stone-800 transition-all cursor-pointer ${
                          adminTab === t.id
                            ? `${theme.primaryBtn} doodle-shadow`
                            : 'bg-white text-stone-700 hover:bg-stone-100'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  {/* VISUAL SECTION ORDER CONTROL BAR (WITH DRAG & DROP & EDITABLE TITLES) */}
                  <div className="p-4 sm:p-6 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-stone-200 pb-3">
                      <div>
                        <div className="text-xs sm:text-sm font-black uppercase text-stone-900 flex items-center gap-2">
                          <Layers className={`w-4 h-4 ${theme.accentText}`} />
                          <span>Atur Urutan & Nama Judul Section ({adminProfileTarget === 'riel' ? 'Ado' : 'Dinda'})</span>
                        </div>
                        <p className="text-[11px] text-stone-600 font-medium mt-0.5">
                          Tarik & lepas (<strong>Drag & Drop</strong>) kartu untuk menyusun urutan, atau klik ◀ / ▶. Kamu juga bisa <strong>mengedit nama judul</strong> masing-masing section langsung di dalam kartu!
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={handleAddCustomSection}
                          className="px-3.5 py-1.5 rounded-xl text-xs font-black bg-stone-900 hover:bg-black text-white border-2 border-stone-800 doodle-shadow flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
                          title="Tambah Judul/Section Baru dengan Template Fleksibel (Ala WordPress)"
                        >
                          <Plus className="w-3.5 h-3.5 text-amber-300" />
                          <span>+ Tambah Section Baru</span>
                        </button>
                        <span className="px-3 py-1.5 rounded-xl text-[10px] font-black bg-rose-100 text-rose-900 border border-rose-300 flex items-center gap-1">
                          <GripVertical className="w-3 h-3" />
                          <span>Drag & Drop Aktif</span>
                        </span>
                      </div>
                    </div>

                    {/* Section #1: Hero & Profile (Fixed at Top, but Name is Editable!) */}
                    <div className="p-3.5 rounded-2xl border-2 border-stone-800 bg-[#FFFDFB] doodle-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-stone-900 text-white text-xs font-black flex items-center justify-center font-mono shrink-0">
                          #1
                        </span>
                        <div className="flex-1">
                          <span className="text-[10px] font-mono-code font-bold uppercase text-stone-500">
                            Section Utama (Header / Hero)
                          </span>
                          <div className="flex items-center gap-2 mt-0.5">
                            <div className="flex items-center gap-1.5 bg-white rounded-xl border border-stone-300 px-2.5 py-1 focus-within:border-stone-800 focus-within:ring-1 focus-within:ring-stone-800 shadow-sm">
                              <Edit3 className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                              <input
                                type="text"
                                value={getTitle(adminProfileTarget === 'adinda' ? 'adinda_profile' : 'profile')}
                                onChange={(e) => handleUpdateTitle(adminProfileTarget === 'adinda' ? 'adinda_profile' : 'profile', e.target.value)}
                                className="w-48 sm:w-64 text-xs font-black text-stone-900 bg-transparent outline-none"
                                placeholder="Judul Hero & Profile..."
                              />
                            </div>
                            <span className="text-[10px] text-stone-400 italic hidden sm:inline">(Tampil di tab 1)</span>
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAdminTab(adminProfileTarget === 'adinda' ? 'adinda_profile' : 'profile')}
                        className="self-start sm:self-auto px-3 py-1.5 rounded-xl bg-white hover:bg-stone-100 border border-stone-800 text-xs font-extrabold text-stone-800 cursor-pointer flex items-center gap-1"
                      >
                        <span>Edit Konten Hero</span>
                        <span>➔</span>
                      </button>
                    </div>

                    {/* Draggable Reorderable Section Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                      {currentActiveOrder.map((secId, idx) => {
                        const meta = currentSectionsMeta[secId] || { desc: '', badge: '' };
                        const isCurrentActiveTab = adminTab === secId;
                        const isDragging = draggedSectionIdx === idx;
                        const isDragOver = dragOverSectionIdx === idx && draggedSectionIdx !== idx;

                        return (
                          <div
                            key={secId}
                            draggable={true}
                            onDragStart={(e) => {
                              setDraggedSectionIdx(idx);
                              e.dataTransfer.effectAllowed = 'move';
                            }}
                            onDragOver={(e) => {
                              e.preventDefault();
                              e.dataTransfer.dropEffect = 'move';
                              if (dragOverSectionIdx !== idx) setDragOverSectionIdx(idx);
                            }}
                            onDragEnter={(e) => {
                              e.preventDefault();
                              setDragOverSectionIdx(idx);
                            }}
                            onDragLeave={() => {
                              if (dragOverSectionIdx === idx) setDragOverSectionIdx(null);
                            }}
                            onDrop={(e) => {
                              e.preventDefault();
                              handleSectionDrop(draggedSectionIdx, idx);
                              setDraggedSectionIdx(null);
                              setDragOverSectionIdx(null);
                            }}
                            onDragEnd={() => {
                              setDraggedSectionIdx(null);
                              setDragOverSectionIdx(null);
                            }}
                            className={`p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between cursor-grab active:cursor-grabbing select-none ${
                              isDragging
                                ? 'opacity-30 border-dashed border-stone-500 scale-95 bg-stone-100/50 shadow-inner'
                                : isDragOver
                                ? `ring-4 ring-stone-400 ${theme.cardBorder} scale-[1.03] ${theme.highlightSoft} shadow-2xl z-20`
                                : isCurrentActiveTab
                                ? `border-2 border-stone-900 ${theme.highlightSoft} doodle-shadow`
                                : 'border-stone-800 bg-stone-50/70 hover:bg-stone-100 hover:shadow-md'
                            }`}
                          >
                            <div>
                              {/* Header Card: Number + Drag Grip + Badge */}
                              <div className="flex items-center justify-between gap-1 mb-2.5">
                                <div className="flex items-center gap-1.5">
                                  <span className="w-6 h-6 rounded-lg bg-stone-900 text-white text-xs font-black flex items-center justify-center font-mono">
                                    #{adminProfileTarget === 'adinda' ? idx + 2 : idx + 3}
                                  </span>
                                  <div
                                    className="px-1.5 py-0.5 rounded-md bg-stone-200 hover:bg-stone-300 text-stone-700 text-[10px] font-black flex items-center gap-0.5 cursor-grab active:cursor-grabbing"
                                    title="Tahan & geser untuk Drag and Drop"
                                  >
                                    <GripVertical className="w-3 h-3 text-stone-600" />
                                    <span>Drag</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                                    meta.isCustom ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-stone-200 text-stone-800'
                                  }`}>
                                    {meta.badge}
                                  </span>
                                  {secId.startsWith('custom_') && (
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteCustomSection(secId);
                                      }}
                                      className="p-1 rounded-md bg-white hover:bg-rose-100 text-rose-600 border border-rose-300 transition-colors cursor-pointer"
                                      title="Hapus Section Kustom Ini"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              {/* Editable Section Title Input */}
                              <div className="my-2" onClick={(e) => e.stopPropagation()}>
                                <label className="block text-[9px] font-extrabold uppercase text-stone-500 mb-0.5">
                                  Nama Judul Section
                                </label>
                                <div className="flex items-center gap-1.5 bg-white rounded-xl border border-stone-300 px-2 py-1 focus-within:border-stone-800 focus-within:ring-1 focus-within:ring-stone-800 shadow-sm">
                                  <Edit3 className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                                  <input
                                    type="text"
                                    value={getTitle(secId)}
                                    onChange={(e) => handleUpdateTitle(secId, e.target.value)}
                                    className="w-full text-xs font-black text-stone-900 bg-transparent outline-none"
                                    placeholder="Nama judul section..."
                                    title="Klik untuk mengubah nama judul section ini"
                                  />
                                </div>
                              </div>

                              <p className="text-[10px] text-stone-500 leading-snug mb-1">
                                {meta.desc}
                              </p>
                            </div>

                            {/* Actions: Edit Content + 1-Click Move Buttons */}
                            <div className="pt-2 mt-2 border-t border-stone-200 space-y-2">
                              <button
                                type="button"
                                onClick={() => setAdminTab(secId)}
                                className={`w-full py-1 rounded-xl text-[11px] font-extrabold border border-stone-700 transition-colors cursor-pointer ${
                                  isCurrentActiveTab
                                    ? 'bg-stone-900 text-white'
                                    : 'bg-white hover:bg-stone-200 text-stone-800'
                                }`}
                              >
                                Edit Konten ➔
                              </button>

                              <div className="flex items-center justify-between gap-1.5">
                                <button
                                  type="button"
                                  disabled={idx === 0}
                                  onClick={() => handleShiftSection(idx, -1)}
                                  className="flex-1 py-1 rounded-xl bg-white hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-800 text-stone-800 text-[10px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                                  title="Geser Maju / Geser Kiri"
                                >
                                  <ChevronLeft className="w-3 h-3" />
                                  <span>Maju</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={idx === currentActiveOrder.length - 1}
                                  onClick={() => handleShiftSection(idx, 1)}
                                  className="flex-1 py-1 rounded-xl bg-white hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-800 text-stone-800 text-[10px] font-extrabold flex items-center justify-center gap-1 cursor-pointer transition-colors"
                                  title="Geser Mundur / Geser Kanan"
                                >
                                  <span>Mundur</span>
                                  <ChevronRight className="w-3 h-3" />
                                </button>
                              </div>

                              {/* Quick Admin Layout Toggle: Kotak vs Timeline */}
                              <div className="pt-2 border-t border-stone-200 flex items-center justify-between gap-1">
                                <span className="text-[10px] font-black uppercase text-stone-500">Tampilan:</span>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => adminProfileTarget === 'adinda' ? setDindaLayout(secId, 'grid') : setRielLayout(secId, 'grid')}
                                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black flex items-center gap-1 border transition-all cursor-pointer ${
                                      (adminProfileTarget === 'adinda' ? getDindaLayout(secId) : getRielLayout(secId)) === 'grid'
                                        ? `${theme.primaryBtn} border-stone-900`
                                        : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                                    }`}
                                    title="Model Kotak (Grid Cards)"
                                  >
                                    <LayoutGrid className="w-2.5 h-2.5" />
                                    <span>Kotak</span>
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => adminProfileTarget === 'adinda' ? setDindaLayout(secId, 'timeline') : setRielLayout(secId, 'timeline')}
                                    className={`px-2 py-0.5 rounded-lg text-[10px] font-black flex items-center gap-1 border transition-all cursor-pointer ${
                                      (adminProfileTarget === 'adinda' ? getDindaLayout(secId) : getRielLayout(secId)) === 'timeline'
                                        ? `${theme.primaryBtn} border-stone-900`
                                        : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                                    }`}
                                    title="Model Timeline (Garis Waktu)"
                                  >
                                    <List className="w-2.5 h-2.5" />
                                    <span>Timeline</span>
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })()}

            {/* RIEL TABS                                                      */}
            {/* ============================================================== */}
            {adminProfileTarget === 'riel' && adminTab === 'profile' && (
              <div className={`${theme.cardBg} border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow space-y-6`}>
                <div className="border-b-2 border-stone-800 pb-3">
                  <h3 className="text-xl font-black text-stone-900">Hero & Informasi Profil — Mardonius Riel</h3>
                  <p className="text-xs text-stone-600 mt-0.5">Kelola foto header, dokumen CV, headline status, dan kontak.</p>
                </div>
                {/* EDIT ADO (MARDONIUS RIEL) */}
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-dashed border-stone-300 pb-6">
                      <div className="flex items-center gap-4">
                        <img
                          src={data.profile.avatarUrl}
                          alt={data.profile.name}
                          onError={(e) => {
                            e.currentTarget.src = '/uploads/riel-avatar.jpg';
                          }}
                          className="w-24 h-28 rounded-2xl object-cover object-top border-2 border-stone-800 doodle-shadow"
                        />
                        <div>
                          <h3 className="text-xl font-black text-stone-900">{data.profile.name}</h3>
                          <p className="text-xs font-semibold text-stone-600">{data.profile.company}</p>
                          <button
                            type="button"
                            onClick={() => avatarInputRef.current?.click()}
                            className={`mt-2 px-3.5 py-1.5 rounded-xl text-xs font-bold ${theme.secondaryBtn} inline-flex items-center gap-1.5 cursor-pointer`}
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload Foto Baru (Ado)</span>
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Toggle Tampilkan Foto di Hero Header (Ado) */}
                    <div className="p-4 rounded-2xl bg-emerald-50/60 border-2 border-emerald-300 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                          <Camera className="w-4 h-4 text-emerald-700" />
                          <span>Tampilkan Foto Profil di Hero Header (Ado)</span>
                        </div>
                        <p className="text-xs text-stone-600 mt-0.5">
                          Aktifkan untuk menampilkan foto ID Card / Portrait Ado di header, atau nonaktifkan untuk mode tipografi minimalis teks (Lusion style).
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          checked={data.profile.showHeroPhoto !== false}
                          onChange={(e) =>
                            setData({
                              ...data,
                              profile: { ...data.profile, showHeroPhoto: e.target.checked }
                            })
                          }
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                      </label>
                    </div>


                    {/* Pengaturan Kartu Foto & Badge Hero (Ado) */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 border-2 border-emerald-300 space-y-4">
                      <div className="flex items-center justify-between border-b border-emerald-200 pb-2">
                        <div className="text-sm font-black text-stone-900 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-emerald-700" />
                          <span>Pengaturan Tampilan Foto & Badge Hero (Ado)</span>
                        </div>
                        <span className="text-[10px] font-mono-code font-bold uppercase text-emerald-800 bg-emerald-200/60 px-2 py-0.5 rounded-md">
                          Hero Photo Card
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Toggle Mode Foto Polos */}
                        <div className="p-3.5 rounded-xl bg-white border-2 border-stone-800 flex items-center justify-between gap-3">
                          <div>
                            <div className="text-xs font-black text-stone-900 flex items-center gap-1.5">
                              <span>Tampilkan Teks Overlay di Foto</span>
                              <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${data.profile.showPhotoOverlay ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                {data.profile.showPhotoOverlay ? 'Overlay Aktif' : 'Foto Polos Bersih'}
                              </span>
                            </div>
                            <p className="text-[11px] text-stone-600 mt-0.5">
                              {data.profile.showPhotoOverlay
                                ? 'Bayangan gelap & teks nama tampil di atas foto.'
                                : 'Foto tampil polos tanpa teks penutup (aesthetic clean).'}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input
                              type="checkbox"
                              checked={data.profile.showPhotoOverlay === true}
                              onChange={(e) =>
                                setData({
                                  ...data,
                                  profile: { ...data.profile, showPhotoOverlay: e.target.checked }
                                })
                              }
                              className="sr-only peer"
                            />
                            <div className="w-10 h-5 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                          </label>
                        </div>

                        {/* Toggle Tampilkan Badge di Bawah Foto */}
                        <div className="p-3.5 rounded-xl bg-white border-2 border-stone-800 flex items-center justify-between gap-3">
                          <div>
                            <div className="text-xs font-black text-stone-900">Tampilkan Badge di Bawah Foto</div>
                            <p className="text-[11px] text-stone-600 mt-0.5">
                              {data.profile.showPhotoBadges !== false
                                ? 'Badge label kiri & kanan aktif di bawah foto.'
                                : 'Badge disembunyikan (kartu foto ultra minimalis).'}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input
                              type="checkbox"
                              checked={data.profile.showPhotoBadges !== false}
                              onChange={(e) =>
                                setData({
                                  ...data,
                                  profile: { ...data.profile, showPhotoBadges: e.target.checked }
                                })
                              }
                              className="sr-only peer"
                            />
                            <div className="w-10 h-5 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
                          </label>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                        <div>
                          <label className="block text-[11px] font-extrabold uppercase text-stone-700 mb-1">
                            Label Tape / Lakban Atas
                          </label>
                          <input
                            type="text"
                            value={data.profile.photoTapeLabel !== undefined ? data.profile.photoTapeLabel : 'ADO / RIEL'}
                            onChange={(e) =>
                              setData({
                                ...data,
                                profile: { ...data.profile, photoTapeLabel: e.target.value }
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-700 text-xs font-bold"
                            placeholder="ADO / RIEL"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-extrabold uppercase text-stone-700 mb-1">
                            Teks Badge Kiri Foto
                          </label>
                          <input
                            type="text"
                            value={data.profile.photoBadge1 !== undefined ? data.profile.photoBadge1 : 'Cisco 3504 & AP1832i'}
                            onChange={(e) =>
                              setData({
                                ...data,
                                profile: { ...data.profile, photoBadge1: e.target.value }
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-700 text-xs font-bold"
                            placeholder="Cisco 3504 & AP1832i"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-extrabold uppercase text-stone-700 mb-1">
                            Teks Badge Kanan Foto
                          </label>
                          <input
                            type="text"
                            value={data.profile.photoBadge2 !== undefined ? data.profile.photoBadge2 : 'Aruba WLC & AP-315'}
                            onChange={(e) =>
                              setData({
                                ...data,
                                profile: { ...data.profile, photoBadge2: e.target.value }
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-700 text-xs font-bold"
                            placeholder="Aruba WLC & AP-315"
                          />
                        </div>
                      </div>
                    </div>

                    {/* CV Document Upload for Riel */}
                    <div className="p-4 rounded-2xl bg-amber-50/80 border-2 border-amber-300 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-emerald-700" />
                            <span>Upload Dokumen CV Ado (PDF)</span>
                          </h4>
                          <p className="text-xs text-stone-600">
                            Upload file CV asli Ado (PDF) agar pengunjung bisa langsung mengunduh file resmi.
                          </p>
                        </div>
                        {data.profile.cvPdfUrl && (
                          <a
                            href={data.profile.cvPdfUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="self-start sm:self-auto px-3 py-1.5 rounded-xl bg-white border-2 border-stone-800 text-xs font-bold flex items-center gap-1.5 text-stone-800 hover:bg-stone-50 doodle-shadow"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Lihat CV Ado Saat Ini</span>
                          </a>
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <label className="px-4 py-2 rounded-xl bg-stone-900 text-stone-50 font-bold text-xs cursor-pointer hover:bg-stone-800 border-2 border-stone-900 flex items-center gap-1.5 select-none doodle-shadow">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Pilih File PDF Baru (Ado)</span>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            className="hidden"
                            onChange={(e) => handleCvUpload(e, 'riel')}
                          />
                        </label>
                        {data.profile.cvFileName && (
                          <span className="text-xs font-mono-code text-stone-700 font-semibold break-all">
                            File aktif: {data.profile.cvFileName}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { key: 'name', label: 'Nama Lengkap' },
                        { key: 'tabTitle', label: 'Judul Tab Browser (Nama di Tab Browser)' },
                        { key: 'tabTitle', label: 'Judul Tab Browser (Nama di Tab Browser)' },
                        { key: 'role', label: 'Jabatan Utama' },
                        { key: 'company', label: 'Perusahaan & Penempatan Saat Ini' },
                        { key: 'subline', label: 'Sub-headline Hero' },
                        { key: 'statusLabel', label: 'Judul Label Status (e.g. Active Deployment)' },
                        { key: 'statusBadge', label: 'Teks Status Live di Hero' },
                        { key: 'statusPopupTitle', label: 'Judul Kartu Popup Status' },
                        { key: 'statusPopupApp', label: 'Subtitle Lokasi / App Kartu Popup' },
                        { key: 'statusPopupLine1', label: 'Detail Baris 1 (Hover Card)' },
                        { key: 'statusPopupLine2', label: 'Detail Baris 2 (Hover Card)' },
                        { key: 'passionTag', label: 'Highlight Tag (@...)' },
                        { key: 'phone', label: 'Nomor Telepon / WhatsApp' },
                        { key: 'email', label: 'Alamat Email' },
                        { key: 'linkedin', label: 'URL LinkedIn' },
                        { key: 'city', label: 'Kota Domisili' }
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">
                            {field.label}
                          </label>
                          <input
                            type="text"
                            value={data.profile[field.key] || ''}
                            onChange={(e) =>
                              setData({
                                ...data,
                                profile: { ...data.profile, [field.key]: e.target.value }
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                          />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">
                        Deskripsi Passion Hero
                      </label>
                      <textarea
                        rows={5}
                        data-lenis-prevent="true"
                        onWheel={(e) => e.stopPropagation()}
                        value={data.profile.passionSub || ''}
                        onChange={(e) =>
                          setData({
                            ...data,
                            profile: { ...data.profile, passionSub: e.target.value }
                          })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold min-h-[130px] resize-y"
                      />
                    </div>
                  </div>
              </div>
            )}

            {((adminProfileTarget === 'riel' && adminTab === 'theme') || (adminProfileTarget === 'adinda' && adminTab === 'adinda_theme')) && (
              <div className={`${theme.cardBg} border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <h3 className="text-xl font-black text-stone-900">
                      Pilih Tema Pastel ({adminProfileTarget === 'riel' ? 'Mardonius Riel' : 'Adinda Permatasiwi'})
                    </h3>
                    <p className="text-sm text-stone-600 mt-0.5">
                      Warna pastel lembut dan kertas hangat yang nyaman dipandang. Fleksibel dan independen untuk tiap profil.
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-xl text-xs font-black border border-stone-800 ${theme.badgeBg}`}>
                    Tema Aktif: {theme.name}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                  {Object.values(PASTEL_THEMES).map((t) => {
                    const active = (adminProfileTarget === 'riel' ? (data.themeId || 'matcha') : (adindaData.themeId || 'rose')) === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          if (adminProfileTarget === 'riel') {
                            const next = { ...data, themeId: t.id };
                            setData(next);
                            saveToBackend(next, adindaData, true);
                            showToast(`Tema Riel berhasil diubah ke ${t.name}!`);
                          } else {
                            const next = { ...adindaData, themeId: t.id };
                            setAdindaData(next);
                            saveToBackend(data, next, true);
                            showToast(`Tema Dinda berhasil diubah ke ${t.name}!`);
                          }
                        }}
                        className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-stone-900 ring-4 ring-stone-800/15 doodle-shadow scale-[1.02]'
                            : 'border-stone-400 hover:border-stone-800'
                        } bg-white`}
                      >
                        <div className="flex gap-1.5 mb-3">
                          {t.swatches.map((hex, i) => (
                            <span
                              key={i}
                              className="w-6 h-6 rounded-full border border-stone-700"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        <div className="font-extrabold text-sm text-stone-900">{t.name}</div>
                        <div className="text-xs text-stone-500 mt-0.5">{t.subtitle}</div>
                        {active && (
                          <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-700">
                            <Check className="w-3 h-3" /> Aktif
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: FEATURED ROLE */}

            {adminProfileTarget === 'riel' && adminTab === 'featured' && (
              <div className={`${theme.cardBg} border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow space-y-4`}>
                <h3 className="text-xl font-black text-stone-900">Edit Featured Section (#featured)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Judul Featured</label>
                    <input
                      type="text"
                      value={data.featured.title}
                      onChange={(e) =>
                        setData({ ...data, featured: { ...data.featured, title: e.target.value } })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Badge Periode</label>
                    <input
                      type="text"
                      value={data.featured.tagDate}
                      onChange={(e) =>
                        setData({ ...data, featured: { ...data.featured, tagDate: e.target.value } })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Subjudul Featured</label>
                  <input
                    type="text"
                    value={data.featured.subtitle}
                    onChange={(e) =>
                      setData({ ...data, featured: { ...data.featured, subtitle: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Deskripsi Featured</label>
                  <textarea
                    rows={6}
                    data-lenis-prevent="true"
                    onWheel={(e) => e.stopPropagation()}
                    value={data.featured.summary}
                    onChange={(e) =>
                      setData({ ...data, featured: { ...data.featured, summary: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold min-h-[150px] resize-y"
                  />
                </div>
                <div>
                  <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Tags (Pisahkan dengan koma)</label>
                  <input
                    type="text"
                    value={(data.featured.tags || []).join(', ')}
                    onChange={(e) =>
                      setData({
                        ...data,
                        featured: {
                          ...data.featured,
                          tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                        }
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                  />
                </div>
              </div>
            )}

            {/* TAB 4: WORK EXPERIENCES */}

            {adminProfileTarget === 'riel' && adminTab === 'works' && (
              <div className="space-y-4">
                {/* Layout Mode Selector (Kotak vs Timeline) */}
                <div className="p-4 rounded-2xl bg-stone-100 border-2 border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-emerald-700" />
                      <span>Model Tampilan Pengalaman Kerja (#work)</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Pilih format tampilan default portofolio di HP dan desktop.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const updated = { ...data, experienceLayout: 'grid' };
                        setData(updated);
                        setExperienceLayout('grid');
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 transition-all flex items-center gap-1.5 cursor-pointer ${
                        (data.experienceLayout || 'grid') === 'grid'
                          ? 'bg-stone-900 text-white doodle-shadow'
                          : 'bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>Model Kotak (Grid Cards)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = { ...data, experienceLayout: 'timeline' };
                        setData(updated);
                        setExperienceLayout('timeline');
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 transition-all flex items-center gap-1.5 cursor-pointer ${
                        data.experienceLayout === 'timeline'
                          ? 'bg-stone-900 text-white doodle-shadow'
                          : 'bg-white text-stone-700 hover:bg-stone-50'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>Model Timeline (Existing)</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-black text-stone-900">Daftar Pengalaman Kerja (#work)</h3>
                  <button
                    type="button"
                    onClick={() => {
                      const newItem = {
                        id: 'work-' + Date.now(),
                        company: 'Perusahaan / Instansi Baru',
                        role: 'Network Engineer',
                        location: 'Jakarta, Indonesia',
                        period: '2026',
                        category: 'Enterprise & Onsite',
                        highlight: true,
                        description: 'Deskripsi pekerjaan dan perangkat yang ditangani...',
                        tags: ['Cisco', 'Aruba', 'MikroTik']
                      };
                      setData({ ...data, works: [newItem, ...data.works] });
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold ${theme.primaryBtn} border-2 border-stone-900 doodle-shadow flex items-center gap-1.5`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Pengalaman</span>
                  </button>
                </div>

                {data.works.map((w, idx) => {
                  const isDragging = draggedExpIdx === idx;
                  const isDragOver = dragOverExpIdx === idx && draggedExpIdx !== idx;
                  return (
                  <div
                    key={w.id}
                    draggable={true}
                    onDragStart={(e) => {
                      setDraggedExpIdx(idx);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = 'move';
                      if (dragOverExpIdx !== idx) setDragOverExpIdx(idx);
                    }}
                    onDragEnter={(e) => {
                      e.preventDefault();
                      setDragOverExpIdx(idx);
                    }}
                    onDragLeave={() => {
                      if (dragOverExpIdx === idx) setDragOverExpIdx(null);
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (draggedExpIdx !== null && draggedExpIdx !== idx) {
                        const next = moveItem(data.works, draggedExpIdx, idx - draggedExpIdx);
                        const nextRiel = { ...data, works: next };
                        setData(nextRiel);
                        saveToBackend(nextRiel, adindaData, true);
                        showToast('Urutan pengalaman kerja berhasil diubah via Drag & Drop!');
                      }
                      setDraggedExpIdx(null);
                      setDragOverExpIdx(null);
                    }}
                    onDragEnd={() => {
                      setDraggedExpIdx(null);
                      setDragOverExpIdx(null);
                    }}
                    className={`${theme.cardBg} border-2 rounded-2xl p-5 doodle-shadow space-y-3 transition-all cursor-grab active:cursor-grabbing select-none ${
                      isDragging
                        ? 'opacity-30 border-dashed border-emerald-500 scale-95'
                        : isDragOver
                        ? 'ring-4 ring-emerald-500 border-emerald-600 scale-[1.02] bg-emerald-50'
                        : 'border-stone-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-mono-code font-bold px-2.5 py-1 rounded-lg bg-stone-200 text-stone-800">
                          #{idx + 1} — {w.period}
                        </span>
                        <div
                          className="px-1.5 py-0.5 rounded-md bg-stone-200 hover:bg-stone-300 text-stone-700 text-[10px] font-black flex items-center gap-0.5 cursor-grab active:cursor-grabbing"
                          title="Tahan & geser untuk Drag and Drop"
                        >
                          <GripVertical className="w-3 h-3 text-stone-600" />
                          <span>Drag</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            const next = moveItem(data.works, idx, -1);
                            const nextRiel = { ...data, works: next };
                            setData(nextRiel);
                            saveToBackend(nextRiel, adindaData, true);
                          }}
                          className="px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border-2 border-stone-800 text-stone-800 font-extrabold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                          title="Geser Naik (Maju ke urutan sebelumnya)"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Naik</span>
                        </button>
                        <button
                          type="button"
                          disabled={idx === data.works.length - 1}
                          onClick={() => {
                            const next = moveItem(data.works, idx, 1);
                            const nextRiel = { ...data, works: next };
                            setData(nextRiel);
                            saveToBackend(nextRiel, adindaData, true);
                          }}
                          className="px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border-2 border-stone-800 text-stone-800 font-extrabold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                          title="Geser Turun (Mundur ke urutan berikutnya)"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Turun</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            const next = data.works.filter((item) => item.id !== w.id);
                            const nextRiel = { ...data, works: next };
                            setData(nextRiel);
                            saveToBackend(nextRiel, adindaData, true);
                          }}
                          className="p-1 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Hapus</span>
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <input
                        type="text"
                        value={w.company}
                        onChange={(e) => {
                          const next = [...data.works];
                          next[idx] = { ...w, company: e.target.value };
                          setData({ ...data, works: next });
                        }}
                        placeholder="Perusahaan"
                        className="px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={w.role}
                        onChange={(e) => {
                          const next = [...data.works];
                          next[idx] = { ...w, role: e.target.value };
                          setData({ ...data, works: next });
                        }}
                        placeholder="Role / Posisi"
                        className="px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={w.location}
                        onChange={(e) => {
                          const next = [...data.works];
                          next[idx] = { ...w, location: e.target.value };
                          setData({ ...data, works: next });
                        }}
                        placeholder="Lokasi"
                        className="px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={w.period}
                        onChange={(e) => {
                          const next = [...data.works];
                          next[idx] = { ...w, period: e.target.value };
                          setData({ ...data, works: next });
                        }}
                        placeholder="Periode"
                        className="px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-bold"
                      />
                    </div>
                    <textarea
                      rows={5}
                      data-lenis-prevent="true"
                      onWheel={(e) => e.stopPropagation()}
                      value={w.description}
                      onChange={(e) => {
                        const next = [...data.works];
                        next[idx] = { ...w, description: e.target.value };
                        setData({ ...data, works: next });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-semibold min-h-[130px] resize-y"
                    />
                    <input
                      type="text"
                      value={(w.tags || []).join(', ')}
                      onChange={(e) => {
                        const next = [...data.works];
                        next[idx] = {
                          ...w,
                          tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                        };
                        setData({ ...data, works: next });
                      }}
                      placeholder="Tags (pisahkan dengan koma)"
                      className="w-full px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-mono-code"
                    />
                  </div>
                  );
                })}
              </div>
            )}

            {/* TAB 5: EDUCATION & CERTS */}

            {adminProfileTarget === 'riel' && adminTab === 'partof' && (
              <div className="space-y-4">
                {/* Format Tampilan Model Kotak vs Timeline */}
                <div className="p-4 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-emerald-700" />
                      <span className="text-sm font-black text-stone-900">Format Tampilan Pendidikan & Sertifikasi</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Pilih format tampilan Model Kotak (Grid Cards) atau Model Timeline (Garis Waktu). Hanya dapat diatur oleh Admin.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setRielLayout('partof', 'grid')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getRielLayout('partof') === 'grid'
                          ? 'bg-stone-900 text-white doodle-shadow'
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>Model Kotak</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRielLayout('partof', 'timeline')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getRielLayout('partof') === 'timeline'
                          ? 'bg-stone-900 text-white doodle-shadow'
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>Model Timeline</span>
                    </button>
                  </div>
                </div>

                <h3 className="text-xl font-black text-stone-900">Pendidikan & Sertifikasi (#part-of)</h3>
                {data.partOf.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`${theme.cardBg} border-2 border-stone-800 rounded-2xl p-5 doodle-shadow space-y-3`}
                  >
                    <div className="flex items-center justify-between border-b-2 border-stone-200 pb-2">
                      <span className="text-xs font-mono-code font-bold px-2 py-0.5 rounded bg-stone-200 text-stone-800">
                        #{idx + 1}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => {
                            const next = moveItem(data.partOf, idx, -1);
                            const nextRiel = { ...data, partOf: next };
                            setData(nextRiel);
                            saveToBackend(nextRiel, adindaData, true);
                          }}
                          className="px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-800 text-stone-800 text-xs font-extrabold flex items-center gap-1 cursor-pointer transition-colors"
                          title="Geser Naik"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Naik</span>
                        </button>
                        <button
                          type="button"
                          disabled={idx === data.partOf.length - 1}
                          onClick={() => {
                            const next = moveItem(data.partOf, idx, 1);
                            const nextRiel = { ...data, partOf: next };
                            setData(nextRiel);
                            saveToBackend(nextRiel, adindaData, true);
                          }}
                          className="px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-800 text-stone-800 text-xs font-extrabold flex items-center gap-1 cursor-pointer transition-colors"
                          title="Geser Turun"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">Turun</span>
                        </button>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <input
                        type="text"
                        value={item.name}
                        onChange={(e) => {
                          const next = [...data.partOf];
                          next[idx] = { ...item, name: e.target.value };
                          setData({ ...data, partOf: next });
                        }}
                        className="px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={item.subtitle}
                        onChange={(e) => {
                          const next = [...data.partOf];
                          next[idx] = { ...item, subtitle: e.target.value };
                          setData({ ...data, partOf: next });
                        }}
                        className="px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-bold"
                      />
                      <input
                        type="text"
                        value={item.year}
                        onChange={(e) => {
                          const next = [...data.partOf];
                          next[idx] = { ...item, year: e.target.value };
                          setData({ ...data, partOf: next });
                        }}
                        className="px-3 py-2 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-bold"
                      />
                    </div>
                    <textarea
                      rows={5}
                      data-lenis-prevent="true"
                      onWheel={(e) => e.stopPropagation()}
                      value={item.desc}
                      onChange={(e) => {
                        const next = [...data.partOf];
                        next[idx] = { ...item, desc: e.target.value };
                        setData({ ...data, partOf: next });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-semibold min-h-[120px] resize-y"
                    />
                  </div>
                ))}
              </div>
            )}

            {/* TAB 6: PROTOTYPES & SKILLS */}

            {adminProfileTarget === 'riel' && adminTab === 'matrix' && (
              <div className="space-y-6">
                {/* Format Tampilan Model Kotak vs Timeline */}
                <div className="p-4 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-emerald-700" />
                      <span className="text-sm font-black text-stone-900">Format Tampilan Skill Matrix</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Pilih format tampilan Model Kotak (Grid Cards) atau Model Timeline (Garis Waktu). Hanya dapat diatur oleh Admin.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setRielLayout('matrix', 'grid')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getRielLayout('matrix') === 'grid'
                          ? 'bg-stone-900 text-white doodle-shadow'
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>Model Kotak</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setRielLayout('matrix', 'timeline')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getRielLayout('matrix') === 'timeline'
                          ? 'bg-stone-900 text-white doodle-shadow'
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>Model Timeline</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-b-2 border-stone-800 pb-4">
                  <div>
                    <h3 className="text-xl font-black text-stone-900">Technologies, Controllers & Skill Matrix (#about)</h3>
                    <p className="text-xs text-stone-600 mt-0.5">Kelola kolom matriks keahlian teknis dan daftar perangkat/protokol.</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(data.about.skillColumns || []).map((col, cIdx) => (
                    <div key={cIdx} className={`${theme.cardBg} border-2 border-stone-800 rounded-2xl p-5 doodle-shadow space-y-3`}>
                      <div className="flex items-center justify-between pb-2 border-b border-stone-300">
                        <span className="text-xs font-mono-code font-bold uppercase text-stone-700">Kolom #{cIdx + 1}</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={cIdx === 0}
                            onClick={() => {
                              const nextCols = moveItem(data.about.skillColumns, cIdx, -1);
                              const nextRiel = { ...data, about: { ...data.about, skillColumns: nextCols } };
                              setData(nextRiel);
                              saveToBackend(nextRiel, adindaData, true);
                            }}
                            className="p-1 rounded-lg bg-white hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-400 text-xs font-bold cursor-pointer"
                            title="Geser Kolom Kiri / Maju"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={cIdx === (data.about.skillColumns?.length || 2) - 1}
                            onClick={() => {
                              const nextCols = moveItem(data.about.skillColumns, cIdx, 1);
                              const nextRiel = { ...data, about: { ...data.about, skillColumns: nextCols } };
                              setData(nextRiel);
                              saveToBackend(nextRiel, adindaData, true);
                            }}
                            className="p-1 rounded-lg bg-white hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-400 text-xs font-bold cursor-pointer"
                            title="Geser Kolom Kanan / Mundur"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">
                          Kategori / Nama Kolom
                        </label>
                        <input
                          type="text"
                          value={col.level}
                          onChange={(e) => {
                            const nextCols = [...data.about.skillColumns];
                            nextCols[cIdx] = { ...col, level: e.target.value };
                            setData({ ...data, about: { ...data.about, skillColumns: nextCols } });
                          }}
                          className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">
                          Daftar Skill & Kontroller (1 item per baris)
                        </label>
                        <textarea
                          rows={10}
                          data-lenis-prevent="true"
                          onWheel={(e) => e.stopPropagation()}
                          value={(col.items || []).join('\n')}
                          onChange={(e) => {
                            const nextCols = [...data.about.skillColumns];
                            nextCols[cIdx] = { ...col, items: e.target.value.split('\n').filter(Boolean) };
                            setData({ ...data, about: { ...data.about, skillColumns: nextCols } });
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-mono-code font-bold leading-relaxed min-h-[220px] resize-y"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* DINDA TABS                                                     */}
            {/* ============================================================== */}
            {adminProfileTarget === 'adinda' && (adminTab === 'adinda_profile' || adminTab === 'profile') && (
              <div className="bg-white border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow space-y-6">
                <div className="border-b-2 border-stone-800 pb-3">
                  <h3 className="text-xl font-black text-stone-900">Hero & Informasi Profil — Adinda Permatasiwi</h3>
                  <p className="text-xs text-stone-600 mt-0.5">Kelola foto header, dokumen CV, headline status fokus, dan kontak.</p>
                </div>
                {/* EDIT DINDA (ADINDA PERMATASIWI) */}
                  <div className="space-y-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b-2 border-dashed border-stone-300 pb-6">
                      <div className="flex items-center gap-4">
                        <img
                          src={adindaData.profile.avatarUrl}
                          alt={adindaData.profile.name}
                          onError={(e) => {
                            e.currentTarget.src = '/uploads/adinda-avatar.jpg';
                          }}
                          className="w-24 h-28 rounded-2xl object-cover object-top border-2 border-stone-800 doodle-shadow"
                        />
                        <div>
                          <h3 className="text-xl font-black text-stone-900">{adindaData.profile.name}</h3>
                          <p className="text-xs font-semibold text-rose-800">{adindaData.profile.role}</p>
                          <button
                            type="button"
                            onClick={() => avatarInputRef.current?.click()}
                            className="mt-2 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-100 hover:bg-rose-200 text-rose-900 border border-rose-300 inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload Foto Baru (Dinda)</span>
                          </button>
                        </div>
                      </div>
                    </div>


                    {/* Pengaturan Kartu Foto & Badge Hero (Dinda) */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-rose-50 border-2 border-rose-300 space-y-4">
                      <div className="flex items-center justify-between border-b border-rose-200 pb-2">
                        <div className="text-sm font-black text-stone-900 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-rose-700" />
                          <span>Pengaturan Tampilan Foto & Badge Hero (Dinda)</span>
                        </div>
                        <span className="text-[10px] font-mono-code font-bold uppercase text-rose-800 bg-rose-200/60 px-2 py-0.5 rounded-md">
                          Hero Photo Card
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Toggle Mode Foto Polos */}
                        <div className="p-3.5 rounded-xl bg-white border-2 border-stone-800 flex items-center justify-between gap-3">
                          <div>
                            <div className="text-xs font-black text-stone-900 flex items-center gap-1.5">
                              <span>Tampilkan Teks Overlay di Foto</span>
                              <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${adindaData.profile.showPhotoOverlay ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                                {adindaData.profile.showPhotoOverlay ? 'Overlay Aktif' : 'Foto Polos Bersih'}
                              </span>
                            </div>
                            <p className="text-[11px] text-stone-600 mt-0.5">
                              {adindaData.profile.showPhotoOverlay
                                ? 'Bayangan gelap & teks nama tampil di atas foto.'
                                : 'Foto tampil polos tanpa teks penutup (aesthetic clean).'}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input
                              type="checkbox"
                              checked={adindaData.profile.showPhotoOverlay === true}
                              onChange={(e) =>
                                setAdindaData({
                                  ...adindaData,
                                  profile: { ...adindaData.profile, showPhotoOverlay: e.target.checked }
                                })
                              }
                              className="sr-only peer"
                            />
                            <div className="w-10 h-5 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-rose-600"></div>
                          </label>
                        </div>

                        {/* Toggle Tampilkan Badge di Bawah Foto */}
                        <div className="p-3.5 rounded-xl bg-white border-2 border-stone-800 flex items-center justify-between gap-3">
                          <div>
                            <div className="text-xs font-black text-stone-900">Tampilkan Badge di Bawah Foto</div>
                            <p className="text-[11px] text-stone-600 mt-0.5">
                              {adindaData.profile.showPhotoBadges !== false
                                ? 'Badge label kiri & kanan aktif di bawah foto.'
                                : 'Badge disembunyikan (kartu foto ultra minimalis).'}
                            </p>
                          </div>
                          <label className="relative inline-flex items-center cursor-pointer shrink-0">
                            <input
                              type="checkbox"
                              checked={adindaData.profile.showPhotoBadges !== false}
                              onChange={(e) =>
                                setAdindaData({
                                  ...adindaData,
                                  profile: { ...adindaData.profile, showPhotoBadges: e.target.checked }
                                })
                              }
                              className="sr-only peer"
                            />
                            <div className="w-10 h-5 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-rose-600"></div>
                          </label>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                        <div>
                          <label className="block text-[11px] font-extrabold uppercase text-stone-700 mb-1">
                            Label Tape / Lakban Atas
                          </label>
                          <input
                            type="text"
                            value={adindaData.profile.photoTapeLabel !== undefined ? adindaData.profile.photoTapeLabel : 'ADINDA'}
                            onChange={(e) =>
                              setAdindaData({
                                ...adindaData,
                                profile: { ...adindaData.profile, photoTapeLabel: e.target.value }
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-700 text-xs font-bold"
                            placeholder="ADINDA"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-extrabold uppercase text-stone-700 mb-1">
                            Teks Badge Kiri Foto
                          </label>
                          <input
                            type="text"
                            value={adindaData.profile.photoBadge1 !== undefined ? adindaData.profile.photoBadge1 : 'UPNVJ (GPA 3.83/4.00)'}
                            onChange={(e) =>
                              setAdindaData({
                                ...adindaData,
                                profile: { ...adindaData.profile, photoBadge1: e.target.value }
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-700 text-xs font-bold"
                            placeholder="UPNVJ (GPA 3.83/4.00)"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-extrabold uppercase text-stone-700 mb-1">
                            Teks Badge Kanan Foto
                          </label>
                          <input
                            type="text"
                            value={adindaData.profile.photoBadge2 !== undefined ? adindaData.profile.photoBadge2 : '80+ Brand Partners'}
                            onChange={(e) =>
                              setAdindaData({
                                ...adindaData,
                                profile: { ...adindaData.profile, photoBadge2: e.target.value }
                              })
                            }
                            className="w-full px-3 py-2 rounded-xl bg-white border-2 border-stone-700 text-xs font-bold"
                            placeholder="80+ Brand Partners"
                          />
                        </div>
                      </div>
                    </div>

                    {/* CV Document Upload for Adinda */}
                    {/* Toggle Tampilkan Foto di Hero Header (Dinda) */}
                    <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                          <Camera className="w-4 h-4 text-rose-700" />
                          <span>Tampilkan Foto Profil di Hero Header (Dinda)</span>
                        </div>
                        <p className="text-xs text-stone-600 mt-0.5">
                          Aktifkan untuk menampilkan foto portrait aesthetic Dinda di header, atau nonaktifkan untuk mode tipografi minimalis teks (Lusion style).
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer shrink-0">
                        <input
                          type="checkbox"
                          checked={adindaData.profile.showHeroPhoto !== false}
                          onChange={(e) =>
                            setAdindaData({
                              ...adindaData,
                              profile: { ...adindaData.profile, showHeroPhoto: e.target.checked }
                            })
                          }
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-stone-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-stone-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-rose-600"></div>
                      </label>
                    </div>

                    <div className="p-4 rounded-2xl bg-rose-50/80 border-2 border-rose-300 space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-rose-700" />
                            <span>Upload Dokumen CV Dinda (PDF)</span>
                          </h4>
                          <p className="text-xs text-stone-600">
                            Upload file PDF resmi Adinda agar tombol CV di profil Dinda langsung mengunduh file ini.
                          </p>
                        </div>
                        {adindaData.profile.cvPdfUrl && (
                          <a
                            href={adindaData.profile.cvPdfUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="self-start sm:self-auto px-3 py-1.5 rounded-xl bg-white border-2 border-stone-800 text-xs font-bold flex items-center gap-1.5 text-stone-800 hover:bg-stone-50 doodle-shadow"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Lihat CV Dinda Saat Ini</span>
                          </a>
                        )}
                      </div>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                        <label className="px-4 py-2 rounded-xl bg-rose-700 text-white font-bold text-xs cursor-pointer hover:bg-rose-800 border-2 border-stone-900 flex items-center gap-1.5 select-none doodle-shadow">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Pilih File PDF Baru (Dinda)</span>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx"
                            className="hidden"
                            onChange={(e) => handleCvUpload(e, 'adinda')}
                          />
                        </label>
                        {adindaData.profile.cvFileName ? (
                          <span className="text-xs font-mono-code text-stone-700 font-semibold break-all">
                            File aktif: {adindaData.profile.cvFileName}
                          </span>
                        ) : (
                          <span className="text-xs text-stone-500 italic">
                            (Default: CV Interaktif & Siap Cetak Aktif)
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { key: 'name', label: 'Nama Lengkap' },
                        { key: 'role', label: 'Role & Spesialisasi' },
                        { key: 'degreeBadge', label: 'Gelar & Pendidikan (e.g. S.M. Marketing)' },
                        { key: 'city', label: 'Kota Domisili' },
                        { key: 'phone', label: 'Nomor WhatsApp / HP' },
                        { key: 'email', label: 'Alamat Email' },
                        { key: 'linkedin', label: 'URL LinkedIn' },
                        { key: 'statusBadge', label: 'Teks Status Live di Hero' }
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">
                            {field.label}
                          </label>
                          <input
                            type="text"
                            value={adindaData.profile[field.key] || ''}
                            onChange={(e) =>
                              setAdindaData({
                                ...adindaData,
                                profile: { ...adindaData.profile, [field.key]: e.target.value }
                              })
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                          />
                        </div>
                      ))}
                      <div className="md:col-span-2">
                        <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">
                          Tagline / Bio Singkat di Hero
                        </label>
                        <textarea
                          rows={5}
                          data-lenis-prevent="true"
                          onWheel={(e) => e.stopPropagation()}
                          value={adindaData.profile.tagline || ''}
                          onChange={(e) =>
                            setAdindaData({
                              ...adindaData,
                              profile: { ...adindaData.profile, tagline: e.target.value }
                            })
                          }
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold min-h-[130px] resize-y"
                        />
                      </div>
                    </div>
                  </div>
              </div>
            )}

            {adminProfileTarget === 'adinda' && adminTab === 'adinda_metrics' && (
              <div className="space-y-6">
                {/* 4 Stat Boxes */}
                <div className="bg-white border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow space-y-5">
                  <div className="border-b-2 border-stone-800 pb-3">
                    <h3 className="text-xl font-black text-stone-900">4 Kotak Highlight Metrik Kampanye (#featured)</h3>
                    <p className="text-xs text-stone-600 mt-0.5">Metrik utama yang tampil di bagian atas portofolio Adinda.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(adindaData.metrics || [
                      { value: '+9%', label: 'Kenaikan GMV Share', sub: 'LazMall Mega Brand Box' },
                      { value: '9.90%', label: 'UV CTR Performance', sub: 'Daily Campaign Page' },
                      { value: '80+', label: 'Mitra Brand & B2B', sub: 'Kolaborasi Brand & Pop-up' },
                      { value: '3.83', label: 'IPK Kelulusan (4.00)', sub: 'S.M. Manajemen UPNVJ' }
                    ]).map((m, mIdx) => (
                      <div key={mIdx} className="bg-rose-50/50 border-2 border-stone-800 rounded-2xl p-4 doodle-shadow space-y-2">
                        <div className="flex items-center justify-between gap-1 pb-1 border-b border-rose-200">
                          <span className="text-[10px] font-mono-code font-bold uppercase text-rose-700">Kotak #{mIdx + 1}</span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={mIdx === 0}
                              onClick={() => {
                                const current = adindaData.metrics || [
                                  { value: '+9%', label: 'Kenaikan GMV Share', sub: 'LazMall Mega Brand Box' },
                                  { value: '9.90%', label: 'UV CTR Performance', sub: 'Daily Campaign Page' },
                                  { value: '80+', label: 'Mitra Brand & B2B', sub: 'Kolaborasi Brand & Pop-up' },
                                  { value: '3.83', label: 'IPK Kelulusan (4.00)', sub: 'S.M. Manajemen UPNVJ' }
                                ];
                                const next = moveItem(current, mIdx, -1);
                                const nextAdinda = { ...adindaData, metrics: next };
                                setAdindaData(nextAdinda);
                                saveToBackend(data, nextAdinda, true);
                              }}
                              className="p-1 rounded-lg bg-white hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-400 text-stone-800 cursor-pointer"
                              title="Geser Kiri / Maju"
                            >
                              <ChevronLeft className="w-3 h-3" />
                            </button>
                            <button
                              type="button"
                              disabled={mIdx === (adindaData.metrics?.length || 4) - 1}
                              onClick={() => {
                                const current = adindaData.metrics || [
                                  { value: '+9%', label: 'Kenaikan GMV Share', sub: 'LazMall Mega Brand Box' },
                                  { value: '9.90%', label: 'UV CTR Performance', sub: 'Daily Campaign Page' },
                                  { value: '80+', label: 'Mitra Brand & B2B', sub: 'Kolaborasi Brand & Pop-up' },
                                  { value: '3.83', label: 'IPK Kelulusan (4.00)', sub: 'S.M. Manajemen UPNVJ' }
                                ];
                                const next = moveItem(current, mIdx, 1);
                                const nextAdinda = { ...adindaData, metrics: next };
                                setAdindaData(nextAdinda);
                                saveToBackend(data, nextAdinda, true);
                              }}
                              className="p-1 rounded-lg bg-white hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-400 text-stone-800 cursor-pointer"
                              title="Geser Kanan / Mundur"
                            >
                              <ChevronRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-1">Angka / Value</label>
                          <input
                            type="text"
                            value={m.value}
                            onChange={(e) => {
                              const current = adindaData.metrics || [
                                { value: '+9%', label: 'Kenaikan GMV Share', sub: 'LazMall Mega Brand Box' },
                                { value: '9.90%', label: 'UV CTR Performance', sub: 'Daily Campaign Page' },
                                { value: '80+', label: 'Mitra Brand & B2B', sub: 'Kolaborasi Brand & Pop-up' },
                                { value: '3.83', label: 'IPK Kelulusan (4.00)', sub: 'S.M. Manajemen UPNVJ' }
                              ];
                              const next = [...current];
                              next[mIdx] = { ...m, value: e.target.value };
                              setAdindaData({ ...adindaData, metrics: next });
                            }}
                            className="w-full px-3 py-1.5 rounded-xl bg-white border-2 border-stone-700 text-sm font-black text-rose-700"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-1">Label Judul</label>
                          <input
                            type="text"
                            value={m.label}
                            onChange={(e) => {
                              const current = adindaData.metrics || [
                                { value: '+9%', label: 'Kenaikan GMV Share', sub: 'LazMall Mega Brand Box' },
                                { value: '9.90%', label: 'UV CTR Performance', sub: 'Daily Campaign Page' },
                                { value: '80+', label: 'Mitra Brand & B2B', sub: 'Kolaborasi Brand & Pop-up' },
                                { value: '3.83', label: 'IPK Kelulusan (4.00)', sub: 'S.M. Manajemen UPNVJ' }
                              ];
                              const next = [...current];
                              next[mIdx] = { ...m, label: e.target.value };
                              setAdindaData({ ...adindaData, metrics: next });
                            }}
                            className="w-full px-3 py-1.5 rounded-xl bg-white border-2 border-stone-700 text-xs font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-1">Keterangan Sub</label>
                          <input
                            type="text"
                            value={m.sub}
                            onChange={(e) => {
                              const current = adindaData.metrics || [
                                { value: '+9%', label: 'Kenaikan GMV Share', sub: 'LazMall Mega Brand Box' },
                                { value: '9.90%', label: 'UV CTR Performance', sub: 'Daily Campaign Page' },
                                { value: '80+', label: 'Mitra Brand & B2B', sub: 'Kolaborasi Brand & Pop-up' },
                                { value: '3.83', label: 'IPK Kelulusan (4.00)', sub: 'S.M. Manajemen UPNVJ' }
                              ];
                              const next = [...current];
                              next[mIdx] = { ...m, sub: e.target.value };
                              setAdindaData({ ...adindaData, metrics: next });
                            }}
                            className="w-full px-3 py-1.5 rounded-xl bg-white border-2 border-stone-700 text-xs text-stone-600 font-medium"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Featured Campaign Card */}
                <div className="bg-white border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow space-y-4">
                  <div className="border-b-2 border-stone-800 pb-3">
                    <h3 className="text-xl font-black text-stone-900">Featured Campaign Showcase (Lazada LazMall)</h3>
                    <p className="text-xs text-stone-600 mt-0.5">Kartu kampanye unggulan yang tampil di bawah 4 kotak metrik.</p>
                  </div>

                  {/* Foto Visual & Dokumentasi Kampanye */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-rose-50/70 border-2 border-rose-200 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Camera className="w-4 h-4 text-rose-700" />
                        <span className="text-xs font-black uppercase text-stone-900 tracking-wide">
                          Foto Visual & Dokumentasi Kampanye
                        </span>
                      </div>
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={adindaData.featuredCampaign?.showImage !== false}
                          onChange={(e) => setAdindaData({
                            ...adindaData,
                            featuredCampaign: {
                              ...(adindaData.featuredCampaign || {}),
                              showImage: e.target.checked
                            }
                          })}
                          className="w-4 h-4 rounded text-rose-600 border-stone-400 focus:ring-rose-500 cursor-pointer"
                        />
                        <span className="text-xs font-bold text-stone-700">Tampilkan Foto di Website Publik</span>
                      </label>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 items-start">
                      <div className="w-full md:w-56 h-36 rounded-2xl border-2 border-stone-800 overflow-hidden bg-stone-100 flex-shrink-0 relative group doodle-shadow">
                        {(adindaData.featuredCampaign?.imageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80') ? (
                          <>
                            <img
                              src={adindaData.featuredCampaign?.imageUrl || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'}
                              alt="Featured Campaign Preview"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute top-2 right-2">
                              <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase border border-stone-900 shadow-sm ${
                                adindaData.featuredCampaign?.showImage !== false ? 'bg-emerald-400 text-stone-900' : 'bg-stone-300 text-stone-700'
                              }`}>
                                {adindaData.featuredCampaign?.showImage !== false ? 'Aktif' : 'Off'}
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center text-stone-400">
                            <Camera className="w-8 h-8 mb-1" />
                            <span className="text-[11px] font-bold">Belum Ada Foto</span>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 space-y-3 w-full">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => campaignPhotoInputRef.current?.click()}
                            className={`px-3.5 py-2 rounded-xl text-xs font-bold ${theme.primaryBtn} border-2 border-stone-800 doodle-shadow inline-flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95`}
                          >
                            <Upload className="w-3.5 h-3.5" />
                            <span>Upload File Foto Baru</span>
                          </button>
                          {adindaData.featuredCampaign?.imageUrl && (
                            <button
                              type="button"
                              onClick={() => {
                                if (window.confirm('Hapus foto dari kartu highlight kampanye?')) {
                                  setAdindaData({
                                    ...adindaData,
                                    featuredCampaign: {
                                      ...(adindaData.featuredCampaign || {}),
                                      imageUrl: ''
                                    }
                                  });
                                }
                              }}
                              className="px-3 py-2 rounded-xl text-xs font-bold bg-white hover:bg-rose-100 text-stone-700 hover:text-rose-700 border-2 border-stone-700 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Hapus Foto</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setAdindaData({
                                ...adindaData,
                                featuredCampaign: {
                                  ...(adindaData.featuredCampaign || {}),
                                  imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
                                  imageCaption: 'LazMall Brand Box & Creative Campaign Wireframing',
                                  showImage: true
                                }
                              });
                            }}
                            className="px-3 py-2 rounded-xl text-xs font-bold bg-white hover:bg-stone-100 text-stone-700 border-2 border-stone-700 inline-flex items-center gap-1 cursor-pointer"
                            title="Kembalikan foto dan caption ke default LazMall"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Reset Default</span>
                          </button>
                        </div>

                        <div>
                          <label className="block text-[11px] font-extrabold uppercase text-stone-600 mb-1">
                            URL Gambar (Bisa paste link CDN / Unsplash / image hosting)
                          </label>
                          <input
                            type="text"
                            placeholder="https://images.unsplash.com/..."
                            value={adindaData.featuredCampaign?.imageUrl ?? 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'}
                            onChange={(e) => setAdindaData({
                              ...adindaData,
                              featuredCampaign: { ...(adindaData.featuredCampaign || {}), imageUrl: e.target.value }
                            })}
                            className="w-full px-3.5 py-2 rounded-xl bg-white border-2 border-stone-700 text-xs font-mono-code"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-extrabold uppercase text-stone-600 mb-1">
                            Caption / Keterangan Foto
                          </label>
                          <input
                            type="text"
                            placeholder="Contoh: LazMall Brand Box & Creative Campaign Wireframing"
                            value={adindaData.featuredCampaign?.imageCaption ?? 'LazMall Brand Box & Creative Campaign Wireframing'}
                            onChange={(e) => setAdindaData({
                              ...adindaData,
                              featuredCampaign: { ...(adindaData.featuredCampaign || {}), imageCaption: e.target.value }
                            })}
                            className="w-full px-3.5 py-2 rounded-xl bg-white border-2 border-stone-700 text-xs font-medium"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Platform / Subtitle</label>
                      <input
                        type="text"
                        value={adindaData.featuredCampaign?.platform || 'Lazada Indonesia • LazMall Campaign'}
                        onChange={(e) => setAdindaData({
                          ...adindaData,
                          featuredCampaign: { ...(adindaData.featuredCampaign || {}), platform: e.target.value }
                        })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Periode Kampanye</label>
                      <input
                        type="text"
                        value={adindaData.featuredCampaign?.period || 'Periode Kampanye Feb – Jun 2023'}
                        onChange={(e) => setAdindaData({
                          ...adindaData,
                          featuredCampaign: { ...(adindaData.featuredCampaign || {}), period: e.target.value }
                        })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Judul Kampanye</label>
                    <input
                      type="text"
                      value={adindaData.featuredCampaign?.title || 'LazMall BMO Daily Sale, Takeover & Mega Brand Box Campaign'}
                      onChange={(e) => setAdindaData({
                        ...adindaData,
                        featuredCampaign: { ...(adindaData.featuredCampaign || {}), title: e.target.value }
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Deskripsi Kampanye</label>
                    <textarea
                      rows={6}
                      data-lenis-prevent="true"
                      onWheel={(e) => e.stopPropagation()}
                      value={adindaData.featuredCampaign?.desc || ''}
                      onChange={(e) => setAdindaData({
                        ...adindaData,
                        featuredCampaign: { ...(adindaData.featuredCampaign || {}), desc: e.target.value }
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-medium leading-relaxed min-h-[150px] resize-y"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Tags Mitra (dipisah koma)</label>
                    <input
                      type="text"
                      value={(adindaData.featuredCampaign?.tags || ['Lazada Indonesia', 'LazMall Flagship Brands', 'Key Account Managers (KAM)', 'Brand Box Activation']).join(', ')}
                      onChange={(e) => setAdindaData({
                        ...adindaData,
                        featuredCampaign: {
                          ...(adindaData.featuredCampaign || {}),
                          tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                        }
                      })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-mono-code font-bold"
                    />
                  </div>
                </div>
              </div>
            )}

            {adminProfileTarget === 'adinda' && adminTab === 'adinda_events' && (
              <div className="space-y-6">
                {/* Format Tampilan Model Kotak vs Timeline */}
                <div className="p-4 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-rose-600" />
                      <span className="text-sm font-black text-stone-900">Format Tampilan Galeri Event</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Pilih apakah galeri event tampil dalam Model Kotak (Grid Cards) atau Model Timeline (Garis Waktu). Hanya dapat diatur oleh Admin.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDindaLayout('adinda_events', 'grid')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getDindaLayout('adinda_events') === 'grid'
                          ? `${theme.primaryBtn} doodle-shadow`
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>Model Kotak</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDindaLayout('adinda_events', 'timeline')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getDindaLayout('adinda_events') === 'timeline'
                          ? `${theme.primaryBtn} doodle-shadow`
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>Model Timeline</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black text-stone-900">Event & Brand Activations Portfolio (#events)</h3>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Kelola seluruh event aktivasi, galeri foto, dan mitra kolaborasi brand.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const newEv = {
                        id: 'event-' + Date.now(),
                        judul: 'Event & Brand Activation Baru',
                        kategori: 'Brand Activation',
                        tanggal: 'Nov 2024 – Sekarang (60+ Rangkaian Event)',
                        tkp: 'Venue / Lokasi Event, Jakarta',
                        featured: false,
                        brandPartners: ['Mitra Brand 1', 'Komunitas Kreatif'],
                        tentang: 'Deskripsi inisiatif kolaborasi, tujuan acara, dan pencapaian aktivasi...',
                        fotos: [
                          {
                            url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
                            caption: 'Suasana kolaborasi dan aktivasi event'
                          }
                        ]
                      };
                      const next = [newEv, ...(adindaData.events || [])];
                      setAdindaData({ ...adindaData, events: next });
                      showToast('Event baru ditambahkan! Silakan lengkapi datanya.');
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold ${theme.primaryBtn} border-2 border-stone-900 doodle-shadow flex items-center gap-2 cursor-pointer self-start sm:self-auto`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Event Baru</span>
                  </button>
                </div>

                {/* Event Items */}
                <div className="space-y-6">
                  {(adindaData.events || []).map((ev, evIdx) => {
                    const isDragging = draggedEventIdx === evIdx;
                    const isDragOver = dragOverEventIdx === evIdx && draggedEventIdx !== evIdx;
                    return (
                    <div
                      key={ev.id || evIdx}
                      draggable={true}
                      onDragStart={(e) => {
                        setDraggedEventIdx(evIdx);
                        e.dataTransfer.effectAllowed = 'move';
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                        if (dragOverEventIdx !== evIdx) setDragOverEventIdx(evIdx);
                      }}
                      onDragEnter={(e) => {
                        e.preventDefault();
                        setDragOverEventIdx(evIdx);
                      }}
                      onDragLeave={() => {
                        if (dragOverEventIdx === evIdx) setDragOverEventIdx(null);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (draggedEventIdx !== null && draggedEventIdx !== evIdx) {
                          const next = moveItem(adindaData.events, draggedEventIdx, evIdx - draggedEventIdx);
                          const nextAdinda = { ...adindaData, events: next };
                          setAdindaData(nextAdinda);
                          saveToBackend(data, nextAdinda, true);
                          showToast('Urutan event berhasil diubah via Drag & Drop!');
                        }
                        setDraggedEventIdx(null);
                        setDragOverEventIdx(null);
                      }}
                      onDragEnd={() => {
                        setDraggedEventIdx(null);
                        setDragOverEventIdx(null);
                      }}
                      className={`bg-white border-2 rounded-3xl p-5 sm:p-7 doodle-shadow space-y-4 transition-all cursor-grab active:cursor-grabbing select-none ${
                        isDragging
                          ? 'opacity-30 border-dashed border-rose-500 scale-95'
                          : isDragOver
                          ? 'ring-4 ring-rose-500 border-rose-600 scale-[1.02] bg-rose-50'
                          : 'border-stone-800'
                      }`}
                    >
                      {/* Header Card */}
                      <div className="flex items-center justify-between border-b-2 border-stone-800 pb-3">
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded-lg ${theme.primaryBtn} text-xs font-black`}>
                            #{evIdx + 1}
                          </span>
                          <span className="text-xs font-mono-code font-bold text-stone-600">
                            {ev.kategori || 'Event'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={evIdx === 0}
                            onClick={() => {
                              const next = moveItem(adindaData.events, evIdx, -1);
                              const nextAdinda = { ...adindaData, events: next };
                              setAdindaData(nextAdinda);
                              saveToBackend(data, nextAdinda, true);
                            }}
                            className="px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border-2 border-stone-800 text-stone-800 font-extrabold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                            title="Geser Event Naik / Maju"
                          >
                            <ChevronUp className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Naik</span>
                          </button>
                          <button
                            type="button"
                            disabled={evIdx === (adindaData.events || []).length - 1}
                            onClick={() => {
                              const next = moveItem(adindaData.events, evIdx, 1);
                              const nextAdinda = { ...adindaData, events: next };
                              setAdindaData(nextAdinda);
                              saveToBackend(data, nextAdinda, true);
                            }}
                            className="px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border-2 border-stone-800 text-stone-800 font-extrabold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                            title="Geser Event Turun / Mundur"
                          >
                            <ChevronDown className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Turun</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Hapus event "${ev.judul}"?`)) {
                                const next = (adindaData.events || []).filter((_, i) => i !== evIdx);
                                setAdindaData({ ...adindaData, events: next });
                                saveToBackend(data, { ...adindaData, events: next }, true);
                                showToast('Event berhasil dihapus');
                              }
                            }}
                            className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 border-2 border-stone-800 flex items-center gap-1 text-xs font-bold cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Hapus</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Judul Event</label>
                          <input
                            type="text"
                            value={ev.judul}
                            onChange={(e) => {
                              const next = [...(adindaData.events || [])];
                              next[evIdx] = { ...ev, judul: e.target.value };
                              setAdindaData({ ...adindaData, events: next });
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Kategori Aktivasi</label>
                          <input
                            type="text"
                            value={ev.kategori || 'Brand Activation'}
                            onChange={(e) => {
                              const next = [...(adindaData.events || [])];
                              next[evIdx] = { ...ev, kategori: e.target.value };
                              setAdindaData({ ...adindaData, events: next });
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Tanggal / Rangkaian</label>
                          <input
                            type="text"
                            value={ev.tanggal}
                            onChange={(e) => {
                              const next = [...(adindaData.events || [])];
                              next[evIdx] = { ...ev, tanggal: e.target.value };
                              setAdindaData({ ...adindaData, events: next });
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-mono-code font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Lokasi / Venue</label>
                          <input
                            type="text"
                            value={ev.tkp || ''}
                            onChange={(e) => {
                              const next = [...(adindaData.events || [])];
                              next[evIdx] = { ...ev, tkp: e.target.value };
                              setAdindaData({ ...adindaData, events: next });
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Deskripsi Aktivasi & Pencapaian</label>
                        <textarea
                          rows={7}
                          data-lenis-prevent="true"
                          onWheel={(e) => e.stopPropagation()}
                          value={ev.tentang || ''}
                          onChange={(e) => {
                            const next = [...(adindaData.events || [])];
                            next[evIdx] = { ...ev, tentang: e.target.value };
                            setAdindaData({ ...adindaData, events: next });
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-medium leading-relaxed min-h-[170px] resize-y"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Mitra Kolaborasi (dipisah koma)</label>
                        <input
                          type="text"
                          value={(ev.brandPartners || []).join(', ')}
                          onChange={(e) => {
                            const next = [...(adindaData.events || [])];
                            next[evIdx] = {
                              ...ev,
                              brandPartners: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                            };
                            setAdindaData({ ...adindaData, events: next });
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-mono-code font-bold"
                        />
                      </div>

                      {/* Galeri Foto per Event */}
                      <div className="pt-3 border-t border-dashed border-stone-300 space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="text-xs font-black uppercase text-stone-800 flex items-center gap-1.5">
                            <Camera className="w-4 h-4 text-rose-700" />
                            <span>Galeri Foto Event ({(ev.fotos || []).length} Foto)</span>
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setTargetEventIdxForUpload(evIdx);
                                eventPhotoInputRef.current?.click();
                              }}
                              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-100 hover:bg-rose-200 text-rose-900 border border-rose-300 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Upload className="w-3.5 h-3.5" />
                              <span>Upload File Foto</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const url = window.prompt('Masukkan URL Gambar (https://...):');
                                if (url) {
                                  const cap = window.prompt('Masukkan Caption Foto:', 'Dokumentasi acara') || '';
                                  const nextEvents = [...(adindaData.events || [])];
                                  const nextFotos = [...(ev.fotos || [])];
                                  nextFotos.push({ url, caption: cap });
                                  nextEvents[evIdx] = { ...ev, fotos: nextFotos };
                                  setAdindaData({ ...adindaData, events: nextEvents });
                                  showToast('Foto URL berhasil ditambahkan!');
                                }
                              }}
                              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-300 inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>Tambah URL Foto</span>
                            </button>
                          </div>
                        </div>

                        {/* List Existing Photos */}
                        <div className="grid grid-cols-1 gap-2.5">
                          {(ev.fotos || []).map((pic, pIdx) => (
                            <div
                              key={pIdx}
                              className="flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-2xl bg-stone-50 border border-stone-300"
                            >
                              <img
                                src={pic.url}
                                alt={pic.caption}
                                onError={(e) => {
                                  e.currentTarget.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80';
                                }}
                                className="w-16 h-16 rounded-xl object-cover border border-stone-400 shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <label className="block text-[10px] font-extrabold uppercase text-stone-500 mb-0.5">
                                  Caption Foto #{pIdx + 1}
                                </label>
                                <input
                                  type="text"
                                  value={pic.caption || ''}
                                  onChange={(e) => {
                                    const nextEvents = [...(adindaData.events || [])];
                                    const nextFotos = [...(ev.fotos || [])];
                                    nextFotos[pIdx] = { ...pic, caption: e.target.value };
                                    nextEvents[evIdx] = { ...ev, fotos: nextFotos };
                                    setAdindaData({ ...adindaData, events: nextEvents });
                                  }}
                                  className="w-full px-3 py-1.5 rounded-lg bg-white border border-stone-400 text-xs font-medium"
                                />
                              </div>
                              <div className="flex items-center gap-1 self-end sm:self-auto">
                                <button
                                  type="button"
                                  disabled={pIdx === 0}
                                  onClick={() => {
                                    const nextEvents = [...(adindaData.events || [])];
                                    const nextFotos = moveItem(ev.fotos, pIdx, -1);
                                    nextEvents[evIdx] = { ...ev, fotos: nextFotos };
                                    const nextAdinda = { ...adindaData, events: nextEvents };
                                    setAdindaData(nextAdinda);
                                    saveToBackend(data, nextAdinda, true);
                                  }}
                                  className="p-1.5 rounded-xl bg-white hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-400 text-stone-800 text-xs font-bold cursor-pointer"
                                  title="Geser Foto Maju (Jadikan Cover #1)"
                                >
                                  <ChevronLeft className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  disabled={pIdx === (ev.fotos || []).length - 1}
                                  onClick={() => {
                                    const nextEvents = [...(adindaData.events || [])];
                                    const nextFotos = moveItem(ev.fotos, pIdx, 1);
                                    nextEvents[evIdx] = { ...ev, fotos: nextFotos };
                                    const nextAdinda = { ...adindaData, events: nextEvents };
                                    setAdindaData(nextAdinda);
                                    saveToBackend(data, nextAdinda, true);
                                  }}
                                  className="p-1.5 rounded-xl bg-white hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border border-stone-400 text-stone-800 text-xs font-bold cursor-pointer"
                                  title="Geser Foto Mundur"
                                >
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const nextEvents = [...(adindaData.events || [])];
                                    const nextFotos = (ev.fotos || []).filter((_, i) => i !== pIdx);
                                    nextEvents[evIdx] = { ...ev, fotos: nextFotos };
                                    const nextAdinda = { ...adindaData, events: nextEvents };
                                    setAdindaData(nextAdinda);
                                    saveToBackend(data, nextAdinda, true);
                                  }}
                                  className="p-1.5 rounded-xl bg-white hover:bg-rose-100 text-rose-700 border border-stone-300 cursor-pointer"
                                  title="Hapus foto ini"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    );
                  })}
                </div>
              </div>
            )}

            {adminProfileTarget === 'adinda' && adminTab === 'adinda_experiences' && (
              <div className="space-y-6">
                {/* Format Tampilan Model Kotak vs Timeline */}
                <div className="p-4 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-rose-600" />
                      <span className="text-sm font-black text-stone-900">Format Tampilan Pengalaman Kerja</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Pilih apakah karir Adinda tampil dalam Model Kotak (Grid) atau Model Timeline (Garis Waktu). Hanya dapat diatur oleh Admin.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDindaLayout('adinda_experiences', 'grid')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getDindaLayout('adinda_experiences') === 'grid'
                          ? `${theme.primaryBtn} doodle-shadow`
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>Model Kotak</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDindaLayout('adinda_experiences', 'timeline')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getDindaLayout('adinda_experiences') === 'timeline'
                          ? `${theme.primaryBtn} doodle-shadow`
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>Model Timeline</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-black text-stone-900">Career Experience & Leadership (Dinda)</h3>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Kelola riwayat pekerjaan, kemitraan strategis, dan pencapaian profesional Adinda.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const newExp = {
                        id: 'exp-' + Date.now(),
                        company: 'Perusahaan / Organisasi Baru',
                        role: 'Event & Partnership Officer',
                        period: 'Bulan Tahun – Sekarang',
                        location: 'Jakarta, Indonesia',
                        summary: 'Ringkasan lingkup pekerjaan dan inisiatif kemitraan...',
                        highlights: [
                          'Memimpin koordinasi aktivasi event bersama brand partner...',
                          'Mencapai pertumbuhan engagement dan kolaborasi strategis...'
                        ],
                        tags: ['Event Operations', 'Strategic Partnerships', 'Marketing']
                      };
                      const next = [newExp, ...(adindaData.profile.experiences || [])];
                      setAdindaData({
                        ...adindaData,
                        profile: { ...adindaData.profile, experiences: next }
                      });
                      showToast('Pengalaman kerja baru berhasil ditambahkan!');
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold ${theme.primaryBtn} border-2 border-stone-900 doodle-shadow flex items-center gap-2 cursor-pointer self-start sm:self-auto`}
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Pengalaman Baru</span>
                  </button>
                </div>

                {/* Experiences List */}
                <div className="space-y-6">
                  {(adindaData.profile.experiences || []).map((exp, expIdx) => {
                    const isDragging = draggedExpIdx === expIdx;
                    const isDragOver = dragOverExpIdx === expIdx && draggedExpIdx !== expIdx;
                    return (
                    <div
                      key={exp.id || expIdx}
                      draggable={true}
                      onDragStart={(e) => {
                        setDraggedExpIdx(expIdx);
                        e.dataTransfer.effectAllowed = 'move';
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                        if (dragOverExpIdx !== expIdx) setDragOverExpIdx(expIdx);
                      }}
                      onDragEnter={(e) => {
                        e.preventDefault();
                        setDragOverExpIdx(expIdx);
                      }}
                      onDragLeave={() => {
                        if (dragOverExpIdx === expIdx) setDragOverExpIdx(null);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (draggedExpIdx !== null && draggedExpIdx !== expIdx) {
                          const next = moveItem(adindaData.profile.experiences, draggedExpIdx, expIdx - draggedExpIdx);
                          const nextAdinda = { ...adindaData, profile: { ...adindaData.profile, experiences: next } };
                          setAdindaData(nextAdinda);
                          saveToBackend(data, nextAdinda, true);
                          showToast('Urutan pengalaman kerja berhasil diubah via Drag & Drop!');
                        }
                        setDraggedExpIdx(null);
                        setDragOverExpIdx(null);
                      }}
                      onDragEnd={() => {
                        setDraggedExpIdx(null);
                        setDragOverExpIdx(null);
                      }}
                      className={`bg-white border-2 rounded-3xl p-5 sm:p-7 doodle-shadow space-y-4 transition-all cursor-grab active:cursor-grabbing select-none ${
                        isDragging
                          ? 'opacity-30 border-dashed border-rose-500 scale-95'
                          : isDragOver
                          ? 'ring-4 ring-rose-500 border-rose-600 scale-[1.02] bg-rose-50'
                          : 'border-stone-800'
                      }`}
                    >
                      <div className="flex items-center justify-between border-b-2 border-stone-800 pb-3">
                        <div className="flex items-center gap-2">
                          <span className={`px-2.5 py-0.5 rounded-lg ${theme.primaryBtn} text-xs font-black`}>
                            #{expIdx + 1}
                          </span>
                          <span className="text-xs font-mono-code font-bold text-stone-600">
                            {exp.period || 'Periode'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={expIdx === 0}
                            onClick={() => {
                              const next = moveItem(adindaData.profile.experiences, expIdx, -1);
                              const nextAdinda = { ...adindaData, profile: { ...adindaData.profile, experiences: next } };
                              setAdindaData(nextAdinda);
                              saveToBackend(data, nextAdinda, true);
                            }}
                            className="px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border-2 border-stone-800 text-stone-800 font-extrabold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                            title="Geser Naik (Maju ke urutan sebelumnya)"
                          >
                            <ChevronUp className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Naik</span>
                          </button>
                          <button
                            type="button"
                            disabled={expIdx === (adindaData.profile.experiences || []).length - 1}
                            onClick={() => {
                              const next = moveItem(adindaData.profile.experiences, expIdx, 1);
                              const nextAdinda = { ...adindaData, profile: { ...adindaData.profile, experiences: next } };
                              setAdindaData(nextAdinda);
                              saveToBackend(data, nextAdinda, true);
                            }}
                            className="px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-stone-200 disabled:opacity-30 disabled:cursor-not-allowed border-2 border-stone-800 text-stone-800 font-extrabold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                            title="Geser Turun (Mundur ke urutan berikutnya)"
                          >
                            <ChevronDown className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Turun</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Hapus pengalaman "${exp.company}"?`)) {
                                const next = (adindaData.profile.experiences || []).filter((_, i) => i !== expIdx);
                                const nextAdinda = {
                                  ...adindaData,
                                  profile: { ...adindaData.profile, experiences: next }
                                };
                                setAdindaData(nextAdinda);
                                saveToBackend(data, nextAdinda, true);
                                showToast('Pengalaman kerja berhasil dihapus');
                              }
                            }}
                            className="p-1.5 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 border-2 border-stone-800 flex items-center gap-1 text-xs font-bold cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Hapus</span>
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Perusahaan / Brand</label>
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => {
                              const next = [...(adindaData.profile.experiences || [])];
                              next[expIdx] = { ...exp, company: e.target.value };
                              setAdindaData({
                                ...adindaData,
                                profile: { ...adindaData.profile, experiences: next }
                              });
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Posisi / Role</label>
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => {
                              const next = [...(adindaData.profile.experiences || [])];
                              next[expIdx] = { ...exp, role: e.target.value };
                              setAdindaData({
                                ...adindaData,
                                profile: { ...adindaData.profile, experiences: next }
                              });
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Periode Kerja</label>
                          <input
                            type="text"
                            value={exp.period}
                            onChange={(e) => {
                              const next = [...(adindaData.profile.experiences || [])];
                              next[expIdx] = { ...exp, period: e.target.value };
                              setAdindaData({
                                ...adindaData,
                                profile: { ...adindaData.profile, experiences: next }
                              });
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-mono-code font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Lokasi</label>
                          <input
                            type="text"
                            value={exp.location || ''}
                            onChange={(e) => {
                              const next = [...(adindaData.profile.experiences || [])];
                              next[expIdx] = { ...exp, location: e.target.value };
                              setAdindaData({
                                ...adindaData,
                                profile: { ...adindaData.profile, experiences: next }
                              });
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">
                          Poin-Poin Pencapaian & Tanggung Jawab (1 baris per poin)
                        </label>
                        <textarea
                          rows={8}
                          data-lenis-prevent="true"
                          onWheel={(e) => e.stopPropagation()}
                          value={(exp.highlights || []).join('\n')}
                          onChange={(e) => {
                            const next = [...(adindaData.profile.experiences || [])];
                            next[expIdx] = {
                              ...exp,
                              highlights: e.target.value.split('\n').filter(Boolean)
                            };
                            setAdindaData({
                              ...adindaData,
                              profile: { ...adindaData.profile, experiences: next }
                            });
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-medium leading-relaxed min-h-[220px] resize-y"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Tags Keahlian (dipisah koma)</label>
                        <input
                          type="text"
                          value={(exp.tags || []).join(', ')}
                          onChange={(e) => {
                            const next = [...(adindaData.profile.experiences || [])];
                            next[expIdx] = {
                              ...exp,
                              tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
                            };
                            setAdindaData({
                              ...adindaData,
                              profile: { ...adindaData.profile, experiences: next }
                            });
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-mono-code font-bold"
                        />
                      </div>
                    </div>
                    );
                  })}
                </div>
              </div>
            )}

            {adminProfileTarget === 'adinda' && adminTab === 'adinda_education' && (
              <div className="space-y-6">
                {/* Format Tampilan Model Kotak vs Timeline */}
                <div className="p-4 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-rose-600" />
                      <span className="text-sm font-black text-stone-900">Format Tampilan Pendidikan & Keahlian</span>
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Pilih apakah section ini tampil dalam Model Kotak (Grid Cards) atau Model Timeline (Garis Waktu). Hanya dapat diatur oleh Admin.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setDindaLayout('adinda_education', 'grid')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getDindaLayout('adinda_education') === 'grid'
                          ? `${theme.primaryBtn} doodle-shadow`
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <LayoutGrid className="w-3.5 h-3.5" />
                      <span>Model Kotak</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDindaLayout('adinda_education', 'timeline')}
                      className={`px-3.5 py-2 rounded-xl text-xs font-black border-2 border-stone-800 flex items-center gap-1.5 cursor-pointer ${
                        getDindaLayout('adinda_education') === 'timeline'
                          ? `${theme.primaryBtn} doodle-shadow`
                          : 'bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <List className="w-3.5 h-3.5" />
                      <span>Model Timeline</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow space-y-4">
                  <div className="border-b-2 border-stone-800 pb-3">
                    <h3 className="text-xl font-black text-stone-900">Pendidikan Akademik (UPNVJ)</h3>
                    <p className="text-xs text-stone-600 mt-0.5">Gelar akademik dan riwayat studi Adinda Permatasiwi.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Nama Universitas</label>
                      <input
                        type="text"
                        value={adindaData.profile.educations?.[0]?.university || 'Universitas Pembangunan Nasional Veteran Jakarta'}
                        onChange={(e) => {
                          const current = adindaData.profile.educations || [{}];
                          const next = [...current];
                          next[0] = { ...next[0], university: e.target.value };
                          setAdindaData({ ...adindaData, profile: { ...adindaData.profile, educations: next } });
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Gelar / Jurusan</label>
                      <input
                        type="text"
                        value={adindaData.profile.educations?.[0]?.degree || 'Bachelor of Marketing Management (S.M.)'}
                        onChange={(e) => {
                          const current = adindaData.profile.educations || [{}];
                          const next = [...current];
                          next[0] = { ...next[0], degree: e.target.value };
                          setAdindaData({ ...adindaData, profile: { ...adindaData.profile, educations: next } });
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">IPK Kelulusan</label>
                      <input
                        type="text"
                        value={adindaData.profile.educations?.[0]?.gpa || '3.83 / 4.00 (Cum Laude)'}
                        onChange={(e) => {
                          const current = adindaData.profile.educations || [{}];
                          const next = [...current];
                          next[0] = { ...next[0], gpa: e.target.value };
                          setAdindaData({ ...adindaData, profile: { ...adindaData.profile, educations: next } });
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-semibold"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Periode Studi</label>
                      <input
                        type="text"
                        value={adindaData.profile.educations?.[0]?.year || 'Sep 2020 – Jan 2024'}
                        onChange={(e) => {
                          const current = adindaData.profile.educations || [{}];
                          const next = [...current];
                          next[0] = { ...next[0], year: e.target.value };
                          setAdindaData({ ...adindaData, profile: { ...adindaData.profile, educations: next } });
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-sm font-mono-code font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">Catatan Fokus Pembelajaran</label>
                    <textarea
                      rows={4}
                      data-lenis-prevent="true"
                      onWheel={(e) => e.stopPropagation()}
                      value={adindaData.profile.educations?.[0]?.desc || 'Fokus pada Manajemen Pemasaran Strategis, Komunikasi Pemasaran Terpadu, Brand Activation, dan Negosiasi B2B.'}
                      onChange={(e) => {
                        const current = adindaData.profile.educations || [{}];
                        const next = [...current];
                        next[0] = { ...next[0], desc: e.target.value };
                        setAdindaData({ ...adindaData, profile: { ...adindaData.profile, educations: next } });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-medium min-h-[110px] resize-y"
                    />
                  </div>
                </div>

                {/* Hard Skills & Soft Skills */}
                <div className="bg-white border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow space-y-4">
                  <div className="border-b-2 border-stone-800 pb-3">
                    <h3 className="text-xl font-black text-stone-900">Keahlian (Skills) & Bahasa</h3>
                    <p className="text-xs text-stone-600 mt-0.5">Daftar keahlian teknis dan interpersonal untuk CV dan profil.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">
                      Hard Skills / Keahlian Teknis (dipisah koma)
                    </label>
                    <textarea
                      rows={5}
                      data-lenis-prevent="true"
                      onWheel={(e) => e.stopPropagation()}
                      value={(adindaData.profile.hardSkills || []).join(', ')}
                      onChange={(e) => {
                        const next = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                        setAdindaData({
                          ...adindaData,
                          profile: { ...adindaData.profile, hardSkills: next }
                        });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-mono-code font-bold leading-relaxed min-h-[130px] resize-y"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase text-stone-600 mb-1">
                      Soft Skills / Keahlian Interpersonal (dipisah koma)
                    </label>
                    <textarea
                      rows={4}
                      data-lenis-prevent="true"
                      onWheel={(e) => e.stopPropagation()}
                      value={(adindaData.profile.softSkills || []).join(', ')}
                      onChange={(e) => {
                        const next = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                        setAdindaData({
                          ...adindaData,
                          profile: { ...adindaData.profile, softSkills: next }
                        });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border-2 border-stone-700 text-xs font-mono-code font-bold min-h-[110px] resize-y"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* ============================================================== */}
            {/* TAB: CUSTOM SECTION BUILDER (TEMPLATE ALA WORDPRESS)           */}
            {/* ============================================================== */}
            {adminTab.startsWith('custom_') && (() => {
              const customList = adminProfileTarget === 'adinda' ? (adindaData.customSections || []) : (data.customSections || []);
              const customSec = customList.find(s => s.id === adminTab);

              if (!customSec) {
                return (
                  <div className="p-8 text-center text-stone-500 font-bold bg-white rounded-3xl border-2 border-stone-800 doodle-shadow">
                    Section kustom tidak ditemukan atau telah dihapus.
                  </div>
                );
              }

              const handleUpdateField = (field, val) => {
                const nextCustom = customList.map(s => s.id === customSec.id ? { ...s, [field]: val } : s);
                if (adminProfileTarget === 'adinda') {
                  const nextTitles = field === 'title' ? { ...(adindaData.sectionTitles || {}), [customSec.id]: val } : adindaData.sectionTitles;
                  const nextAdinda = { ...adindaData, customSections: nextCustom, sectionTitles: nextTitles };
                  setAdindaData(nextAdinda);
                  saveToBackend(data, nextAdinda, true);
                } else {
                  const nextTitles = field === 'title' ? { ...(data.sectionTitles || {}), [customSec.id]: val } : data.sectionTitles;
                  const nextRiel = { ...data, customSections: nextCustom, sectionTitles: nextTitles };
                  setData(nextRiel);
                  saveToBackend(nextRiel, adindaData, true);
                }
              };

              const handleAddItem = () => {
                const newItem = {
                  id: `item_${Date.now()}`,
                  title: 'Judul Item Baru',
                  subtitle: 'Sub-judul / Institusi / Peran',
                  date: '2024',
                  description: 'Tuliskan deskripsi pencapaian atau detail informasi di sini.',
                  tags: 'Kustom, Proyek',
                  image: '',
                  link: ''
                };
                const nextItems = [...(customSec.items || []), newItem];
                handleUpdateField('items', nextItems);
                showToast('Item baru berhasil ditambahkan!');
              };

              const handleDeleteItem = (itemId) => {
                if (!window.confirm('Hapus item ini?')) return;
                const nextItems = (customSec.items || []).filter(item => item.id !== itemId);
                handleUpdateField('items', nextItems);
                showToast('Item berhasil dihapus!');
              };

              const handleShiftItem = (idx, dir) => {
                const items = [...(customSec.items || [])];
                const target = idx + dir;
                if (target < 0 || target >= items.length) return;
                const [moved] = items.splice(idx, 1);
                items.splice(target, 0, moved);
                handleUpdateField('items', items);
              };

              const handleUpdateItemField = (itemId, field, val) => {
                const nextItems = (customSec.items || []).map(item => item.id === itemId ? { ...item, [field]: val } : item);
                handleUpdateField('items', nextItems);
              };

              const handleItemImageUpload = async (e, itemId) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const formData = new FormData();
                formData.append('photos', file);
                try {
                  const res = await fetch('/api/upload', { method: 'POST', body: formData });
                  const json = await res.json();
                  if (json.uploaded?.[0]?.url) {
                    handleUpdateItemField(itemId, 'image', json.uploaded[0].url);
                    showToast('Foto berhasil diunggah!');
                  }
                } catch (err) {
                  const reader = new FileReader();
                  reader.onload = (re) => {
                    handleUpdateItemField(itemId, 'image', re.target.result);
                    showToast('Foto berhasil dimuat (preview)!');
                  };
                  reader.readAsDataURL(file);
                }
              };

              return (
                <div className="space-y-6">
                  {/* Section Header Settings Card */}
                  <div className="p-5 sm:p-7 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-stone-200 pb-4">
                      <div>
                        <div className={`text-xs font-mono-code font-bold uppercase tracking-wider ${theme.accentText} flex items-center gap-2`}>
                          <Layers className="w-4 h-4" />
                          <span>Pengaturan Template Section Kustom</span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-black text-stone-900 mt-0.5">
                          {customSec.title}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            if (!window.confirm('Hapus section ini beserta isinya?')) return;
                            if (adminProfileTarget === 'adinda') {
                              const nextCustom = (adindaData.customSections || []).filter(s => s.id !== customSec.id);
                              const nextOrder = (adindaData.sectionOrder || []).filter(id => id !== customSec.id);
                              const nextTitles = { ...(adindaData.sectionTitles || {}) };
                              delete nextTitles[customSec.id];
                              const nextAdinda = { ...adindaData, customSections: nextCustom, sectionOrder: nextOrder, sectionTitles: nextTitles };
                              setAdindaData(nextAdinda);
                              saveToBackend(data, nextAdinda, true);
                            } else {
                              const nextCustom = (data.customSections || []).filter(s => s.id !== customSec.id);
                              const nextOrder = (data.sectionOrder || []).filter(id => id !== customSec.id);
                              const nextTitles = { ...(data.sectionTitles || {}) };
                              delete nextTitles[customSec.id];
                              const nextRiel = { ...data, customSections: nextCustom, sectionOrder: nextOrder, sectionTitles: nextTitles };
                              setData(nextRiel);
                              saveToBackend(nextRiel, adindaData, true);
                            }
                            setAdminTab(adminProfileTarget === 'adinda' ? 'adinda_profile' : 'profile');
                            showToast('Section kustom berhasil dihapus!');
                          }}
                          className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 text-xs font-black flex items-center gap-1.5 cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Hapus Section Ini</span>
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-extrabold uppercase text-stone-700 mb-1">
                          Judul Utama Section
                        </label>
                        <input
                          type="text"
                          value={customSec.title}
                          onChange={(e) => handleUpdateField('title', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border-2 border-stone-800 text-xs sm:text-sm font-black text-stone-900 bg-[#FFFDFB] outline-none focus:ring-2 focus:ring-stone-900"
                          placeholder="Contoh: Projects & Activations"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold uppercase text-stone-700 mb-1">
                          Subjudul / Keterangan
                        </label>
                        <input
                          type="text"
                          value={customSec.subtitle || ''}
                          onChange={(e) => handleUpdateField('subtitle', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border-2 border-stone-800 text-xs sm:text-sm font-black text-stone-900 bg-[#FFFDFB] outline-none focus:ring-2 focus:ring-stone-900"
                          placeholder="Contoh: Inisiatif & Proyek Terpilih"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-extrabold uppercase text-stone-700 mb-1">
                          Badge Label (Header)
                        </label>
                        <input
                          type="text"
                          value={customSec.badge || 'KUSTOM'}
                          onChange={(e) => handleUpdateField('badge', e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border-2 border-stone-800 text-xs sm:text-sm font-black text-stone-900 bg-[#FFFDFB] outline-none focus:ring-2 focus:ring-stone-900"
                          placeholder="Contoh: PROYEK / AKTIVITAS"
                        />
                      </div>
                    </div>

                    {/* Model Tampilan: Kotak vs Timeline */}
                    <div className="p-4 rounded-2xl bg-stone-50 border border-stone-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="text-xs font-black uppercase text-stone-900 flex items-center gap-1.5">
                          <LayoutGrid className="w-3.5 h-3.5 text-stone-700" />
                          <span>Pilih Model Tampilan Section Ini:</span>
                        </div>
                        <p className="text-[11px] text-stone-500 font-medium mt-0.5">
                          Pilih apakah konten di section ini ditampilkan dalam bentuk kartu kotak-kotak (grid) atau kronologis garis waktu (timeline).
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            handleUpdateField('layout', 'grid');
                            if (adminProfileTarget === 'adinda') setDindaLayout(customSec.id, 'grid');
                            else setRielLayout(customSec.id, 'grid');
                          }}
                          className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 border-2 transition-all cursor-pointer ${
                            (customSec.layout || 'grid') === 'grid'
                              ? `${theme.primaryBtn} border-stone-900 doodle-shadow`
                              : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                          }`}
                        >
                          <LayoutGrid className="w-3.5 h-3.5" />
                          <span>Model Kotak (Grid Cards)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            handleUpdateField('layout', 'timeline');
                            if (adminProfileTarget === 'adinda') setDindaLayout(customSec.id, 'timeline');
                            else setRielLayout(customSec.id, 'timeline');
                          }}
                          className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 border-2 transition-all cursor-pointer ${
                            customSec.layout === 'timeline'
                              ? `${theme.primaryBtn} border-stone-900 doodle-shadow`
                              : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
                          }`}
                        >
                          <List className="w-3.5 h-3.5" />
                          <span>Model Timeline (Garis Waktu)</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Items Manager Card */}
                  <div className="p-5 sm:p-7 rounded-3xl bg-white border-2 border-stone-800 doodle-shadow space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-stone-200 pb-4">
                      <div>
                        <h4 className="text-base sm:text-lg font-black text-stone-900 flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-emerald-600" />
                          <span>Daftar Konten / Item di Section Ini ({(customSec.items || []).length} Item)</span>
                        </h4>
                        <p className="text-xs text-stone-500 font-medium mt-0.5">
                          Kelola kartu atau baris timeline di section ini. Klik tombol Tambah Item untuk menambah poin baru.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleAddItem}
                        className="px-4 py-2 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 text-white border-2 border-stone-900 doodle-shadow flex items-center gap-1.5 cursor-pointer transition-all self-start sm:self-auto"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>+ Tambah Item Baru</span>
                      </button>
                    </div>

                    {/* Items List */}
                    <div className="space-y-4">
                      {(customSec.items || []).map((item, itemIdx) => (
                        <div
                          key={item.id || itemIdx}
                          className="p-4 sm:p-5 rounded-2xl border-2 border-stone-800 bg-[#FFFEFC] doodle-shadow space-y-4"
                        >
                          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                            <div className="flex items-center gap-2">
                              <span className="w-6 h-6 rounded-lg bg-stone-900 text-white text-xs font-black flex items-center justify-center font-mono">
                                #{itemIdx + 1}
                              </span>
                              <span className="text-xs font-black text-stone-800">
                                {item.title || 'Item Tanpa Judul'}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                disabled={itemIdx === 0}
                                onClick={() => handleShiftItem(itemIdx, -1)}
                                className="p-1 rounded-lg bg-white hover:bg-stone-100 disabled:opacity-30 border border-stone-400 text-stone-700 cursor-pointer"
                                title="Geser Naik"
                              >
                                <ChevronUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={itemIdx === (customSec.items || []).length - 1}
                                onClick={() => handleShiftItem(itemIdx, 1)}
                                className="p-1 rounded-lg bg-white hover:bg-stone-100 disabled:opacity-30 border border-stone-400 text-stone-700 cursor-pointer"
                                title="Geser Turun"
                              >
                                <ChevronDown className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteItem(item.id)}
                                className="p-1 rounded-lg bg-white hover:bg-rose-100 text-rose-600 border border-rose-300 transition-colors cursor-pointer"
                                title="Hapus Item"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-0.5">
                                Judul Item / Posisi / Proyek
                              </label>
                              <input
                                type="text"
                                value={item.title}
                                onChange={(e) => handleUpdateItemField(item.id, 'title', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-black text-stone-900 bg-white outline-none focus:border-stone-800"
                                placeholder="Nama Item..."
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-0.5">
                                Sub-judul / Kategori / Institusi
                              </label>
                              <input
                                type="text"
                                value={item.subtitle || ''}
                                onChange={(e) => handleUpdateItemField(item.id, 'subtitle', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold text-stone-800 bg-white outline-none focus:border-stone-800"
                                placeholder="Peran / Klien / Kategori..."
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-0.5">
                                Periode / Tahun / Badge
                              </label>
                              <input
                                type="text"
                                value={item.date || ''}
                                onChange={(e) => handleUpdateItemField(item.id, 'date', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold text-stone-800 bg-white outline-none focus:border-stone-800"
                                placeholder="Contoh: 2024 - Sekarang"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-0.5">
                              Deskripsi / Poin-poin Detail (Bisa Multi-baris)
                            </label>
                            <textarea
                              rows={3}
                              value={item.description || ''}
                              onChange={(e) => handleUpdateItemField(item.id, 'description', e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-medium text-stone-800 bg-white outline-none focus:border-stone-800 leading-relaxed"
                              placeholder="Tuliskan keterangan lengkap atau poin-poin pencapaian di sini..."
                            />
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                              <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-0.5">
                                Tags / Keahlian (Dipisah Koma)
                              </label>
                              <input
                                type="text"
                                value={Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || '')}
                                onChange={(e) => handleUpdateItemField(item.id, 'tags', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold text-stone-800 bg-white outline-none focus:border-stone-800"
                                placeholder="Contoh: Branding, Strategy, UI Design"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-extrabold uppercase text-stone-600 mb-0.5">
                                Link Eksternal Opsional (URL)
                              </label>
                              <input
                                type="text"
                                value={item.link || ''}
                                onChange={(e) => handleUpdateItemField(item.id, 'link', e.target.value)}
                                className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs font-bold text-stone-800 bg-white outline-none focus:border-stone-800"
                                placeholder="Contoh: https://example.com"
                              />
                            </div>
                          </div>

                          {/* Foto / Gambar Opsional */}
                          <div className="p-3 rounded-xl bg-stone-100/70 border border-stone-200 space-y-2">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                              <span className="text-[10px] font-extrabold uppercase text-stone-700 flex items-center gap-1">
                                <Camera className="w-3.5 h-3.5 text-stone-500" />
                                <span>Foto / Visual Kartu (Opsional)</span>
                              </span>
                              <div className="flex items-center gap-2">
                                <label className="px-3 py-1 rounded-lg bg-stone-900 text-white text-[11px] font-black cursor-pointer hover:bg-black flex items-center gap-1">
                                  <Upload className="w-3 h-3" />
                                  <span>Upload File Foto</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => handleItemImageUpload(e, item.id)}
                                  />
                                </label>
                                {item.image && (
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateItemField(item.id, 'image', '')}
                                    className="px-2 py-1 rounded-lg bg-white text-rose-600 border border-rose-300 text-[11px] font-black hover:bg-rose-50 cursor-pointer"
                                  >
                                    Hapus Foto
                                  </button>
                                )}
                              </div>
                            </div>
                            <input
                              type="text"
                              value={item.image || ''}
                              onChange={(e) => handleUpdateItemField(item.id, 'image', e.target.value)}
                              className="w-full px-3 py-1.5 rounded-lg border border-stone-300 text-[11px] font-mono-code text-stone-700 bg-white outline-none"
                              placeholder="Atau tempel URL gambar langsung (https://...)"
                            />
                            {item.image && (
                              <div className="mt-2 w-32 aspect-video rounded-lg overflow-hidden border border-stone-400 bg-stone-200">
                                <img src={item.image} alt="Preview" className="w-full h-full object-cover" />
                              </div>
                            )}
                          </div>
                        </div>
                      ))}

                      {(customSec.items || []).length === 0 && (
                        <div className="p-6 text-center text-xs text-stone-500 font-bold border-2 border-dashed border-stone-300 rounded-2xl">
                          Belum ada item di section ini. Klik tombol <strong>+ Tambah Item Baru</strong> di atas untuk membuat kartu pertama!
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })()}
              </>
            )}

          </div>
        )}
      </div>
    );
  }
  // ==========================================================================
  // RENDER: PUBLIC WEBSITE (CLEAN, FOCUSED, SPACIOUS PORTRAIT SHOWCASE)
  // ==========================================================================
  const resolvedPortfolioPerson = routePath === '/adin' ? 'adinda' : routePath === '/ado' ? 'riel' : activePerson;
  if (resolvedPortfolioPerson === 'riel' && siteSettings.ado === false) {
    return renderDisabledSiteNotice('⚡ Portofolio Ado (/ado)');
  }
  if (resolvedPortfolioPerson === 'adinda' && siteSettings.adin === false) {
    return renderDisabledSiteNotice('🌸 Portofolio Dinda (/adin)');
  }

  return (
    <div className={`min-h-screen ${theme.pageBg} bg-doodle-grid text-stone-800 relative overflow-x-hidden transition-colors duration-300`}>
      {/* Cattleya Doodle Loading Screen */}
      {isLoading && <CattleyaLoadingScreen />}


      

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-stone-900 text-amber-50 px-5 py-3 rounded-2xl border-2 border-stone-700 doodle-shadow flex items-center gap-2.5 text-sm font-semibold">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{toast.msg}</span>
        </div>
      )}

      {/* ================================================================== */}
      {/* PRINTABLE / INTERACTIVE CV MODAL (DYNAMIC: RIEL / ADINDA)           */}
      {/* ================================================================== */}
      {showCvModal && (
        <div
          data-lenis-prevent="true"
          className="fixed inset-0 z-50 bg-stone-900/75 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6 overflow-hidden overscroll-contain animate-in fade-in duration-150"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCvModal(false);
          }}
        >
          <div
            data-lenis-prevent="true"
            className="bg-white border-2 border-stone-900 rounded-3xl max-w-4xl w-full max-h-[90vh] sm:max-h-[92vh] flex flex-col doodle-shadow-lg overflow-hidden overscroll-contain"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className={`px-4 sm:px-6 py-3 sm:py-4 ${theme.sectionAltBg} border-b-2 border-stone-800 flex items-center justify-between gap-2.5 shrink-0`}>
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-stone-800 shrink-0" />
                <span className="font-extrabold text-xs sm:text-base text-stone-900 leading-snug">
                  Curriculum Vitae — {resolvedPortfolioPerson === 'riel' ? data.profile.name : adindaData.profile.name}
                </span>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {((resolvedPortfolioPerson === 'riel' && data.profile.cvPdfUrl) || (resolvedPortfolioPerson === 'adinda' && adindaData.profile.cvPdfUrl)) && (
                  <a
                    href={resolvedPortfolioPerson === 'riel' ? data.profile.cvPdfUrl : adindaData.profile.cvPdfUrl}
                    download={resolvedPortfolioPerson === 'riel' ? (data.profile.cvFileName || 'Mardonius_Riel_CV.pdf') : (adindaData.profile.cvFileName || 'Adinda_Permatasiwi_CV.pdf')}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-stone-900 text-white border-2 border-stone-900 doodle-shadow flex items-center gap-1.5 hover:bg-stone-800 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download PDF</span>
                  </a>
                )}
                <button
                  onClick={() => window.print()}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold ${theme.primaryBtn} border-2 border-stone-900 doodle-shadow flex items-center gap-1.5 cursor-pointer`}
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  onClick={() => setShowCvModal(false)}
                  className="p-2 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 border-2 border-stone-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Printable CV Body: Riel vs Adinda */}
            {resolvedPortfolioPerson === 'riel' ? (
              <div
                id="printable-cv-area"
                data-lenis-prevent="true"
                className="p-5 sm:p-10 overflow-y-auto space-y-6 text-stone-900 bg-white overscroll-contain touch-pan-y flex-1 min-h-0"
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
                <div className="text-center border-b-2 border-stone-900 pb-4">
                  <h1 className="text-2xl sm:text-3xl font-black tracking-wide uppercase">
                    {data.profile.name}
                  </h1>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1.5 font-medium">
                    {data.profile.phone} | {data.profile.email} | linkedin.com/in/mardonius-riel-1952981a2
                  </p>
                </div>

                {/* Education Level */}
                <div>
                  <h2 className="text-base font-extrabold border-b-2 border-stone-800 pb-1 mb-2.5 uppercase tracking-wider">
                    Education Level
                  </h2>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                    <div>
                      <strong className="font-bold">Universitas Kristen Duta Wacana</strong> - Yogyakarta, Indonesia
                    </div>
                    <span className="text-xs font-semibold text-stone-600">Aug 2018 - Apr 2024</span>
                  </div>
                  <p className="text-sm italic text-stone-700 mt-0.5">
                    Bachelor of Computer Science, 3.27/4.00
                  </p>
                </div>

                {/* Work Experiences */}
                <div>
                  <h2 className="text-base font-extrabold border-b-2 border-stone-800 pb-1 mb-3 uppercase tracking-wider">
                    Work Experiences
                  </h2>
                  <div className="space-y-4">
                    {data.works.map((w) => (
                      <div key={w.id} className="text-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                          <div>
                            <strong className="font-bold">{w.company}</strong>{' '}
                            <span className="text-stone-600">- {w.location}</span>
                          </div>
                          <span className="text-xs font-semibold text-stone-700 shrink-0">{w.period}</span>
                        </div>
                        <div className="italic text-stone-700 font-medium text-xs sm:text-sm mt-0.5">
                          {w.role}
                        </div>
                        <ul className="list-disc list-inside text-xs sm:text-sm text-stone-700 mt-1 space-y-0.5 leading-relaxed">
                          <li>{w.description}</li>
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills, Achievements & Certifications */}
                <div>
                  <h2 className="text-base font-extrabold border-b-2 border-stone-800 pb-1 mb-2.5 uppercase tracking-wider">
                    Skills, Achievements & Other Experience
                  </h2>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-stone-800 space-y-1">
                    <li>
                      <strong>Wireless & Controllers:</strong> Cisco WLC 3504, Cisco Aironet AP1832i, Aruba Wireless Controller, Aruba AP-315, Cisco WLC 5500 & 9800 series, Ubiquiti (UBNT), MikroTik Wireless (NV2, PtP, PtMP)
                    </li>
                    <li>
                      <strong>Technologies:</strong> MikroTik, Cisco (Routing, Switching, Cisco ISE), Aruba, Fortinet, Linux
                    </li>
                    <li>
                      <strong>Certifications:</strong> MTCNA, MTCWE, CCNA
                    </li>
                    <li>
                      <strong>Languages:</strong> Indonesian (Native), English (Intermediate)
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div
                id="printable-cv-area"
                data-lenis-prevent="true"
                className="p-5 sm:p-10 overflow-y-auto space-y-6 text-stone-900 bg-white overscroll-contain touch-pan-y flex-1 min-h-0"
                style={{ WebkitOverflowScrolling: 'touch' }}
              >
                <div className="text-center border-b-2 border-stone-900 pb-4">
                  <h1 className="text-2xl sm:text-3xl font-black tracking-wide uppercase text-stone-900">
                    {adindaData.profile.name || 'Adinda Permatasiwi'}
                  </h1>
                  <p className={`text-xs sm:text-sm ${theme.accentText} mt-1 font-bold`}>
                    {adindaData.profile.role || 'Event & Partnership Officer • Marketing Management'}
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 mt-1 font-medium">
                    {adindaData.profile.phone} | {adindaData.profile.email} | {adindaData.profile.city || 'Jakarta Selatan, Indonesia'} | linkedin.com/in/adindapermatasiwi
                  </p>
                  {adindaData.profile.tagline && (
                    <p className="text-xs text-stone-600 mt-2 max-w-2xl mx-auto italic leading-relaxed">
                      "{adindaData.profile.tagline}"
                    </p>
                  )}
                </div>

                {/* Education */}
                <div>
                  <h2 className="text-base font-extrabold border-b-2 border-stone-800 pb-1 mb-2.5 uppercase tracking-wider flex items-center justify-between">
                    <span>Education Level</span>
                    <span className={`text-xs font-bold ${theme.accentText} normal-case ${theme.highlightSoft} px-2.5 py-0.5 rounded-md`}>
                      IPK 3.83 / 4.00 (Cum Laude)
                    </span>
                  </h2>
                  <div className="space-y-3">
                    {(adindaData.profile.educations || [
                      {
                        institution: 'Universitas Pembangunan Nasional Veteran Jakarta',
                        degree: 'Bachelor of Marketing Management (S.M.)',
                        period: 'Sep 2020 – Jan 2024',
                        gpa: '3.83 / 4.00',
                        description: 'Fokus pada Manajemen Pemasaran Strategis, Komunikasi Pemasaran Terpadu, Brand Activation, dan Negosiasi B2B.'
                      }
                    ]).map((edu, idx) => (
                      <div key={idx} className="text-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                          <div>
                            <strong className="font-bold text-stone-900">{edu.institution}</strong>
                            {edu.location && <span className="text-stone-600"> — {edu.location}</span>}
                          </div>
                          <span className="text-xs font-semibold text-stone-600 shrink-0">{edu.period}</span>
                        </div>
                        <p className="text-sm italic text-stone-800 mt-0.5 font-medium">
                          {edu.degree} {edu.gpa ? `— IPK ${edu.gpa}` : ''}
                        </p>
                        {edu.description && (
                          <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Work Experiences */}
                <div>
                  <h2 className="text-base font-extrabold border-b-2 border-stone-800 pb-1 mb-3 uppercase tracking-wider">
                    Work Experiences
                  </h2>
                  <div className="space-y-4">
                    {(adindaData.profile.experiences || []).map((exp, idx) => (
                      <div key={exp.id || idx} className="text-sm">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                          <div>
                            <strong className="font-bold text-stone-900">{exp.company}</strong>
                            {exp.location && <span className="text-stone-600"> — {exp.location}</span>}
                          </div>
                          <span className="text-xs font-semibold text-stone-700 shrink-0">{exp.period}</span>
                        </div>
                        <div className={`italic ${theme.accentText} font-semibold text-xs sm:text-sm mt-0.5`}>
                          {exp.role}
                        </div>
                        {Array.isArray(exp.highlights) && exp.highlights.length > 0 && (
                          <ul className="list-disc list-inside text-xs sm:text-sm text-stone-700 mt-1.5 space-y-1 leading-relaxed">
                            {exp.highlights.map((h, hIdx) => (
                              <li key={hIdx}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Organizational Experience */}
                {Array.isArray(adindaData.profile.organizations) && adindaData.profile.organizations.length > 0 && (
                  <div>
                    <h2 className="text-base font-extrabold border-b-2 border-stone-800 pb-1 mb-2.5 uppercase tracking-wider">
                      Organizational Experience
                    </h2>
                    <div className="space-y-3">
                      {adindaData.profile.organizations.map((org, idx) => (
                        <div key={org.id || idx} className="text-sm">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                            <div>
                              <strong className="font-bold text-stone-900">{org.organization || org.org || 'HIMA S1 Manajemen UPN Veteran Jakarta'}</strong>
                              {org.location && <span className="text-stone-600"> — {org.location}</span>}
                            </div>
                            <span className="text-xs font-semibold text-stone-600 shrink-0">{org.period}</span>
                          </div>
                          <div className="italic text-stone-800 font-medium text-xs sm:text-sm mt-0.5">
                            {org.role}
                          </div>
                          {Array.isArray(org.highlights) && (
                            <ul className="list-disc list-inside text-xs sm:text-sm text-stone-700 mt-1 space-y-0.5 leading-relaxed">
                              {org.highlights.map((h, hIdx) => (
                                <li key={hIdx}>{h}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skills, Tools & Languages */}
                <div>
                  <h2 className="text-base font-extrabold border-b-2 border-stone-800 pb-1 mb-2.5 uppercase tracking-wider">
                    Skills, Tools & Languages
                  </h2>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-stone-800 space-y-1.5">
                    <li>
                      <strong>Hard Skills & Tools:</strong>{' '}
                      {(adindaData.profile.hardSkills || [
                        'Canva', 'Google Workspace (G-Suite)', 'Microsoft Excel (Pivot Table, VLOOKUP)', 'Partnership Proposal & MoU', 'End-to-End Event Activation', 'Campaign Wireframing'
                      ]).join(', ')}
                    </li>
                    <li>
                      <strong>Soft Skills:</strong>{' '}
                      {(adindaData.profile.softSkills || [
                        'Strategic & Critical Thinking', 'Interpersonal Communication', 'Attention to Detail', 'Creative Concepting', 'Negotiation'
                      ]).join(', ')}
                    </li>
                    <li>
                      <strong>Languages:</strong>{' '}
                      {(adindaData.profile.languages || [
                        { name: 'Indonesian', level: 'Native' },
                        { name: 'English', level: 'Intermediate' }
                      ]).map(l => `${l.name} (${l.level})`).join(', ')}
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      
      {/* ============================================================== */}
      {/* EXPERIENCE DETAIL MODAL (tap from compact tiles) */}
      <ExpDetailModal item={selectedExp} theme={theme} onClose={() => setSelectedExp(null)} />

      {/* EDUCATION & CERTIFICATION DETAIL MODAL (tap from compact tiles) */}
      <EduDetailModal item={selectedEdu} theme={theme} onClose={() => setSelectedEdu(null)} />

      {/* ============================================================== */}
      {/* INSTAGRAM-STYLE EVENT DETAIL & PHOTO CAROUSEL MODAL             */}
      {/* ============================================================== */}
      {selectedEvent && (
        <div 
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setSelectedEvent(null)}
        >
          <div 
            className="bg-white border-2 border-stone-900 rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col doodle-shadow-lg overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header (Responsive: Never truncate on mobile!) */}
            <div className={`px-3.5 py-2.5 sm:px-5 sm:py-3.5 ${theme.sectionAltBg} border-b-2 border-stone-800 flex items-start sm:items-center justify-between gap-2.5 shrink-0`}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 min-w-0 flex-1">
                <span className={`self-start px-2.5 py-0.5 rounded-lg ${theme.highlightSoft} text-[11px] sm:text-xs font-black border border-stone-800 shrink-0`}>
                  {selectedEvent.kategori || 'Event'}
                </span>
                <span className="text-xs font-mono-code text-stone-800 font-bold whitespace-normal break-words leading-tight">
                  {selectedEvent.tanggal}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="p-1.5 sm:p-2 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-800 border-2 border-stone-800 cursor-pointer shrink-0 ml-1 touch-manipulation"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="overflow-y-auto p-4 sm:p-6 space-y-4">
              {/* Photo Carousel (Instagram Post Style) */}
              {selectedEvent.fotos && selectedEvent.fotos.length > 0 && (
                <div className="relative rounded-2xl overflow-hidden border-2 border-stone-900 bg-stone-900 select-none">
                  {/* Active Photo (Supports Touch Swipe Gesture on Mobile!) */}
                  <div 
                    onTouchStart={handlePhotoTouchStart}
                    onTouchMove={handlePhotoTouchMove}
                    onTouchEnd={handlePhotoTouchEnd}
                    className="relative aspect-[4/3] sm:aspect-video w-full flex items-center justify-center bg-stone-900 touch-pan-y select-none"
                  >
                    <img
                      src={selectedEvent.fotos[activePhotoIdx]?.url || selectedEvent.fotos[0].url}
                      alt={selectedEvent.fotos[activePhotoIdx]?.caption || selectedEvent.judul}
                      className="w-full h-full object-contain sm:object-cover pointer-events-none"
                    />

                    {/* Carousel Nav Arrows (Large touch target for phones) */}
                    {selectedEvent.fotos.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActivePhotoIdx((prev) => (prev > 0 ? prev - 1 : selectedEvent.fotos.length - 1));
                          }}
                          className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-stone-900/85 hover:bg-stone-900 text-white border border-white/30 flex items-center justify-center cursor-pointer shadow-lg active:scale-90 touch-manipulation"
                          aria-label="Foto Sebelumnya"
                        >
                          <ChevronLeft className="w-6 h-6 sm:w-5 sm:h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActivePhotoIdx((prev) => (prev < selectedEvent.fotos.length - 1 ? prev + 1 : 0));
                          }}
                          className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-stone-900/85 hover:bg-stone-900 text-white border border-white/30 flex items-center justify-center cursor-pointer shadow-lg active:scale-90 touch-manipulation"
                          aria-label="Foto Selanjutnya"
                        >
                          <ChevronRight className="w-6 h-6 sm:w-5 sm:h-5" />
                        </button>

                        {/* Photo Counter Badge (e.g. 1 / 3) */}
                        <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-stone-950/80 text-white text-xs font-mono-code font-bold backdrop-blur-xs border border-white/10">
                          {activePhotoIdx + 1} / {selectedEvent.fotos.length}
                        </div>

                        {/* Instagram-style Dots at Bottom */}
                        <div className="absolute bottom-2.5 left-0 right-0 flex items-center justify-center gap-1.5 pointer-events-none">
                          {selectedEvent.fotos.map((_, i) => (
                            <span
                              key={i}
                              className={`h-1.5 rounded-full transition-all ${
                                i === activePhotoIdx ? 'w-5 bg-white' : 'w-1.5 bg-white/60'
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Caption & Swipe Hint beneath photo */}
                  <div className="px-3.5 py-2 bg-stone-900 text-stone-200 text-xs border-t border-stone-800 flex items-center justify-between gap-2">
                    <span className="italic leading-snug flex-1 break-words">
                      {selectedEvent.fotos[activePhotoIdx]?.caption ? selectedEvent.fotos[activePhotoIdx].caption : selectedEvent.judul}
                    </span>
                    {selectedEvent.fotos.length > 1 && (
                      <span className={`sm:hidden text-[10px] font-mono-code ${theme.accentText} font-bold shrink-0`}>
                        ← geser foto →
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Thumbnails row if multiple photos */}
              {selectedEvent.fotos && selectedEvent.fotos.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {selectedEvent.fotos.map((f, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActivePhotoIdx(i)}
                      className={`relative w-16 h-12 rounded-xl overflow-hidden border-2 shrink-0 transition-all cursor-pointer ${
                        i === activePhotoIdx ? 'border-stone-900 ring-2 ring-stone-400 scale-105' : 'border-stone-300 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={f.url} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Title & Location */}
              <div className="space-y-1.5 pt-1">
                <h2 className="text-xl sm:text-2xl font-black text-stone-900 leading-snug">
                  {selectedEvent.judul}
                </h2>
                <div className="flex items-start gap-1.5 text-xs sm:text-sm text-stone-600 font-medium">
                  <MapPin className={`w-4 h-4 ${theme.accentText} shrink-0 mt-0.5`} />
                  <span className="break-words leading-relaxed">{selectedEvent.tkp}</span>
                </div>
              </div>

              {/* Full Description */}
              <div className="pt-2 border-t border-stone-200">
                <h4 className="text-xs font-mono-code uppercase font-extrabold text-stone-400 tracking-wider mb-1.5">
                  Tentang Aktivasi & Pencapaian:
                </h4>
                <p className="text-xs sm:text-sm text-stone-800 leading-relaxed font-normal">
                  {selectedEvent.tentang}
                </p>
              </div>

              {/* Brand Partners */}
              {selectedEvent.brandPartners && selectedEvent.brandPartners.length > 0 && (
                <div className="pt-2 border-t border-stone-200">
                  <h4 className="text-xs font-mono-code uppercase font-extrabold text-stone-400 tracking-wider mb-2">
                    Mitra Kolaborasi & Stakeholder:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedEvent.brandPartners.map((bp, i) => (
                      <span
                        key={i}
                        className={`px-2.5 py-1 rounded-lg ${theme.highlightSoft} text-xs font-bold`}
                      >
                        {bp}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3 bg-stone-50 border-t-2 border-stone-800 flex items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-stone-500 font-medium">
                Portfolio Aktivasi Adinda Permatasiwi
              </span>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="px-4 py-2 rounded-xl text-xs font-extrabold bg-stone-900 hover:bg-stone-800 text-white border-2 border-stone-900 doodle-shadow cursor-pointer"
              >
                Tutup Galeri
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* CLEAN RESPONSIVE NAVBAR (MINIMALIST, NO THEME DOTS, MOBILE FRIENDLY)*/}
      {/* ================================================================== */}
      <nav className={`sticky top-0 z-40 ${theme.cardBg}/95 backdrop-blur-md border-b-2 border-stone-800 transition-colors`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
          {/* Brand Left - Nicknames Only: Ado for Riel, Dinda for Adinda */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              onDoubleClick={() => navigateTo('/admin')}
              title={resolvedPortfolioPerson === 'riel' ? 'Ado (Double-click untuk Admin)' : 'Dinda (Double-click untuk Admin)'}
              className={`px-3.5 py-1.5 rounded-xl ${theme.primaryBtn} border-2 border-stone-900 doodle-shadow flex items-center justify-center font-black text-xs sm:text-sm tracking-wider select-none cursor-pointer`}
            >
              {resolvedPortfolioPerson === 'riel' ? 'Ado' : 'Dinda'}
            </button>
          </div>

          {/* Desktop Navigation Links (dynamically follows sectionOrder & sectionTitles) */}
          {(() => {
            const currentNavLinks = resolvedPortfolioPerson === 'adinda' ? [
              ...(adindaData.sectionOrder || ['adinda_metrics', 'adinda_events', 'adinda_experiences', 'adinda_education']).map((secId) => {
                const map = {
                  adinda_metrics: { href: '#featured', label: adindaData.sectionTitles?.adinda_metrics || 'Featured' },
                  adinda_events: { href: '#events', label: adindaData.sectionTitles?.adinda_events || 'Events' },
                  adinda_experiences: { href: '#experience', label: adindaData.sectionTitles?.adinda_experiences || 'Experience' },
                  adinda_education: { href: '#education', label: adindaData.sectionTitles?.adinda_education || 'Education & Skills' }
                };
                if (map[secId]) return map[secId];
                if (secId.startsWith('custom_')) {
                  const cs = (adindaData.customSections || []).find(s => s.id === secId);
                  return { href: `#${secId}`, label: adindaData.sectionTitles?.[secId] || cs?.title || 'Section' };
                }
                return null;
              }).filter(Boolean),
              { href: '#contact', label: 'Contact' }
            ] : [
              ...(data.sectionOrder || ['featured', 'works', 'partof', 'matrix']).map((secId) => {
                const map = {
                  featured: { href: '#featured', label: data.sectionTitles?.featured || 'Featured' },
                  works: { href: '#work', label: data.sectionTitles?.works || 'Experience' },
                  partof: { href: '#part-of', label: data.sectionTitles?.partof || 'Education & Certs' },
                  matrix: { href: '#about', label: data.sectionTitles?.matrix || 'About & Skills' }
                };
                if (map[secId]) return map[secId];
                if (secId.startsWith('custom_')) {
                  const cs = (data.customSections || []).find(s => s.id === secId);
                  return { href: `#${secId}`, label: data.sectionTitles?.[secId] || cs?.title || 'Section' };
                }
                return null;
              }).filter(Boolean),
              { href: '#contact', label: 'Contact' }
            ];

            return (
              <ul className="hidden md:flex items-center gap-1 lg:gap-3 text-xs lg:text-sm font-bold text-stone-700">
                {currentNavLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="px-3 py-1.5 rounded-xl hover:bg-stone-200/70 hover:text-stone-900 transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            );
          })()}

          {/* Right Side: Switcher Button + C.V. Button + Mobile Hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Portal Home Button */}
            {siteSettings.portal !== false && (
              <button
                type="button"
                onClick={() => navigateTo('/')}
                className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl text-xs font-black border-2 border-stone-900 bg-stone-100 hover:bg-stone-200 text-stone-900 doodle-shadow transition-all flex items-center gap-1 cursor-pointer"
                title="Kembali ke Halaman Utama"
              >
                <Home className="w-3.5 h-3.5 text-stone-800" />
                <span className="hidden md:inline text-[11px]">Home</span>
              </button>
            )}

            {/* Wedding Invitation Button */}
            {siteSettings.nikah !== false && (
              <button
                type="button"
                onClick={() => navigateTo('/nikah')}
                className="px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-black border-2 border-stone-900 bg-amber-100 hover:bg-amber-200 text-stone-900 doodle-shadow transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                title="Buka Website Undangan Pernikahan (/nikah)"
              >
                <span className="text-xs">💍</span>
                <span className="hidden sm:inline text-amber-950 font-bold">Nikah</span>
              </button>
            )}

            {/* Switcher Button: /adin (Dinda) vs /ado (Ado) */}
            {((resolvedPortfolioPerson === 'riel' && siteSettings.adin !== false) || (resolvedPortfolioPerson === 'adinda' && siteSettings.ado !== false)) && (
              <button
                type="button"
                onClick={() => switchPerson(resolvedPortfolioPerson === 'riel' ? 'adinda' : 'riel')}
                className={`px-2.5 sm:px-3.5 py-1.5 rounded-xl text-xs font-black border-2 border-stone-900 doodle-shadow transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  resolvedPortfolioPerson === 'riel'
                    ? 'bg-rose-100 hover:bg-rose-200 text-rose-950 border-rose-900'
                    : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-950 border-emerald-900'
                }`}
                title={resolvedPortfolioPerson === 'riel' ? 'Beralih ke /adin (Dinda)' : 'Beralih ke /ado (Ado)'}
              >
                {resolvedPortfolioPerson === 'riel' ? (
                  <>
                    <span className="text-xs">🌸</span>
                    <span>Dinda</span>
                    <ArrowRight className="w-3.5 h-3.5 text-rose-800" />
                  </>
                ) : (
                  <>
                    <span className="text-xs">⚡</span>
                    <span>Ado</span>
                    <ArrowLeft className="w-3.5 h-3.5 text-emerald-800" />
                  </>
                )}
              </button>
            )}



            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu"
              className="md:hidden p-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 border-2 border-stone-800 text-stone-800 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer (dynamically follows sectionOrder) */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-2 border-stone-800 bg-white/95 backdrop-blur-md px-4 py-3 space-y-1 doodle-shadow">
            {(resolvedPortfolioPerson === 'adinda' ? [
              ...(adindaData.sectionOrder || ['adinda_metrics', 'adinda_events', 'adinda_experiences', 'adinda_education']).map((secId) => {
                const map = {
                  adinda_metrics: { href: '#featured', label: adindaData.sectionTitles?.adinda_metrics || 'Highlight & Metrik Kampanye' },
                  adinda_events: { href: '#events', label: adindaData.sectionTitles?.adinda_events || 'Event & Brand Activations' },
                  adinda_experiences: { href: '#experience', label: adindaData.sectionTitles?.adinda_experiences || 'Career & Work Experiences' },
                  adinda_education: { href: '#education', label: adindaData.sectionTitles?.adinda_education || 'Education & Skills' }
                };
                if (map[secId]) return map[secId];
                if (secId.startsWith('custom_')) {
                  const cs = (adindaData.customSections || []).find(s => s.id === secId);
                  return { href: `#${secId}`, label: adindaData.sectionTitles?.[secId] || cs?.title || 'Section' };
                }
                return null;
              }).filter(Boolean),
              { href: '#contact', label: 'Contact Information' }
            ] : [
              ...(data.sectionOrder || ['featured', 'works', 'partof', 'matrix']).map((secId) => {
                const map = {
                  featured: { href: '#featured', label: data.sectionTitles?.featured || 'Featured Role' },
                  works: { href: '#work', label: data.sectionTitles?.works || 'Work Experience' },
                  partof: { href: '#part-of', label: data.sectionTitles?.partof || 'Education & Certifications' },
                  matrix: { href: '#about', label: data.sectionTitles?.matrix || 'About Me & Skills' }
                };
                if (map[secId]) return map[secId];
                if (secId.startsWith('custom_')) {
                  const cs = (data.customSections || []).find(s => s.id === secId);
                  return { href: `#${secId}`, label: data.sectionTitles?.[secId] || cs?.title || 'Section' };
                }
                return null;
              }).filter(Boolean),
              { href: '#contact', label: 'Contact Information' }
            ]).map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-xs font-extrabold text-stone-800 hover:bg-stone-100"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setShowCvModal(true);
              }}
              className="w-full text-left px-3 py-2 rounded-xl text-xs font-extrabold text-stone-800 hover:bg-stone-100 flex items-center gap-2 cursor-pointer"
            >
              <FileText className={`w-3.5 h-3.5 ${theme.accentText}`} />
              <span>Curriculum Vitae (C.V.)</span>
            </button>
          </div>
        )}
      </nav>

      
      {/* ================================================================== */}
      {/* CONDITIONAL VIEW: RIEL VS ADINDA                                 */}
      {/* ================================================================== */}
      {resolvedPortfolioPerson === 'riel' ? (
        <>
{/* ================================================================== */}
      {/* ================================================================== */}
      {/* HERO SECTION: FOCUSED HEADLINE + TOGGLEABLE PORTRAIT SHOWCASE      */}
      {/* ================================================================== */}
      <header id="top" className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 overflow-hidden">
        {/* Soft pastel ambient blobs */}
        <div className={`absolute -right-24 -bottom-24 w-96 h-96 rounded-full ${theme.blob1} opacity-50 blur-3xl pointer-events-none animate-pulse-blob`} />
        <div className={`absolute -left-20 top-12 w-72 h-72 rounded-full ${theme.blob2} opacity-50 blur-3xl pointer-events-none`} />

        <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
          {data.profile.showHeroPhoto !== false ? (
            /* WITH PHOTO: 12-Column Balanced Grid (Left Narrative, Right Portrait Showcase) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Narrative */}
              <div className="order-2 lg:order-1 lg:col-span-7 space-y-5 text-left">
                {/* Main Headline */}
                <div>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-900 leading-none">
                    {data.profile.name}
                  </h1>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-stone-600 mt-2.5">
                    <span className="text-base leading-none text-stone-400">↳</span>
                    <span className="font-mono-code">{data.profile.subline || 'Network & Wireless Operations Engineer @ BPJAMSOSTEK'}</span>
                  </div>
                </div>

                {/* Interactive Hoverable Active Role Pill */}
                <div className="relative inline-block">
                  <div
                    onMouseEnter={() => setShowStatusCard(true)}
                    onMouseLeave={() => setShowStatusCard(false)}
                    onClick={() => setShowStatusCard(!showStatusCard)}
                    className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow cursor-pointer select-none hover:bg-stone-50"
                  >
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-stone-900" />
                    </span>
                    <span className="text-xs sm:text-sm text-stone-700">
                      {data.profile.statusLabel || 'Active Deployment'}:{' '}
                      <strong className="font-extrabold text-stone-900 underline decoration-wavy decoration-stone-400 underline-offset-4">
                        {data.profile.statusBadge}
                      </strong>
                    </span>
                  </div>

                  {/* Status Popup Card */}
                  {showStatusCard && (
                    <div
                      onMouseEnter={() => setShowStatusCard(true)}
                      onMouseLeave={() => setShowStatusCard(false)}
                      className="absolute left-0 top-full mt-2 w-84 bg-stone-900 text-stone-100 rounded-2xl p-4 border-2 border-stone-700 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono-code uppercase tracking-wider text-amber-300 border-b border-stone-700 pb-1.5">
                        <span>{data.profile.statusPopupTitle}</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">ACTIVE</span>
                      </div>
                      <div className="mt-3 flex items-start gap-3">
                        <div className={`w-12 h-12 rounded-xl ${theme.primaryBtn} flex items-center justify-center shrink-0 border border-white/20`}>
                          <Wifi className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-xs space-y-1">
                          <div className="font-extrabold text-white text-sm">
                            {data.profile.statusPopupApp}
                          </div>
                          <p className="text-stone-300 font-mono-code text-[11px]">
                            • {data.profile.statusPopupLine1}
                          </p>
                          <p className="text-stone-300 font-mono-code text-[11px]">
                            • {data.profile.statusPopupLine2}
                          </p>
                        </div>
                      </div>
                      <a
                        href="#featured"
                        onClick={() => setShowStatusCard(false)}
                        className={`mt-3 block w-full text-center py-2 rounded-xl text-xs font-extrabold ${theme.primaryBtn}`}
                      >
                        Lihat Detail Penugasan ↓
                      </a>
                    </div>
                  )}
                </div>

                {/* Passion Statement */}
                <div className="space-y-2 pt-1">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-stone-900 leading-tight">
                    {data.profile.passionLead}{' '}
                    <span className={`inline-block px-3 py-1 rounded-xl ${theme.highlightBg} doodle-shadow`}>
                      {data.profile.passionTag}
                    </span>
                  </h2>
                  <SquiggleLine className="w-48 h-3.5" color={theme.accentStroke} />
                  <p className="text-sm sm:text-base text-stone-700 leading-relaxed max-w-xl font-normal pt-1">
                    {data.profile.passionSub}
                  </p>
                </div>

                {/* Lusion-style Sleek Scroll Cue */}
                <div className="pt-3">
                  <a
                    href="#featured"
                    className="inline-flex items-center gap-2 text-xs font-bold text-stone-500 hover:text-stone-800 transition-colors cursor-pointer group"
                  >
                    <span>Scroll down to explore enterprise network & wireless</span>
                    <ChevronDown className="w-4 h-4 text-stone-500 group-hover:translate-y-1 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Right Column: Portrait Showcase */}
              <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-xs sm:max-w-sm">
                  {/* Tape label for Ado / Riel */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-auto px-3.5 h-6 sm:h-7 bg-amber-100/95 border border-stone-400 rotate-1 shadow-xs flex items-center justify-center pointer-events-none">
                    <span className="text-[10px] font-mono-code text-stone-700 font-bold uppercase tracking-widest whitespace-nowrap">
                      {data.profile.photoTapeLabel || 'ADO / RIEL'}
                    </span>
                  </div>
                  <div className={`absolute inset-0 ${theme.sectionAltBg} rounded-3xl rotate-2 border-2 border-stone-800 -z-10`} />

                  <div className="laptop-hd-polaroid-zoom bg-white border-2 border-stone-900 rounded-3xl p-3.5 sm:p-4 doodle-shadow-lg overflow-hidden group">
                    <div className="relative w-full h-[360px] sm:h-[420px] rounded-2xl overflow-hidden border border-stone-300 bg-stone-100">
                      <img
                        src={data.profile.avatarUrl}
                        alt={data.profile.name}
                        decoding="sync"
                        onError={(e) => {
                          e.currentTarget.src = '/uploads/riel-avatar.jpg';
                        }}
                        className="hd-photo-crisp w-full h-full object-cover object-top transition-transform duration-500 ease-out"
                      />

                      {/* Photo Overlay - Only shown if showPhotoOverlay is true. Default: FALSE (Foto Polos) */}
                      {data.profile.showPhotoOverlay === true && (
                        <>
                          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent pointer-events-none" />
                          <div className="absolute bottom-3 left-3 right-3 text-white pointer-events-none">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                              <span className="text-xs sm:text-sm font-black tracking-wide drop-shadow-sm">
                                {data.profile.name}
                              </span>
                            </div>
                            <p className="text-[11px] sm:text-xs font-medium text-emerald-200 drop-shadow-sm leading-snug break-words">
                              {data.profile.role}
                            </p>
                            <p className="text-[10px] text-stone-300 mt-0.5 flex items-center gap-1 font-mono-code break-words">
                              <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
                              <span>{data.profile.city || 'Jakarta, Indonesia'}</span>
                            </p>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Bottom Badges */}
                    {data.profile.showPhotoBadges !== false && ((data.profile.photoBadge1 ?? 'Cisco 3504 & AP1832i') || (data.profile.photoBadge2 ?? 'Aruba WLC & AP-315')) && (
                      <div className="mt-3 pt-2.5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-mono-code font-bold text-stone-700">
                        {(data.profile.photoBadge1 ?? 'Cisco 3504 & AP1832i') && (
                          <span className="flex items-center gap-1 text-emerald-800 leading-tight break-words max-w-full">
                            <Wifi className="w-3 h-3 shrink-0" />
                            <span>{data.profile.photoBadge1 ?? 'Cisco 3504 & AP1832i'}</span>
                          </span>
                        )}
                        {(data.profile.photoBadge2 ?? 'Aruba WLC & AP-315') && (
                          <span className="flex items-center gap-1 text-stone-600 leading-tight break-words max-w-full">
                            <Server className="w-3 h-3 shrink-0" />
                            <span>{data.profile.photoBadge2 ?? 'Aruba WLC & AP-315'}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          ) : (
            /* WITHOUT PHOTO: Minimalist Lusion Editorial Typography (Centered, Bold) */
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="relative inline-block">
                <div
                  onMouseEnter={() => setShowStatusCard(true)}
                  onMouseLeave={() => setShowStatusCard(false)}
                  onClick={() => setShowStatusCard(!showStatusCard)}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow cursor-pointer select-none hover:bg-stone-50"
                >
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border border-stone-900" />
                  </span>
                  <span className="text-xs sm:text-sm text-stone-700">
                    {data.profile.statusLabel || 'Active Deployment'}:{' '}
                    <strong className="font-extrabold text-stone-900 underline decoration-wavy decoration-stone-400 underline-offset-4">
                      {data.profile.statusBadge}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-stone-900 leading-none">
                  {data.profile.name}
                </h1>
                <div className="flex items-center justify-center gap-2 text-xs sm:text-base font-semibold text-stone-600">
                  <span className="text-base leading-none text-stone-400">↳</span>
                  <span className="font-mono-code">{data.profile.subline || 'Network & Wireless Operations Engineer @ BPJAMSOSTEK'}</span>
                </div>
              </div>

              <div className="pt-2 max-w-2xl mx-auto space-y-4">
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-stone-900 leading-tight">
                  {data.profile.passionLead}{' '}
                  <span className={`inline-block px-3.5 py-1 rounded-2xl ${theme.highlightBg} doodle-shadow`}>
                    {data.profile.passionTag}
                  </span>
                </h2>
                <p className="text-sm sm:text-base lg:text-lg text-stone-600 font-medium leading-relaxed">
                  {data.profile.passionSub}
                </p>
              </div>

              <div className="pt-6">
                <a
                  href="#featured"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-stone-600 hover:text-stone-900 transition-colors group cursor-pointer"
                >
                  <span>Scroll down to explore enterprise network & wireless</span>
                  <ChevronDown className="w-4 h-4 text-stone-500 group-hover:translate-y-1 transition-transform" />
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ================================================================== */}
      {/* DYNAMIC SECTIONS RENDERING FOR RIEL (FOLLOWS sectionOrder)       */}
      {/* ================================================================== */}
      {(data.sectionOrder || ['featured', 'works', 'partof', 'matrix']).map((secId) => {
        if (secId === 'featured') {
          return (
            <React.Fragment key="featured">
              {/* SECTION 1: #featured (FEATURED ROLE — SISINDOKOM @ BPJAMSOSTEK)    */}
      {/* ================================================================== */}
      <section key="featured" id="featured" className={`${theme.sectionAltBg} py-14 sm:py-20 px-4 sm:px-8 relative`}>
        <div className="max-w-5xl mx-auto">
          <div className={`relative rounded-3xl ${theme.featuredBg} doodle-shadow-lg overflow-hidden`}>
            {/* Top-Right Date Tag */}
            <div className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-bl-2xl border-l-2 border-b-2 border-stone-800 text-xs font-extrabold ${theme.featuredTag} float-right`}>
              <Radio className="w-3.5 h-3.5 animate-pulse" />
              <span>{data.featured.tagDate}</span>
            </div>

            <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center clear-both sm:clear-none">
              {/* Featured Left */}
              <div className="lg:col-span-7 space-y-4">
                <header>
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-stone-600">
                    <span className={`text-lg font-black ${theme.accentText}`}>#</span>
                    <span>Featured Experience</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-stone-900 mt-1 leading-tight">
                    {data.featured.title}
                  </h2>
                  <p className="text-xs sm:text-sm font-bold text-stone-700 mt-1">
                    {data.featured.subtitle}
                  </p>
                </header>

                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  {data.featured.summary}
                </p>

                {/* Hardware & Scope Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {(data.featured.tags || []).map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-xl bg-white border-2 border-stone-800 text-xs font-extrabold text-stone-800 doodle-shadow"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Featured Right: Interactive Wireless Architecture Card */}
              <div className="lg:col-span-5">
                <div className="bg-white border-2 border-stone-900 rounded-2xl p-5 doodle-shadow relative">
                  <div className="flex items-center justify-between border-b-2 border-dashed border-stone-300 pb-2.5 mb-3">
                    <span className="text-base font-extrabold text-stone-800 flex items-center gap-1.5">
                      <Wifi className="w-4 h-4 text-emerald-600" />
                      Onsite Wireless Operations
                    </span>
                    <span className="text-[11px] font-mono-code font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-700">
                      BPJAMSOSTEK
                    </span>
                  </div>

                  {/* Architecture Nodes */}
                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-amber-50 border-2 border-stone-800 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Server className="w-5 h-5 text-stone-800 shrink-0" />
                        <div>
                          <div className="font-extrabold text-stone-900">Cisco Wireless Stack</div>
                          <div className="text-[11px] text-stone-600 font-mono-code">
                            Controller 3504 → Aironet AP1832i
                          </div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-white border border-stone-700 font-bold text-[10px]">
                        Active
                      </span>
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-50 border-2 border-stone-800 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Wifi className="w-5 h-5 text-stone-800 shrink-0" />
                        <div>
                          <div className="font-extrabold text-stone-900">Aruba Mobility Stack</div>
                          <div className="text-[11px] text-stone-600 font-mono-code">
                            Aruba WLC → Aruba AP-315 Cluster
                          </div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-white border border-stone-700 font-bold text-[10px]">
                        Active
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1">
                      {(data.featured.metrics || []).map((m, idx) => (
                        <div key={idx} className="p-2 rounded-xl bg-stone-100 border border-stone-400 text-center">
                          <div className="text-[10px] text-stone-500 font-bold uppercase">{m.label}</div>
                          <div className="font-extrabold text-stone-900 text-[11px] mt-0.5">{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Footer Bar */}
            <footer className="bg-stone-900 text-stone-100 px-6 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span>PT Sisindokom Lintasbuana (Onsite BPJAMSOSTEK)</span>
              <span>Cisco 3504 • AP1832i • Aruba Controller • AP-315</span>
            </footer>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
            </React.Fragment>
          );
        }
        if (secId === 'works') {
          return (
            <React.Fragment key="works">
              {/* SECTION 2: #work (WORK EXPERIENCES)                                */}
      {/* ================================================================== */}
      {/* ================================================================== */}
      {/* SECTION 2: #work (WORK EXPERIENCES — DYNAMIC KOTAK / TIMELINE)      */}
      {/* ================================================================== */}
      <section id="work" className="py-16 sm:py-24 px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <header>
            <div className="flex items-center gap-2">
              <a href="#work" className={`text-2xl sm:text-3xl font-black ${theme.accentText}`}>#</a>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-900">Work & Experience</h2>
            </div>
            <p className="text-sm text-stone-600 mt-1">
              Enterprise engineering, network infrastructure, and field deployments.
            </p>
          </header>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {workCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setWorkFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 border-stone-800 transition-all ${
                    workFilter === cat
                      ? `${theme.primaryBtn} doodle-shadow`
                      : 'bg-white text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Display: compact tiles on mobile, full cards on desktop */}
        <CompactExpList
          items={displayedWorks.map((w) => ({
            id: w.id,
            company: w.company,
            role: w.role,
            period: w.period,
            location: w.location,
            summary: w.description,
            tags: w.tags || [],
            accent: 'riel'
          }))}
          layout={getRielLayout('works')}
          theme={theme}
          accent="riel"
          onOpen={(it) => setSelectedExp(it)}
        />

        {filteredWorks.length > 4 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAllWorks(!showAllWorks)}
              className={`px-6 py-3 rounded-2xl font-extrabold text-xs sm:text-sm ${theme.secondaryBtn} doodle-shadow inline-flex items-center gap-2 cursor-pointer`}
            >
              {showAllWorks ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  <span>Tampilkan Lebih Sedikit (Top 4)</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  <span>Lihat Semua {filteredWorks.length} Pengalaman Kerja...</span>
                </>
              )}
            </button>
          </div>
        )}
      </section>

      {/* ================================================================== */}
      <section id="clients" className={`${theme.sectionAltBg} py-14 sm:py-20 px-4 sm:px-8 border-y-2 border-stone-800`}>
        <div className="max-w-5xl mx-auto">
          <header className="mb-8">
            <div className="flex items-center gap-2">
              <a href="#clients" className={`text-2xl sm:text-3xl font-black ${theme.accentText}`}>#</a>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-900">Clients & Hardware Ecosystem</h2>
            </div>
            <p className="text-sm text-stone-600 mt-1">
              Organizations, enterprise environments, and vendor platforms handled.
            </p>
          </header>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {data.clients.map((c, i) => (
              <div
                key={i}
                className={`${theme.cardBg} border-2 border-stone-800 rounded-2xl p-4 doodle-shadow hover:-rotate-1 transition-transform flex flex-col justify-between`}
              >
                <span className="text-[10px] font-mono-code font-bold uppercase tracking-wider text-stone-500">
                  {c.badge}
                </span>
                <div className="font-black text-sm text-stone-900 mt-1.5 leading-snug">
                  {c.name}
                </div>
                <div className="text-[11px] text-stone-600 mt-1 leading-tight">
                  {c.role}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
            </React.Fragment>
          );
        }
        if (secId === 'partof') {
          return (
            <React.Fragment key="partof">
              {/* SECTION 4: #part-of (EDUCATION & CERTIFICATIONS)                   */}
      {/* ================================================================== */}
      <section key="partof" id="part-of" className="py-16 sm:py-24 px-4 sm:px-8 max-w-5xl mx-auto">
        <header className="mb-6 sm:mb-8">
          <div className="flex items-center gap-2">
            <a href="#part-of" className={`text-2xl sm:text-3xl font-black ${theme.accentText}`}>#</a>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
              Education &{' '}
              <span className={`px-2.5 py-0.5 rounded-xl ${theme.highlightBg} text-xl sm:text-2xl`}>
                Certifications
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 mt-1">
            Academic credentials and active industry certifications.
          </p>
        </header>

        {/* 1 Cohesive Box ("masuk dalam 1 box gitu") */}
        <div className={`${theme.cardBg} border-2 border-stone-900 rounded-3xl p-4 sm:p-7 doodle-shadow-lg`}>
          <div className="flex items-center justify-between border-b-2 border-stone-800 pb-3 mb-4 sm:mb-6">
            <div className="flex items-center gap-2">
              <GraduationCap className={`w-5 h-5 ${theme.accentText}`} />
              <h3 className="text-xs sm:text-sm font-black text-stone-900 uppercase tracking-wider">
                Academic Degrees & Vendor Certifications
              </h3>
            </div>
            <span className="text-[10px] sm:text-xs font-mono-code font-bold text-stone-600 bg-white px-2.5 py-1 rounded-xl border border-stone-300">
              {data.partOf.length} Validated Credentials
            </span>
          </div>

          {/* Education & Certs: Model Kotak vs Model Timeline */}
          {getRielLayout('partof') === 'timeline' ? (
            <div className="relative pl-6 sm:pl-8 border-l-2 border-stone-800 space-y-4 sm:space-y-6 ml-2 sm:ml-4 py-2">
              {data.partOf.map((item) => (
                <div key={item.id} className="relative group">
                  <div className={`absolute -left-[31px] sm:-left-[39px] top-3.5 w-4 h-4 rounded-full border-2 border-stone-900 ${item.full ? 'bg-amber-400' : 'bg-emerald-500'} doodle-shadow flex items-center justify-center`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedEdu(item)}
                    className="w-full text-left bg-white border-2 border-stone-800 rounded-2xl p-4 sm:p-5 doodle-shadow hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start sm:items-center gap-3">
                      <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${theme.primaryBtn} border border-stone-900 flex items-center justify-center shrink-0`}>
                        {item.full ? (
                          <GraduationCap className="w-5 h-5 text-white" />
                        ) : (
                          <Award className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-lg text-[10px] sm:text-xs font-black border border-stone-800 ${item.full ? 'bg-amber-100 text-amber-950' : 'bg-emerald-100 text-emerald-950'}`}>
                            {item.year}
                          </span>
                          <span className="text-[10px] font-mono-code text-stone-500 font-bold">{item.idTag || 'Certified'}</span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-black text-stone-900 leading-snug mt-1">{item.name}</h4>
                        <p className="text-[10px] sm:text-xs font-semibold text-stone-500 mt-0.5">{item.subtitle}</p>
                      </div>
                    </div>
                    <span className="text-xs font-black text-emerald-700 flex items-center gap-1 self-end sm:self-center">
                      <span>Lihat Detail</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {data.partOf.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedEdu(item)}
                  className="group text-left bg-white border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-3 sm:p-5 doodle-shadow hover:-translate-y-1 transition-all flex flex-col justify-between cursor-pointer min-h-[145px] sm:min-h-[180px] touch-manipulation"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-2">
                      <span className={`px-2 py-0.5 rounded-lg text-[10px] sm:text-xs font-black border border-stone-800 ${
                        item.full ? 'bg-amber-100 text-amber-950' : 'bg-emerald-100 text-emerald-950'
                      }`}>
                        {item.year}
                      </span>
                      <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl ${theme.primaryBtn} border border-stone-900 flex items-center justify-center shrink-0`}>
                        {item.full ? (
                          <GraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                        ) : (
                          <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                        )}
                      </div>
                    </div>
                    <h4 className="text-xs sm:text-sm font-black text-stone-900 leading-snug">
                      {item.name}
                    </h4>
                    <p className="text-[10px] sm:text-xs font-semibold text-stone-500 mt-1 leading-snug break-words">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-dashed border-stone-200 flex items-center justify-between text-[10px] sm:text-xs font-black text-emerald-700">
                    <span className="break-words leading-tight">{item.positions?.[0] || 'Detail'}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform shrink-0 ml-1" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================================================================== */}
            </React.Fragment>
          );
        }
        if (secId === 'matrix') {
          return (
            <React.Fragment key="matrix">
              {/* SECTION 5: #about (ABOUT ME + SKILL MATRIX + CHECKLIST)            */}
      {/* ================================================================== */}
      <section key="matrix" id="about" className={`${theme.sectionAltBg} py-16 sm:py-24 px-4 sm:px-8 border-t-2 border-stone-800`}>
        <div className="max-w-5xl mx-auto space-y-12">
          <header>
            <div className="flex items-center gap-2">
              <a href="#about" className={`text-2xl sm:text-3xl font-black ${theme.accentText}`}>#</a>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-900">About Me & Technical Stack</h2>
            </div>
          </header>

          {/* Top Row: Left Daily Checklist + Right Bio */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Daily Checklist Window */}
            <div className="lg:col-span-5">
              <div className={`rounded-3xl overflow-hidden border-2 border-stone-900 doodle-shadow-lg ${theme.noteBody} text-stone-100`}>
                <div className={`${theme.noteHeader} px-4 py-3 border-b-2 border-stone-900 flex items-center justify-between`}>
                  <span className="font-mono-code text-xs font-bold text-amber-200">
                    {data.about.noteTitle}
                  </span>
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-emerald-400 border border-stone-900" />
                    <span className="w-3 h-3 rounded-full bg-amber-300 border border-stone-900" />
                    <span className="w-3 h-3 rounded-full bg-rose-400 border border-stone-900" />
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <div className="font-extrabold text-xs uppercase tracking-wider text-amber-300">
                    {data.about.noteHeading}
                  </div>
                  <div className="text-sm font-semibold text-stone-300">
                    {data.about.noteSubheading}
                  </div>
                  <ul className="space-y-2 pt-2 text-xs sm:text-sm font-mono-code">
                    {data.about.todos.map((td, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={td.strike ? 'text-rose-400' : 'text-emerald-400'}>
                          {td.strike ? '✗' : td.done ? '✓' : '○'}
                        </span>
                        <span>
                          <span className={td.strike ? 'line-through text-stone-400' : ''}>
                            {td.text}
                          </span>{' '}
                          {td.note && <span className="text-amber-300 italic">{td.note}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Right Bio Text */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-lg sm:text-xl font-black uppercase tracking-wide text-stone-900">
                {data.about.bioHeader}
              </h3>
              <div className="space-y-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                {data.about.bioParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Technical Proficiency Grid */}
          <div className={`${theme.cardBg} border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow`}>
            <div className="flex items-center justify-between border-b-2 border-stone-800 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <Cpu className={`w-5 h-5 ${theme.accentText}`} />
                <h3 className="text-lg sm:text-xl font-black text-stone-900">
                  Technologies, Controllers & Skill Matrix
                </h3>
              </div>
              <div className="flex gap-1.5">
                <span className="w-3.5 h-3.5 rounded-full bg-emerald-500 border border-stone-800" />
                <span className="w-3.5 h-3.5 rounded-full bg-amber-400 border border-stone-800" />
                <span className="w-3.5 h-3.5 rounded-full bg-rose-500 border border-stone-800" />
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {data.about.skillColumns.map((col, idx) => (
                <div
                  key={idx}
                  className="bg-white/85 border-2 border-stone-800 rounded-2xl p-3 sm:p-4 doodle-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-xl text-[10px] sm:text-xs font-black border border-stone-800 mb-2 sm:mb-2.5 ${theme.badgeBg} max-w-full break-words leading-tight`}>
                      {col.level}
                    </div>
                    <ul className="space-y-1 sm:space-y-1.5 text-[11px] sm:text-xs font-semibold text-stone-800">
                      {col.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-1.5 leading-snug">
                          <span className={`mt-1 sm:mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${theme.primaryBtn}`} />
                          <span className="break-words">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {/* Footnotes */}
            <div className="mt-6 pt-4 border-t border-dashed border-stone-300 space-y-1.5 text-xs text-stone-600">
              {data.about.footnotes.map((fn, i) => (
                <p key={i}>{fn}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      

      {/* ================================================================== */}
            </React.Fragment>
          );
        }

        if (secId.startsWith('custom_')) {
          const customSec = (data.customSections || []).find(s => s.id === secId);
          if (!customSec) return null;
          const secTitle = data.sectionTitles?.[secId] || customSec.title;
          const secSubtitle = customSec.subtitle;
          const secBadge = customSec.badge || 'KUSTOM';
          const secLayout = getRielLayout(secId) || customSec.layout || 'grid';
          const secItems = customSec.items || [];

          return (
            <React.Fragment key={secId}>
              <section id={secId} className={`py-16 sm:py-24 border-t-2 border-stone-800 ${theme.sectionAltBg}`}>
                <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10">
                  <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-3 py-1 rounded-xl text-xs font-black border-2 border-stone-900 doodle-shadow ${theme.primaryBtn}`}>
                          {secBadge.toUpperCase()}
                        </span>
                        <span className="text-xs font-mono-code text-stone-500 font-bold uppercase tracking-wider">
                          Section
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
                        {secTitle}
                      </h2>
                      {secSubtitle && (
                        <p className="text-xs sm:text-sm text-stone-600 mt-1 font-medium">
                          {secSubtitle}
                        </p>
                      )}
                    </div>
                  </header>

                  {secLayout === 'timeline' ? (
                    <div className="relative pl-6 sm:pl-10 border-l-2 border-stone-800 space-y-6 sm:space-y-8 ml-3 sm:ml-5 py-2">
                      {secItems.map((item, itemIdx) => (
                        <div key={item.id || itemIdx} className="relative group">
                          <div className={`absolute -left-[31px] sm:-left-[49px] top-4 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-stone-900 bg-emerald-500 doodle-shadow flex items-center justify-center`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          </div>
                          <div className="bg-white border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-5 sm:p-7 doodle-shadow hover:-translate-y-1 transition-all space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                              {item.date && (
                                <span className="px-2.5 py-0.5 rounded-lg text-xs font-black bg-stone-100 text-stone-800 border border-stone-300">
                                  {item.date}
                                </span>
                              )}
                              {item.link && (
                                <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-xs font-black text-emerald-700 hover:underline flex items-center gap-1">
                                  <span>Kunjungi Link</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>

                            {item.image && (
                              <div className="w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden border-2 border-stone-800 bg-stone-100 my-2">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                              </div>
                            )}

                            <div>
                              <h3 className="text-base sm:text-lg font-black text-stone-900">{item.title}</h3>
                              {item.subtitle && <p className="text-xs sm:text-sm font-bold text-stone-600 mt-0.5">{item.subtitle}</p>}
                            </div>

                            {item.description && (
                              <p className="text-xs sm:text-sm text-stone-600 font-medium whitespace-pre-line leading-relaxed">
                                {item.description}
                              </p>
                            )}

                            {item.tags && (
                              <div className="flex flex-wrap gap-1.5 pt-2">
                                {(typeof item.tags === 'string' ? item.tags.split(',') : item.tags).map((t, ti) => {
                                  const tagText = t.trim();
                                  if (!tagText) return null;
                                  return (
                                    <span key={ti} className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-stone-100 text-stone-700 border border-stone-200">
                                      {tagText}
                                    </span>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      {secItems.map((item, itemIdx) => (
                        <div key={item.id || itemIdx} className="bg-white border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-5 sm:p-6 doodle-shadow hover:-translate-y-1 transition-all flex flex-col justify-between space-y-4">
                          <div className="space-y-3">
                            {item.image && (
                              <div className="w-full aspect-video rounded-xl overflow-hidden border-2 border-stone-800 bg-stone-100">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                              </div>
                            )}
                            <div className="flex items-center justify-between gap-2">
                              {item.date && (
                                <span className="px-2.5 py-0.5 rounded-lg text-[10px] sm:text-xs font-black bg-stone-100 text-stone-800 border border-stone-300">
                                  {item.date}
                                </span>
                              )}
                              {item.link && (
                                <a href={item.link} target="_blank" rel="noopener noreferrer" className="text-xs font-black text-emerald-700 hover:underline flex items-center gap-1">
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                            <div>
                              <h3 className="text-sm sm:text-base font-black text-stone-900 leading-snug">{item.title}</h3>
                              {item.subtitle && <p className="text-xs font-bold text-stone-500 mt-0.5">{item.subtitle}</p>}
                            </div>
                            {item.description && (
                              <p className="text-xs text-stone-600 font-medium whitespace-pre-line leading-relaxed line-clamp-4">
                                {item.description}
                              </p>
                            )}
                          </div>
                          {item.tags && (
                            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100">
                              {(typeof item.tags === 'string' ? item.tags.split(',') : item.tags).map((t, ti) => {
                                const tagText = t.trim();
                                if (!tagText) return null;
                                return (
                                  <span key={ti} className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-stone-100 text-stone-700 border border-stone-200">
                                    {tagText}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </React.Fragment>
          );
        }

        return null;
      })}

      {/* SECTION 7: #contact (CONTACT INFORMATION)                          */}
      {/* ================================================================== */}
      <section id="contact" className={`${theme.sectionAltBg} py-16 sm:py-24 px-4 sm:px-8 border-t-2 border-stone-800`}>
        <div className="max-w-4xl mx-auto">
          <div className={`relative ${theme.cardBg} border-2 border-stone-900 rounded-3xl p-6 sm:p-10 doodle-shadow-lg`}>
            <PaperTape className="absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-1" />

            <header className="mb-6">
              <div className="flex items-center gap-2">
                <span className={`text-2xl sm:text-3xl font-black ${theme.accentText}`}>#</span>
                <h2 className="text-2xl sm:text-3xl font-black text-stone-900">Get in touch with me</h2>
              </div>
              <p className="text-sm sm:text-base text-stone-700 mt-3 leading-relaxed">
                <strong>Hi There!</strong> If you are looking for an experienced enterprise network and wireless engineer, you can view or print my full{' '}
                <button
                  onClick={() => setShowCvModal(true)}
                  className="underline font-extrabold text-stone-900 hover:text-emerald-700"
                >
                  Curriculum Vitae (C.V.) here
                </button>
                , or reach me directly through any of the channels below:
              </p>
            </header>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button
                type="button"
                onClick={() => {
                  if (data.profile.cvPdfUrl) {
                    const link = document.createElement('a');
                    link.href = data.profile.cvPdfUrl;
                    link.download = data.profile.cvFileName || 'Mardonius_Riel_CV.pdf';
                    link.target = '_blank';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  } else {
                    setShowCvModal(true);
                  }
                }}
                className={`px-6 py-3.5 rounded-2xl text-sm font-extrabold ${theme.primaryBtn} border-2 border-stone-900 doodle-shadow flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer`}
              >
                <Download className="w-4 h-4" />
                <span>Unduh C.V. (Resume)</span>
              </button>
              <button
                type="button"
                onClick={() => setShowCvModal(true)}
                className="px-5 py-3.5 rounded-2xl text-sm font-extrabold bg-white hover:bg-stone-50 text-stone-800 border-2 border-stone-900 doodle-shadow flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>Lihat CV Ringkas</span>
              </button>
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a
                href={`mailto:${data.profile.email}`}
                className="p-4 rounded-2xl bg-stone-50 hover:bg-amber-50 border-2 border-stone-800 doodle-shadow flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between">
                  <Mail className={`w-6 h-6 ${theme.accentText}`} />
                  <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="mt-4">
                  <div className="text-xs font-extrabold uppercase text-stone-500">via. e-mail</div>
                  <div className="text-xs sm:text-sm font-black text-stone-900 break-all mt-0.5">
                    {data.profile.email}
                  </div>
                </div>
              </a>

              <a
                href={`https://wa.me/${data.profile.phone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-stone-50 hover:bg-emerald-50 border-2 border-stone-800 doodle-shadow flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between">
                  <Phone className={`w-6 h-6 ${theme.accentText}`} />
                  <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="mt-4">
                  <div className="text-xs font-extrabold uppercase text-stone-500">via. WhatsApp / Phone</div>
                  <div className="text-xs sm:text-sm font-black text-stone-900 mt-0.5">
                    {data.profile.phone}
                  </div>
                </div>
              </a>

              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-stone-50 hover:bg-sky-50 border-2 border-stone-800 doodle-shadow flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between">
                  <Linkedin className={`w-6 h-6 ${theme.accentText}`} />
                  <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div className="mt-4">
                  <div className="text-xs font-extrabold uppercase text-stone-500">via. LinkedIn</div>
                  <div className="text-xs sm:text-sm font-black text-stone-900 break-all mt-0.5">
                    mardonius-riel-1952981a2
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* FOOTER (CLEAN & MINIMALIST)                                        */}
      {/* ================================================================== */}
      <footer className="bg-stone-900 text-stone-200 py-12 px-4 sm:px-8 border-t-2 border-stone-900">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center space-y-3">
          <p className="text-xl sm:text-2xl text-amber-200 max-w-xl font-medium italic">
            "{data.profile.footerQuote}"
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <div className="flex items-center gap-2">
              <div className={`px-2.5 py-0.5 rounded-lg ${theme.primaryBtn} flex items-center justify-center font-black text-xs text-white`}>
                Ado
              </div>
              <span className="font-extrabold text-sm text-white">{data.profile.name}</span>
            </div>
            {siteSettings.adin !== false && (
              <button
                type="button"
                onClick={() => switchPerson('adinda')}
                className="px-3 py-1 rounded-xl bg-rose-900/60 hover:bg-rose-900 border border-rose-700 text-rose-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>🌸 Portofolio Dinda (/adin)</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          <p className="text-xs text-stone-400">
            Mardonius Riel Luhulima © {currentYearNum} • Network & Wireless Engineer
          </p>
        </div>
      </footer>
        </>
      ) : (
        <>
      {/* ============================================================== */}
      {/* ============================================================== */}
      {/* ============================================================== */}
      {/* ADINDA PERMATASIWI HERO SECTION (TOGGLEABLE PHOTO & EDITORIAL) */}
      {/* ============================================================== */}
      <header id="top" className="relative pt-8 pb-16 sm:pt-14 sm:pb-24 overflow-hidden">
        <div className={`absolute -right-24 -bottom-24 w-96 h-96 rounded-full ${theme.blob1} opacity-50 blur-3xl pointer-events-none animate-pulse-blob`} />
        <div className={`absolute -left-20 top-12 w-72 h-72 rounded-full ${theme.blob2} opacity-50 blur-3xl pointer-events-none`} />

        <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
          {adindaData.profile.showHeroPhoto !== false ? (
            /* WITH PHOTO: 12-Column Balanced Grid (Left Narrative, Right Portrait Showcase) */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Narrative Left */}
              <div className="order-2 lg:order-1 lg:col-span-7 space-y-5 text-left">
                {/* Main Headline */}
                <div>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-stone-900 leading-tight">
                    {adindaData.profile.name}
                  </h1>
                  <div className={`flex items-center gap-2 text-xs sm:text-sm font-semibold ${theme.accentText} mt-2`}>
                    <span className="text-base leading-none">↳</span>
                    <span className="font-mono-code">{adindaData.profile.role}</span>
                  </div>
                </div>

                {/* Active Focus Pill with Hover Card */}
                <div className="relative inline-block">
                  <div
                    onMouseEnter={() => setShowStatusCard(true)}
                    onMouseLeave={() => setShowStatusCard(false)}
                    onClick={() => setShowStatusCard(!showStatusCard)}
                    className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow cursor-pointer select-none hover:bg-stone-50"
                  >
                    <span className="relative flex h-3 w-3">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${theme.primaryBtn.split(' ')[0]} opacity-75`} />
                      <span className={`relative inline-flex rounded-full h-3 w-3 ${theme.primaryBtn.split(' ')[0]} border border-stone-900`} />
                    </span>
                    <span className="text-xs sm:text-sm text-stone-700">
                      {adindaData.profile.statusLabel || 'Active Focus'}:{' '}
                      <strong className="font-extrabold text-stone-900 underline decoration-wavy underline-offset-4">
                        {adindaData.profile.statusBadge || 'Strategic Brand Partnerships & Event Collaborations'}
                      </strong>
                    </span>
                  </div>

                  {showStatusCard && (
                    <div
                      onMouseEnter={() => setShowStatusCard(true)}
                      onMouseLeave={() => setShowStatusCard(false)}
                      className="absolute left-0 top-full mt-2 w-84 text-left bg-stone-900 text-stone-100 rounded-2xl p-4 border-2 border-stone-700 shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150"
                    >
                      <div className={`flex items-center justify-between text-[11px] font-mono-code uppercase tracking-wider ${theme.accentText} border-b border-stone-700 pb-1.5`}>
                        <span>{adindaData.profile.statusPopupTitle || 'Marketing & Partnerships'}</span>
                        <span className={`px-1.5 py-0.5 rounded ${theme.highlightSoft} text-[10px]`}>ACTIVE</span>
                      </div>
                      <div className="mt-2.5 space-y-1">
                        <p className="text-sm font-bold text-stone-100">{adindaData.profile.statusPopupApp || 'Lazada Indonesia, LazMall & Creative Pop-Up Activations'}</p>
                        <p className="text-xs text-stone-300 flex items-center gap-1.5">
                          <span className={theme.accentText}>●</span> {adindaData.profile.statusPopupLine1 || 'B2B Outreach & 80+ Brand Partners'}
                        </p>
                        <p className="text-xs text-stone-400 flex items-center gap-1.5 font-mono-code">
                          <span className="text-amber-400">●</span> {adindaData.profile.statusPopupLine2 || 'Mega Brand Box & Community Events'}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Passion Narrative */}
                <div className="pt-1">
                  <p className="text-2xl sm:text-3xl lg:text-4xl font-black text-stone-900 leading-tight">
                    I am passionate about{' '}
                    <span className={`inline-block ${theme.highlightSoft} px-3 py-1 rounded-2xl border-2 border-stone-900 doodle-shadow`}>
                      @BrandPartnerships
                    </span>
                  </p>
                  <p className="text-xs sm:text-sm text-stone-600 font-medium leading-relaxed max-w-xl mt-2.5">
                    {adindaData.profile.tagline || 'Marketing professional with experience in strategic partnerships, marketing communications, and brand activations. Proficient in building B2B relationships and executing integrated marketing initiatives.'}
                  </p>
                </div>

                {/* Lusion-style Sleek Scroll Cue */}
                <div className="pt-3">
                  <a
                    href="#featured"
                    className={`inline-flex items-center gap-2 text-xs font-bold ${theme.accentText} hover:opacity-80 transition-colors group cursor-pointer`}
                  >
                    <span>Scroll down to explore brand activations & events</span>
                    <ChevronDown className={`w-4 h-4 ${theme.accentText} group-hover:translate-y-1 transition-transform`} />
                  </a>
                </div>
              </div>

              {/* Portrait Showcase Right (SINGLE PHOTO, NO DUPLICATE) */}
              <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[280px] sm:max-w-[340px]">
                  {/* Tape label for Adinda */}
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-auto px-3.5 h-6 sm:h-7 bg-amber-100/95 border border-stone-400 rotate-1 shadow-xs flex items-center justify-center pointer-events-none">
                    <span className="text-[10px] font-mono-code text-stone-700 font-bold uppercase tracking-widest whitespace-nowrap">
                      {adindaData.profile.photoTapeLabel || 'ADINDA'}
                    </span>
                  </div>

                  <div className="laptop-hd-polaroid-zoom relative rounded-3xl bg-white border-2 border-stone-900 doodle-shadow-lg overflow-hidden p-2.5 sm:p-3">
                    <div className={`relative rounded-2xl overflow-hidden ${theme.sectionAltBg} aspect-[4/5] max-h-[380px] sm:max-h-[440px]`}>
                      <img
                        src={adindaData.profile.avatarUrl || '/uploads/adinda-avatar.jpg'}
                        alt={adindaData.profile.name}
                        decoding="sync"
                        className="hd-photo-crisp w-full h-full object-cover object-top select-none"
                      />

                      {/* Photo Overlay - Only shown if showPhotoOverlay is true. Default: FALSE (Foto Polos) */}
                      {adindaData.profile.showPhotoOverlay === true && (
                        <>
                          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white pointer-events-none">
                            <div className="flex items-center gap-1.5 mb-0.5">
                              <span className={`w-2 h-2 rounded-full ${theme.primaryBtn.split(' ')[0]} animate-pulse`} />
                              <span className="text-xs font-black text-white">
                                {adindaData.profile.name}
                              </span>
                            </div>
                            <p className="text-[11px] text-stone-200 font-medium leading-snug break-words">
                              {adindaData.profile.role}
                            </p>
                            <div className="flex items-center gap-1 mt-0.5 text-[10px] text-stone-300 break-words">
                              <MapPin className={`w-3 h-3 ${theme.accentText} shrink-0`} />
                              <span>{adindaData.profile.city || 'Jakarta Selatan, Indonesia'}</span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Bottom Badges */}
                    {adindaData.profile.showPhotoBadges !== false && ((adindaData.profile.photoBadge1 ?? 'UPNVJ (GPA 3.83/4.00)') || (adindaData.profile.photoBadge2 ?? '80+ Brand Partners')) && (
                      <div className="pt-2.5 pb-0.5 px-1 flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[11px] font-mono-code font-bold text-stone-700">
                        {(adindaData.profile.photoBadge1 ?? 'UPNVJ (GPA 3.83/4.00)') && (
                          <span className={`px-2 py-0.5 rounded-md ${theme.highlightSoft} leading-tight break-words max-w-full`}>
                            {adindaData.profile.photoBadge1 ?? 'UPNVJ (GPA 3.83/4.00)'}
                          </span>
                        )}
                        {(adindaData.profile.photoBadge2 ?? '80+ Brand Partners') && (
                          <span className="px-2 py-0.5 rounded-md bg-stone-100 border border-stone-300 text-stone-800 leading-tight break-words max-w-full">
                            {adindaData.profile.photoBadge2 ?? '80+ Brand Partners'}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          ) : (
            /* WITHOUT PHOTO: Minimalist Lusion Editorial Typography (Centered, Bold) */
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <div className="relative inline-block">
                <div
                  onMouseEnter={() => setShowStatusCard(true)}
                  onMouseLeave={() => setShowStatusCard(false)}
                  onClick={() => setShowStatusCard(!showStatusCard)}
                  className="inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow cursor-pointer select-none hover:bg-stone-50"
                >
                  <span className="relative flex h-3 w-3">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${theme.primaryBtn.split(' ')[0]} opacity-75`} />
                    <span className={`relative inline-flex rounded-full h-3 w-3 ${theme.primaryBtn.split(' ')[0]} border border-stone-900`} />
                  </span>
                  <span className="text-xs sm:text-sm text-stone-700">
                    {adindaData.profile.statusLabel || 'Active Focus'}:{' '}
                    <strong className="font-extrabold text-stone-900 underline decoration-wavy underline-offset-4">
                      {adindaData.profile.statusBadge || 'Strategic Brand Partnerships & Event Collaborations'}
                    </strong>
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-stone-900 leading-none">
                  {adindaData.profile.name}
                </h1>
                <div className={`flex items-center justify-center gap-2 text-xs sm:text-base font-semibold ${theme.accentText}`}>
                  <span className="text-base leading-none">↳</span>
                  <span className="font-mono-code">{adindaData.profile.role}</span>
                </div>
              </div>

              <div className="pt-2 max-w-2xl mx-auto space-y-4">
                <p className="text-2xl sm:text-4xl lg:text-5xl font-black text-stone-900 leading-tight">
                  I am passionate about{' '}
                  <span className={`inline-block ${theme.highlightSoft} px-3.5 py-1 rounded-2xl border-2 border-stone-900 doodle-shadow`}>
                    @BrandPartnerships
                  </span>
                </p>
                <p className="text-sm sm:text-base lg:text-lg text-stone-600 font-medium leading-relaxed">
                  {adindaData.profile.tagline || 'Marketing professional with experience in strategic partnerships, marketing communications, and brand activations. Proficient in building B2B relationships and executing integrated marketing initiatives.'}
                </p>
              </div>

              <div className="pt-6">
                <a
                  href="#featured"
                  className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold ${theme.accentText} hover:opacity-80 transition-colors group cursor-pointer`}
                >
                  <span>Scroll down to explore brand activations & events</span>
                  <ChevronDown className={`w-4 h-4 ${theme.accentText} group-hover:translate-y-1 transition-transform`} />
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* ============================================================== */}
      {/* DYNAMIC SECTIONS RENDERING FOR ADINDA (FOLLOWS sectionOrder)  */}
      {/* ============================================================== */}
      {(adindaData.sectionOrder || ['adinda_metrics', 'adinda_events', 'adinda_experiences', 'adinda_education']).map((secId) => {
        if (secId === 'adinda_metrics') {
          return (
            <React.Fragment key="adinda_metrics">
              {/* SECTION 1: FEATURED CAMPAIGNS & METRICS                        */}
      {/* ============================================================== */}
      <section key="adinda_metrics" id="featured" className={`py-16 sm:py-20 border-t-2 border-stone-800 ${theme.sectionAltBg}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-2 mb-8">
            <span className={`px-3 py-1 rounded-xl text-xs font-black ${theme.primaryBtn} border-2 border-stone-900 doodle-shadow`}>
              {(adindaData.sectionTitles?.adinda_metrics || "HIGHLIGHT KAMPANYE").toUpperCase()}
            </span>
            <span className="text-xs font-mono-code text-stone-500 font-bold uppercase tracking-wider">
              LazMall & Creative Brand Activations
            </span>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {(adindaData.metrics || [
              { value: '+9%', label: 'Kenaikan GMV Share', sub: 'LazMall Mega Brand Box' },
              { value: '9.90%', label: 'UV CTR Performance', sub: 'Daily Campaign Page' },
              { value: '80+', label: 'Mitra Brand & B2B', sub: 'Kolaborasi Brand & Pop-up' },
              { value: '3.83', label: 'IPK Kelulusan (4.00)', sub: 'S.M. Manajemen UPNVJ' }
            ]).map((stat, i) => (
              <div key={i} className="p-4 rounded-2xl bg-white border-2 border-stone-800 doodle-shadow text-center">
                <p className={`text-2xl sm:text-3xl font-black ${theme.accentText}`}>{stat.value}</p>
                <p className="text-xs font-extrabold text-stone-900 mt-1">{stat.label}</p>
                <p className="text-[10px] text-stone-500 mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>

          {/* Featured Card */}
          {(() => {
            const feat = adindaData.featuredCampaign || {};
            const featImg = feat.imageUrl !== undefined
              ? feat.imageUrl
              : 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80';
            const featCaption = feat.imageCaption !== undefined
              ? feat.imageCaption
              : 'LazMall Brand Box & Creative Campaign Wireframing';
            const showImg = feat.showImage !== false && Boolean(featImg);

            return (
              <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-stone-900 doodle-shadow-lg">
                {showImg ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                    {/* Left Column: Details */}
                    <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-4">
                          <span className={`text-xs font-mono-code ${theme.accentText} font-extrabold uppercase tracking-wide`}>
                            {feat.platform || 'Lazada Indonesia • LazMall Campaign'}
                          </span>
                          <span className={`px-3 py-1 rounded-xl ${theme.highlightSoft} font-extrabold text-xs`}>
                            {feat.period || 'Periode Kampanye Feb – Jun 2023'}
                          </span>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-stone-900 mt-3 leading-snug">
                          {feat.title || 'LazMall BMO Daily Sale, Takeover & Mega Brand Box Campaign'}
                        </h3>
                        <p className="text-sm text-stone-700 font-medium leading-relaxed mt-3">
                          {feat.desc || 'Mengorganisir kampanye end-to-end pada kanal eksklusif LazMall meliputi pembuatan konsep bersama Key Account Manager (KAM) & Brand, penyusunan wireframe halaman kampanye, kurasi aset banner harian, serta pemantauan performa real-time. Berhasil meningkatkan GMV Share sekitar ~9% serta mencapai UV CTR sebesar 9.90%.'}
                        </p>
                      </div>

                      <div className="pt-2">
                        <div className="text-[11px] font-black uppercase text-stone-500 mb-2 tracking-wider">
                          Key Partners & Competencies
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          {(feat.tags || ['Lazada Indonesia', 'LazMall Flagship Brands', 'Key Account Managers (KAM)', 'Brand Box Activation']).map((tag) => (
                            <span key={tag} className="px-3 py-1 rounded-xl text-xs font-bold bg-stone-100 border border-stone-300 text-stone-800">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Visual Showcase Photo Card */}
                    <div className="lg:col-span-5 w-full">
                      <div className="relative rounded-2xl sm:rounded-3xl border-2 border-stone-900 overflow-hidden doodle-shadow-lg bg-stone-950 group">
                        <div className="aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden">
                          <img
                            src={featImg}
                            alt={feat.title || 'Featured Campaign'}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                        {/* Overlay Gradient & Caption */}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/90 via-stone-950/60 to-transparent p-4 sm:p-5 text-white">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`px-2 py-0.5 rounded-md ${theme.primaryBtn} text-[10px] font-black uppercase tracking-wider flex items-center gap-1 border border-stone-900`}>
                              <Camera className="w-3 h-3" />
                              <span>Live Showcase</span>
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-stone-100 leading-snug">
                            "{featCaption}"
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Fallback full-width text layout when no photo */
                  <div>
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-stone-200 pb-5">
                      <div>
                        <span className={`text-xs font-mono-code ${theme.accentText} font-extrabold uppercase tracking-wide`}>
                          {feat.platform || 'Lazada Indonesia • LazMall Campaign'}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-black text-stone-900 mt-1">
                          {feat.title || 'LazMall BMO Daily Sale, Takeover & Mega Brand Box Campaign'}
                        </h3>
                      </div>
                      <span className={`self-start lg:self-auto px-3 py-1.5 rounded-xl ${theme.highlightSoft} font-extrabold text-xs`}>
                        {feat.period || 'Periode Kampanye Feb – Jun 2023'}
                      </span>
                    </div>
                    <p className="text-sm text-stone-700 font-medium leading-relaxed mt-4">
                      {feat.desc || 'Mengorganisir kampanye end-to-end pada kanal eksklusif LazMall meliputi pembuatan konsep bersama Key Account Manager (KAM) & Brand, penyusunan wireframe halaman kampanye, kurasi aset banner harian, serta pemantauan performa real-time. Berhasil meningkatkan GMV Share sekitar ~9% serta mencapai UV CTR sebesar 9.90%.'}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-5">
                      {(feat.tags || ['Lazada Indonesia', 'LazMall Flagship Brands', 'Key Account Managers (KAM)', 'Brand Box Activation']).map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-xl text-xs font-bold bg-stone-100 border border-stone-300 text-stone-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </section>

      {/* ============================================================== */}
            </React.Fragment>
          );
        }
        if (secId === 'adinda_events') {
          return (
            <React.Fragment key="adinda_events">
              {/* SECTION 2: EVENTS & BRAND ACTIVATIONS PORTFOLIO                */}
      {/* ============================================================== */}
      <section key="adinda_events" id="events" className="py-16 sm:py-20 border-t-2 border-stone-800 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-xl text-xs font-black bg-stone-900 text-white doodle-shadow">
                DOKUMENTASI
              </span>
              <span className="text-xs font-mono-code text-stone-500 font-bold uppercase tracking-wider">
                {adindaData.sectionTitles?.adinda_events || "Galeri Acara & Aktivasi Brand"}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
              Event & Brand Activations Portfolio
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              Koleksi aktivasi pemasaran, workshop komunitas, kemitraan strategis, dan operasional event.
            </p>
          </div>

          {/* Event Showcase: Model Kotak (Grid) vs Model Timeline (Garis Waktu) */}
          {getDindaLayout('adinda_events') === 'timeline' ? (
            <div className="relative pl-6 sm:pl-10 border-l-2 border-stone-800 space-y-6 sm:space-y-8 ml-3 sm:ml-5">
              {Array.isArray(adindaData.events) && adindaData.events.map((ev, evIdx) => (
                <div key={ev.id || evIdx} className="relative group">
                  <div className={`absolute -left-[31px] sm:-left-[49px] top-4 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-stone-900 ${theme.primaryBtn.split(' ')[0]} doodle-shadow flex items-center justify-center`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  </div>
                  <div
                    onClick={() => {
                      setSelectedEvent(ev);
                      setActivePhotoIdx(0);
                    }}
                    className="bg-[#FFFEFA] border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-4 sm:p-6 doodle-shadow hover:-translate-y-1 transition-all cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                  >
                    {ev.fotos && ev.fotos.length > 0 && (
                      <div className="md:col-span-4 aspect-video rounded-xl sm:rounded-2xl overflow-hidden border-2 border-stone-800 relative bg-stone-100">
                        <img
                          src={ev.fotos[0].url}
                          alt={ev.fotos[0].caption || ev.judul}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {ev.fotos.length > 1 && (
                          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-stone-900/85 text-white text-[10px] font-bold flex items-center gap-1">
                            <Camera className={`w-3 h-3 ${theme.accentText}`} />
                            <span>{ev.fotos.length}</span>
                          </span>
                        )}
                      </div>
                    )}
                    <div className={ev.fotos && ev.fotos.length > 0 ? "md:col-span-8" : "md:col-span-12"}>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className={`px-2.5 py-0.5 rounded-lg text-[10px] sm:text-xs font-black border border-stone-800 ${theme.highlightSoft}`}>
                          {ev.kategori || 'Brand Activation'}
                        </span>
                        <span className="text-xs font-mono-code text-stone-500 font-bold">
                          {ev.tanggal}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-lg font-black text-stone-900 leading-snug group-hover:opacity-80 transition-opacity">
                        {ev.judul}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-stone-500 font-medium mt-1">
                        <MapPin className={`w-3.5 h-3.5 ${theme.accentText} shrink-0`} />
                        <span className="leading-tight break-words">{ev.tkp}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-stone-600 line-clamp-2 mt-2 leading-relaxed">
                        {ev.tentang}
                      </p>
                      <div className={`mt-3 flex items-center gap-1 text-xs font-black ${theme.accentText}`}>
                        <span>Lihat Foto ({ev.fotos?.length || 0}) & Detail</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-8">
              {Array.isArray(adindaData.events) && adindaData.events.map((ev) => (
                <div
                  key={ev.id}
                  onClick={() => {
                    setSelectedEvent(ev);
                    setActivePhotoIdx(0);
                  }}
                  className="group rounded-2xl sm:rounded-3xl bg-[#FFFEFA] border-2 border-stone-800 doodle-shadow hover:-translate-y-1 transition-all overflow-hidden flex flex-col cursor-pointer"
                >
                  {ev.fotos && ev.fotos.length > 0 && (
                    <div className="relative aspect-square sm:aspect-video bg-stone-100 overflow-hidden border-b-2 border-stone-800">
                      <img
                        src={ev.fotos[0].url}
                        alt={ev.fotos[0].caption || ev.judul}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-2 left-2 right-2 flex items-start justify-between gap-1 pointer-events-none">
                        <span className={`hidden sm:inline-block px-2.5 py-1 rounded-xl bg-white/95 ${theme.accentText} text-[11px] font-black border border-stone-800`}>
                          {ev.kategori || 'Brand Activation'}
                        </span>
                        {ev.fotos.length > 1 && (
                          <span className="ml-auto px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-lg sm:rounded-xl bg-stone-900/85 text-white text-[10px] sm:text-[11px] font-bold flex items-center gap-1">
                            <Camera className={`w-3 h-3 ${theme.accentText}`} />
                            <span>{ev.fotos.length}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="p-2.5 sm:p-5 flex-1 flex flex-col">
                    <span className={`sm:hidden text-[10px] font-black ${theme.accentText} uppercase tracking-wide`}>
                      {ev.kategori || 'Brand Activation'}
                    </span>
                    <div className="hidden sm:block text-[11px] font-mono-code text-stone-500 font-semibold">
                      {ev.tanggal}
                    </div>
                    <h3 className="text-xs sm:text-lg font-black text-stone-900 leading-snug group-hover:opacity-80 transition-opacity mt-0.5 sm:mt-2">
                      {ev.judul}
                    </h3>
                    <div className="hidden sm:flex items-center gap-1 text-xs text-stone-500 font-medium mt-2">
                      <MapPin className={`w-3.5 h-3.5 ${theme.accentText} shrink-0`} />
                      <span className="leading-tight break-words">{ev.tkp}</span>
                    </div>
                    <p className="hidden sm:block text-sm text-stone-600 line-clamp-2 leading-relaxed mt-2">
                      {ev.tentang}
                    </p>
                    <span className={`mt-auto pt-2 sm:pt-4 text-[10px] sm:text-xs font-black ${theme.accentText} flex items-center gap-1`}>
                      <span className="sm:hidden">Lihat</span>
                      <span className="hidden sm:inline">Lihat Foto & Detail</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ============================================================== */}
            </React.Fragment>
          );
        }
        if (secId === 'adinda_experiences') {
          return (
            <React.Fragment key="adinda_experiences">
              {/* SECTION 3: WORK EXPERIENCE & LEADERSHIP                        */}
      {/* ============================================================== */}
      {/* ============================================================== */}
      {/* SECTION 4: CAREER & LEADERSHIP EXPERIENCES (DYNAMIC KOTAK/TIMELINE) */}
      {/* ============================================================== */}
      <section key="adinda_experiences" id="experience" className="py-16 sm:py-20 border-t-2 border-stone-800 bg-[#FBF9F4]">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-xl text-xs font-black bg-stone-900 text-white doodle-shadow">
                  PENGALAMAN KERJA
                </span>
                <span className="text-xs font-mono-code text-stone-500 font-bold uppercase tracking-wider">
                  Karir & Kolaborasi
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
                {adindaData.sectionTitles?.adinda_experiences || "Career Experience & Leadership"}
              </h2>
            </div>
          </div>

          {/* Dynamic Display: compact tiles on mobile, full cards on desktop */}
          <CompactExpList
            items={(adindaData.profile.experiences || []).map((exp) => ({
              id: exp.id,
              company: exp.company,
              role: exp.role,
              period: exp.period,
              location: exp.location,
              summary: (exp.highlights || [])[0] || '',
              highlights: exp.highlights || [],
              tags: exp.tags || [],
              accent: 'adinda'
            }))}
            layout={getDindaLayout('adinda_experiences')}
            theme={theme}
            accent="adinda"
            onOpen={(it) => setSelectedExp(it)}
          />
        </div>
      </section>

      {/* ============================================================== */}
            </React.Fragment>
          );
        }
        if (secId === 'adinda_education') {
          return (
            <React.Fragment key="adinda_education">
              {/* SECTION: EDUCATION & SKILLS (ADINDA) */}
      <section key="adinda_education" id="education" className={`py-16 sm:py-20 border-t-2 border-stone-800 ${theme.sectionAltBg}`}>
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="flex items-center gap-2 mb-8">
            <span className="px-3 py-1 rounded-xl text-xs font-black bg-stone-900 text-white doodle-shadow">
              {(adindaData.sectionTitles?.adinda_education || "PENDIDIKAN & KEAHLIAN").toUpperCase()}
            </span>
            <span className="text-xs font-mono-code text-stone-500 font-bold uppercase tracking-wider">
              Academic Background & Core Competencies
            </span>
          </div>

          {/* Education & Skills: Model Kotak vs Model Timeline */}
          {getDindaLayout('adinda_education') === 'timeline' ? (
            <div className="relative pl-6 sm:pl-10 border-l-2 border-stone-800 space-y-6 sm:space-y-8 ml-3 sm:ml-5">
              {/* Step 1: Formal Education */}
              <div className="relative group">
                <div className={`absolute -left-[31px] sm:-left-[49px] top-4 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-stone-900 ${theme.primaryBtn.split(' ')[0]} doodle-shadow flex items-center justify-center`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
                <div className="bg-white border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-5 sm:p-7 doodle-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3 mb-3">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-black ${theme.highlightSoft}`}>
                      {adindaData.profile.educations?.[0]?.year || 'Sep 2020 – Jan 2024'}
                    </span>
                    <span className={`text-xs font-black ${theme.highlightSoft} px-2.5 py-1 rounded-lg`}>
                      {adindaData.profile.educations?.[0]?.gpa || 'IPK 3.83 / 4.00 (Cum Laude)'}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-stone-900">
                    {adindaData.profile.educations?.[0]?.university || 'Universitas Pembangunan Nasional Veteran Jakarta'}
                  </h3>
                  <p className="text-sm font-bold text-stone-600 mt-1">
                    {adindaData.profile.educations?.[0]?.degree || 'Bachelor of Marketing Management (S.M.)'}
                  </p>
                  <p className="text-xs text-stone-600 font-medium leading-relaxed mt-2">
                    {adindaData.profile.educations?.[0]?.desc || 'Fokus pada Manajemen Pemasaran Strategis, Komunikasi Pemasaran Terpadu, Brand Activation, dan Negosiasi B2B.'}
                  </p>
                </div>
              </div>

              {/* Step 2: Student Leadership & Organizations */}
              <div className="relative group">
                <div className="absolute -left-[31px] sm:-left-[49px] top-4 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-stone-900 bg-amber-400 doodle-shadow flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
                <div className="bg-white border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-5 sm:p-7 doodle-shadow">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3 mb-3">
                    <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-amber-100 text-amber-950 border border-amber-300">
                      Jan 2023 – Jan 2024
                    </span>
                    <span className="text-xs font-black text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                      Student Organization
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-stone-900">
                    Himpunan Mahasiswa S1 Manajemen UPN Veteran Jakarta
                  </h3>
                  <p className="text-sm font-bold text-stone-600 mt-1">
                    Staff of Student Development
                  </p>
                  <p className="text-xs text-stone-600 font-medium leading-relaxed mt-2">
                    Mengeksekusi program pembelajaran terpadu (Virtual Learning), memimpin publikasi konten edukatif "Intrintsik", dan membangun relasi strategis dengan civitas akademika.
                  </p>
                </div>
              </div>

              {/* Step 3: Hard & Soft Skills */}
              <div className="relative group">
                <div className="absolute -left-[31px] sm:-left-[49px] top-4 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-stone-900 bg-emerald-500 doodle-shadow flex items-center justify-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
                <div className="bg-white border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-5 sm:p-7 doodle-shadow space-y-4">
                  <div>
                    <h4 className={`text-xs font-mono-code font-black uppercase tracking-wider ${theme.accentText} flex items-center gap-1.5 mb-2.5`}>
                      <Sparkles className={`w-4 h-4 ${theme.accentText}`} />
                      <span>Hard Skills & Tools</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(adindaData.profile.hardSkills || [
                        'Canva', 'Google Workspace (G-Suite)', 'Microsoft Excel (Pivot Table, VLOOKUP)', 'Partnership Proposal & MoU', 'End-to-End Event Activation', 'Campaign Wireframing'
                      ]).map((s, i) => (
                        <span key={i} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-100 border border-stone-300 text-stone-800">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="pt-3 border-t border-stone-200">
                    <h4 className="text-xs font-mono-code font-black uppercase tracking-wider text-stone-800 flex items-center gap-1.5 mb-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Soft Skills & Interpersonal</span>
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(adindaData.profile.softSkills || [
                        'Strategic Brand Partnerships', 'Cross-functional Collaboration', 'Stakeholder Management', 'Creative Problem Solving', 'Public Speaking & Emcee', 'Event Production & On-ground Execution'
                      ]).map((s, i) => (
                        <span key={i} className={`px-3 py-1.5 rounded-xl text-xs font-bold ${theme.highlightSoft}`}>
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Academic Box */}
              <div className="lg:col-span-5 bg-white border-2 border-stone-800 rounded-3xl p-6 sm:p-8 doodle-shadow space-y-4">
                <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-black ${theme.highlightSoft}`}>
                    {adindaData.profile.educations?.[0]?.year || 'Sep 2020 – Jan 2024'}
                  </span>
                  <span className={`text-xs font-black ${theme.highlightSoft} px-2.5 py-1 rounded-lg`}>
                    {adindaData.profile.educations?.[0]?.gpa || 'IPK 3.83 / 4.00 (Cum Laude)'}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-stone-900">
                    {adindaData.profile.educations?.[0]?.university || 'Universitas Pembangunan Nasional Veteran Jakarta'}
                  </h3>
                  <p className="text-sm font-bold text-stone-600 mt-1">
                    {adindaData.profile.educations?.[0]?.degree || 'Bachelor of Marketing Management (S.M.)'}
                  </p>
                </div>
                <p className="text-xs text-stone-600 font-medium leading-relaxed">
                  {adindaData.profile.educations?.[0]?.desc || 'Fokus pada Manajemen Pemasaran Strategis, Komunikasi Pemasaran Terpadu, Brand Activation, dan Negosiasi B2B.'}
                </p>
              </div>

              {/* Right: Hard & Soft Skills */}
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-white border-2 border-stone-800 rounded-3xl p-6 doodle-shadow space-y-3">
                  <h4 className={`text-xs font-mono-code font-black uppercase tracking-wider ${theme.accentText} flex items-center gap-1.5`}>
                    <Sparkles className={`w-4 h-4 ${theme.accentText}`} />
                    <span>Hard Skills & Tools</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(adindaData.profile.hardSkills || [
                      'Canva', 'Google Workspace (G-Suite)', 'Microsoft Excel (Pivot Table, VLOOKUP)', 'Partnership Proposal & MoU', 'End-to-End Event Activation', 'Campaign Wireframing'
                    ]).map((s, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-800 transition-colors">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-white border-2 border-stone-800 rounded-3xl p-6 doodle-shadow space-y-3">
                  <h4 className="text-xs font-mono-code font-black uppercase tracking-wider text-stone-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Soft Skills & Interpersonal</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(adindaData.profile.softSkills || [
                      'Strategic Brand Partnerships', 'Cross-functional Collaboration', 'Stakeholder Management', 'Creative Problem Solving', 'Public Speaking & Emcee', 'Event Production & On-ground Execution'
                    ]).map((s, i) => (
                      <span key={i} className={`px-3 py-1.5 rounded-xl text-xs font-bold ${theme.highlightSoft}`}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
            </React.Fragment>
          );
        }

        if (secId.startsWith('custom_')) {
          const customSec = (adindaData.customSections || []).find(s => s.id === secId);
          if (!customSec) return null;
          const secTitle = adindaData.sectionTitles?.[secId] || customSec.title;
          const secSubtitle = customSec.subtitle;
          const secBadge = customSec.badge || 'KUSTOM';
          const secLayout = getDindaLayout(secId) || customSec.layout || 'grid';
          const secItems = customSec.items || [];

          return (
            <React.Fragment key={secId}>
              <section id={secId} className={`py-16 sm:py-24 border-t-2 border-stone-800 ${theme.sectionAltBg}`}>
                <div className="max-w-6xl mx-auto px-4 sm:px-8 space-y-10">
                  <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-3 py-1 rounded-xl text-xs font-black border-2 border-stone-900 doodle-shadow ${theme.primaryBtn}`}>
                          {secBadge.toUpperCase()}
                        </span>
                        <span className="text-xs font-mono-code text-stone-500 font-bold uppercase tracking-wider">
                          Section
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-black text-stone-900">
                        {secTitle}
                      </h2>
                      {secSubtitle && (
                        <p className="text-xs sm:text-sm text-stone-600 mt-1 font-medium">
                          {secSubtitle}
                        </p>
                      )}
                    </div>
                  </header>

                  {secLayout === 'timeline' ? (
                    <div className="relative pl-6 sm:pl-10 border-l-2 border-stone-800 space-y-6 sm:space-y-8 ml-3 sm:ml-5 py-2">
                      {secItems.map((item, itemIdx) => (
                        <div key={item.id || itemIdx} className="relative group">
                          <div className={`absolute -left-[31px] sm:-left-[49px] top-4 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 border-stone-900 ${theme.primaryBtn.split(' ')[0]} doodle-shadow flex items-center justify-center`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          </div>
                          <div className="bg-white border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-5 sm:p-7 doodle-shadow hover:-translate-y-1 transition-all space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-3">
                              {item.date && (
                                <span className="px-2.5 py-0.5 rounded-lg text-xs font-black bg-stone-100 text-stone-800 border border-stone-300">
                                  {item.date}
                                </span>
                              )}
                              {item.link && (
                                <a href={item.link} target="_blank" rel="noopener noreferrer" className={`text-xs font-black ${theme.accentText} hover:underline flex items-center gap-1`}>
                                  <span>Kunjungi Link</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>

                            {item.image && (
                              <div className="w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden border-2 border-stone-800 bg-stone-100 my-2">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                              </div>
                            )}

                            <div>
                              <h3 className="text-base sm:text-lg font-black text-stone-900">{item.title}</h3>
                              {item.subtitle && <p className="text-xs sm:text-sm font-bold text-stone-600 mt-0.5">{item.subtitle}</p>}
                            </div>

                            {item.description && (
                              <p className="text-xs sm:text-sm text-stone-600 font-medium whitespace-pre-line leading-relaxed">
                                {item.description}
                              </p>
                            )}

                            {item.tags && (
                              <div className="flex flex-wrap gap-1.5 pt-2">
                                {(typeof item.tags === 'string' ? item.tags.split(',') : item.tags).map((t, ti) => {
                                  const tagText = t.trim();
                                  if (!tagText) return null;
                                  return (
                                    <span key={ti} className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-stone-100 text-stone-700 border border-stone-200">
                                      {tagText}
                                    </span>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                      {secItems.map((item, itemIdx) => (
                        <div key={item.id || itemIdx} className="bg-white border-2 border-stone-800 rounded-2xl sm:rounded-3xl p-5 sm:p-6 doodle-shadow hover:-translate-y-1 transition-all flex flex-col justify-between space-y-4">
                          <div className="space-y-3">
                            {item.image && (
                              <div className="w-full aspect-video rounded-xl overflow-hidden border-2 border-stone-800 bg-stone-100">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                              </div>
                            )}
                            <div className="flex items-center justify-between gap-2">
                              {item.date && (
                                <span className="px-2.5 py-0.5 rounded-lg text-[10px] sm:text-xs font-black bg-stone-100 text-stone-800 border border-stone-300">
                                  {item.date}
                                </span>
                              )}
                              {item.link && (
                                <a href={item.link} target="_blank" rel="noopener noreferrer" className={`text-xs font-black ${theme.accentText} hover:underline flex items-center gap-1`}>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>
                            <div>
                              <h3 className="text-sm sm:text-base font-black text-stone-900 leading-snug">{item.title}</h3>
                              {item.subtitle && <p className="text-xs font-bold text-stone-500 mt-0.5">{item.subtitle}</p>}
                            </div>
                            {item.description && (
                              <p className="text-xs text-stone-600 font-medium whitespace-pre-line leading-relaxed line-clamp-4">
                                {item.description}
                              </p>
                            )}
                          </div>
                          {item.tags && (
                            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-stone-100">
                              {(typeof item.tags === 'string' ? item.tags.split(',') : item.tags).map((t, ti) => {
                                const tagText = t.trim();
                                if (!tagText) return null;
                                return (
                                  <span key={ti} className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-stone-100 text-stone-700 border border-stone-200">
                                    {tagText}
                                  </span>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </React.Fragment>
          );
        }

        return null;
      })}

      {/* ============================================================== */}
      <section id="contact" className={`py-16 sm:py-24 border-t-2 border-stone-800 ${theme.sectionAltBg}`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-8 text-center space-y-6">
          <span className={`px-3.5 py-1.5 rounded-full text-xs font-black ${theme.highlightSoft} border-2 border-stone-900 doodle-shadow inline-block`}>
            LET'S CONNECT & COLLABORATE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900">
            Tertarik Berkolaborasi Bersama Adinda?
          </h2>
          <p className="text-sm sm:text-base text-stone-600 font-medium max-w-xl mx-auto">
            Terbuka untuk kesempatan Brand Partnership, Marketing Collaboration, dan Event Management di Jakarta dan sekitarnya.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => {
                if (adindaData.profile.cvPdfUrl) {
                  const link = document.createElement('a');
                  link.href = adindaData.profile.cvPdfUrl;
                  link.download = adindaData.profile.cvFileName || 'Adinda_Permatasiwi_CV.pdf';
                  link.target = '_blank';
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                } else {
                  setShowCvModal(true);
                }
              }}
              className={`px-6 py-3.5 rounded-2xl text-sm font-extrabold ${theme.primaryBtn} border-2 border-stone-900 doodle-shadow flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer`}
            >
              <Download className="w-4 h-4" />
              <span>Unduh C.V. (Resume)</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCvModal(true)}
              className="px-5 py-3.5 rounded-2xl text-sm font-extrabold bg-white hover:bg-stone-50 text-stone-800 border-2 border-stone-900 doodle-shadow flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer"
            >
              <FileText className={`w-4 h-4 ${theme.accentText}`} />
              <span>Lihat CV Digital</span>
            </button>
            <a
              href={`mailto:${adindaData.profile.email}`}
              className="px-6 py-3.5 rounded-2xl text-sm font-extrabold bg-stone-900 text-white border-2 border-stone-900 doodle-shadow flex items-center gap-2 hover:bg-stone-800 hover:scale-[1.02] transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Email ({adindaData.profile.email})</span>
            </a>
            <a
              href={`https://wa.me/${(adindaData.profile.phone || '').replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className={`px-6 py-3.5 rounded-2xl text-sm font-extrabold ${theme.secondaryBtn} doodle-shadow flex items-center gap-2 hover:scale-[1.02] transition-all`}
            >
              <Phone className={`w-4 h-4 ${theme.accentText}`} />
              <span>WhatsApp Adinda</span>
            </a>
            <a
              href={adindaData.profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3.5 rounded-2xl text-sm font-extrabold bg-white text-stone-800 border-2 border-stone-800 doodle-shadow flex items-center gap-2 hover:bg-stone-50 hover:scale-[1.02] transition-all"
            >
              <Linkedin className="w-4 h-4 text-blue-700" />
              <span>LinkedIn Profil</span>
            </a>
          </div>
        </div>
      </section>

      {/* Adinda Footer */}
      <footer className={`py-8 border-t-2 border-stone-800 ${theme.sectionAltBg} text-center text-xs font-bold text-stone-600`}>
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>© {currentYearNum} Adinda Permatasiwi • Event & Partnership Officer</span>
          {siteSettings.ado !== false && (
            <button
              type="button"
              onClick={() => switchPerson('riel')}
              className="px-3 py-1 rounded-xl bg-white border border-stone-400 hover:bg-stone-100 text-stone-800 text-[11px] font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <span>⚡ Beralih ke Ado (/ado)</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </footer>
        </>
      )}

    </div>
  );
}
