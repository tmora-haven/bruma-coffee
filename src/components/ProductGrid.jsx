import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function ProductGrid({ activeFilter, onAdd }) {
  const items = activeFilter === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.roast === activeFilter);

  return (
    <section id="shop" className="py-20 px-10">
      <div className="max-w-screen-xl mx-auto">

        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="eyebrow mb-2.5">The Collection</p>
            <h2 className="font-display text-cream" style={{ fontSize: '2.4rem', letterSpacing: '-0.03em' }}>
              {activeFilter === 'All' ? 'All Products' : activeFilter}
            </h2>
          </div>
          <span className="font-mono uppercase" style={{ fontSize: '0.55rem', letterSpacing: '0.18em', color: '#5a4038' }}>
            {items.length} {items.length === 1 ? 'Product' : 'Products'}
          </span>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display italic" style={{ fontSize: '1.4rem', color: '#5a4a38' }}>
              No products in this category.
            </p>
          </div>
        ) : (
          <div
            className="grid"
            style={{
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '1px',
              background: 'rgba(196,98,45,0.1)',
              border: '1px solid rgba(196,98,45,0.1)',
            }}
          >
            {items.map(p => (
              <ProductCard key={p.id} product={p} onAdd={onAdd} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
