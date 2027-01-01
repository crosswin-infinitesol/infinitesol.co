import rawPages from '@/data/extracted-pages.json';

export interface PageBlock {
  type: 'p' | 'ul' | 'h2' | 'h3' | 'faq_q';
  text?: string;
  items?: string[];
}

export interface PageSection {
  eyebrow?: string;
  heading?: string;
  headingTag?: 'h1' | 'h2' | 'h3';
  blocks: PageBlock[];
}

export interface ExtractedPage {
  title: string;
  description: string;
  sections: PageSection[];
  category?: string;
}

interface ExtractedPagesData {
  services: Record<string, ExtractedPage>;
  hire: Record<string, ExtractedPage>;
  industries: Record<string, ExtractedPage>;
  pages: Record<string, ExtractedPage>;
}

const DATA = rawPages as unknown as ExtractedPagesData;

export const INDUSTRY_IMAGES: Record<string, string> = {
  fintech: '/images/industry-fintech.webp',
  healthtech: '/images/industry-healthtech.webp',
  edtech: '/images/industry-edtech.jpg',
  ecommerce: '/images/industry-ecommerce.jpg',
  logistics: '/images/industry-logistics.jpg',
  telecom: '/images/industry-telecom.jpg',
};

export const INDUSTRY_LABELS: Record<string, string> = {
  fintech: 'FinTech & Banking',
  healthtech: 'HealthTech',
  edtech: 'EdTech',
  ecommerce: 'E-Commerce',
  logistics: 'Logistics & Supply Chain',
  telecom: 'Telecom',
};

export const SERVICE_CATEGORY_MAP: Record<string, string> = {
  'software-development': 'Engineering',
  'erp-solutions': 'Engineering',
  'ai-iot': 'AI & Data',
  'data-science-analytics': 'AI & Data',
  'ux-ui-design': 'Design & Web',
  'website-design': 'Design & Web',
  'web-applications': 'Design & Web',
  'mobile-applications': 'Mobile & Apps',
  'digital-marketing': 'Growth',
  branding: 'Growth',
  seo: 'Growth',
  'social-media-marketing': 'Growth',
  'it-infrastructure': 'Cloud & Ops',
  'cloud-engineering': 'Cloud & Ops',
  devops: 'Cloud & Ops',
  'project-management': 'Delivery',
};

export function cleanCopy(input?: string): string {
  if (!input) return '';
  return input
    .replace(/([a-zA-Z0-9\.\-/])Around your project/g, '$1 — Around your project')
    .replace(/idealet’s/g, 'idea — let’s')
    .replace(/idealet's/g, "idea — let's")
    .replace(/connect\.Tell/g, 'connect. Tell')
    .replace(/technology\.Grow/g, 'technology. Grow')
    .replace(/Chapter (\d{2})([A-Z])/g, 'Chapter $1 · $2')
    .replace(/\bdevOps\b/g, 'DevOps')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getShortLabel(slug: string, fallback?: string): string {
  if (INDUSTRY_LABELS[slug]) return INDUSTRY_LABELS[slug];
  if (fallback) return fallback;
  return slug
    .replace(/^hire-/, '')
    .split('-')
    .map((w) => {
      const upper: Record<string, string> = {
        ai: 'AI',
        iot: 'IoT',
        ux: 'UX',
        ui: 'UI',
        erp: 'ERP',
        seo: 'SEO',
        it: 'IT',
        aws: 'AWS',
        bi: 'BI',
        api: 'API',
        ios: 'iOS',
        ci: 'CI',
        cd: 'CD',
        php: 'PHP',
        dotnet: '.NET',
        nextjs: 'Next.js',
        nodejs: 'Node.js',
      };
      return upper[w] ?? w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(' ');
}

export function getAllIndustries() {
  return Object.entries(DATA.industries).map(([slug, page]) => ({
    slug,
    page,
    label: INDUSTRY_LABELS[slug] ?? getShortLabel(slug),
    image: INDUSTRY_IMAGES[slug] ?? '/images/orbit-04-industries.webp',
    href: `/industries/${slug}`,
  }));
}

export function getIndustry(slug: string) {
  const page = DATA.industries[slug];
  if (!page) return null;
  return {
    slug,
    page,
    label: INDUSTRY_LABELS[slug] ?? getShortLabel(slug),
    image: INDUSTRY_IMAGES[slug] ?? '/images/orbit-04-industries.webp',
  };
}

export function getCoreServices() {
  return Object.entries(DATA.services).map(([slug, page]) => ({
    slug,
    page,
    label: getShortLabel(slug),
    category: SERVICE_CATEGORY_MAP[slug] ?? 'Engineering',
    href: `/services/${slug}`,
    isHire: false,
  }));
}

export function getHireServices() {
  return Object.entries(DATA.hire).map(([slug, page]) => ({
    slug,
    page,
    label: cleanCopy(page.title.split('|')[0]).trim(),
    category: page.category ?? 'Engineering',
    href: `/services/${slug}`,
    isHire: true,
  }));
}

export function getAllServiceSlugs(): string[] {
  return [...Object.keys(DATA.services), ...Object.keys(DATA.hire)];
}

export function getServiceOrHire(slug: string) {
  if (DATA.services[slug]) {
    return {
      slug,
      page: DATA.services[slug],
      kind: 'service' as const,
      label: getShortLabel(slug),
      category: SERVICE_CATEGORY_MAP[slug] ?? 'Engineering',
    };
  }
  if (DATA.hire[slug]) {
    return {
      slug,
      page: DATA.hire[slug],
      kind: 'hire' as const,
      label: cleanCopy(DATA.hire[slug].title.split('|')[0]).trim(),
      category: DATA.hire[slug].category ?? 'Engineering',
    };
  }
  return null;
}

export function getCompanyPage(slug: keyof ExtractedPagesData['pages']) {
  return DATA.pages[slug] ?? null;
}

export function extractFaqs(sections: PageSection[]): { q: string; a: string }[] {
  const faqs: { q: string; a: string }[] = [];
  for (const sec of sections) {
    const blocks = sec.blocks ?? [];
    for (let i = 0; i < blocks.length; i++) {
      const b = blocks[i];
      if (b.type === 'faq_q' && b.text) {
        const next = blocks[i + 1];
        if (next && next.type === 'p' && next.text) {
          faqs.push({ q: cleanCopy(b.text), a: cleanCopy(next.text) });
        }
      }
    }
  }
  return faqs;
}

export function splitHeadline(text: string): { lead: string; tail: string } {
  const clean = cleanCopy(text);
  if (clean.includes(' — ')) {
    const [lead, ...rest] = clean.split(' — ');
    return { lead: lead.trim(), tail: rest.join(' — ').trim() };
  }
  const words = clean.split(' ');
  if (words.length <= 2) return { lead: clean, tail: '' };
  const cut = words.length >= 5 ? words.length - 2 : words.length - 1;
  return {
    lead: words.slice(0, cut).join(' '),
    tail: words.slice(cut).join(' '),
  };
}
