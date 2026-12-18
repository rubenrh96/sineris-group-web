// /llms.txt — a plain-text summary of the company and its catalogue for AI
// assistants (ChatGPT, Claude, Perplexity…), following the llmstxt.org
// convention. Built from the same data as the site, so it never goes stale.
import type { APIRoute } from 'astro';
import { COMPANY, company } from '../data/nav';
import { getCategories, getProducts, PRODUCTS, PRODUCT_CATEGORIES, productPath } from '../data/products';
import { route } from '../i18n';

export const GET: APIRoute = ({ site }) => {
  const url = (path: string) => new URL(path, site).toString();

  const catalogue = PRODUCT_CATEGORIES.map((category) => {
    const items = PRODUCTS.filter((product) => product.category === category.id)
      .map(
        (product) =>
          `- [${product.title}](${url(productPath(product.slug))}): ${product.description} (${product.spec})`
      )
      .join('\n');
    return `### ${category.eyebrow}\n\n${category.lede}\n\n${items}`;
  }).join('\n\n');

  const companyEn = company('en');
  const productsEn = getProducts('en');
  const catalogueEn = getCategories('en')
    .map((category) => {
      const items = productsEn
        .filter((product) => product.category === category.id)
        .map(
          (product) =>
            `- [${product.title}](${url(productPath(product.slug, 'en'))}): ${product.description} (${product.spec})`
        )
        .join('\n');
      return `### ${category.eyebrow}\n\n${category.lede}\n\n${items}`;
    })
    .join('\n\n');

  const body = `# ${COMPANY.name}

> ${COMPANY.description}

- Razón social: ${COMPANY.legalName}
- Ubicación: ${COMPANY.addressLine}
- Clientes: fabricantes de alimentos y bebidas (B2B), en España y exportación internacional
- Contacto comercial: ${COMPANY.email} (${COMPANY.hours})
- Ficha técnica, muestra de laboratorio y oferta: respuesta en menos de 48 horas laborables, sin compromiso

## Páginas principales

- [Inicio](${url('/')}): presentación de la empresa
- [Catálogo de productos](${url('/productos')}): todas las familias de producto
- [Empresa](${url('/empresa')}): quiénes somos, materias primas e instalaciones de Corella
- [Calidad](${url('/calidad')}): laboratorio propio, verificación externa y documentación por lote
- [Contacto](${url('/contacto')}): solicitar ficha técnica, muestra u oferta

## Catálogo

${catalogue}

## English

> ${companyEn.description}

- Legal name: ${COMPANY.legalName}
- Location: ${companyEn.addressLine}
- Customers: food and beverage manufacturers (B2B), in Spain and international export markets
- Sales contact: ${COMPANY.email} (${companyEn.hours})
- Technical data sheet, laboratory sample and quote: reply within 48 working hours, no commitment

### Main pages

- [Home](${url(route('home', 'en'))}): company overview
- [Product catalogue](${url(route('products', 'en'))}): all product families
- [Company](${url(route('company', 'en'))}): who we are, raw materials and the Corella facilities
- [Quality](${url(route('quality', 'en'))}): in-house laboratory, external verification and batch documentation
- [Contact](${url(route('contact', 'en'))}): request a data sheet, sample or quote

### Catalogue

${catalogueEn}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
