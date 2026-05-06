/**
 * Product data source.
 *
 * CMS INTEGRATION POINT — replace this static array with an async fetch:
 *
 *   Sanity:    const { data } = await sanityClient.fetch('*[_type == "product"]')
 *   Directus:  const { data } = await directus.items('products').readByQuery({ limit: -1 })
 *   REST API:  const data = await fetch('/api/products').then(r => r.json())
 *
 * Shape each record to match the object structure below, or write a mapper.
 */

export const HERO_IMAGE = '/images/hero.jpg';

export const PRODUCTS = [
  {
    id: 1,
    name: 'El Yunque Morning',
    origin: 'Adjuntas, PR',
    roast: 'Light Roast',
    price: 22.00,
    weight: '12 oz',
    image: '/images/product-1.jpg',
    notes: 'Jasmine · Honey · Meyer Lemon',
    accent: '#d4a76a',
  },
  {
    id: 2,
    name: 'Ponce Bloom',
    origin: 'Ponce, PR',
    roast: 'Light Roast',
    price: 24.00,
    weight: '12 oz',
    image: '/images/product-2.jpg',
    notes: 'Peach · White Tea · Vanilla',
    accent: '#e8c49a',
  },
  {
    id: 3,
    name: 'La Cordillera',
    origin: 'Jayuya, PR',
    roast: 'Medium Roast',
    price: 26.00,
    weight: '12 oz',
    image: '/images/product-3.jpg',
    notes: 'Caramel · Walnut · Dark Cherry',
    accent: '#c4854a',
  },
  {
    id: 4,
    name: 'Hacienda Esperanza',
    origin: 'Manatí, PR',
    roast: 'Medium Roast',
    price: 28.00,
    weight: '12 oz',
    image: '/images/product-4.jpg',
    notes: 'Fig · Dark Chocolate · Cedar',
    accent: '#b07840',
  },
  {
    id: 5,
    name: 'Rincón Dark Wave',
    origin: 'Rincón, PR',
    roast: 'Dark Roast',
    price: 25.00,
    weight: '12 oz',
    image: '/images/product-5.jpg',
    notes: 'Dark Cocoa · Smoked Oak · Molasses',
    accent: '#8a5a3a',
  },
  {
    id: 6,
    name: 'Isla Negra',
    origin: 'Yauco, PR',
    roast: 'Dark Roast',
    price: 29.00,
    weight: '12 oz',
    image: '/images/product-6.jpg',
    notes: 'Bittersweet · Toasted Coconut · Char',
    accent: '#6b4030',
  },
  {
    id: 7,
    name: 'Borinquen Blend',
    origin: 'Puerto Rico',
    roast: 'Blend',
    price: 23.00,
    weight: '12 oz',
    image: '/images/product-7.jpg',
    notes: 'Tropical · Balanced · Honeyed',
    accent: '#c4622d',
  },
  {
    id: 8,
    name: 'Sunrise Espresso',
    origin: 'Multi-Region',
    roast: 'Blend',
    price: 27.00,
    weight: '12 oz',
    image: '/images/product-8.jpg',
    notes: 'Toffee · Dried Mango · Rich Crema',
    accent: '#d97b45',
  },
  {
    id: 9,
    name: 'Bruma Moka Pot',
    origin: 'Brewing Gear',
    roast: 'Gear',
    price: 45.00,
    weight: '6-Cup',
    image: '/images/product-9.jpg',
    notes: 'Polished Stainless · Bruma Edition',
    accent: '#9a9590',
  },
];

export const FILTERS = ['All', 'Light Roast', 'Medium Roast', 'Dark Roast', 'Blend', 'Gear'];

export const BADGE_CLASS = {
  'Light Roast': 'badge-light',
  'Medium Roast': 'badge-medium',
  'Dark Roast':   'badge-dark',
  'Blend':        'badge-blend',
  'Gear':         'badge-gear',
};
