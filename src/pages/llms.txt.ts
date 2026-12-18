// /llms.txt — a plain-text summary of the company and its catalogue for AI
// assistants (ChatGPT, Claude, Perplexity…), following the llmstxt.org
// convention. Built from the same data as the site, so it never goes stale.
import type { APIRoute } from 'astro';
import { COMPANY } from '../data/nav';
import { PRODUCTS, PRODUCT_CATEGORIES, productPath } from '../data/products';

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
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
