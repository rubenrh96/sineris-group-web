export * from './routes';
import type { Locale } from './routes';

/** The page's language, from Astro.currentLocale (set from the URL: /en/… is English). */
export const getLocale = (currentLocale: string | undefined): Locale =>
  currentLocale === 'en' ? 'en' : 'es';
