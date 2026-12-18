import type { ImageMetadata } from 'astro';
import type { Locale } from '../i18n';
import azucarLiquidoImg from '../assets/products/azucar-liquido.png';
import azucarInvertidoImg from '../assets/products/azucar-invertido.png';
import glucosaFructosaImg from '../assets/products/glucosa-fructosa.png';
import azucarEnGranoImg from '../assets/products/azucar-en-grano.png';
import edulcorantesSolidosImg from '../assets/products/edulcorantes-solidos.png';
import azucarLiquidoOsmotizadoImg from '../assets/products/azucar-liquido-osmotizado.png';
import maltodextrinasImg from '../assets/products/maltodextrinas.png';
import formulacionesAMedidaImg from '../assets/products/formulaciones-a-medida.png';
import aceiteOlivaImg from '../assets/products/aceite-oliva.png';
import aceiteGirasolImg from '../assets/products/aceite-girasol.png';
import aceiteSojaImg from '../assets/products/aceite-soja.png';
import aceiteColzaImg from '../assets/products/aceite-colza.png';
import aceiteCocoImg from '../assets/products/aceite-coco.png';
import aceiteAguacateImg from '../assets/products/aceite-aguacate.png';
import aceitePepitaUvaImg from '../assets/products/aceite-pepita-uva.png';
import almidonImg from '../assets/products/almidon.png';
import acidoCitricoImg from '../assets/products/acido-citrico.png';
import fertilizantesLiquidosImg from '../assets/products/fertilizantes-liquidos.png';

export type CategoryId = 'azucares' | 'aceites' | 'otros' | 'fertilizantes';

export interface Product {
  n: string;
  slug: string;
  title: string;
  spec: string;
  description: string;
  category: CategoryId;
  image?: ImageMetadata;
  /** True when the image already has the product title baked into it (like the sugar family banners) — the card hides its own <h3> to avoid a duplicate. */
  titleInImage?: boolean;
  /** CSS object-position for the card photo, for images whose subject isn't centered (e.g. a tall bottle) and gets clipped by the default centered 3:2 crop. */
  imagePosition?: string;
  /** Override the default 3:2 card ratio for photos that lose too much of the subject at that ratio. */
  imageRatio?: string;
}

export interface ProductCategory {
  id: CategoryId;
  /** Section id in the catalogue page (#anchor), in the page's language. */
  anchor: string;
  eyebrow: string;
  title: string;
  lede: string;
  /** One-liner for menus and category tiles. */
  short: string;
  /** Slug of the product whose photo represents the category. */
  coverSlug: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'azucares',
    anchor: 'azucares',
    eyebrow: 'Azúcares y jarabes',
    title: 'Azúcares y jarabes de glucosa-fructosa.',
    lede: 'De los jarabes concentrados de sacarosa al azúcar en grano y los edulcorantes sólidos: cada familia se fabrica bajo el mismo control analítico y la misma documentación técnica.',
    short: 'Jarabes, azúcar líquido y en grano, edulcorantes',
    coverSlug: 'azucar-liquido',
  },
  {
    id: 'aceites',
    anchor: 'aceites',
    eyebrow: 'Aceites',
    title: 'Aceites vegetales de uso alimentario.',
    lede: 'Una gama de aceites vegetales para fabricantes de alimentos y bebidas, con la misma exigencia de calidad que el resto de nuestro catálogo.',
    short: 'Oliva, girasol, soja, coco y más',
    coverSlug: 'aceite-girasol',
  },
  {
    id: 'otros',
    anchor: 'otros',
    eyebrow: 'Otros ingredientes',
    title: 'Almidones y ácidos.',
    lede: 'Ingredientes complementarios para texturizar, estabilizar y regular la acidez de sus formulaciones.',
    short: 'Almidón y ácido cítrico',
    coverSlug: 'almidon',
  },
  {
    id: 'fertilizantes',
    anchor: 'fertilizantes',
    eyebrow: 'Fertilizantes',
    title: 'Fertilizantes líquidos para todo tipo de cultivo.',
    lede: 'Hacemos todo tipo de fertilizantes líquidos, con formulaciones para todas las plantaciones y formulaciones a medida.',
    short: 'A medida para todo tipo de cultivo',
    coverSlug: 'fertilizantes-liquidos',
  },
];

export const PRODUCTS: Product[] = [
  // Azúcares y jarabes de glucosa-fructosa
  {
    n: '01',
    slug: 'azucar-liquido',
    title: 'Azúcar líquido',
    spec: '67% m.s.',
    description: 'Jarabe concentrado de sacarosa. Versión estándar y decolorada, lista para dosificar.',
    category: 'azucares',
    image: azucarLiquidoImg,
    titleInImage: true,
  },
  {
    n: '02',
    slug: 'azucar-liquido-osmotizado',
    title: 'Azúcar líquido osmotizado',
    spec: 'ICUMSA máx. 7',
    description: 'Azúcar líquido osmotizado y decolorado para bebidas espirituosas y aplicaciones de alta exigencia visual.',
    category: 'azucares',
    image: azucarLiquidoOsmotizadoImg,
    titleInImage: true,
  },
  {
    n: '03',
    slug: 'azucar-invertido',
    title: 'Azúcar invertido',
    spec: 'hasta 81% m.s.',
    description: 'Jarabes ORO, DECO e invertido parcial — proceso enzimático o ácido, según aplicación.',
    category: 'azucares',
    image: azucarInvertidoImg,
    titleInImage: true,
  },
  {
    n: '04',
    slug: 'glucosa-fructosa',
    title: 'Glucosa y fructosa',
    spec: 'hasta 82% m.s.',
    description: 'Jarabes de glucosa y mezclas glucosa-fructosa derivados de maíz, para bollería, bebidas y conservas.',
    category: 'azucares',
    image: glucosaFructosaImg,
    titleInImage: true,
  },
  {
    n: '05',
    slug: 'maltodextrinas',
    title: 'Maltodextrinas y jarabes de maíz',
    spec: 'DE variable',
    description: 'Distintos grados de dextrosa equivalente para aportar cuerpo, textura y estabilidad.',
    category: 'azucares',
    image: maltodextrinasImg,
    titleInImage: true,
  },
  {
    n: '06',
    slug: 'formulaciones-a-medida',
    title: 'Formulaciones a medida',
    spec: 'A especificación',
    description: 'Mezclas y jarabes desarrollados junto a su equipo técnico según la aplicación y el volumen.',
    category: 'azucares',
    image: formulacionesAMedidaImg,
    titleInImage: true,
  },
  {
    n: '07',
    slug: 'azucar-en-grano',
    title: 'Azúcar en grano',
    spec: 'Varias granulometrías',
    description: 'Azúcar cristal en diferentes granulometrías, en formato sólido, para múltiples aplicaciones.',
    category: 'azucares',
    image: azucarEnGranoImg,
    titleInImage: true,
  },
  {
    n: '08',
    slug: 'edulcorantes-solidos',
    title: 'Edulcorantes sólidos',
    spec: 'Alta intensidad',
    description: 'Variedad de edulcorantes de alta intensidad en formato sólido: sucralosa, aspartamo, stevia y otros.',
    category: 'azucares',
    image: edulcorantesSolidosImg,
    titleInImage: true,
  },

  // Aceites vegetales
  {
    n: '01',
    slug: 'aceite-oliva',
    title: 'Aceite de oliva',
    spec: 'Grado alimentario',
    description: 'Aceite de oliva de uso alimentario, disponible en distintas calidades según aplicación.',
    category: 'aceites',
    image: aceiteOlivaImg,
  },
  {
    n: '02',
    slug: 'aceite-girasol',
    title: 'Aceite de girasol',
    spec: 'Grado alimentario',
    description: 'Aceite de girasol refinado, apto para fritura y procesado industrial.',
    category: 'aceites',
    image: aceiteGirasolImg,
  },
  {
    n: '03',
    slug: 'aceite-soja',
    title: 'Aceite de soja',
    spec: 'Grado alimentario',
    description: 'Aceite de soja de uso alimentario, con buena estabilidad térmica.',
    category: 'aceites',
    image: aceiteSojaImg,
    imagePosition: 'top',
  },
  {
    n: '04',
    slug: 'aceite-colza',
    title: 'Aceite de colza',
    spec: 'Grado alimentario',
    description: 'Aceite de colza refinado, de perfil nutricional equilibrado.',
    category: 'aceites',
    image: aceiteColzaImg,
  },
  {
    n: '05',
    slug: 'aceite-coco',
    title: 'Aceite de coco',
    spec: 'Grado alimentario',
    description: 'Aceite de coco, sólido a temperatura ambiente, para repostería y snacks.',
    category: 'aceites',
    image: aceiteCocoImg,
  },
  {
    n: '06',
    slug: 'aceite-aguacate',
    title: 'Aceite de aguacate',
    spec: 'Grado alimentario',
    description: 'Aceite de aguacate de alta calidad, para aplicaciones gourmet.',
    category: 'aceites',
    image: aceiteAguacateImg,
  },
  {
    n: '07',
    slug: 'aceite-pepita-uva',
    title: 'Aceite de pepita de uva',
    spec: 'Grado alimentario',
    description: 'Aceite de pepita de uva, ligero y de sabor neutro.',
    category: 'aceites',
    image: aceitePepitaUvaImg,
    imageRatio: '6 / 5',
    imagePosition: 'top',
  },

  // Otros ingredientes
  {
    n: '01',
    slug: 'almidon',
    title: 'Almidón',
    spec: 'Nativo y modificado',
    description: 'Almidones nativos y modificados para texturizar y estabilizar sus formulaciones.',
    category: 'otros',
    image: almidonImg,
  },
  {
    n: '02',
    slug: 'acido-citrico',
    title: 'Ácido cítrico',
    spec: 'Grado alimentario',
    description: 'Regulador de acidez y conservante natural de uso alimentario, en formato sólido.',
    category: 'otros',
    image: acidoCitricoImg,
  },

  // Fertilizantes líquidos
  {
    n: '01',
    slug: 'fertilizantes-liquidos',
    title: 'Fertilizantes líquidos',
    spec: 'Formulación a medida',
    description: 'Todo tipo de fertilizantes líquidos, con formulaciones para todas las plantaciones y formulaciones a medida según su cultivo.',
    category: 'fertilizantes',
    image: fertilizantesLiquidosImg,
  },
];

/**
 * Search-engine and AI-assistant copy for each product's own page
 * (/productos/<slug>). The title gets " · Sineris Group SLU" appended by the
 * layout, so keep it short; the description is the snippet Google, Bing and
 * ChatGPT show, so keep it under ~155 characters. Only facts already stated on
 * the site — no invented specs.
 */
export const PRODUCT_SEO: Record<string, { title: string; description: string }> = {
  'azucar-liquido': {
    title: 'Azúcar líquido 67% m.s. para industria',
    description: 'Jarabe concentrado de sacarosa al 67% de materia seca, estándar y decolorado, listo para dosificar. Fabricado en Corella (Navarra). Pida ficha técnica.',
  },
  'azucar-liquido-osmotizado': {
    title: 'Azúcar líquido osmotizado ICUMSA máx. 7',
    description: 'Azúcar líquido osmotizado y decolorado, ICUMSA máx. 7, para bebidas espirituosas y aplicaciones de alta exigencia visual. Ficha técnica y muestra.',
  },
  'azucar-invertido': {
    title: 'Azúcar invertido hasta 81% m.s.',
    description: 'Jarabes de azúcar invertido ORO, DECO e invertido parcial, hasta 81% m.s., por proceso enzimático o ácido según aplicación. Fabricados en Navarra.',
  },
  'glucosa-fructosa': {
    title: 'Jarabe de glucosa y glucosa-fructosa',
    description: 'Jarabes de glucosa y mezclas glucosa-fructosa derivados del maíz, hasta 82% m.s., para bollería, bebidas y conservas. Ficha técnica sin compromiso.',
  },
  maltodextrinas: {
    title: 'Maltodextrinas y jarabes de maíz',
    description: 'Maltodextrinas y jarabes de maíz en distintos grados de dextrosa equivalente (DE) para aportar cuerpo, textura y estabilidad a sus formulaciones.',
  },
  'formulaciones-a-medida': {
    title: 'Jarabes y mezclas edulcorantes a medida',
    description: 'Jarabes y mezclas edulcorantes desarrollados con su equipo técnico según aplicación, concentración y volumen. Propuesta específica de Sineris Group.',
  },
  'azucar-en-grano': {
    title: 'Azúcar cristal en grano para industria',
    description: 'Azúcar cristal en diferentes granulometrías, en formato sólido, para la industria alimentaria. Ficha técnica y oferta en menos de 48 horas laborables.',
  },
  'edulcorantes-solidos': {
    title: 'Edulcorantes de alta intensidad',
    description: 'Edulcorantes sólidos de alta intensidad para la industria alimentaria: sucralosa, aspartamo, stevia y otros. Solicite ficha técnica y muestra.',
  },
  'aceite-oliva': {
    title: 'Aceite de oliva para la industria alimentaria',
    description: 'Aceite de oliva de uso alimentario para fabricantes de alimentos y bebidas, en distintas calidades según aplicación. Pida ficha técnica y oferta.',
  },
  'aceite-girasol': {
    title: 'Aceite de girasol refinado para industria',
    description: 'Aceite de girasol refinado de grado alimentario, apto para fritura y procesado industrial. Suministro a fabricantes de alimentos. Pida ficha técnica.',
  },
  'aceite-soja': {
    title: 'Aceite de soja de grado alimentario',
    description: 'Aceite de soja de uso alimentario con buena estabilidad térmica, para fabricantes de alimentos y bebidas. Solicite ficha técnica y oferta.',
  },
  'aceite-colza': {
    title: 'Aceite de colza refinado para industria',
    description: 'Aceite de colza refinado de grado alimentario y perfil nutricional equilibrado, para fabricantes de alimentos. Solicite ficha técnica y oferta.',
  },
  'aceite-coco': {
    title: 'Aceite de coco para repostería y snacks',
    description: 'Aceite de coco de grado alimentario, sólido a temperatura ambiente, para repostería, snacks y procesado industrial. Pida ficha técnica y oferta.',
  },
  'aceite-aguacate': {
    title: 'Aceite de aguacate de grado alimentario',
    description: 'Aceite de aguacate de alta calidad y grado alimentario para aplicaciones gourmet y fabricantes de alimentos. Solicite ficha técnica y oferta.',
  },
  'aceite-pepita-uva': {
    title: 'Aceite de pepita de uva para industria',
    description: 'Aceite de pepita de uva de grado alimentario, ligero y de sabor neutro, para fabricantes de alimentos. Solicite ficha técnica y oferta.',
  },
  almidon: {
    title: 'Almidón nativo y modificado para industria',
    description: 'Almidones nativos y modificados para texturizar y estabilizar formulaciones alimentarias. Ficha técnica y muestra en menos de 48 horas laborables.',
  },
  'acido-citrico': {
    title: 'Ácido cítrico de grado alimentario',
    description: 'Ácido cítrico de grado alimentario en formato sólido, regulador de acidez y conservante natural para la industria. Solicite ficha técnica.',
  },
  'fertilizantes-liquidos': {
    title: 'Fertilizantes líquidos a medida',
    description: 'Fertilizantes líquidos para todo tipo de cultivo y plantación, con formulaciones a medida según su cultivo. Fabricados en Corella (Navarra).',
  },
};

for (const product of PRODUCTS) {
  if (!PRODUCT_SEO[product.slug]) {
    throw new Error(`Falta el título y la descripción SEO del producto "${product.slug}" en PRODUCT_SEO.`);
  }
}

export { productPath } from '../i18n';

// ---------------------------------------------------------------------------
// English version. Same facts as the Spanish copy above, nothing added.
// "m.s." (materia seca) is written "DM" (dry matter).
// ---------------------------------------------------------------------------

const CATEGORY_EN: Record<CategoryId, Pick<ProductCategory, 'anchor' | 'eyebrow' | 'title' | 'lede' | 'short'>> = {
  azucares: {
    anchor: 'sugars',
    eyebrow: 'Sugars and syrups',
    title: 'Sugars and glucose-fructose syrups.',
    lede: 'From concentrated sucrose syrups to granulated sugar and solid sweeteners: every family is made under the same analytical control and with the same technical documentation.',
    short: 'Syrups, liquid and granulated sugar, sweeteners',
  },
  aceites: {
    anchor: 'oils',
    eyebrow: 'Oils',
    title: 'Food-grade vegetable oils.',
    lede: 'A range of vegetable oils for food and beverage manufacturers, held to the same quality standards as the rest of our catalogue.',
    short: 'Olive, sunflower, soybean, coconut and more',
  },
  otros: {
    anchor: 'other-ingredients',
    eyebrow: 'Other ingredients',
    title: 'Starches and acids.',
    lede: 'Complementary ingredients to texture, stabilise and regulate the acidity of your formulations.',
    short: 'Starch and citric acid',
  },
  fertilizantes: {
    anchor: 'fertilisers',
    eyebrow: 'Fertilisers',
    title: 'Liquid fertilisers for every type of crop.',
    lede: 'We make all kinds of liquid fertilisers, with formulations for every plantation and custom formulations.',
    short: 'Custom-made for every type of crop',
  },
};

interface ProductCopyEn {
  title: string;
  spec: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

const PRODUCT_EN: Record<string, ProductCopyEn> = {
  'azucar-liquido': {
    title: 'Liquid sugar',
    spec: '67% DM',
    description: 'Concentrated sucrose syrup. Standard and decolourised versions, ready to dose.',
    seoTitle: 'Liquid sugar 67% DM for industry',
    seoDescription: 'Concentrated sucrose syrup at 67% dry matter, standard and decolourised, ready to dose. Made in Corella (Navarre, Spain). Request a data sheet.',
  },
  'azucar-liquido-osmotizado': {
    title: 'Osmosis-treated liquid sugar',
    spec: 'ICUMSA max. 7',
    description: 'Osmosis-treated, decolourised liquid sugar for spirits and applications where visual clarity is critical.',
    seoTitle: 'Osmosis-treated liquid sugar, ICUMSA max. 7',
    seoDescription: 'Osmosis-treated, decolourised liquid sugar, ICUMSA max. 7, for spirits and applications where clarity is critical. Data sheet and sample.',
  },
  'azucar-invertido': {
    title: 'Invert sugar',
    spec: 'up to 81% DM',
    description: 'ORO, DECO and partially inverted syrups — enzymatic or acid process, depending on the application.',
    seoTitle: 'Invert sugar syrup up to 81% DM',
    seoDescription: 'ORO, DECO and partially inverted sugar syrups, up to 81% DM, by enzymatic or acid process depending on the application. Made in Spain.',
  },
  'glucosa-fructosa': {
    title: 'Glucose and fructose',
    spec: 'up to 82% DM',
    description: 'Glucose syrups and glucose-fructose blends derived from maize, for bakery, beverages and canned foods.',
    seoTitle: 'Glucose and glucose-fructose syrups',
    seoDescription: 'Glucose syrups and glucose-fructose blends derived from maize, up to 82% DM, for bakery, beverages and canned foods. Free data sheet.',
  },
  maltodextrinas: {
    title: 'Maltodextrins and corn syrups',
    spec: 'Variable DE',
    description: 'Different dextrose equivalent grades to add body, texture and stability.',
    seoTitle: 'Maltodextrins and corn syrups',
    seoDescription: 'Maltodextrins and corn syrups in different dextrose equivalent (DE) grades to add body, texture and stability to your formulations.',
  },
  'formulaciones-a-medida': {
    title: 'Custom formulations',
    spec: 'To specification',
    description: 'Blends and syrups developed with your technical team for your application and volume.',
    seoTitle: 'Custom syrups and sweetener blends',
    seoDescription: 'Syrups and sweetener blends developed with your technical team for your application, concentration and volume. A tailored proposal.',
  },
  'azucar-en-grano': {
    title: 'Granulated sugar',
    spec: 'Various grain sizes',
    description: 'Crystal sugar in different grain sizes, in solid form, for a wide range of applications.',
    seoTitle: 'Granulated crystal sugar for industry',
    seoDescription: 'Crystal sugar in different grain sizes, in solid form, for the food industry. Technical data sheet and quote within 48 working hours.',
  },
  'edulcorantes-solidos': {
    title: 'Solid sweeteners',
    spec: 'High intensity',
    description: 'A range of high-intensity sweeteners in solid form: sucralose, aspartame, stevia and others.',
    seoTitle: 'High-intensity sweeteners',
    seoDescription: 'Solid high-intensity sweeteners for the food industry: sucralose, aspartame, stevia and others. Request a data sheet and sample.',
  },
  'aceite-oliva': {
    title: 'Olive oil',
    spec: 'Food grade',
    description: 'Food-grade olive oil, available in different qualities depending on the application.',
    seoTitle: 'Olive oil for the food industry',
    seoDescription: 'Food-grade olive oil for food and beverage manufacturers, in different qualities depending on the application. Request a data sheet.',
  },
  'aceite-girasol': {
    title: 'Sunflower oil',
    spec: 'Food grade',
    description: 'Refined sunflower oil, suitable for frying and industrial processing.',
    seoTitle: 'Refined sunflower oil for industry',
    seoDescription: 'Refined food-grade sunflower oil, suitable for frying and industrial processing. Supplied to food manufacturers. Request a data sheet.',
  },
  'aceite-soja': {
    title: 'Soybean oil',
    spec: 'Food grade',
    description: 'Food-grade soybean oil with good thermal stability.',
    seoTitle: 'Food-grade soybean oil',
    seoDescription: 'Food-grade soybean oil with good thermal stability, for food and beverage manufacturers. Request a technical data sheet and quote.',
  },
  'aceite-colza': {
    title: 'Rapeseed oil',
    spec: 'Food grade',
    description: 'Refined rapeseed oil with a balanced nutritional profile.',
    seoTitle: 'Refined rapeseed oil for industry',
    seoDescription: 'Refined food-grade rapeseed oil with a balanced nutritional profile, for food manufacturers. Request a technical data sheet and quote.',
  },
  'aceite-coco': {
    title: 'Coconut oil',
    spec: 'Food grade',
    description: 'Coconut oil, solid at room temperature, for baking and snacks.',
    seoTitle: 'Coconut oil for baking and snacks',
    seoDescription: 'Food-grade coconut oil, solid at room temperature, for baking, snacks and industrial processing. Request a data sheet and quote.',
  },
  'aceite-aguacate': {
    title: 'Avocado oil',
    spec: 'Food grade',
    description: 'High-quality avocado oil for gourmet applications.',
    seoTitle: 'Food-grade avocado oil',
    seoDescription: 'High-quality, food-grade avocado oil for gourmet applications and food manufacturers. Request a technical data sheet and quote.',
  },
  'aceite-pepita-uva': {
    title: 'Grapeseed oil',
    spec: 'Food grade',
    description: 'Grapeseed oil, light and neutral in flavour.',
    seoTitle: 'Grapeseed oil for industry',
    seoDescription: 'Food-grade grapeseed oil, light and neutral in flavour, for food manufacturers. Request a technical data sheet and quote.',
  },
  almidon: {
    title: 'Starch',
    spec: 'Native and modified',
    description: 'Native and modified starches to texture and stabilise your formulations.',
    seoTitle: 'Native and modified starch for industry',
    seoDescription: 'Native and modified starches to texture and stabilise food formulations. Technical data sheet and sample within 48 working hours.',
  },
  'acido-citrico': {
    title: 'Citric acid',
    spec: 'Food grade',
    description: 'Acidity regulator and natural preservative for food use, in solid form.',
    seoTitle: 'Food-grade citric acid',
    seoDescription: 'Food-grade citric acid in solid form, an acidity regulator and natural preservative for industry. Request a technical data sheet.',
  },
  'fertilizantes-liquidos': {
    title: 'Liquid fertilisers',
    spec: 'Custom formulation',
    description: 'All kinds of liquid fertilisers, with formulations for every plantation and custom formulations for your crop.',
    seoTitle: 'Custom liquid fertilisers',
    seoDescription: 'Liquid fertilisers for every type of crop and plantation, with custom formulations for your crop. Made in Corella (Navarre, Spain).',
  },
};

for (const product of PRODUCTS) {
  if (!PRODUCT_EN[product.slug]) {
    throw new Error(`Falta la traducción al inglés del producto "${product.slug}" en PRODUCT_EN.`);
  }
}

/** Categories with the wording of the given language. */
export const getCategories = (locale: Locale): ProductCategory[] =>
  locale === 'en' ? PRODUCT_CATEGORIES.map((c) => ({ ...c, ...CATEGORY_EN[c.id] })) : PRODUCT_CATEGORIES;

/**
 * Products with the wording of the given language. The slug stays the Spanish
 * one (it is the product's id; productPath() gives the English address). The
 * sugar photos have the Spanish name printed on them, so in English the card
 * shows its own title too.
 */
export const getProducts = (locale: Locale): Product[] =>
  locale === 'en'
    ? PRODUCTS.map((p) => {
        const { title, spec, description } = PRODUCT_EN[p.slug];
        return { ...p, title, spec, description, titleInImage: false };
      })
    : PRODUCTS;

export const getProductSeo = (slug: string, locale: Locale) =>
  locale === 'en'
    ? { title: PRODUCT_EN[slug].seoTitle, description: PRODUCT_EN[slug].seoDescription }
    : PRODUCT_SEO[slug];
