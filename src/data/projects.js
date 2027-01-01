// Central project catalog for /work and /work/[slug].
// All project artwork is stored as optimized WebP files under public/projects/.

export const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack',
  'E-Commerce',
  '3D / WebGIS',
  'Platforms',
];

export const PROJECTS = [
  {
    id: '01',
    slug: 'vanodhan-herbs',
    posterWord: 'HERBS.',
    title: 'Vanodhan Herbs',
    category: 'E-Commerce',
    year: '2026',
    role: 'Full-Stack Developer & Designer',
    client: 'Vanodhan Herbs',
    status: 'Live in Production',
    summary:
      'Production herbal e-commerce storefront paired with a standalone Next.js admin portal featuring RBAC staff roles, PhonePe payments, coupon validation, review moderation, and support ticketing.',
    challenge:
      'Vanodhan Herbs needed more than a template shop: customers required trustworthy formulation details, PhonePe + COD checkout, and live ticket tracking, while staff needed a completely separate, locked-down portal to manage inventory, orders, coupons, and moderation.',
    solution:
      'Built a dual-application Next.js 16 + React 19 ecosystem backed by Supabase PostgreSQL. The storefront handles dynamic catalog filtering, atomic stock reduction, session-safe support drafts, and dual light/dark theming, while the standalone admin panel enforces strict Role-Based Access Control (RBAC) across every operational workflow.',
    result:
      'Shipped live at vanodhanherbs.com with end-to-end order lifecycle tracking, coupon controls, review moderation, and dedicated customer-to-admin ticket resolution—all without third-party commerce bloat.',
    metrics: [
      { value: '02', label: 'Standalone Next.js apps' },
      { value: 'RBAC', label: 'Strict staff role control' },
      { value: 'UPI+COD', label: 'PhonePe & COD checkout' },
      { value: 'LIVE', label: 'Running in production' },
    ],
    stack: ['Next.js 16', 'React 19', 'Tailwind v4', 'Supabase', 'PostgreSQL', 'PhonePe API'],
    stackDetailed: [
      { name: 'Next.js 16 (App Router)', layer: 'Frontend & API' },
      { name: 'React 19', layer: 'UI Library' },
      { name: 'Tailwind CSS v4', layer: 'Styling System' },
      { name: 'Supabase Auth & DB', layer: 'Backend Services' },
      { name: 'PostgreSQL 15+', layer: 'Database' },
      { name: 'PhonePe Gateway', layer: 'Payments' },
      { name: 'RBAC Architecture', layer: 'Security' },
    ],
    image: '/projects/vanodhan-home.webp',
    gallery: [
      { src: '/projects/vanodhan-home.webp', caption: 'Storefront catalog & brand homepage' },
      { src: '/projects/vanodhan-support.webp', caption: 'Customer support & ticket portal' },
    ],
    liveUrl: 'https://www.vanodhanherbs.com',
    repoUrl: 'https://github.com/ridam27/Vanodhan-Herbs-E-Commerce-Website',
  },
  {
    id: '02',
    slug: 'all-in-cards',
    posterWord: 'ALL IN.',
    title: 'All In Cards',
    category: 'Platforms',
    year: '2026',
    role: 'Full-Stack Developer',
    client: 'All In Cards',
    status: 'Live on Vercel',
    summary:
      'One tap. One identity. Full-stack NFC digital business card platform with server-rendered /:username profiles, one-tap vCard 3.0 (.vcf) downloads, Express 5 REST backend, and an allow-listed admin dashboard.',
    challenge:
      'Traditional paper business cards go stale fast and lose leads. All In Cards needed instant mobile-first tap profiles that save straight into any phone’s contacts app—backed by a simple, hardened admin CMS.',
    solution:
      'Paired a Next.js 16 + React 19 frontend with a decoupled Express 5.2 REST API and Supabase PostgreSQL/Auth. Public /:username profiles serve clean dynamic cards and vCard 3.0 generation, while every admin route enforces JWT Bearer tokens plus an explicit ADMIN_EMAIL allow-list.',
    result:
      'Live production platform letting users share one NFC link for calls, WhatsApp, email, and social profiles—while admins toggle visibility and manage cards in seconds.',
    metrics: [
      { value: '1-TAP', label: 'NFC digital identity' },
      { value: '.VCF', label: 'vCard 3.0 contact save' },
      { value: 'EX 5', label: 'Express 5 REST backend' },
      { value: 'LIVE', label: 'Deployed on Vercel' },
    ],
    stack: ['Next.js 16', 'React 19', 'Express 5', 'Supabase', 'PostgreSQL', 'NFC / vCard'],
    stackDetailed: [
      { name: 'Next.js 16.2 (App Router)', layer: 'Frontend & SSR' },
      { name: 'React 19.2', layer: 'UI Library' },
      { name: 'Express 5.2 (ESM)', layer: 'REST Backend' },
      { name: 'Supabase Auth & DB', layer: 'PostgreSQL & JWT' },
      { name: 'vCard 3.0 Generator', layer: 'Contact Export' },
      { name: 'ADMIN_EMAIL Middleware', layer: 'Access Security' },
    ],
    image: '/projects/all-in.webp',
    gallery: [
      { src: '/projects/all-in.webp', caption: 'NFC digital business card showcase' },
    ],
    liveUrl: 'https://all-in-cards.vercel.app',
    repoUrl: 'https://github.com/ridam27/All-In-Website',
  },
  {
    id: '03',
    slug: 'homeoville',
    posterWord: 'HOMEOVILLE.',
    title: 'Homeoville',
    category: 'Full-Stack',
    year: '2026',
    role: 'Full-Stack Architect',
    client: 'Homeoville Clinic',
    status: 'Complete Platform',
    summary:
      'Three-service telehealth and clinic management platform combining a patient booking site, doctor admin panel, and an independent WebRTC video consultation app with collaborative whiteboard and live notes.',
    challenge:
      'Running online homeopathy consultations meant unifying guest appointment booking, doctor scheduling, private prescription PDFs, reliable emails, and live video sessions—without paying expensive SaaS subscriptions per seat or video minute.',
    solution:
      'Partitioned the system into three decoupled Pure JavaScript services sharing one PostgreSQL schema: patient-website, doctor-panel, and a standalone WebRTC video app with collaborative drawing canvas, screen sharing, and notes. Added Gmail SMTP → Resend automatic failover and $0-egress Cloudflare R2 storage.',
    result:
      'A complete, cost-efficient practice platform where patients book effortlessly, doctors manage every record and prescription privately, and live video rooms run directly in the browser.',
    metrics: [
      { value: '03', label: 'Decoupled JS services' },
      { value: '06', label: 'Frontend & API servers' },
      { value: 'WebRTC', label: 'Video + whiteboard room' },
      { value: '$0', label: 'R2 prescription egress' },
    ],
    stack: ['Next.js 14', 'Express', 'WebRTC', 'PostgreSQL', 'Prisma', 'Cloudflare R2'],
    stackDetailed: [
      { name: 'Next.js 14 (Pure JS)', layer: 'Patient & Doctor UIs' },
      { name: 'Express.js REST APIs', layer: 'Backend Services' },
      { name: 'WebRTC + Signaling Server', layer: 'Live Video' },
      { name: 'PostgreSQL + Prisma ORM', layer: 'Shared Database' },
      { name: 'Cloudflare R2', layer: 'Private PDF Storage' },
      { name: 'Gmail SMTP + Resend', layer: 'Email Failover' },
    ],
    image: '/projects/homeoville-home.webp',
    gallery: [
      { src: '/projects/homeoville-home.webp', caption: 'Patient website & clinic overview' },
      { src: '/projects/homeoville-booking.webp', caption: 'Online appointment booking portal' },
      { src: '/projects/homeoville-video.webp', caption: 'Standalone WebRTC video consultation room' },
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/ridam27/kale-clinic-website',
  },
  {
    id: '04',
    slug: 'gis-digital-twin',
    posterWord: 'GIS 3D.',
    title: '3D GIS & Digital Twin',
    category: '3D / WebGIS',
    year: '2026',
    role: 'Full-Stack Developer Intern',
    client: 'COJAG Smart Tech Pvt. Ltd.',
    status: 'Case Study & Platform',
    summary:
      'Unified 3D GIS & Digital Twin platform uniting eight specialized geospatial modules—terrain visualization, OCR drawing digitization, wildlife & climate monitoring, ESP32 IoT telemetry, and live drone GPS.',
    challenge:
      'Geospatial teams were juggling disconnected tools for 3D terrain models, field surveys, CAD drawing digitization, IoT field sensors, and drone GPS feeds—making unified situational awareness slow and fragmented.',
    solution:
      'Engineered an orchestrated multi-module GIS hub using CesiumJS, WebGL, Computer Vision, Python OCR, WebSockets, MQTT, and Dockerized MongoDB—all booting through a single command and reachable from one sidebar shell.',
    result:
      'Delivered a unified Digital Twin framework harmonizing heterogeneous geospatial data layers, automated engineering drawing extraction, and real-time hardware telemetry in the browser.',
    metrics: [
      { value: '08', label: 'Specialized GIS modules' },
      { value: '1-CMD', label: 'Dockerized full startup' },
      { value: '3D', label: 'CesiumJS & WebGL engine' },
      { value: 'MQTT', label: 'Live ESP32 telemetry' },
    ],
    stack: ['CesiumJS', 'WebGL', 'Python OCR', 'WebSockets', 'MQTT', 'MongoDB', 'Docker'],
    stackDetailed: [
      { name: 'CesiumJS & WebGL', layer: '3D Digital Twin' },
      { name: 'JavaScript / TypeScript', layer: 'Platform Modules' },
      { name: 'Python + Computer Vision / OCR', layer: 'Drawing Digitization' },
      { name: 'WebSockets & MQTT', layer: 'Realtime Streams' },
      { name: 'ESP32 / IoT Server', layer: 'Hardware Telemetry' },
      { name: 'Docker + MongoDB', layer: 'Infrastructure' },
      { name: 'PHP Dashboard', layer: 'Drone GPS Center' },
    ],
    image: '/projects/gis-digital-twin.webp',
    gallery: [
      { src: '/projects/gis-digital-twin.webp', caption: '3D GIS & Digital Twin terrain platform' },
      { src: '/projects/gis-drone-telemetry.webp', caption: 'Real-time drone GPS telemetry dashboard' },
      { src: '/projects/gis-iot-telemetry.webp', caption: 'ESP32 IoT sensor telemetry & controls' },
    ],
    liveUrl: '',
    repoUrl: 'https://github.com/ridam27/Geographic-Information-System',
  },
  {
    id: '05',
    slug: 'gym-management-portal',
    posterWord: 'GYM.',
    title: 'Gym Management Portal',
    category: 'Full-Stack',
    year: '2026',
    role: 'Full-Stack Engineer',
    client: 'Standalone Admin Product',
    status: 'Live in Production',
    summary:
      'Production-ready front-desk membership portal with live camera capture, client-side image compression, Asia/Kolkata lifecycle automation, 30-day grace windows, and 6-month privacy-safe R2 retention purges.',
    challenge:
      'Gyms operating without a public website still need reliable walk-in registration, photo ID tracking, expiry renewals, and GDPR-friendly cleanup of old member records—without paying manual spreadsheet overhead.',
    solution:
      'Architected a dual-package system: gym-portal-db (Prisma schema, SQL migrations with RLS, Asia/Kolkata calendar math, Zod validation) and gym-management-portal (Next.js 15 App Router, Supabase Auth RBAC, private R2 signed URLs, and automated Vercel Cron jobs).',
    result:
      'Deployed live on Vercel with zero-manual-intervention lifecycle transitions, private photo security, default-deny PostgreSQL RLS, and portable database support across Supabase, Neon, RDS, or self-hosted Postgres.',
    metrics: [
      { value: '30d', label: 'Expired grace window' },
      { value: '6mo', label: 'Auto R2 retention purge' },
      { value: '≤500KB', label: 'Auto photo compression' },
      { value: 'RLS', label: 'Default-deny security' },
    ],
    stack: ['Next.js 15', 'Prisma ORM', 'PostgreSQL', 'Supabase Auth', 'Cloudflare R2', 'Tailwind'],
    stackDetailed: [
      { name: 'Next.js 15 App Router', layer: 'Admin Portal' },
      { name: 'Tailwind CSS', layer: 'Styling System' },
      { name: 'Prisma ORM + Zod', layer: 'Data & Validation' },
      { name: 'PostgreSQL (RLS)', layer: 'Portable Database' },
      { name: 'Supabase Auth (RBAC)', layer: 'Identity & Roles' },
      { name: 'Cloudflare R2', layer: 'Private Photo Storage' },
      { name: 'Vercel Cron', layer: 'Lifecycle Automation' },
    ],
    image: '/projects/gym-portal.webp',
    gallery: [
      { src: '/projects/gym-portal.webp', caption: 'Front-desk membership management dashboard' },
    ],
    liveUrl: 'https://gymportal.ridamsatkar.dev',
    repoUrl: 'https://github.com/ridam27/gym-management-portal',
  },
  {
    id: '06',
    slug: 'event-management-portal',
    posterWord: 'EVENTS.',
    title: 'Event Management Portal',
    category: 'Full-Stack',
    year: '2025',
    role: 'Full-Stack Developer',
    client: 'Campus Operations Platform',
    status: 'Completed Build',
    summary:
      'Full-stack organizational portal combining JWT authentication, strict RBAC across members, events, attendance, and certificates, RESTful PostgreSQL APIs, and one-click Excel reporting.',
    challenge:
      'Event teams were managing member lists, attendance sheets, and certificate issuance manually across disconnected spreadsheets—creating frequent errors, access leaks, and hours of repetitive admin work.',
    solution:
      'Engineered a structured React.js + Node.js + PostgreSQL (Supabase) platform enforcing JWT verification and role-based access control on every module, paired with clean REST APIs and automated Excel export pipelines.',
    result:
      'Reduced manual administrative workload by 30% through end-to-end process digitization, role-safe data handling, and instant report generation.',
    metrics: [
      { value: '-30%', label: 'Manual workload reduced' },
      { value: '04', label: 'RBAC-protected modules' },
      { value: 'JWT', label: 'Signed session auth' },
      { value: 'XLSX', label: 'One-click Excel export' },
    ],
    stack: ['React.js', 'Node.js', 'Tailwind CSS', 'PostgreSQL', 'Supabase', 'JWT', 'Excel Export'],
    stackDetailed: [
      { name: 'React.js', layer: 'Frontend UI' },
      { name: 'Tailwind CSS', layer: 'Styling System' },
      { name: 'Node.js REST APIs', layer: 'Backend Server' },
      { name: 'JWT + RBAC', layer: 'Authentication' },
      { name: 'PostgreSQL (Supabase)', layer: 'Database' },
      { name: 'Excel (.xlsx) Export', layer: 'Reporting' },
    ],
    image: '/projects/event-management.webp',
    gallery: [
      { src: '/projects/event-management.webp', caption: 'Full-stack event management portal' },
    ],
    liveUrl: '',
    repoUrl: '',
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}
