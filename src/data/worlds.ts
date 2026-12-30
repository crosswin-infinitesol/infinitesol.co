import { CAPABILITIES, INDUSTRIES, AI_STAGES } from './homepage';
import type { DrawerContent } from '@/store/useSceneStore';

export interface ScrollWorldBeat {
  id: string;
  index: string;
  label: string;
  eyebrow: string;
  title: string;
  body: string;
  accent: string;
  linger: number; // 0..0.6 — camera settles mid-world where copy peaks
  tags: string[];
  align: 'left' | 'right' | 'center';
  /** World center Z position along the continuous camera flight */
  z: number;
  /** Optional interactive drawer links displayed cleanly inside the beat */
  quickActions?: { label: string; accent: string; drawer: DrawerContent }[];
}

export const WORLD_BEATS: ScrollWorldBeat[] = [
  {
    id: 'world-origin',
    index: '01',
    label: 'Vision',
    eyebrow: 'Dubai · Coimbatore · Est. 2015',
    title: 'Engineering beyond the possible',
    body: 'One focused partner for custom software, web & mobile platforms, ERP systems, and AI automation — turning bold business ideas into reliable production systems.',
    accent: '#0097d9',
    linger: 0.42,
    tags: ['Custom Software', 'AI Automation', 'Web & Mobile'],
    align: 'left',
    z: 0,
  },
  {
    id: 'world-systems',
    index: '02',
    label: 'Systems',
    eyebrow: 'Core architecture & ERP',
    title: 'Systems built to scale',
    body: 'Like a precision orbital ring, every workflow, approval, and database record stays structurally connected — eliminating manual handoffs across your entire business.',
    accent: '#5cc8f5',
    linger: 0.48,
    tags: ['No Manual Handoffs', 'Connected Records', 'Practical First Release'],
    align: 'left',
    z: -24,
    quickActions: [
      {
        label: 'Custom software & ERP',
        accent: '#0097d9',
        drawer: CAPABILITIES[0].drawer,
      },
      {
        label: 'Product design & UX',
        accent: '#5cc8f5',
        drawer: CAPABILITIES[1].drawer,
      },
    ],
  },
  {
    id: 'world-products',
    index: '03',
    label: 'Products',
    eyebrow: 'Web · Mobile · Growth',
    title: 'Products in seamless orbit',
    body: 'Customer portals, staff workspaces, iOS & Android apps, and technical SEO — engineered around one clean, unified core that feels effortless to use.',
    accent: '#0097d9',
    linger: 0.48,
    tags: ['Web Portals', 'iOS & Android', 'Technical SEO'],
    align: 'right',
    z: -48,
    quickActions: [
      {
        label: 'Web applications',
        accent: '#5cc8f5',
        drawer: CAPABILITIES[2].drawer,
      },
      {
        label: 'Mobile apps',
        accent: '#0097d9',
        drawer: CAPABILITIES[3].drawer,
      },
      {
        label: 'Marketing & SEO',
        accent: '#f2f4f8',
        drawer: CAPABILITIES[4].drawer,
      },
    ],
  },
  {
    id: 'world-industries',
    index: '04',
    label: 'Industries',
    eyebrow: 'Six global sectors',
    title: 'One studio every horizon',
    body: 'From FinTech and HealthTech to Logistics, E-Commerce, EdTech, and Telecom — software shaped around the real constraints and compliance of your sector.',
    accent: '#5cc8f5',
    linger: 0.5,
    tags: ['Logistics', 'FinTech', 'HealthTech'],
    align: 'left',
    z: -72,
    quickActions: INDUSTRIES.map((ind) => ({
      label: ind.shortTitle,
      accent: '#0097d9',
      drawer: ind.drawer,
    })),
  },
  {
    id: 'world-ai',
    index: '05',
    label: 'AI Core',
    eyebrow: 'AI & intelligent automation',
    title: 'Intelligence at the center',
    body: 'Chatbots, document processing, RAG knowledge bases, and workflow automation — built around clear data boundaries, evaluation, and human review.',
    accent: '#0097d9',
    linger: 0.5,
    tags: AI_STAGES.slice(0, 3).map((s) => `${s.step} ${s.title}`),
    align: 'left',
    z: -96,
    quickActions: [
      {
        label: 'Inspect AI & Automation',
        accent: '#5cc8f5',
        drawer: CAPABILITIES[5].drawer,
      },
    ],
  },
  {
    id: 'world-global',
    index: '06',
    label: 'Connect',
    eyebrow: 'Dubai Internet City ↔ Coimbatore, India',
    title: 'Build what comes next',
    body: 'Bring a rough outline, an old workflow, or a bold new product idea. We plan the first practical step together and ship transparently.',
    accent: '#5cc8f5',
    linger: 0.45,
    tags: ['UAE Hub', 'India Delivery Hub', 'Since 2015'],
    align: 'center',
    z: -120,
  },
];

/**
 * Scroll-world's signature monotone linger easing:
 * settles camera speed mid-world where the copy peaks, accelerates cleanly through portals,
 * and keeps f(0)=0, f(1)=1 so seams remain exact.
 */
export function lingerEase(x: number, L: number): number {
  const clamped = Math.min(1, Math.max(0, x));
  const l = Math.min(0.65, Math.max(0, L));
  const c = clamped - 0.5;
  return (1 - l) * clamped + l * (4 * c * c * c + 0.5);
}

/**
 * Maps raw flight progress [0..1] (covering all 6 worlds equally) into eased world progress
 * so each world's camera dwell mirrors the scroll-world feel.
 */
export function mapFlightProgress(raw: number): number {
  const n = WORLD_BEATS.length;
  const clamped = Math.min(1, Math.max(0, raw));
  const scaled = clamped * (n - 1);
  const segIdx = Math.min(n - 2, Math.floor(scaled));
  const local = scaled - segIdx;
  const avgLinger = (WORLD_BEATS[segIdx].linger + WORLD_BEATS[segIdx + 1].linger) * 0.5;
  // Slightly slow near the beginning/end of each segment (worlds) and rush across 0.5 (portal)
  const portalEase = local - Math.sin(local * Math.PI * 2) * (avgLinger * 0.14);
  return (segIdx + Math.min(1, Math.max(0, portalEase))) / (n - 1);
}
