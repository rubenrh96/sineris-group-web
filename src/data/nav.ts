import { route, type Locale } from '../i18n';

const NAV_LABELS: Record<Locale, Record<'home' | 'products' | 'company' | 'quality' | 'contact', string>> = {
  es: { home: 'Inicio', products: 'Productos', company: 'Empresa', quality: 'Calidad', contact: 'Contacto' },
  en: { home: 'Home', products: 'Products', company: 'Company', quality: 'Quality', contact: 'Contact' },
};

export const navLinks = (locale: Locale) =>
  (['home', 'products', 'company', 'quality', 'contact'] as const).map((key) => ({
    key,
    label: NAV_LABELS[locale][key],
    href: route(key, locale),
  }));

export const COMPANY = {
  name: 'Sineris Group SLU',
  legalName: 'SINERIS GROUP SLU',
  shortName: 'Sineris',
  description:
    'Fabricante de azúcar líquido, azúcar invertido, jarabes de glucosa y glucosa-fructosa y soluciones edulcorantes para la industria alimentaria, con planta en Corella (Navarra) y exportación internacional. También suministra aceites vegetales, almidones, ácido cítrico y fertilizantes líquidos.',
  domain: 'sinerisgroup.com',
  email: 'c.delgado@sinerisgroup.com',
  addressLine: 'Corella, Navarra, España',
  hours: 'L–V · 9:00 a 18:00 CET',
} as const;

const COMPANY_EN = {
  description:
    'Manufacturer of liquid sugar, invert sugar, glucose and glucose-fructose syrups and sweetening solutions for the food industry, with a plant in Corella (Navarre, Spain) and international exports. Also supplies vegetable oils, starches, citric acid and liquid fertilisers.',
  addressLine: 'Corella, Navarre, Spain',
  hours: 'Mon–Fri · 9:00 to 18:00 CET',
} as const;

/** Company details with the wording of the given language. */
export const company = (locale: Locale) => (locale === 'en' ? { ...COMPANY, ...COMPANY_EN } : COMPANY);
