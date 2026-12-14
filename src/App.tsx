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
  Users,
} from 'lucide-react';

import marswalkImg from './assets/images/project_marswalk_planner_1794132285512.jpg';
import heroDeskDarkImg from './assets/images/hero_desk_dark.jpg';
import heroDeskLightImg from './assets/images/hero_desk_light.jpg';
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
import algoblusterStageImg from './assets/images/algobluster_stage_team.jpg';
import algoblusterCertImg from './assets/images/algobluster_certificate.jpg';
import algoblusterEnvelopeImg from './assets/images/algobluster_prize_envelope.jpg';
import algoblusterGroupImg from './assets/images/algobluster_cse_fest_group.jpg';
import algoblusterLab1Img from './assets/images/algobluster_contest_lab_1.jpg';
import algoblusterLab2Img from './assets/images/algobluster_contest_lab_2.jpg';
import algoblusterLab3Img from './assets/images/algobluster_contest_lab_3.jpg';
import nasaCertImg from './assets/images/nasa_space_apps_2026_certificate.jpg';
import cubeSolverImg from './assets/images/project_cube_solver.jpg';
import nhspcVolunteerImg from './assets/images/nhspc_2026_volunteer_coordinator.jpg';
import nhspcGroupImg from './assets/images/nhspc_2026_group_stage.jpg';
import nhspcCampusImg from './assets/images/nhspc_2026_campus_banners.jpg';

const MARSWALK_GALLERY = [
  { src: marswalkImg, label: 'MARSWALK — Interactive Mars Mission Planner' },
  { src: nasaCertImg, label: 'NASA Space Apps 2026 — Galactic Problem Solver Certificate' },
];

const NASA_SPOTLIGHT_GALLERY = [
  { src: nasaCertImg, label: 'Galactic Problem Solver Certificate · Nov 14–15, 2026' },
  { src: marswalkImg, label: 'MARSWALK · Intelligent Mars Mission Planner' },
];

const ALGOBLUSTER_GALLERY = [
  { src: algoblusterStageImg, label: 'Award Ceremony · CSE Fest 2026' },
  { src: algoblusterCertImg, label: 'Certificate of Achievement' },
  { src: algoblusterEnvelopeImg, label: 'Prize Money & Certificate' },
  { src: algoblusterGroupImg, label: 'All Winners & Faculty · Stage' },
  { src: algoblusterLab1Img, label: 'Team AlgoBluster · Contest Lab' },
  { src: algoblusterLab2Img, label: 'Contest Lab · Celebration' },
  { src: algoblusterLab3Img, label: 'Official Contest Jerseys' },
];

const NHSPC_GALLERY = [
  { src: nhspcVolunteerImg, label: 'Volunteer Coordinators · NHSPC 2026' },
  { src: nhspcGroupImg, label: 'Organizing Team, Faculty & Participants · GSTU' },
  { src: nhspcCampusImg, label: 'NHSPC 2026 Regional Banners · GSTU Campus' },
];

// Bundled high-resolution project visuals
const PROJECT_IMAGES = {
  marswalk: marswalkImg,
  aurixCover: aurixCoverImg,
  racingCarX: racingCarXImg,
  cubeSolver: cubeSolverImg,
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
    title: 'MARSWALK — Intelligent Mars Mission Planning System',
    subtitle: 'Team The Martians · 2026 NASA Space Apps Challenge',
    categoryLabel: 'NASA Space Apps 2026 · AI & GIS Web Platform',
    filterCategory: 'web',
    tagline: 'Plan the Walk. Discover the Unknown.',
    description:
      'An intelligent Mars mission-planning platform built by Team The Martians for the 2026 NASA Space Apps Challenge to support safer, smarter, and more efficient human exploration. Integrates NASA Planetary Data System (PDS) orbital imagery, terrain elevation, rover observations, and environmental telemetry into an interactive Mars GIS map with hazard analysis, science-target detection, mission scoring, and an AI-powered mission assistant.',
    highlights: [
      'Three-Objective Route Planner: Compares Route A (Shortest Route), Route B (Safest Route avoiding steep terrain/hazards), and Route C (Science-Optimized Route targeting high-value landmarks) using distance, elevation, difficulty, hazard exposure, and scientific value',
      'NASA Planetary Data System (PDS) Integration: Combines orbital imagery, rover observations, environmental telemetry, and toggleable GIS layers on an interactive Mars surface map',
      'AI Mission Assistant & Scoring System: Explains route trade-offs, potential astronaut risks, and scientific opportunities alongside a mission scoring engine built with Antigravity',
    ],
    techMeta:
      'NASA PDS Open Data · Interactive Mars GIS · 3-Route Optimizer · AI Mission Assistant · Antigravity',
    techBadges: [
      'NASA PDS Open Data',
      'Interactive Mars GIS',
      'AI Mission Assistant',
      '3-Route Optimization',
      'Mission Scoring',
      'Antigravity',
    ],
    image: PROJECT_IMAGES.marswalk,
    gallery: MARSWALK_GALLERY,
    liveUrl: 'https://silver-lebkuchen-3ebe8c.netlify.app/',
    liveLabel: 'Launch Live App',
    githubUrl: 'https://github.com/kamrulhasan2005/MARS-WALK',
    videoUrl: 'https://youtu.be/e8fkC3L7C6I?si=xzccYtc9MGcQZs7_',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/e8fkC3L7C6I',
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
    id: 'cube-solver',
    title: "Cube Solver — All-in-One Rubik's Cube Solving & Learning Platform",
    subtitle: 'Interactive 3D Puzzle, Speedcubing & Algorithm Suite',
    categoryLabel: '3D Visualization & Algorithms · React PWA',
    filterCategory: 'web',
    tagline: "Let's Solve, Learn & Improve!",
    description:
      "A feature-rich web platform supporting 2×2, 3×3, 4×4, and 5×5 Rubik's Cubes with Beginner and Advanced solving algorithms, mathematical cube-state validation, 360° interactive 3D layer-turn animations, multiple input modes (2D grid, 3D stickers, camera scan, photo upload), step-by-step Video/Manual solution player in Bangla & English, a WCA 15s inspection speedcubing timer (PB, Ao5, Ao12), tutorials, and installable offline PWA support.",
    highlights: [
      'Multi-Size Solvers & Validation: Beginner and Advanced solving algorithms for 2×2, 3×3, 4×4, and 5×5 cubes with real-time mathematical cube-state validation',
      '4 Input Modes & 3D Solution Player: 2D color grid, direct 3D sticker selection, camera scanning, and photo upload paired with Video/Manual playback (Play, Pause, Next, Prev, Undo/Redo) and Bangla & English explanations',
      'Speedcubing & Practice Suite: WCA 15-second inspection timer tracking Personal Best (PB), Ao5, and Ao12, animated scramble previews, interactive tutorials, algorithm practice, Virtual Play Cube, Dark/Light themes, and offline PWA persistence',
    ],
    techMeta:
      'React · 3D Visualization · 2×2–5×5 Solvers · Camera Scanning · WCA Timer · Bangla & English · Offline PWA',
    techBadges: [
      'React',
      '3D Visualization',
      '2×2–5×5 Solvers',
      'Camera Scan',
      'WCA Timer (Ao5/Ao12)',
      'Bangla & English',
      'Offline PWA',
    ],
    image: PROJECT_IMAGES.cubeSolver,
    liveUrl: 'https://cube-solver-dun.vercel.app/',
    liveLabel: 'Launch Live App',
    githubUrl: 'https://github.com/kamrulhasan2005/Cube-Solver.git',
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
  const [activeAlgoPhoto, setActiveAlgoPhoto] = useState(0);
  const [algoLightboxOpen, setAlgoLightboxOpen] = useState(false);
  const [activeNasaPhoto, setActiveNasaPhoto] = useState(0);
  const [nasaCertOpen, setNasaCertOpen] = useState(false);
  const [activeNhspcPhoto, setActiveNhspcPhoto] = useState(0);
  const [nhspcLightboxOpen, setNhspcLightboxOpen] = useState(false);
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
        setAlgoLightboxOpen(false);
        setNasaCertOpen(false);
        setNhspcLightboxOpen(false);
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
          {/* Zone 1: Handwritten Signature Wordmark */}
          <a
            href="#top"
            className="font-signature text-2xl sm:text-[1.75rem] font-bold tracking-normal text-white hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0"
          >
            Kamrul Hasan
          </a>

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

          {/* Zone 3: Theme Toggle (+ Hanging PULL cord below it) + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative flex flex-col items-center">
              <button
                type="button"
                onClick={handlePullSwitch}
                aria-label={theme === 'dark' ? 'Switch to White Mode' : 'Switch to Dark Lamp Mode'}
                title={theme === 'dark' ? 'Switch to White Mode' : 'Switch to Dark Lamp Mode'}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-[#00f5d4]/60 hover:text-[#00f5d4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

              {/* Hanging PULL Light-Switch Cord directly under White/Dark button */}
              <button
                type="button"
                onClick={handlePullSwitch}
                aria-label="Pull cord to switch Dark and White mode"
                title="Pull to toggle Dark / White mode"
                className={`hidden sm:flex flex-col items-center absolute left-1/2 -translate-x-1/2 top-full z-30 group cursor-pointer focus:outline-none ${
                  isPullingCord ? 'animate-pull-cord' : ''
                }`}
              >
                <span
                  className={`block w-[1.5px] h-7 transition-colors ${
                    theme === 'dark'
                      ? 'bg-zinc-500 group-hover:bg-amber-300'
                      : 'bg-slate-400 group-hover:bg-amber-600'
                  }`}
                />
                <span
                  className={`block w-2.5 h-3.5 rounded-full border transition-all ${
                    theme === 'dark'
                      ? 'bg-[#f4b860] border-amber-200 shadow-[0_0_14px_rgba(244,184,96,0.8)]'
                      : 'bg-slate-800 border-slate-600 shadow-sm'
                  }`}
                />
                <span className="mt-0.5 text-[8px] font-mono tracking-widest text-slate-400 uppercase">
                  PULL
                </span>
              </button>
            </div>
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

      <main className="mx-auto max-w-7xl px-6 pt-10 pb-28 space-y-24">
        {/* HERO SECTION (Warm-Lamp Studio Desk Layout) */}
        <section className="relative space-y-10">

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

            {/* Right Column: Photorealistic Warm-Lamp Developer Desk + Quick Launch */}
            <div className="lg:col-span-6 space-y-4">
              <div
                className={`relative overflow-hidden rounded-3xl border transition-colors duration-300 ${
                  theme === 'dark'
                    ? 'border-white/10 bg-[#111113] shadow-[0_24px_60px_rgba(0,0,0,0.65)]'
                    : 'border-slate-200 bg-white shadow-[0_18px_45px_rgba(17,17,19,0.08)]'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={theme === 'dark' ? heroDeskDarkImg : heroDeskLightImg}
                    alt="Kamrul Hasan — Developer Desk Setup"
                    className="h-full w-full object-cover object-center transition-opacity duration-300"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 ${
                    theme === 'dark'
                      ? 'bg-gradient-to-r from-[#111113]/55 via-transparent to-transparent'
                      : 'bg-gradient-to-t from-slate-900/10 via-transparent to-transparent'
                  }`}
                />
              </div>

              {/* Quick Launch Pills Under Desk */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { name: 'MARSWALK', url: 'https://silver-lebkuchen-3ebe8c.netlify.app/' },
                  { name: 'AURIX', url: 'https://aurix-commodity-calculator.vercel.app/' },
                  { name: 'Racing-CarX', url: 'https://racing-carx.vercel.app/' },
                  { name: 'Cube Solver', url: 'https://cube-solver-dun.vercel.app/' },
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
                MARSWALK · AURIX · Racing-CarX · Cube Solver · Kamrul Run · Hungry Kamrul · Battleship · TutorKhoji
              </div>
            </a>

            <a
              href="#competitive"
              className="group rounded-2xl border border-slate-800/80 bg-slate-900/50 p-5 hover:border-[#00f5d4]/50 transition-colors"
            >
              <div className="text-xs text-slate-400">Contests &amp; Community</div>
              <div className="mt-1 font-display text-2xl font-bold text-[#00f5d4]">
                AlgoBluster · The Martians
              </div>
              <div className="mt-1 text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
                Most Emerging Team · Galactic Solver · NHSPC &apos;26 Coordinator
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
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 ${
                  projectFilter === 'all' ? 'filter-tab-active' : 'filter-tab-idle'
                }`}
              >
                All ({PROJECTS.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={projectFilter === 'games'}
                onClick={() => setProjectFilter('games')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 ${
                  projectFilter === 'games' ? 'filter-tab-active' : 'filter-tab-idle'
                }`}
              >
                Games ({PROJECTS.filter((p) => p.filterCategory === 'games').length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={projectFilter === 'web'}
                onClick={() => setProjectFilter('web')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 ${
                  projectFilter === 'web' ? 'filter-tab-active' : 'filter-tab-idle'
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
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 ${
                    skillCategoryFilter === group ? 'filter-tab-active' : 'filter-tab-idle'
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

          {/* Team AlgoBluster Inter-Department Programming Contest Achievement Spotlight */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
              {/* Left 5 Cols: Interactive Photo Viewer & 7-Photo Strip */}
              <div className="lg:col-span-5 bg-[#0b0f19] p-4 sm:p-5 flex flex-col justify-between gap-3 border-b lg:border-b-0 lg:border-r border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setAlgoLightboxOpen(true)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-800/90 bg-slate-950 cursor-pointer text-left"
                >
                  <img
                    src={ALGOBLUSTER_GALLERY[activeAlgoPhoto].src}
                    alt={ALGOBLUSTER_GALLERY[activeAlgoPhoto].label}
                    className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <div className="theme-image-overlay pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="keep-white absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-xs text-white">
                    <span className="font-medium truncate">
                      {ALGOBLUSTER_GALLERY[activeAlgoPhoto].label}
                    </span>
                    <span className="rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] shrink-0">
                      {activeAlgoPhoto + 1}/{ALGOBLUSTER_GALLERY.length} · Zoom
                    </span>
                  </div>
                </button>

                {/* 7-Photo Thumbnail Strip */}
                <div className="grid grid-cols-7 gap-1.5">
                  {ALGOBLUSTER_GALLERY.map((photo, idx) => (
                    <button
                      key={photo.label}
                      type="button"
                      onClick={() => setActiveAlgoPhoto(idx)}
                      title={photo.label}
                      aria-label={`View ${photo.label}`}
                      className={`relative aspect-square overflow-hidden rounded-lg border transition-all cursor-pointer ${
                        activeAlgoPhoto === idx
                          ? 'border-[#00f5d4] ring-2 ring-[#00f5d4]/40 scale-[1.03]'
                          : 'border-slate-800 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="h-full w-full object-cover object-center"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Right 7 Cols: Contest Standing, VC Award & Team Story */}
              <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-[#00f5d4]">
                      Inter-Department Programming Contest · CSE Fest 2026
                    </span>
                    <span className="text-slate-500" aria-hidden="true">·</span>
                    <span className="text-slate-400">April 8, 2026</span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="rounded-xl bg-[#00f5d4]/10 border border-[#00f5d4]/30 p-3 text-[#00f5d4] shrink-0">
                      <Trophy className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        Team AlgoBluster — Most Emerging Team
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                        Gopalganj Science and Technology University · Members: Kamrul Hasan, Md Nafiz
                        Iqbal &amp; Ahmed Towkir
                      </p>
                    </div>
                  </div>

                  {/* Key Standing Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-slate-800/80 bg-[#0b0f19] p-3">
                      <div className="text-[11px] text-slate-400">Overall Rank</div>
                      <div className="mt-0.5 font-mono text-lg sm:text-xl font-bold text-[#00f5d4] tabular-nums">
                        9th / 21
                      </div>
                      <div className="text-[11px] text-slate-400">Competing w/ seniors</div>
                    </div>
                    <div className="rounded-xl border border-slate-800/80 bg-[#0b0f19] p-3">
                      <div className="text-[11px] text-slate-400">2024–2025 Batch</div>
                      <div className="mt-0.5 font-mono text-lg sm:text-xl font-bold text-white tabular-nums">
                        1st Place
                      </div>
                      <div className="text-[11px] text-slate-400">Top in session</div>
                    </div>
                    <div className="rounded-xl border border-slate-800/80 bg-[#0b0f19] p-3">
                      <div className="text-[11px] text-slate-400">Special Honor</div>
                      <div className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#00f5d4]">
                        Most Emerging
                      </div>
                      <div className="text-[11px] text-slate-400">Prize &amp; Certificate</div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    Represented <strong className="text-white">Team AlgoBluster</strong> at the
                    Inter-Department Programming Contest at{' '}
                    <strong className="text-white">
                      Gopalganj Science and Technology University
                    </strong>
                    , securing <strong className="text-white">9th position among 21 teams</strong>{' '}
                    and <strong className="text-white">1st position within the 2024–2025 session</strong>
                    . Competing alongside senior teams and solving problems at a comparable level
                    highlighted our consistency, algorithmic mindset, and teamwork.
                  </p>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    Honored as the <strong className="text-white">Most Emerging Team</strong> on
                    April 8, with prize money and official Certificate of Achievement formally
                    awarded by Vice Chancellor{' '}
                    <strong className="text-white">Professor Dr. Hossain Uddin Shekhar</strong> of
                    Gopalganj Science and Technology University.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <span className="text-xs font-mono text-slate-400">
                    CSE Programming Club · Department of CSE
                  </span>
                  <button
                    type="button"
                    onClick={() => setAlgoLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#00f5d4] px-4 py-2 text-xs font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>View Certificate &amp; Photos ({ALGOBLUSTER_GALLERY.length})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 2026 NASA Space Apps Challenge — Galactic Problem Solver Spotlight (Full-Width like AlgoBluster) */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
              {/* Left 5 Cols: Large Certificate & MARSWALK Viewer */}
              <div className="lg:col-span-5 bg-[#0b0f19] p-4 sm:p-5 flex flex-col justify-between gap-3 border-b lg:border-b-0 lg:border-r border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setNasaCertOpen(true)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-800/90 bg-slate-950 cursor-pointer text-left"
                >
                  <img
                    src={NASA_SPOTLIGHT_GALLERY[activeNasaPhoto].src}
                    alt={NASA_SPOTLIGHT_GALLERY[activeNasaPhoto].label}
                    className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <div className="theme-image-overlay pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="keep-white absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-xs text-white">
                    <span className="font-medium truncate">
                      {NASA_SPOTLIGHT_GALLERY[activeNasaPhoto].label}
                    </span>
                    <span className="rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] shrink-0">
                      {activeNasaPhoto + 1}/{NASA_SPOTLIGHT_GALLERY.length} · Zoom
                    </span>
                  </div>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  {NASA_SPOTLIGHT_GALLERY.map((photo, idx) => (
                    <button
                      key={photo.label}
                      type="button"
                      onClick={() => setActiveNasaPhoto(idx)}
                      className={`flex items-center gap-2 rounded-lg border p-1.5 text-left transition-all cursor-pointer ${
                        activeNasaPhoto === idx
                          ? 'border-[#00f5d4] bg-slate-900 ring-1 ring-[#00f5d4]/40'
                          : 'border-slate-800 bg-slate-950/60 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="h-10 w-14 rounded object-cover shrink-0"
                      />
                      <span className="text-[11px] font-medium text-slate-200 line-clamp-2">
                        {idx === 0 ? 'NASA Certificate' : 'MARSWALK App'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right 7 Cols: NASA Space Apps Honor, Metrics & Story */}
              <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-[#00f5d4]">
                      2026 NASA Space Apps Challenge · International Space Hackathon
                    </span>
                    <span className="text-slate-500" aria-hidden="true">·</span>
                    <span className="text-slate-400">November 14–15, 2026</span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="rounded-xl bg-[#00f5d4]/10 border border-[#00f5d4]/30 p-3 text-[#00f5d4] shrink-0">
                      <Award className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        Galactic Problem Solver — Team The Martians
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                        Project: MARSWALK (Intelligent Mars Mission Planning System) · Certified by
                        Marc Kuchner, Program Scientist
                      </p>
                    </div>
                  </div>

                  {/* Key Achievement Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-slate-800/80 bg-[#0b0f19] p-3">
                      <div className="text-[11px] text-slate-400">Official Title</div>
                      <div className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#00f5d4]">
                        Galactic Solver
                      </div>
                      <div className="text-[11px] text-slate-400">NASA Space Apps 2026</div>
                    </div>
                    <div className="rounded-xl border border-slate-800/80 bg-[#0b0f19] p-3">
                      <div className="text-[11px] text-slate-400">Team Name</div>
                      <div className="mt-0.5 font-display text-sm sm:text-base font-bold text-white">
                        The Martians
                      </div>
                      <div className="text-[11px] text-slate-400">Planetary Navigation</div>
                    </div>
                    <div className="rounded-xl border border-slate-800/80 bg-[#0b0f19] p-3">
                      <div className="text-[11px] text-slate-400">Route Engine</div>
                      <div className="mt-0.5 font-mono text-sm sm:text-base font-bold text-[#00f5d4]">
                        3 EVA Paths
                      </div>
                      <div className="text-[11px] text-slate-400">Shortest · Safest · Science</div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    Awarded the official{' '}
                    <strong className="text-white">Galactic Problem Solver</strong> certificate at
                    the <strong className="text-white">2026 NASA Space Apps Challenge</strong> for
                    engineering <strong className="text-white">MARSWALK</strong> — an intelligent
                    Mars mission-planning platform built with{' '}
                    <strong className="text-white">Team The Martians</strong> to support safer,
                    smarter, and more efficient human exploration of the Red Planet.
                  </p>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    Integrates{' '}
                    <a
                      href="https://pds.nasa.gov/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#00f5d4] hover:underline font-medium"
                    >
                      NASA Planetary Data System (PDS)
                    </a>{' '}
                    orbital imagery, rover telemetry, GIS hazard layers, science-target detection,
                    and an AI Mission Assistant evaluating Route A (Shortest), Route B (Safest),
                    and Route C (Science-Optimized).
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => setNasaCertOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#00f5d4] px-4 py-2 text-xs font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>View NASA Certificate</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveVideoModal(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#7b2cbf] bg-[#7b2cbf]/25 px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#7b2cbf]/40 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Play className="h-3.5 w-3.5 text-[#00f5d4]" />
                      <span>Watch Demo</span>
                    </button>
                    <a
                      href="https://silver-lebkuchen-3ebe8c.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/90 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#00f5d4]/50 whitespace-nowrap shrink-0"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live MARSWALK</span>
                    </a>
                    <a
                      href="https://github.com/kamrulhasan2005/MARS-WALK"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/90 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-[#00f5d4]/50 whitespace-nowrap shrink-0"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* National High School Programming Contest (NHSPC) 2026 — Volunteer Coordinator Spotlight */}
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/65 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch">
              {/* Left 5 Cols: Interactive Event Photo Viewer & 3-Photo Strip */}
              <div className="lg:col-span-5 bg-[#0b0f19] p-4 sm:p-5 flex flex-col justify-between gap-3 border-b lg:border-b-0 lg:border-r border-slate-800/80">
                <button
                  type="button"
                  onClick={() => setNhspcLightboxOpen(true)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-800/90 bg-slate-950 cursor-pointer text-left"
                >
                  <img
                    src={NHSPC_GALLERY[activeNhspcPhoto].src}
                    alt={NHSPC_GALLERY[activeNhspcPhoto].label}
                    className="h-full w-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <div className="theme-image-overlay pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="keep-white absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-xs text-white">
                    <span className="font-medium truncate">
                      {NHSPC_GALLERY[activeNhspcPhoto].label}
                    </span>
                    <span className="rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] shrink-0">
                      {activeNhspcPhoto + 1}/{NHSPC_GALLERY.length} · Zoom
                    </span>
                  </div>
                </button>

                <div className="grid grid-cols-3 gap-2">
                  {NHSPC_GALLERY.map((photo, idx) => (
                    <button
                      key={photo.label}
                      type="button"
                      onClick={() => setActiveNhspcPhoto(idx)}
                      title={photo.label}
                      aria-label={`View ${photo.label}`}
                      className={`flex items-center gap-2 rounded-lg border p-1.5 text-left transition-all cursor-pointer ${
                        activeNhspcPhoto === idx
                          ? 'border-[#00f5d4] bg-slate-900 ring-1 ring-[#00f5d4]/40'
                          : 'border-slate-800 bg-slate-950/60 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="h-10 w-12 rounded object-cover shrink-0"
                      />
                      <span className="text-[11px] font-medium text-slate-200 line-clamp-2">
                        {idx === 0 ? 'Coordinators' : idx === 1 ? 'Team & Stage' : 'Campus'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right 7 Cols: Organizing Leadership, Outreach & Technical Setup Story */}
              <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-[#00f5d4]">
                      National High School Programming Contest 2026 · Regional Selection
                    </span>
                    <span className="text-slate-500" aria-hidden="true">·</span>
                    <span className="text-slate-400">May 16, 2026</span>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="rounded-xl bg-[#00f5d4]/10 border border-[#00f5d4]/30 p-3 text-[#00f5d4] shrink-0">
                      <Users className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        Volunteer Coordinator &amp; Event Organizer — NHSPC 2026
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                        Department of CSE, Gopalganj Science and Technology University (GSTU) · ICT
                        Division &amp; BCC
                      </p>
                    </div>
                  </div>

                  {/* Key Event Ownership Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-slate-800/80 bg-[#0b0f19] p-3">
                      <div className="text-[11px] text-slate-400">School Outreach</div>
                      <div className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#00f5d4]">
                        Mentorship
                      </div>
                      <div className="text-[11px] text-slate-400">Briefing &amp; registration</div>
                    </div>
                    <div className="rounded-xl border border-slate-800/80 bg-[#0b0f19] p-3">
                      <div className="text-[11px] text-slate-400">Lab Infrastructure</div>
                      <div className="mt-0.5 font-mono text-sm sm:text-base font-bold text-white">
                        Ubuntu PCs
                      </div>
                      <div className="text-[11px] text-slate-400">Room &amp; OS setup</div>
                    </div>
                    <div className="rounded-xl border border-slate-800/80 bg-[#0b0f19] p-3">
                      <div className="text-[11px] text-slate-400">Event Execution</div>
                      <div className="mt-0.5 font-display text-sm sm:text-base font-bold text-[#00f5d4]">
                        End-to-End
                      </div>
                      <div className="text-[11px] text-slate-400">Meals &amp; Prize Giving</div>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    Behind every successful event, there is a team working silently. As a{' '}
                    <strong className="text-white">Volunteer Coordinator</strong> for the{' '}
                    <strong className="text-white">
                      National High School Programming Contest (NHSPC) 2026
                    </strong>{' '}
                    regional round hosted at the{' '}
                    <strong className="text-white">Department of CSE, GSTU</strong>, I visited local
                    high schools to introduce students to programming, explained the competition
                    format, collected participant details, and guided their registration and
                    applications.
                  </p>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    On campus, I helped prepare contest rooms and configure{' '}
                    <strong className="text-white">Ubuntu</strong> workstations for participants,
                    coordinated contest-day logistics including hospitality and participant meals,
                    and supported the closing{' '}
                    <strong className="text-white">Prize Giving Ceremony</strong>. Organizing a
                    national-level <strong className="text-white">ICT Division &amp; BCC</strong>{' '}
                    contest gave me hands-on experience in leadership, student mentorship, and team
                    operations.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                  <span className="text-xs font-mono text-slate-400">
                    School Outreach · Ubuntu Lab Setup · Hospitality &amp; Awards
                  </span>
                  <button
                    type="button"
                    onClick={() => setNhspcLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#00f5d4] px-4 py-2 text-xs font-semibold text-[#0b0f19] hover:bg-[#00f5d4]/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>View Event Photos ({NHSPC_GALLERY.length})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Community Leadership Card */}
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
                  2026 NASA Space Apps Challenge · Team The Martians
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  MARSWALK — Official Project Demonstration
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
                src="https://www.youtube.com/embed/e8fkC3L7C6I"
                title="MARSWALK Pitch Video"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-400">
              <span>“Plan the Walk. Discover the Unknown.”</span>
              <a
                href="https://youtu.be/e8fkC3L7C6I?si=xzccYtc9MGcQZs7_"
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

      {/* TEAM ALGOBLUSTER GALLERY LIGHTBOX MODAL */}
      {algoLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Team AlgoBluster — Contest & Certificate Gallery"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setAlgoLightboxOpen(false)}
        >
          <div
            className="theme-dark-modal w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-800 bg-[#0b0f19] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-mono text-[#00f5d4]">
                  Inter-Department Programming Contest · April 8, 2026
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                  Team AlgoBluster — {ALGOBLUSTER_GALLERY[activeAlgoPhoto].label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setAlgoLightboxOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 flex items-center justify-center">
              <img
                src={ALGOBLUSTER_GALLERY[activeAlgoPhoto].src}
                alt={ALGOBLUSTER_GALLERY[activeAlgoPhoto].label}
                className="max-h-[60vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {ALGOBLUSTER_GALLERY.map((photo, idx) => (
                <button
                  key={photo.label}
                  type="button"
                  onClick={() => setActiveAlgoPhoto(idx)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                    activeAlgoPhoto === idx ? 'filter-tab-active' : 'filter-tab-idle border border-slate-800'
                  }`}
                >
                  {photo.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* NASA SPACE APPS 2026 CERTIFICATE LIGHTBOX MODAL */}
      {nasaCertOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="2026 NASA Space Apps Challenge — Galactic Problem Solver Certificate"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setNasaCertOpen(false)}
        >
          <div
            className="theme-dark-modal w-full max-w-3xl rounded-2xl border border-slate-800 bg-[#0b0f19] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-mono text-[#00f5d4]">
                  2026 NASA Space Apps Challenge · November 14–15, 2026
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                  Galactic Problem Solver — Kamrul Hasan (Team The Martians)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNasaCertOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 flex items-center justify-center">
              <img
                src={nasaCertImg}
                alt="2026 NASA Space Apps Challenge Galactic Problem Solver Certificate"
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
              <span>Signed by Marc Kuchner, Program Scientist, NASA Space Apps Challenge</span>
              <a
                href="https://silver-lebkuchen-3ebe8c.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#00f5d4] hover:underline font-medium"
              >
                <span>Open MARSWALK Live App</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* NHSPC 2026 EVENT GALLERY LIGHTBOX MODAL */}
      {nhspcLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="National High School Programming Contest 2026 — Event Photo Gallery"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setNhspcLightboxOpen(false)}
        >
          <div
            className="theme-dark-modal w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-800 bg-[#0b0f19] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-3">
              <div>
                <div className="text-xs font-mono text-[#00f5d4]">
                  National High School Programming Contest 2026 · May 16, 2026 · GSTU
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mt-0.5">
                  NHSPC 2026 — {NHSPC_GALLERY[activeNhspcPhoto].label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setNhspcLightboxOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950 flex items-center justify-center">
              <img
                src={NHSPC_GALLERY[activeNhspcPhoto].src}
                alt={NHSPC_GALLERY[activeNhspcPhoto].label}
                className="max-h-[60vh] w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {NHSPC_GALLERY.map((photo, idx) => (
                <button
                  key={photo.label}
                  type="button"
                  onClick={() => setActiveNhspcPhoto(idx)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium cursor-pointer ${
                    activeNhspcPhoto === idx ? 'filter-tab-active' : 'filter-tab-idle border border-slate-800'
                  }`}
                >
                  {photo.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
