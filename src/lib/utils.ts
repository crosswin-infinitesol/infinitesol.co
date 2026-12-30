import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_URL = 'https://infinitesol.co';
export const CONTACT_EMAIL = 'info@infinitesol.co';
export const CONTACT_PHONE = '+91 880 718 6799';
export const CONTACT_PHONE_HREF = 'tel:+918807186799';
export const WHATSAPP_URL = 'https://wa.me/918807186799';
export const LINKEDIN_URL = 'https://www.linkedin.com/company/infinitesol';
export const FACEBOOK_URL = 'https://www.facebook.com/infinitesolindia/';
