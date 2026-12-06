/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  ExternalLink,
  Github,
  Linkedin,
  Youtube,
  Facebook,
  Instagram,
  Mail,
  Phone,
  MessageCircle,
  Play,
  Award,
  GraduationCap,
  Compass,
  Gamepad2,
  Copy,
  Check,
  X,
  ChevronRight,
  Trophy,
  MapPin,
  RotateCcw,
  Sun,
  Moon,
} from 'lucide-react';

import marswalkImg from './assets/images/project_marswalk_planner_1794132285512.jpg';
import racingCarXImg from './assets/images/project_racing_carx.jpg';
import kamrulPortraitImg from './assets/images/kamrul_hasan_portrait.jpg';
import kamrulPortraitLightImg from './assets/images/kamrul_hasan_portrait_light.jpg';
import aurixCoverImg from './assets/images/project_aurix_cover.jpg';
import aurixDashboardImg from './assets/images/project_aurix_dashboard.jpg';
import aurixAiBotImg from './assets/images/project_aurix_ai_bot.jpg';
import aurixReceiptMakerImg from './assets/images/project_aurix_receipt_maker.jpg';
import aurixLiveGraphImg from './assets/images/project_aurix_live_graph.jpg';
import aurixGoldPriceImg from './assets/images/project_aurix_gold_price.jpg';
import aurixSilverPriceImg from './assets/images/project_aurix_silver_price.jpg';
import aurixGoldCalcImg from './assets/images/project_aurix_gold_calculator.jpg';
import aurixWeightConvImg from './assets/images/project_aurix_weight_converter.jpg';
import aurixFinancialImg from './assets/images/project_aurix_financial_overview.jpg';
import aurixBackupImg from './assets/images/project_aurix_backup_restore.jpg';
import aurixSettingsImg from './assets/images/project_aurix_settings.jpg';
import aurixHelpImg from './assets/images/project_aurix_help_guide.jpg';
import kamrulRunImg from './assets/images/project_kamrul_run_game_1794133402301.jpg';
import hungryKamrulImg from './assets/images/project_hungry_kamrul_1794132286269.jpg';
import battleshipImg from './assets/images/project_battleship_strategy_1794132287923.jpg';
import tutorkhojiImg from './assets/images/project_tutorkhoji_edtech_1794132289170.jpg';

// Bundled high-resolution project visuals
const PROJECT_IMAGES = {
  marswalk: marswalkImg,
  aurixCover: aurixCoverImg,
  racingCarX: racingCarXImg,
  kamrulRun: kamrulRunImg,
  hungryKamrul: hungryKamrulImg,
  battleship: battleshipImg,
  tutorkhoji: tutorkhojiImg,
};

const AURIX_GALLERY = [
  { src: aurixDashboardImg, label: 'Dashboard' },
  { src: aurixAiBotImg, label: 'AI Bot Assistant' },
  { src: aurixReceiptMakerImg, label: 'Receipt (Print / PDF / PNG)' },
  { src: aurixLiveGraphImg, label: 'Live Market Graph' },
  { src: aurixGoldPriceImg, label: 'Gold Price (BAJUS)' },
  { src: aurixSilverPriceImg, label: 'Silver Price' },
  { src: aurixGoldCalcImg, label: 'Gold Calculator' },
  { src: aurixWeightConvImg, label: 'Weight Converter' },
  { src: aurixFinancialImg, label: 'Financial Overview' },
  { src: aurixBackupImg, label: 'Backup & Restore' },
  { src: aurixSettingsImg, label: 'Settings (BN/EN)' },
  { src: aurixHelpImg, label: 'Help & Guide' },
];

type ProjectCategory = 'all' | 'games' | 'web';

interface ProjectGalleryItem {
  src: string;
  label: string;
}

interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filterCategory: 'games' | 'web';
  tagline?: string;
  description: string;
  highlights: string[];
  techMeta: string;
  techBadges?: string[];
  image: string;
  gallery?: ProjectGalleryItem[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
  githubLabel?: string;
  videoUrl?: string;
  youtubeEmbedUrl?: string;
  featuredWide?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'marswalk',
    title: 'MARSWALK — Intelligent Mars Mission Planner',
    subtitle: 'Team Martian · NASA Space Apps Challenge',
    categoryLabel: 'NASA Space Apps · AI & Web Platform',
    filterCategory: 'web',
    tagline: 'Plan the walk, Discover the unknown.',
    description:
      'An interactive Mars exploration and mission route-planning system designed for future astronauts. Combines NASA mission data (Curiosity, Perseverance, Mars Odyssey, Mars Orbiter) with an AI Mission Assistant. Features an interactive Mars map with toggleable layers (terrain elevation, rover tracks, geological features, hazards) and smart route comparison (Shortest, Safest, and Science-Optimized routes).',
    highlights: [
      'Multi-mission NASA dataset integration covering Curiosity, Perseverance, Mars Odyssey, and Mars Orbiter telemetry',
      'Interactive Martian cartography with toggleable terrain elevation, rover tracks, geological landmarks, and hazard zones',
      'Three-mode route optimization engine comparing Shortest, Safest, and Science-Optimized EVA traversal paths',
    ],
    techMeta: 'NASA Open Data · Interactive GIS Mapping · AI Mission Assistant · Route Optimization',
    image: PROJECT_IMAGES.marswalk,
    liveUrl: 'https://mars-walk.netlify.app',
    liveLabel: 'Launch Live Demo',
    githubUrl: 'https://github.com/kamrulhasan2005/MARS-WALK.git',
    videoUrl: 'https://www.youtube.com/watch?v=JXl74cluCks',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/JXl74cluCks',
    featuredWide: true,
  },
  {
    id: 'aurix',
    title: 'AURIX — Commodity Calculator',
    subtitle: 'Smart Jewellery Business & Commodity Platform',
    categoryLabel: 'FinTech & Business SaaS · AI Web Platform',
    filterCategory: 'web',
    tagline: 'Precision. Value. Control.',
    description:
      'An offline-capable progressive web platform uniting Bangladeshi traditional jewellery weight and pricing rules (Bhori, Ana, Roti, Point, Gram) with international commodity markets. Features live Gold, Silver, Crude Oil, and USD/BDT rates, interactive market graphs, 24K–18K calculators, jewellery stock & financial overview, smart Money Receipt PDF/Image export & one-click printing, an AI Assistant, JSON backup/restore, and full Bangla & English support.',
    highlights: [
      'Live Market Prices & Interactive Graphs: Real-time Gold, Silver, Crude Oil, and USD/BDT tracking with BAJUS rate syncing and multi-timeframe market charts',
      'AI Bot Assistant & Smart Receipt Maker: Conversational AI Bot for instant rate/weight queries and slip creation, paired with one-click Print, PDF download, and PNG image receipt export',
      'Bangladeshi & International Calculators + Business Suite: 24K–18K/Sanatan pricing across Bhori, Ana, Roti, Point, Gram, Ounce, and Kg, stock & financial overview, JSON backup/restore, offline IndexedDB storage, and Bangla/English UI',
    ],
    techMeta:
      'Offline-First PWA · IndexedDB · AI Bot · One-Click Print/PDF/PNG Receipts · Live Market Charts · Bangla & English',
    image: PROJECT_IMAGES.aurixCover,
    gallery: AURIX_GALLERY,
    liveUrl: 'https://aurix-commodity-calculator.vercel.app/',
    liveLabel: 'Launch Live App',
    githubUrl: 'https://github.com/kamrulhasan2005/aurix-commodity-calculator.git',
  },
  {
    id: 'racing-carx',
    title: 'Racing-CarX — 3D Ultimate Traffic Racer',
    subtitle: 'Full-Stack / 3D Web Game Developer',
    categoryLabel: '3D WebGL Racing · Three.js & Web Audio',
    filterCategory: 'games',
    tagline: '10 3D Vehicles · 6 Game Modes · 6-Gear Procedural Synth',
    description:
      'A full-featured, mobile-ready 3D third-person traffic racing game built from scratch with Three.js and React. Features 10 customizable 3D vehicles, 5 dynamic Day/Evening worlds, 6 playable game modes including an 8-car Championship Race, procedural Web Audio 6-gear engine sound, and gyroscope tilt steering.',
    highlights: [
      'Interactive 3D Garage & Customization: 360° inertial drag-to-orbit turntable showcasing 10 distinct 3D vehicles across 6 classes (Sports, Muscle, SUV, Supercar, Premium, Hypercar) with live body paint, rims, window tint, spoilers, neon underglow, and a 4-category (Engine, Turbo, Handling, Brakes) 5-level upgrade system with before/after stats',
      '6 Playable Game Modes: Championship Race (simultaneous 3-2-1-GO! grid start against 7 AI rivals with floating #1–#8 rank badges), Endless Traffic, Time Trial, Mission Mode, Free Drive, and Traffic Challenge',
      '5 Procedural 3D Environments (Day & Evening): Modern City, Countryside (with overhead train bridge), Suspension Bridge, Coastal Highway, and Mountain Highway (with illuminated tunnels)',
      'Mobile-First Controls & 60 FPS Optimization: Auto-landscape rotation lock, 3 selectable steering modes (Gyroscope Tilt, Arrow Buttons, Interactive Steering Wheel), multi-touch pedals, keyboard driving, object-pooled Traffic AI, 3D particle FX (tire smoke, nitro sparks, crash bursts), and a procedural 6-gear Web Audio API synthesizer',
    ],
    techMeta:
      'React 19 · Three.js · Vite · JavaScript · Web Audio API · CSS3 · LocalStorage · DeviceOrientation API',
    techBadges: [
      'React 19',
      'Three.js',
      'Vite',
      'JavaScript',
      'Web Audio API',
      'CSS3',
      'LocalStorage',
      'DeviceOrientation API',
    ],
    image: PROJECT_IMAGES.racingCarX,
    liveUrl: 'https://racing-carx.vercel.app/',
    liveLabel: 'Play Live Demo',
    githubUrl: 'https://github.com/kamrulhasan2005/Racing-CarX',
    githubLabel: 'View Source on GitHub',
  },
  {
    id: 'kamrul-run',
    title: 'Kamrul Run',
    subtitle: 'Fast-Paced Endless Runner Arcade Game',
    categoryLabel: 'Action & Arcade Game',
    filterCategory: 'games',
    description:
      'An energetic endless runner game featuring responsive obstacle dodging, progressive speed scaling, dynamic score multipliers, and smooth cross-device controls.',
    highlights: [
      'Real-time obstacle spawning and collision detection with progressive difficulty scaling',
      'Score multiplier mechanics and instant restart loop for high-score chasing',
      'Optimized keyboard and mobile touch controls for seamless browser play',
    ],
    techMeta: 'Endless Runner Mechanics · Collision Physics · Responsive Controls · Google AI Studio',
    image: PROJECT_IMAGES.kamrulRun,
    liveUrl: 'https://kamrul-run.ai.studio',
    liveLabel: 'Play Live Game',
    githubUrl: 'https://github.com/kamrulhasan2005/kamrul-Run.git',
  },
  {
    id: 'hungry-kamrul',
    title: 'Hungry Kamrul',
    subtitle: 'Nokia-Inspired Retro Arcade Game',
    categoryLabel: 'Retro Arcade Game',
    filterCategory: 'games',
    description:
      'A nostalgic Nokia-inspired retro Snake game featuring smooth grid mechanics, custom pixel aesthetics, score tracking, and responsive mobile/desktop controls.',
    highlights: [
      'Deterministic 2D grid movement loop with zero-input-drop directional queuing',
      'Custom retro pixel visual styling with progressive speed scaling and high-score persistence',
      'Dual input support engineered for desktop keyboard and mobile touch d-pad play',
    ],
    techMeta: 'Grid Coordinate Engine · Retro Pixel UI · Responsive Controls · Google AI Studio',
    image: PROJECT_IMAGES.hungryKamrul,
    liveUrl: 'https://hungry-kamrul.ai.studio/',
    liveLabel: 'Play Live Game',
    githubUrl: 'https://github.com/kamrulhasan2005/Hungry-Kamrul.git',
  },
  {
    id: 'battleship',
    title: 'Battleship',
    subtitle: 'Tactical Naval Combat Strategy',
    categoryLabel: 'Strategy Game Development',
    filterCategory: 'games',
    description:
      'An interactive implementation of the classic naval combat strategy game, focusing on grid-based algorithmic logic, coordinate tracking, and turn-based gameplay.',
    highlights: [
      'Matrix-based fleet placement validation with collision and boundary checking',
      'Turn-based tactical state machine tracking hits, misses, and sunken vessel states',
      'Algorithmic target probability and coordinate evaluation logic',
    ],
    techMeta: 'Algorithmic Grid Logic · State Management · Coordinate Tracking · Turn-Based Strategy',
    image: PROJECT_IMAGES.battleship,
    githubUrl: 'https://github.com/kamrulhasan2005/Battleship.git',
  },
  {
    id: 'tutorkhoji',
    title: 'TutorKhoji',
    subtitle: 'Academic Discovery & Matching Platform',
    categoryLabel: 'EdTech · Web Application',
    filterCategory: 'web',
    description:
      'A smart platform designed to bridge the gap between students and qualified tutors, making tutor discovery and academic matching fast and accessible.',
    highlights: [
      'Structured academic filtering by subject, curriculum level, and location',
      'Streamlined tutor profile verification and student-tutor discovery workflow',
      'Responsive interface tailored for Bangladeshi students and educators',
    ],
    techMeta: 'EdTech Platform · Search & Filtering · Responsive Web Architecture',
    image: PROJECT_IMAGES.tutorkhoji,
    githubUrl: 'https://github.com/kamrulhasan2005/TutorKhoji.git',
  },
];

interface SkillItem {
  name: string;
  group: 'Programming Languages' | 'Core CS Concepts' | 'Tools & Environments';
  summary: string;
  usageContext: string;
}

const SKILLS: SkillItem[] = [
  // Programming Languages
  {
    name: 'C',
    group: 'Programming Languages',
    summary: 'Low-level memory management, pointers, structured programming, and foundational systems logic.',
    usageContext: 'University CSE lab coursework at Gopalganj Science and Technology University and foundational algorithmic problem-solving.',
  },
  {
    name: 'C++',
    group: 'Programming Languages',
    summary: 'Primary competitive programming language utilizing STL containers, graph algorithms, and fast I/O.',
    usageContext: 'Used across 111+ solved problems on Codeforces, VJudge, and HackerRank.',
  },
  {
    name: 'Java',
    group: 'Programming Languages',
    summary: 'Object-oriented design patterns, collections framework, and modular application architecture.',
    usageContext: 'Applied in Object-Oriented Programming (OOP) projects and software design labs.',
  },
  {
    name: 'Python',
    group: 'Programming Languages',
    summary: 'Rapid prototyping, data processing, AI workflow integration, and scripting.',
    usageContext: 'Used for AI-assisted tooling, space data parsing, and rapid problem verification.',
  },
  // Core CS Concepts
  {
    name: 'Data Structures & Algorithms (DSA)',
    group: 'Core CS Concepts',
    summary: 'Arrays, trees, graphs, greedy algorithms, sorting, binary search, and dynamic programming.',
    usageContext: 'Core backbone of route calculation in MARSWALK and grid state logic in Battleship.',
  },
  {
    name: 'Competitive Programming',
    group: 'Core CS Concepts',
    summary: 'Time/space complexity optimization under strict contest constraints.',
    usageContext: 'Codeforces handle @kamrulhasan2005 (Max Rating 865) & regular VJudge contest participant.',
  },
  {
    name: 'Object-Oriented Programming (OOP)',
    group: 'Core CS Concepts',
    summary: 'Encapsulation, inheritance, polymorphism, and clean entity modeling for games and web apps.',
    usageContext: 'Structured game entities in Kamrul Run, Hungry Kamrul, and Battleship.',
  },
  {
    name: 'Digital Electronics',
    group: 'Core CS Concepts',
    summary: 'Boolean algebra, combinational & sequential logic circuits, flip-flops, and hardware fundamentals.',
    usageContext: 'Core B.Sc. in CSE hardware architecture coursework at Gopalganj Science and Technology University.',
  },
  // Tools & Environments
  {
    name: 'Git',
    group: 'Tools & Environments',
    summary: 'Distributed version control, branching workflows, and collaborative code management.',
    usageContext: 'Version tracking across MARSWALK, Battleship, and TutorKhoji repositories.',
  },
  {
    name: 'GitHub',
    group: 'Tools & Environments',
    summary: 'Open-source repository hosting, team collaboration, and project documentation.',
    usageContext: 'Hosts @kamrulhasan2005 portfolio projects and Team Martian hackathon source code.',
  },
  {
    name: 'VS Code',
    group: 'Tools & Environments',
    summary: 'Primary daily IDE for web development, Python scripting, and multi-file projects.',
    usageContext: 'Configured for rapid web application and game development workflows.',
  },
  {
    name: 'Code::Blocks',
    group: 'Tools & Environments',
    summary: 'Dedicated C/C++ IDE for rapid compilation, debugging, and competitive programming contests.',
    usageContext: 'Used for timed algorithmic practice and university C/C++ lab assessments.',
  },
  {
    name: 'Google AI Studio',
    group: 'Tools & Environments',
    summary: 'AI application prototyping, prompt engineering, and interactive web app deployment.',
    usageContext: 'Built and deployed Kamrul Run (kamrul-run.ai.studio), Hungry Kamrul, and AI features.',
  },
  {
    name: 'Antigravity',
    group: 'Tools & Environments',
    summary: 'Next-generation agentic development environment for full-stack software engineering.',
    usageContext: 'Used to architect interactive web experiences and rapid game prototypes.',
  },
];

const MARS_ROUTE_MODES = {
  shortest: {
    label: 'Shortest Route',
    distance: '4.2 km',
    estimatedDuration: '1 hr 45 min EVA',
    slopeMax: '14.2°',
    summary: 'Direct geodesic path across Jezero delta floor minimizing astronaut oxygen expenditure.',
  },
  safest: {
    label: 'Safest Route',
    distance: '5.8 km',
    estimatedDuration: '2 hr 20 min EVA',
    slopeMax: '5.4°',
    summary: 'Bypasses steep crater rims and loose regolith hazard zones mapped by Mars Reconnaissance Orbiter.',
  },
  science: {
    label: 'Science-Optimized',
    distance: '6.4 km',
    estimatedDuration: '3 hr 10 min EVA',
    slopeMax: '9.8°',
    summary: 'Intersects 4 high-priority sedimentary outcrops and historical Perseverance sample cached waypoints.',
  },
};

const TYPED_ROLES = [
  'CSE Student at Gopalganj Science and Technology University',
  'Competitive Programmer',
  'Game & Web Developer',
];

export default function App() {
  // Theme state (Starts in Dark Mode; one-click switch to White Mode)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme-v2');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    window.localStorage.setItem('portfolio-theme-v2', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  // Pull-cord animation & live Bangladesh local time (BDT)
  const [isPullingCord, setIsPullingCord] = useState(false);
  const [bdTime, setBdTime] = useState(() =>
    new Date().toLocaleTimeString('en-US', {
      timeZone: 'Asia/Dhaka',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  );

  const handlePullSwitch = () => {
    setIsPullingCord(true);
    toggleTheme();
    setTimeout(() => setIsPullingCord(false), 360);
  };

  useEffect(() => {
    const updateClock = () => {
      setBdTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Dhaka',
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);
  // Dynamic typing state
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Project filter & modals
  const [projectFilter, setProjectFilter] = useState<ProjectCategory>('all');
  const [marsRouteMode, setMarsRouteMode] = useState<'shortest' | 'safest' | 'science'>('science');
  const [activeVideoModal, setActiveVideoModal] = useState(false);
  const [selectedProjectModal, setSelectedProjectModal] = useState<ProjectItem | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const openProjectModal = (project: ProjectItem) => {
    setActiveGalleryIndex(0);
    setSelectedProjectModal(project);
  };

  // Skills filter & active inspector
  const [skillCategoryFilter, setSkillCategoryFilter] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[1]); // C++ default

  // Animated stat counters
  const [ratingCount, setRatingCount] = useState(865);
  const [solvedCount, setSolvedCount] = useState(111);
  const [counterKey, setCounterKey] = useState(0);

  // Copy states
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Quick message composer state
  const [visitorName, setVisitorName] = useState('');
  const [visitorTopic, setVisitorTopic] = useState('Project Collaboration / Internship');
  const [visitorMessage, setVisitorMessage] = useState('');

  // Typing effect loop
  useEffect(() => {
    const currentFullText = TYPED_ROLES[roleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedRole.length < currentFullText.length) {
        setDisplayedRole(currentFullText.slice(0, displayedRole.length + 1));
      } else if (!isDeleting && displayedRole.length === currentFullText.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayedRole.length > 0) {
        setDisplayedRole(currentFullText.slice(0, displayedRole.length - 1));
      } else if (isDeleting && displayedRole.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPED_ROLES.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  // Animated stat counter effect
  useEffect(() => {
    let frameId: number;
    const duration = 1100;
    const startTime = performance.now();

    const animate = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setRatingCount(Math.round(eased * 865));
      setSolvedCount(Math.round(eased * 111));
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [counterKey]);

  // Escape key closes modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveVideoModal(false);
        setSelectedProjectModal(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCopyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const filteredProjects = PROJECTS.filter((project) =>
    projectFilter === 'all' ? true : project.filterCategory === projectFilter
  );

  const filteredSkills = SKILLS.filter((skill) =>
    skillCategoryFilter === 'All' ? true : skill.group === skillCategoryFilter
  );

  const handleSendWhatsAppMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const intro = visitorName.trim() ? `Hi Kamrul, I'm ${visitorName.trim()}.` : 'Hi Kamrul,';
    const body = visitorMessage.trim()
      ? `${intro} Topic: ${visitorTopic}. ${visitorMessage.trim()}`
      : `${intro} I visited your CSE portfolio and would love to connect regarding ${visitorTopic}.`;
    const waUrl = `https://wa.me/8801733884766?text=${encodeURIComponent(body)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="top" className="min-h-screen bg-[#111113] text-slate-100 selection:bg-[#00f5d4]/20 selection:text-[#00f5d4]">
      {/* Subtle warm lamp / daylight atmospheric top glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-x-0 top-0 -z-10 h-[580px] transition-opacity duration-500 ${
          theme === 'dark'
            ? 'bg-[radial-gradient(ellipse_65%_55%_at_72%_28%,rgba(244,184,96,0.16),rgba(244,184,96,0.04)_45%,transparent_72%)]'
            : 'bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(217,119,6,0.07),rgba(59,130,246,0.04),transparent)]'
        }`}
      />

      {/* Top Bar Contract: Signature Wordmark + Tour Pill + Nav + Theme/WhatsApp */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0b0f19]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5">
          {/* Zone 1: Handwritten Signature Wordmark + Tour Pill */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#top"
              className="font-signature text-2xl sm:text-[1.75rem] font-bold tracking-normal text-white hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
            >
              Kamrul Hasan
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-1 rounded-full bg-[#00f5d4] px-3 py-1 text-xs font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-colors whitespace-nowrap shrink-0"
            >
              <Play className="h-2.5 w-2.5 fill-current" />
              <span>Tour</span>
            </a>
          </div>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#projects"
              className="hover:text-[#00f5d4] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="hover:text-[#00f5d4] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              Skills
            </a>
            <a
              href="#competitive"
              className="hover:text-[#00f5d4] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              Competitive
            </a>
            <a
              href="#education"
              className="hover:text-[#00f5d4] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              Education
            </a>
            <a
              href="#contact"
              className="hover:text-[#00f5d4] hover:underline underline-offset-8 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Theme Toggle + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePullSwitch}
              aria-label={theme === 'dark' ? 'Switch to White Mode' : 'Switch to Dark Lamp Mode'}
              title={theme === 'dark' ? 'Switch to White Mode' : 'Switch to Dark Lamp Mode'}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-[#00f5d4]/60 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[#00f5d4]" />
                  <span>White</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[#00f5d4]" />
                  <span>Dark</span>
                </>
              )}
            </button>
            <a
              href="https://wa.me/8801733884766"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#00f5d4] px-4 py-1.5 text-xs font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 pt-8 pb-28 space-y-24">
        {/* HERO SECTION (Warm-Lamp Studio Desk Layout) */}
        <section className="relative space-y-10">
          {/* Interactive Hanging Light-Switch Pull Cord (Top Right) */}
          <button
            type="button"
            onClick={handlePullSwitch}
            aria-label="Pull light cord to toggle Dark and White mode"
            title="Pull to switch Dark / White mode"
            className={`hidden xl:flex flex-col items-center absolute -top-8 right-2 z-20 group cursor-pointer focus:outline-none ${
              isPullingCord ? 'animate-pull-cord' : ''
            }`}
          >
            <span
              className={`block w-[1.5px] h-14 transition-colors ${
                theme === 'dark'
                  ? 'bg-zinc-600 group-hover:bg-amber-300'
                  : 'bg-slate-300 group-hover:bg-amber-600'
              }`}
            />
            <span
              className={`block w-2.5 h-4 rounded-full border transition-all ${
                theme === 'dark'
                  ? 'bg-[#f4b860] border-amber-200 shadow-[0_0_16px_rgba(244,184,96,0.75)]'
                  : 'bg-slate-800 border-slate-600 shadow-sm'
              }`}
            />
            <span className="mt-1 text-[9px] font-mono tracking-widest text-slate-400 uppercase">
              PULL
            </span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Status Pill, Adaptive Portrait, Big Headline, Bio, Pill CTAs, Tech Line */}
            <div className="lg:col-span-6 space-y-6">
              {/* Status & Live Bangladesh Time Pill */}
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-800 bg-slate-900/80 px-3.5 py-1.5 text-xs font-mono text-slate-300">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                <span>Open to collaborate</span>
                <span aria-hidden="true">·</span>
                <span>Gopalganj, Bangladesh</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#00f5d4]">{bdTime} BDT</span>
              </div>

              {/* Adaptive Portrait + Big "Hi, I'm Kamrul." Headline */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div
                  className={`relative w-32 sm:w-36 aspect-[4/3] shrink-0 overflow-hidden rounded-2xl border shadow-sm transition-colors ${
                    theme === 'light'
                      ? 'border-slate-200 bg-white'
                      : 'border-white/10 bg-[#0d0d0f]'
                  }`}
                >
                  <img
                    src={theme === 'light' ? kamrulPortraitLightImg : kamrulPortraitImg}
                    alt="Kamrul Hasan — CSE Student & Software Developer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white leading-[1.03] text-balance">
                  Hi, I&apos;m
                  <br />
                  Kamrul Hasan.
                </h1>
              </div>

              {/* Lead Statement */}
              <p className="font-display text-xl sm:text-2xl font-medium text-slate-200 leading-snug max-w-xl">
                I build 3D web games, AI tools, and practical fintech platforms.
              </p>

              {/* Concise Bio */}
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
                B.Sc. in CSE undergraduate at{' '}
                <span className="text-slate-200 font-medium">
                  Gopalganj Science and Technology University
                </span>
                . Competitive programmer turning Data Structures, Algorithms, and Three.js into
                playable 3D racing games, NASA Space Apps mission planners, and offline-first web
                apps.
              </p>

              {/* Dynamic Typing Active Role */}
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-800/90 bg-[#0b0f19]/90 px-3.5 py-1.5 text-xs">
                <Gamepad2 className="h-3.5 w-3.5 text-[#00f5d4] shrink-0" />
                <span className="font-mono text-slate-400">Role:</span>
                <span className="font-mono font-semibold text-[#00f5d4]">{displayedRole}</span>
                <span aria-hidden="true" className="inline-block h-3.5 w-0.5 bg-[#00f5d4]" />
              </div>

              {/* Pill CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full bg-[#00f5d4] px-6 py-3 text-sm font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-all whitespace-nowrap shrink-0"
                >
                  <span>See my work</span>
                  <ChevronRight className="h-4 w-4" />
                </a>
                <a
                  href="#competitive"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/80 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-[#00f5d4]/60 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Trophy className="h-4 w-4 text-[#00f5d4]" />
                  <span>Competitive Profiles</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-medium text-slate-400 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Contact me</span>
                </a>
              </div>

              {/* Clean Tech Ticker */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-mono text-slate-400">
                {['C++', 'Python', 'React', 'Three.js', 'TypeScript'].map((tech) => (
                  <span key={tech} className="inline-flex items-center gap-1.5">
                    <span className="text-[#00f5d4]">▸</span>
                    <span>{tech}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Column: Cozy Warm-Lamp Developer Desk Scene + Quick Launch */}
            <div className="lg:col-span-6 space-y-4">
              <div
                className={`relative overflow-hidden rounded-3xl border p-5 sm:p-7 transition-colors duration-300 ${
                  theme === 'dark'
                    ? 'border-white/10 bg-[#151518] shadow-[0_24px_60px_rgba(0,0,0,0.65)]'
                    : 'border-slate-200 bg-[#f1f3f8] shadow-[0_18px_45px_rgba(17,17,19,0.08)]'
                }`}
              >
                {/* Warm Lamp Light Cone Glow (Active in Dark Mode; Soft Daylight in White Mode) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    theme === 'dark'
                      ? 'bg-[radial-gradient(circle_at_24%_48%,rgba(244,184,96,0.38)_0%,rgba(244,184,96,0.14)_34%,transparent_66%)] opacity-100'
                      : 'bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.9)_0%,transparent_65%)] opacity-100'
                  }`}
                />

                {/* Top Wall Shelf with Books */}
                <div className="relative z-10 flex justify-center mb-5">
                  <div className="w-44">
                    <div className="flex items-end gap-1 px-3">
                      <span className="h-7 w-2.5 rounded-t-sm bg-blue-500/80" />
                      <span className="h-8 w-2.5 rounded-t-sm bg-amber-400/85" />
                      <span className="h-6 w-2.5 rounded-t-sm bg-emerald-500/75" />
                    </div>
                    <div
                      className={`h-1.5 w-full rounded-full ${
                        theme === 'dark'
                          ? 'bg-amber-800/70 shadow-[0_6px_14px_rgba(0,0,0,0.6)]'
                          : 'bg-amber-700/40 shadow-sm'
                      }`}
                    />
                  </div>
                </div>

                {/* Desk Scene: Lamp + Monitor + Code + Sticky Notes */}
                <div className="relative z-10 grid grid-cols-12 gap-3 items-end">
                  {/* Left: Articulated Warm Desk Lamp & Stacked Books */}
                  <div className="col-span-3 hidden sm:flex flex-col items-center justify-end space-y-3 pb-1">
                    <svg
                      viewBox="0 0 110 165"
                      className="w-24 h-36 overflow-visible"
                      aria-hidden="true"
                    >
                      {/* Light cone */}
                      {theme === 'dark' && (
                        <polygon
                          points="58,48 8,158 106,158"
                          fill="url(#lampCone)"
                          opacity="0.55"
                        />
                      )}
                      <defs>
                        <linearGradient id="lampCone" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#f4b860" stopOpacity="0.85" />
                          <stop offset="100%" stopColor="#f4b860" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      {/* Arm & Stand */}
                      <path
                        d="M28 156 L28 96 L52 46"
                        fill="none"
                        stroke={theme === 'dark' ? '#3f3f46' : '#64748b'}
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      {/* Base */}
                      <ellipse
                        cx="28"
                        cy="157"
                        rx="16"
                        ry="4"
                        fill={theme === 'dark' ? '#27272a' : '#475569'}
                      />
                      {/* Lamp Shade */}
                      <path
                        d="M38 42 L68 30 L76 52 L44 58 Z"
                        fill={theme === 'dark' ? '#27272a' : '#334155'}
                      />
                      {/* Glowing Bulb */}
                      <circle
                        cx="60"
                        cy="54"
                        r="7"
                        fill={theme === 'dark' ? '#fde68a' : '#fbbf24'}
                      />
                    </svg>

                    {/* Stacked Books */}
                    <div className="w-16 space-y-0.5">
                      <div className="h-2.5 w-14 rounded-sm bg-amber-500/80 mx-auto" />
                      <div className="h-3 w-16 rounded-sm bg-slate-700 dark:bg-zinc-700" />
                    </div>
                  </div>

                  {/* Right: Widescreen Monitor with Kamrul's Code & Sticky Notes */}
                  <div className="col-span-12 sm:col-span-9 relative">
                    {/* Sticky Note Top-Left */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute -top-2 -left-2 z-20 h-6 w-6 -rotate-6 rounded-[2px] bg-amber-300 shadow-md"
                    />
                    {/* Sticky Notes Right */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute top-6 -right-2 z-20 h-5 w-5 rotate-6 rounded-[2px] bg-amber-200 shadow-md"
                    />
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute top-13 -right-2 z-20 h-5 w-5 -rotate-3 rounded-[2px] bg-rose-300 shadow-md"
                    />

                    {/* Monitor Bezel */}
                    <div className="rounded-xl border-2 border-zinc-700/80 bg-[#0d1017] p-3 sm:p-4 shadow-2xl">
                      {/* Editor Header */}
                      <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-rose-400" />
                          <span className="h-2 w-2 rounded-full bg-amber-400" />
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-[10px] font-mono text-zinc-400">kamrul.ts</span>
                        <span className="text-[10px] font-mono text-amber-300/80">TS</span>
                      </div>

                      {/* Syntax-Highlighted Real Engineer Profile Code */}
                      <pre className="text-[11px] sm:text-xs font-mono leading-relaxed text-zinc-200 overflow-x-auto">
                        <code>
                          <span className="text-purple-400">const</span>{' '}
                          <span className="text-sky-300">engineer</span>{' '}
                          <span className="text-zinc-400">=</span> {'{\n'}
                          {'  '}
                          <span className="text-zinc-400">name:</span>{' '}
                          <span className="text-amber-300">&quot;Kamrul Hasan&quot;</span>,{'\n'}
                          {'  '}
                          <span className="text-zinc-400">role:</span>{' '}
                          <span className="text-amber-300">&quot;CSE &amp; 3D Web Dev&quot;</span>,{'\n'}
                          {'  '}
                          <span className="text-zinc-400">univ:</span>{' '}
                          <span className="text-amber-300">&quot;Gopalganj S&amp;T Univ.&quot;</span>,{'\n'}
                          {'  '}
                          <span className="text-zinc-400">stack:</span> [
                          <span className="text-emerald-300">&quot;C++&quot;</span>,{' '}
                          <span className="text-emerald-300">&quot;React&quot;</span>,{' '}
                          <span className="text-emerald-300">&quot;Three.js&quot;</span>],{'\n'}
                          {'  '}
                          <span className="text-zinc-400">shipped:</span> [
                          <span className="text-sky-300">&quot;MARSWALK&quot;</span>,{' '}
                          <span className="text-sky-300">&quot;AURIX&quot;</span>,{' '}
                          <span className="text-sky-300">&quot;Racing-CarX&quot;</span>]{'\n'}
                          {'}'};
                        </code>
                      </pre>
                    </div>

                    {/* Monitor Neck & Stand */}
                    <div className="mx-auto h-4 w-4 bg-zinc-700/90" />
                    <div className="mx-auto h-1.5 w-20 rounded-full bg-zinc-700/90" />
                  </div>
                </div>

                {/* Warm Illuminated Desk Surface + Keyboard, Mouse & Plant */}
                <div
                  className={`relative z-10 mt-3 rounded-xl border px-4 py-2.5 flex items-center justify-between ${
                    theme === 'dark'
                      ? 'border-amber-500/20 bg-gradient-to-r from-[#2c2217] via-[#1f1c19] to-[#1a1a1e]'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Minimal Keyboard & Mouse */}
                    <div className="h-3 w-28 rounded-sm border border-white/10 bg-zinc-800/90 flex items-center gap-0.5 px-1">
                      <span className="h-1 flex-1 rounded-[1px] bg-zinc-600/80" />
                      <span className="h-1 w-4 rounded-[1px] bg-amber-400/70" />
                    </div>
                    <div className="h-3 w-4 rounded-full border border-white/10 bg-zinc-800/90" />
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                    <span>Gopalganj · Desk Setup</span>
                  </div>
                </div>
              </div>

              {/* Quick Launch Pills Under Desk */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { name: 'MARSWALK', url: 'https://mars-walk.netlify.app' },
                  { name: 'AURIX', url: 'https://aurix-commodity-calculator.vercel.app/' },
                  { name: 'Racing-CarX', url: 'https://racing-carx.vercel.app/' },
                  { name: 'Kamrul Run', url: 'https://kamrul-run.ai.studio' },
                ].map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-2.5 text-xs font-semibold text-slate-200 hover:border-[#00f5d4]/60 hover:text-[#00f5d4] transition-colors"
                  >
                    <span className="truncate">{item.name}</span>
                    <ExternalLink className="h-3 w-3 shrink-0 text-slate-400 group-hover:text-[#00f5d4]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column KPI / Metric Row Below Hero Split */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="https://codeforces.com/profile/kamrulhasan2005"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 hover:border-[#00f5d4]/50 transition-colors"
            >
              <div className="text-xs text-slate-400">Codeforces Max Rating</div>
              <div className="mt-1 font-mono text-3xl font-bold text-[#00f5d4] tabular-nums">
                {ratingCount}
              </div>
              <div className="mt-1 text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
                Handle: kamrulhasan2005 ↗
              </div>
            </a>

            <a
              href="https://vjudge.net/user/kamrulhasan2005"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 hover:border-[#00f5d4]/50 transition-colors"
            >
              <div className="text-xs text-slate-400">Algorithmic Problems Solved</div>
              <div className="mt-1 font-mono text-3xl font-bold text-white tabular-nums">
                {solvedCount}+
              </div>
              <div className="mt-1 text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
                Codeforces · VJudge · HackerRank ↗
              </div>
            </a>

            <a
              href="#projects"
              className="group rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 hover:border-[#00f5d4]/50 transition-colors"
            >
              <div className="text-xs text-slate-400">Featured Software &amp; Games</div>
              <div className="mt-1 font-mono text-3xl font-bold text-white tabular-nums">
                {PROJECTS.length} Projects
              </div>
              <div className="mt-1 text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
                MARSWALK · AURIX · Racing-CarX · Kamrul Run · Hungry Kamrul · Battleship · TutorKhoji
              </div>
            </a>

            <a
              href="#competitive"
              className="group rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 hover:border-[#00f5d4]/50 transition-colors"
            >
              <div className="text-xs text-slate-400">Hackathons &amp; Community</div>
              <div className="mt-1 font-display text-2xl font-bold text-[#00f5d4]">
                Team Martian · Level 3
              </div>
              <div className="mt-1 text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
                NASA Space Apps BD · Google Local Guide
              </div>
            </a>
          </div>
        </section>

        {/* 01. FEATURED PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800/80 pb-6">
            <div className="space-y-2">
              <div className="text-xs font-mono text-[#00f5d4]">
                Selected Engineering &amp; Game Development Works
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                01. Featured Projects
              </h2>
              <p className="text-sm text-slate-400 max-w-2xl">
                Turning algorithmic logic into interactive planetary mission planners, FinTech
                commodity &amp; jewellery platforms, 3D Three.js racing games, endless runners,
                nostalgic arcade games, naval combat simulations, and EdTech platforms.
              </p>
            </div>

            {/* Interactive Filter Tabs (Functional Segmented Buttons) */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1 self-start"
            >
              <button
                type="button"
                role="tab"
                aria-selected={projectFilter === 'all'}
                onClick={() => setProjectFilter('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  projectFilter === 'all'
                    ? 'bg-[#00f5d4] text-[#0b0f19]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                All ({PROJECTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={projectFilter === 'games'}
                onClick={() => setProjectFilter('games')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  projectFilter === 'games'
                    ? 'bg-[#00f5d4] text-[#0b0f19]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Games ({PROJECTS.filter((p) => p.filterCategory === 'games').length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={projectFilter === 'web'}
                onClick={() => setProjectFilter('web')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  projectFilter === 'web'
                    ? 'bg-[#00f5d4] text-[#0b0f19]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Web &amp; Apps ({PROJECTS.filter((p) => p.filterCategory === 'web').length})
              </button>
            </div>
          </div>

          {/* Bento Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project) => {
              const isMarswalk = project.id === 'marswalk';
              const isRacingCarX = project.id === 'racing-carx';
              return (
                <article
                  key={project.id}
                  className={`group rounded-2xl border backdrop-blur-md overflow-hidden flex flex-col justify-between transition-colors ${
                    isRacingCarX
                      ? 'border-slate-800/90 bg-slate-900/60 hover:border-[#00f5d4]/50'
                      : 'border-slate-800/90 bg-slate-900/60 hover:border-[#00f5d4]/50'
                  } ${isMarswalk && projectFilter === 'all' ? 'md:col-span-2' : ''}`}
                >
                  <div
                    className={
                      isMarswalk && projectFilter === 'all'
                        ? 'grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch'
                        : 'flex flex-col'
                    }
                  >
                    {/* Visual Container with Fallback */}
                    <div
                      className={`relative overflow-hidden bg-slate-950 ${
                        isMarswalk && projectFilter === 'all'
                          ? 'lg:col-span-6 min-h-[280px] lg:min-h-full'
                          : 'h-56'
                      }`}
                    >
                      {!imageErrors[project.id] ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImageErrors((prev) => ({ ...prev, [project.id]: true }))
                          }
                          onClick={() => openProjectModal(project)}
                          className="h-full w-full object-cover object-center cursor-pointer transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0b0f19] to-[#7b2cbf]/30 p-6 text-center">
                          <Compass className="h-10 w-10 text-[#00f5d4] mb-2" />
                          <span className="font-display text-base font-semibold text-white">
                            {project.title}
                          </span>
                        </div>
                      )}
                      <div className="theme-image-overlay pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/25 to-transparent" />
                    </div>

                    {/* Card Content */}
                    <div
                      className={`p-6 sm:p-7 flex flex-col justify-between space-y-6 ${
                        isMarswalk && projectFilter === 'all' ? 'lg:col-span-6' : ''
                      }`}
                    >
                      <div className="space-y-3">
                        {/* Clean unboxed metadata with middle-dot separators */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <span className="text-[#00f5d4] font-medium">{project.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.subtitle}</span>
                        </div>

                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                          {project.title}
                        </h3>

                        {project.tagline && (
                          <p className="text-xs sm:text-sm font-mono text-[#00f5d4]">
                            “{project.tagline}”
                          </p>
                        )}

                        <p className="text-sm text-slate-300 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Interactive Route Comparison Widget exclusively on MARSWALK */}
                        {isMarswalk && (
                          <div className="mt-4 rounded-xl border border-slate-800 bg-[#0b0f19]/90 p-4 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-mono text-slate-400">
                                Interactive Route Comparison Preview:
                              </span>
                              <div className="flex items-center gap-1 rounded-lg bg-slate-900 p-1 border border-slate-800">
                                {(['shortest', 'safest', 'science'] as const).map((modeKey) => (
                                  <button
                                    key={modeKey}
                                    type="button"
                                    onClick={() => setMarsRouteMode(modeKey)}
                                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                                      marsRouteMode === modeKey
                                        ? 'bg-[#00f5d4] text-[#0b0f19] font-semibold'
                                        : 'text-slate-300 hover:text-white'
                                    }`}
                                  >
                                    {MARS_ROUTE_MODES[modeKey].label}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2 pt-1 font-mono text-xs">
                              <div>
                                <div className="text-slate-400">Distance</div>
                                <div className="text-white font-semibold tabular-nums">
                                  {MARS_ROUTE_MODES[marsRouteMode].distance}
                                </div>
                              </div>
                              <div>
                                <div className="text-slate-400">EVA Duration</div>
                                <div className="text-[#00f5d4] font-semibold tabular-nums">
                                  {MARS_ROUTE_MODES[marsRouteMode].estimatedDuration}
                                </div>
                              </div>
                              <div>
                                <div className="text-slate-400">Max Slope</div>
                                <div className="text-white font-semibold tabular-nums">
                                  {MARS_ROUTE_MODES[marsRouteMode].slopeMax}
                                </div>
                              </div>
                            </div>
                            <p className="text-xs text-slate-400">
                              {MARS_ROUTE_MODES[marsRouteMode].summary}
                            </p>
                          </div>
                        )}

                        {/* Tech Stack Badges or Unboxed Tech Stack Line */}
                        {project.techBadges ? (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {project.techBadges.map((badge) => (
                              <span
                                key={badge}
                                className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[11px] font-mono text-blue-700 dark:text-blue-300"
                              >
                                {badge}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="pt-1 text-xs font-mono text-slate-400">
                            {project.techMeta}
                          </p>
                        )}
                      </div>

                      {/* Project Action Links */}
                      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-800/80">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#00f5d4] px-4 py-2 text-xs font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-colors whitespace-nowrap shrink-0"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>{project.liveLabel || 'Live Demo'}</span>
                          </a>
                        )}

                        {project.videoUrl && (
                          <button
                            type="button"
                            onClick={() => setActiveVideoModal(true)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#7b2cbf] bg-[#7b2cbf]/25 px-4 py-2 text-xs font-semibold text-slate-900 dark:text-white hover:bg-[#7b2cbf]/40 transition-colors whitespace-nowrap shrink-0"
                          >
                            <Play className="h-3.5 w-3.5 text-[#00f5d4]" />
                            <span>Watch Pitch Video</span>
                          </button>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/90 px-4 py-2 text-xs font-medium text-slate-200 hover:border-[#00f5d4]/50 hover:text-white transition-colors whitespace-nowrap shrink-0"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>{project.githubLabel || 'GitHub Repo'}</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => openProjectModal(project)}
                          className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-slate-400 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0 ml-auto"
                        >
                          <span>Inspect Details</span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 02. TECHNICAL SKILLS & TOOLS SECTION */}
        <section id="skills" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-800/80 pb-6">
            <div className="space-y-2">
              <div className="text-xs font-mono text-[#00f5d4]">
                Languages · Core CS Foundations · Development Environments
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                02. Technical Skills &amp; Tools
              </h2>
              <p className="text-sm text-slate-400 max-w-2xl">
                Select any language, computer science concept, or engineering tool below to inspect
                how it is applied across competitive programming and software projects.
              </p>
            </div>

            {/* Interactive Skill Group Filter */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/90 p-1 self-start">
              {[
                'All',
                'Programming Languages',
                'Core CS Concepts',
                'Tools & Environments',
              ].map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSkillCategoryFilter(group)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    skillCategoryFilter === group
                      ? 'bg-[#00f5d4] text-[#0b0f19] font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Interactive Skill Buttons Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredSkills.map((skill) => {
                const isSelected = selectedSkill.name === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`text-left rounded-xl border p-4 transition-all ${
                      isSelected
                        ? 'border-[#00f5d4] bg-slate-900/95 ring-1 ring-blue-500/20'
                        : 'border-slate-800/80 bg-slate-900/45 hover:border-slate-700 hover:bg-slate-900/75'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-white">
                        {skill.name}
                      </span>
                      <span className="text-[11px] font-mono text-[#00f5d4] whitespace-nowrap shrink-0">
                        {skill.group === 'Programming Languages'
                          ? 'Language'
                          : skill.group === 'Core CS Concepts'
                          ? 'CS Core'
                          : 'Environment'}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-400 line-clamp-2">{skill.summary}</p>
                  </button>
                );
              })}
            </div>

            {/* Active Skill Inspector Panel */}
            <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5 sticky top-24">
              <div className="space-y-1 border-b border-slate-800 pb-4">
                <div className="text-xs font-mono text-[#00f5d4]">{selectedSkill.group}</div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {selectedSkill.name}
                </h3>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <div className="text-xs font-mono text-slate-400">Technical Scope</div>
                  <p className="text-slate-200 mt-1 leading-relaxed">{selectedSkill.summary}</p>
                </div>

                <div className="pt-2 border-t border-slate-800/80">
                  <div className="text-xs font-mono text-slate-400">Practical Application</div>
                  <p className="text-slate-300 mt-1 leading-relaxed">
                    {selectedSkill.usageContext}
                  </p>
                </div>
              </div>

              {/* Complete Unboxed Summary List */}
              <div className="rounded-xl bg-[#0b0f19] border border-slate-800/80 p-4 space-y-2 text-xs text-slate-400">
                <div className="font-mono text-slate-300">Complete Stack Summary</div>
                <p>
                  <strong className="text-white">Languages:</strong> C · C++ · Java · Python
                </p>
                <p>
                  <strong className="text-white">Core CS:</strong> DSA · Competitive Programming ·
                  OOP · Digital Electronics
                </p>
                <p>
                  <strong className="text-white">Tools:</strong> Git · GitHub · VS Code ·
                  Code::Blocks · Google AI Studio · Antigravity
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 03. COMPETITIVE PROGRAMMING & ACHIEVEMENTS SECTION */}
        <section id="competitive" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-800/80 pb-6">
            <div className="space-y-2">
              <div className="text-xs font-mono text-[#00f5d4]">
                Online Judges · Algorithmic Ratings · Hackathons &amp; Community
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                03. Competitive Programming &amp; Achievements
              </h2>
              <p className="text-sm text-slate-400 max-w-2xl">
                Consistent algorithmic problem-solving across Codeforces, HackerRank, and Virtual
                Judge, paired with international space-hackathon participation.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setCounterKey((prev) => prev + 1)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs font-mono text-slate-300 hover:border-[#00f5d4]/50 hover:text-[#00f5d4] transition-colors self-start whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Animate Counters</span>
            </button>
          </div>

          {/* 3 Judge Profile Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Codeforces Card */}
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 flex flex-col justify-between space-y-6 hover:border-[#00f5d4]/60 transition-colors">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[#00f5d4]">Codeforces</span>
                  <span className="font-mono">@kamrulhasan2005</span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-1">
                  <div className="rounded-xl bg-[#0b0f19] border border-slate-800/80 p-3.5">
                    <div className="text-xs text-slate-400">Max Rating</div>
                    <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#00f5d4] tabular-nums">
                      {ratingCount}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#0b0f19] border border-slate-800/80 p-3.5">
                    <div className="text-xs text-slate-400">Problems Solved</div>
                    <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                      {solvedCount}+
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Active Div. 2 / Div. 3 / Div. 4 contest participant specializing in C++ STL,
                  greedy algorithms, constructive logic, and number theory.
                </p>
              </div>

              <a
                href="https://codeforces.com/profile/kamrulhasan2005"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg bg-[#00f5d4]/10 border border-[#00f5d4]/40 px-4 py-2.5 text-xs font-semibold text-[#00f5d4] hover:bg-[#00f5d4] hover:text-[#0b0f19] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View Codeforces Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* HackerRank Card */}
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 flex flex-col justify-between space-y-6 hover:border-[#00f5d4]/60 transition-colors">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[#00f5d4]">HackerRank</span>
                  <span className="font-mono">@kamrulhasanseye1</span>
                </div>

                <div className="rounded-xl bg-[#0b0f19] border border-slate-800/80 p-4">
                  <div className="text-xs text-slate-400">Verified Domain Tracks</div>
                  <div className="mt-1 font-display text-xl font-bold text-white">
                    Problem Solving · C++ · Python
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Structured practice across foundational data structures, string manipulation,
                  object-oriented programming, and algorithmic challenges.
                </p>
              </div>

              <a
                href="https://www.hackerrank.com/profile/kamrulhasanseye1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/90 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-[#00f5d4] hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View HackerRank Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Virtual Judge (VJudge) Card */}
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 flex flex-col justify-between space-y-6 hover:border-[#00f5d4]/60 transition-colors">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[#00f5d4]">Virtual Judge (VJudge)</span>
                  <span className="font-mono">@kamrulhasan2005</span>
                </div>

                <div className="rounded-xl bg-[#0b0f19] border border-slate-800/80 p-4">
                  <div className="text-xs text-slate-400">Contest &amp; Sheet Archive</div>
                  <div className="mt-1 font-display text-xl font-bold text-white">
                    Multi-Judge Competitive Training
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  Aggregated problem submissions across AtCoder, UVA, LightOJ, CSES, and Gopalganj
                  Science and Technology University intra-university programming training contests.
                </p>
              </div>

              <a
                href="https://vjudge.net/user/kamrulhasan2005"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-lg border border-slate-700 bg-slate-800/90 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-[#00f5d4] hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
              >
                <span>View VJudge Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Hackathons & Community Leadership Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/45 p-6 flex items-start gap-4">
              <div className="rounded-xl bg-[#00f5d4]/10 border border-[#00f5d4]/30 p-3 text-[#00f5d4] shrink-0">
                <Award className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-[#00f5d4]">
                  International Space Hackathon · Team Martian
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  NASA Space Apps Challenge Bangladesh Network
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Participant with <strong className="text-white">Team Martian</strong>, engineering{' '}
                  <strong className="text-white">MARSWALK</strong> — an AI-assisted Mars mission
                  route planner integrating NASA rover and orbiter datasets.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800/80 bg-slate-900/45 p-6 flex items-start gap-4">
              <div className="rounded-xl bg-[#7b2cbf]/20 border border-[#7b2cbf]/50 p-3 text-[#00f5d4] shrink-0">
                <MapPin className="h-6 w-6" />
              </div>
              <div className="space-y-1.5">
                <div className="text-xs font-mono text-[#00f5d4]">
                  Civic Mapping &amp; Open Contribution
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  Google Local Guide (Level 3)
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Active community contributor verifying educational campuses, local landmarks, and
                  accessibility data across Bangladesh on Google Maps.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 04. EDUCATION SECTION (University, College, High School) */}
        <section id="education" className="scroll-mt-24 space-y-8">
          <div className="border-b border-slate-800/80 pb-6 space-y-2">
            <div className="text-xs font-mono text-[#00f5d4]">Academic Timeline</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              04. Education
            </h2>
            <p className="text-sm text-slate-400 max-w-2xl">
              Academic progression from Secondary School in Manikganj to Higher Secondary in Dhaka
              and Computer Science &amp; Engineering at Gopalganj Science and Technology University.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* University Card */}
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="text-[#00f5d4]">University · B.Sc.</span>
                  <span>Gopalganj</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-[#00f5d4]/10 border border-[#00f5d4]/30 p-2.5 text-[#00f5d4] shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-white">
                      Gopalganj Science and Technology University
                    </h3>
                    <p className="text-xs font-medium text-[#00f5d4]">
                      B.Sc. in Computer Science and Engineering (CSE)
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Focused on Data Structures &amp; Algorithms, Competitive Programming,
                  Object-Oriented Programming, Digital Electronics, and Software Engineering.
                </p>
              </div>
              <div className="text-xs font-mono text-slate-400 border-t border-slate-800/80 pt-3">
                Gopalganj, Bangladesh
              </div>
            </div>

            {/* College Card */}
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="text-[#00f5d4]">College · HSC</span>
                  <span>Dhaka</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-[#7b2cbf]/20 border border-[#7b2cbf]/40 p-2.5 text-[#00f5d4] shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-white">
                      Notre Dame College, Dhaka
                    </h3>
                    <p className="text-xs font-medium text-slate-300">
                      Higher Secondary Certificate (HSC) · Science
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Completed Higher Secondary education in Science with rigorous grounding in Higher
                  Mathematics, Physics, Chemistry, and ICT.
                </p>
              </div>
              <div className="text-xs font-mono text-slate-400 border-t border-slate-800/80 pt-3">
                Dhaka, Bangladesh
              </div>
            </div>

            {/* High School Card */}
            <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="text-[#00f5d4]">High School · SSC</span>
                  <span>Manikganj</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-[#00f5d4]/10 border border-[#00f5d4]/30 p-2.5 text-[#00f5d4] shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-lg font-bold text-white">
                      Manikganj Govt. High School
                    </h3>
                    <p className="text-xs font-medium text-slate-300">
                      Secondary School Certificate (SSC) · Science
                    </p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Built foundational academic excellence in Science, Mathematics, and problem-solving
                  at Manikganj Govt. High School.
                </p>
              </div>
              <div className="text-xs font-mono text-slate-400 border-t border-slate-800/80 pt-3">
                Manikganj, Bangladesh
              </div>
            </div>
          </div>
        </section>

        {/* 05. CONTACT & SOCIAL LINKS SECTION */}
        <section id="contact" className="scroll-mt-24 space-y-8">
          <div className="border-b border-slate-800/80 pb-6 space-y-2">
            <div className="text-xs font-mono text-[#00f5d4]">
              Direct Channels · Collaboration · Software &amp; Game Inquiries
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              05. Contact &amp; Social Links
            </h2>
            <p className="text-sm text-slate-400 max-w-2xl">
              Reach out directly via WhatsApp, email, or phone, or connect across GitHub, LinkedIn,
              YouTube, and Facebook.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Cols: Direct Contact Cards & Social Directory */}
            <div className="lg:col-span-7 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email Card */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-slate-400">Email Address</div>
                    <a
                      href="mailto:kamrulhasanseyem2005@gmail.com"
                      className="font-mono text-xs sm:text-sm font-semibold text-white hover:text-[#00f5d4] break-all transition-colors"
                    >
                      kamrulhasanseyem2005@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="mailto:kamrulhasanseyem2005@gmail.com"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Send Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyText('kamrulhasanseyem2005@gmail.com', 'copy-email')
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'copy-email' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#00f5d4]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* WhatsApp Card */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-[#00f5d4]">WhatsApp Direct</div>
                    <a
                      href="https://wa.me/8801733884766"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-base font-bold text-white hover:text-[#00f5d4] tabular-nums transition-colors"
                    >
                      +880 1733-884766
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="https://wa.me/8801733884766"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#00f5d4] px-3.5 py-1.5 text-xs font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyText('+8801733884766', 'copy-wa')}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'copy-wa' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#00f5d4]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Phone Card */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-slate-400">Direct Phone</div>
                    <a
                      href="tel:+8801992548496"
                      className="font-mono text-base font-bold text-white hover:text-[#00f5d4] tabular-nums transition-colors"
                    >
                      +880 1992-548496
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href="tel:+8801992548496"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyText('+8801992548496', 'copy-phone')}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white whitespace-nowrap shrink-0"
                    >
                      {copiedKey === 'copy-phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#00f5d4]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Social Profiles Card */}
                <div className="rounded-2xl border border-slate-800 bg-slate-900/65 p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-slate-400">Social Networks</div>
                    <div className="font-display text-base font-bold text-white">
                      Official Profiles
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href="https://github.com/kamrulhasan2005"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/kamrul-hasan-a59877395"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href="https://youtube.com/@kamrulhasan-w3b"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Youtube className="h-3.5 w-3.5" />
                      <span>YouTube</span>
                    </a>
                    <a
                      href="https://www.facebook.com/share/19rMKX3s9t/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Facebook className="h-3.5 w-3.5" />
                      <span>Facebook</span>
                    </a>
                    <a
                      href="https://www.instagram.com/kamrul.hasan.2005?vrfl=OTR2b292MGZ5cDJ4"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Instant WhatsApp / Email Message Dispatcher */}
            <form
              onSubmit={handleSendWhatsAppMessage}
              className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/75 p-6 space-y-4"
            >
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-white">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-slate-400">
                  Compose a quick note below to launch a direct WhatsApp chat or email with Kamrul.
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label htmlFor="visitor-name" className="block text-xs text-slate-300 mb-1">
                    Your Name
                  </label>
                  <input
                    id="visitor-name"
                    type="text"
                    value={visitorName}
                    onChange={(e) => setVisitorName(e.target.value)}
                    placeholder="e.g. Tanvir Ahmed"
                    className="w-full rounded-lg border border-slate-800 bg-[#0b0f19] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#00f5d4] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="visitor-topic" className="block text-xs text-slate-300 mb-1">
                    Topic
                  </label>
                  <select
                    id="visitor-topic"
                    value={visitorTopic}
                    onChange={(e) => setVisitorTopic(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-[#0b0f19] px-3.5 py-2 text-sm text-white focus:border-[#00f5d4] focus:outline-none"
                  >
                    <option value="Project Collaboration / Internship">
                      Project Collaboration / Internship
                    </option>
                    <option value="Competitive Programming / Hackathon Team">
                      Competitive Programming / Hackathon Team
                    </option>
                    <option value="Game & Web Development Inquiry">
                      Game &amp; Web Development Inquiry
                    </option>
                    <option value="General Networking">General Networking</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="visitor-msg" className="block text-xs text-slate-300 mb-1">
                    Message
                  </label>
                  <textarea
                    id="visitor-msg"
                    rows={3}
                    value={visitorMessage}
                    onChange={(e) => setVisitorMessage(e.target.value)}
                    placeholder="Hi Kamrul, I checked out your games and projects..."
                    className="w-full rounded-lg border border-slate-800 bg-[#0b0f19] px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#00f5d4] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#00f5d4] px-4 py-2.5 text-xs font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send via WhatsApp</span>
                </button>

                <a
                  href={`mailto:kamrulhasanseyem2005@gmail.com?subject=${encodeURIComponent(
                    visitorTopic
                  )}&body=${encodeURIComponent(
                    visitorMessage || `Hi Kamrul, I'd love to connect regarding ${visitorTopic}.`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2.5 text-xs font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="h-4 w-4" />
                  <span>Open in Email Client</span>
                </a>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* QUIET EDITORIAL FOOTER */}
      <footer className="border-t border-slate-800/80 bg-[#080b12] py-10">
        <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} Kamrul Hasan · B.Sc. in CSE, Gopalganj Science and Technology University.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="mailto:kamrulhasanseyem2005@gmail.com"
              className="hover:text-[#00f5d4] transition-colors"
            >
              Email
            </a>
            <span aria-hidden="true">·</span>
            <a href="tel:+8801992548496" className="hover:text-[#00f5d4] transition-colors">
              +880 1992-548496
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://wa.me/8801733884766"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00f5d4] transition-colors"
            >
              WhatsApp
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://github.com/kamrulhasan2005"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00f5d4] transition-colors"
            >
              GitHub
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.linkedin.com/in/kamrul-hasan-a59877395"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00f5d4] transition-colors"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://youtube.com/@kamrulhasan-w3b"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00f5d4] transition-colors"
            >
              YouTube
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.facebook.com/share/19rMKX3s9t/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00f5d4] transition-colors"
            >
              Facebook
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://www.instagram.com/kamrul.hasan.2005?vrfl=OTR2b292MGZ5cDJ4"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#00f5d4] transition-colors"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>

      {/* FLOATING QUICK-ACTION BAR (Compact Dock) */}
      <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full border border-slate-700/90 bg-slate-900/95 p-1.5 shadow-2xl backdrop-blur-md">
        <a
          href="https://wa.me/8801733884766"
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp (+880 1733-884766)"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#00f5d4] px-3.5 py-2 text-xs font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-colors whitespace-nowrap shrink-0"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
        <a
          href="https://github.com/kamrulhasan2005"
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub (@kamrulhasan2005)"
          className="p-2 text-slate-300 hover:text-[#00f5d4] transition-colors"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href="https://www.linkedin.com/in/kamrul-hasan-a59877395"
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          className="p-2 text-slate-300 hover:text-[#00f5d4] transition-colors"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href="https://www.instagram.com/kamrul.hasan.2005?vrfl=OTR2b292MGZ5cDJ4"
          target="_blank"
          rel="noopener noreferrer"
          title="Instagram (@kamrul.hasan.2005)"
          className="p-2 text-slate-300 hover:text-[#00f5d4] transition-colors"
        >
          <Instagram className="h-4 w-4" />
        </a>
        <a
          href="mailto:kamrulhasanseyem2005@gmail.com"
          title="Email Kamrul Hasan"
          className="p-2 text-slate-300 hover:text-[#00f5d4] transition-colors"
        >
          <Mail className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="p-2 text-slate-300 hover:text-[#00f5d4] transition-colors"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>

      {/* MARSWALK PITCH VIDEO MODAL */}
      {activeVideoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="MARSWALK Pitch Video"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveVideoModal(false)}
        >
          <div
            className="theme-dark-modal w-full max-w-3xl rounded-2xl border border-slate-800 bg-[#0b0f19] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-mono text-[#00f5d4]">
                  NASA Space Apps Challenge · Team Martian
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  MARSWALK — Official Pitch Video
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideoModal(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-xl border border-slate-800 bg-black">
              <iframe
                src="https://www.youtube.com/embed/JXl74cluCks"
                title="MARSWALK Pitch Video"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-400">
              <span>“Plan the walk, Discover the unknown.”</span>
              <a
                href="https://www.youtube.com/watch?v=JXl74cluCks"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#00f5d4] hover:underline font-medium"
              >
                <span>Open directly on YouTube</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT CASE STUDY / LIGHTBOX MODAL */}
      {selectedProjectModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProjectModal.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProjectModal(null)}
        >
          <div
            className="theme-dark-modal w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-800 bg-[#0b0f19] p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="text-xs font-mono text-[#00f5d4]">
                  {selectedProjectModal.categoryLabel}
                </div>
                <h3 className="font-display text-xl font-bold text-white mt-0.5">
                  {selectedProjectModal.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProjectModal(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {!imageErrors[selectedProjectModal.id] && (
              <div className="space-y-2.5">
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
                  <img
                    src={
                      selectedProjectModal.gallery?.[activeGalleryIndex]?.src ??
                      selectedProjectModal.image
                    }
                    alt={
                      selectedProjectModal.gallery?.[activeGalleryIndex]?.label
                        ? `${selectedProjectModal.title} — ${selectedProjectModal.gallery[activeGalleryIndex].label}`
                        : selectedProjectModal.title
                    }
                    referrerPolicy="no-referrer"
                    className="max-h-80 w-full object-cover object-top"
                  />
                </div>
                {selectedProjectModal.gallery && selectedProjectModal.gallery.length > 1 && (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProjectModal.gallery.map((item, idx) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveGalleryIndex(idx)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          activeGalleryIndex === idx
                            ? 'bg-[#00f5d4] text-[#0b0f19] font-semibold'
                            : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <p className="text-sm text-slate-300 leading-relaxed">
              {selectedProjectModal.description}
            </p>

            {selectedProjectModal.techBadges && (
              <div className="flex flex-wrap gap-1.5">
                {selectedProjectModal.techBadges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border border-blue-500/20 bg-blue-500/10 px-2.5 py-1 text-xs font-mono text-blue-700 dark:text-blue-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}

            <div className="space-y-2">
              <div className="text-xs font-mono text-[#00f5d4]">Engineering Highlights</div>
              <ul className="space-y-2 text-sm text-slate-300">
                {selectedProjectModal.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-[#00f5d4] font-mono">0{i + 1}.</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
              {selectedProjectModal.liveUrl && (
                <a
                  href={selectedProjectModal.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#00f5d4] px-4 py-2 text-xs font-semibold text-[#0b0f19]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{selectedProjectModal.liveLabel || 'Live Demo'}</span>
                </a>
              )}
              {selectedProjectModal.githubUrl && (
                <a
                  href={selectedProjectModal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-medium text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>{selectedProjectModal.githubLabel || 'GitHub Repository'}</span>
                </a>
              )}
              {selectedProjectModal.videoUrl && (
                <a
                  href={selectedProjectModal.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#7b2cbf] bg-[#7b2cbf]/30 px-4 py-2 text-xs font-medium text-slate-900 dark:text-white"
                >
                  <Play className="h-3.5 w-3.5 text-[#00f5d4]" />
                  <span>Watch YouTube Pitch</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
