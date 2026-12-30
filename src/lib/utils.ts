import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_URL = 'https://infinitesol.co';
/**
 * Single switch for SEO, GEO, and AEO indexing signals.
 * Stays disabled (`false`) until production explicitly sets
 * `NEXT_PUBLIC_ALLOW_INDEXING=true`.
 */
export const IS_SEO_ENABLED = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';
export const CONTACT_EMAIL = 'info@infinitesol.co';
export const CONTACT_PHONE = '+91 880 718 6799';
export const CONTACT_PHONE_HREF = 'tel:+918807186799';
export const WHATSAPP_URL = 'https://wa.me/918807186799';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/infinitesol';
export const FACEBOOK_URL = 'https://www.facebook.com/infinitesolindia/';
