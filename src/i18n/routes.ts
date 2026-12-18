// Addresses of every page in each language, and how to go from one to its
// twin in the other. Kept free of image imports so astro.config.mjs can use it
// too (the sitemap lists each page's translation).
export type Locale = 'es' | 'en';

export const LOCALES: Locale[] = ['es', 'en'];

/** BCP 47 tags for <html lang>, hreflang and schema.org inLanguage. */
export const LANG_TAG: Record<Locale, string> = { es: 'es-ES', en: 'en-GB' };
export const OG_LOCALE: Record<Locale, string> = { es: 'es_ES', en: 'en_GB' };

export const ROUTES = {
  home: { es: '/', en: '/en' },
  products: { es: '/productos', en: '/en/products' },
  company: { es: '/empresa', en: '/en/company' },
  quality: { es: '/calidad', en: '/en/quality' },
  contact: { es: '/contacto', en: '/en/contact' },
  legal: { es: '/aviso-legal', en: '/en/legal-notice' },
  privacy: { es: '/privacidad', en: '/en/privacy' },
  cookies: { es: '/cookies', en: '/en/cookies' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;

export const route = (key: RouteKey, locale: Locale) => ROUTES[key][locale];

/** English address of each product page, keyed by its Spanish slug (the product's id). */
export const PRODUCT_SLUGS_EN: Record<string, string> = {
  'azucar-liquido': 'liquid-sugar',
  'azucar-liquido-osmotizado': 'osmosis-treated-liquid-sugar',
  'azucar-invertido': 'invert-sugar',
  'glucosa-fructosa': 'glucose-fructose-syrups',
  maltodextrinas: 'maltodextrins',
  'formulaciones-a-medida': 'custom-formulations',
  'azucar-en-grano': 'granulated-sugar',
  'edulcorantes-solidos': 'solid-sweeteners',
  'aceite-oliva': 'olive-oil',
  'aceite-girasol': 'sunflower-oil',
  'aceite-soja': 'soybean-oil',
  'aceite-colza': 'rapeseed-oil',
  'aceite-coco': 'coconut-oil',
  'aceite-aguacate': 'avocado-oil',
  'aceite-pepita-uva': 'grapeseed-oil',
  almidon: 'starch',
  'acido-citrico': 'citric-acid',
  'fertilizantes-liquidos': 'liquid-fertilisers',
};

export const productPath = (slug: string, locale: Locale = 'es') =>
  locale === 'en'
    ? `${ROUTES.products.en}/${PRODUCT_SLUGS_EN[slug] ?? slug}`
    : `${ROUTES.products.es}/${slug}`;

export const localeFromPath = (pathname: string): Locale =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es';

const trim = (pathname: string) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname);

/**
 * The same page in the other language, or undefined when it has none
 * (e.g. the 404 page). Works for the fixed pages and for every product page.
 */
export function translatePath(pathname: string, target: Locale): string | undefined {
  const path = trim(pathname);
  const source = localeFromPath(path);
  if (source === target) return path;

  for (const key of Object.keys(ROUTES) as RouteKey[]) {
    if (ROUTES[key][source] === path) return ROUTES[key][target];
  }

  const productsBase = `${ROUTES.products[source]}/`;
  if (path.startsWith(productsBase)) {
    const slug = path.slice(productsBase.length);
    const esSlug =
      source === 'es'
        ? slug
        : Object.keys(PRODUCT_SLUGS_EN).find((key) => PRODUCT_SLUGS_EN[key] === slug);
    if (esSlug && PRODUCT_SLUGS_EN[esSlug]) return productPath(esSlug, target);
  }

  return undefined;
}

for (const key of Object.keys(PRODUCT_SLUGS_EN)) {
  const en = PRODUCT_SLUGS_EN[key];
  if (Object.values(PRODUCT_SLUGS_EN).filter((v) => v === en).length > 1) {
    throw new Error(`Slug en inglés repetido: "${en}".`);
  }
}
