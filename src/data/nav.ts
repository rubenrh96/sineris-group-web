export const NAV_LINKS = [
  { label: 'Inicio', href: '/' },
  { label: 'Productos', href: '/productos' },
  { label: 'Empresa', href: '/empresa' },
  { label: 'Calidad', href: '/calidad' },
  { label: 'Contacto', href: '/contacto' },
] as const;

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
