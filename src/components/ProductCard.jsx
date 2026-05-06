import { useState } from 'react';
import { BADGE_CLASS } from '../data/products';

export default function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div className="product-card">
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: 240 }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.88) saturate(1.05)' }}
        />
        {/* Accent color tint — ties image to brand */}
        <div
          className="absolute inset-0"
          style={{ background: `${product.accent}18`, mixBlendMode: 'multiply' }}
        />
        {/* Bottom fade into card body */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{ height: '55%', background: 'linear-gradient(to top, rgba(26,15,10,0.92) 0%, rgba(26,15,10,0.3) 60%, transparent 100%)' }}
        />
        {/* Roast badge — floated over image bottom-left */}
        <span
          className={`roast-badge ${BADGE_CLASS[product.roast]} absolute bottom-3 left-4`}
          style={{ backdropFilter: 'blur(4px)' }}
        >
          {product.roast}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 pt-[18px]">
        <h3 className="font-display text-cream mb-1.5" style={{ fontSize: '1.2rem', letterSpacing: '-0.01em', lineHeight: 1.2 }}>
          {product.name}
        </h3>

        <p className="font-mono uppercase mb-3" style={{ fontSize: '0.52rem', letterSpacing: '0.16em', color: '#5a4a3a' }}>
          {product.origin}
        </p>

        <p className="font-serif text-cream-muted flex-1 mb-4" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
          {product.notes}
        </p>

        <div className="fade-divider mb-4" />

        <div className="flex items-baseline justify-between mb-3.5">
          <span className="font-mono text-cream" style={{ fontSize: '1.1rem', fontWeight: 500 }}>
            ${product.price.toFixed(2)}
          </span>
          <span className="font-mono" style={{ fontSize: '0.52rem', letterSpacing: '0.14em', color: '#5a4a38' }}>
            {product.weight}
          </span>
        </div>

        <button className={`btn-add${added ? ' added' : ''}`} onClick={handleAdd}>
          {added ? '✓ Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
