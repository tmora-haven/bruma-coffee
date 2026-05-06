import { IconCart, IconX } from './icons';

export default function CartSidebar({ isOpen, onClose, items, subtotal, onIncrement, onDecrement, onRemove }) {
  const totalQty = items.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <div className={`cart-overlay${isOpen ? ' open' : ''}`} onClick={onClose} />

      <aside className={`cart-sidebar${isOpen ? ' open' : ''}`} aria-label="Shopping cart">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-[22px] shrink-0" style={{ borderBottom: '1px solid rgba(196,98,45,0.14)' }}>
          <div>
            <h2 className="font-display text-cream" style={{ fontSize: '1.25rem' }}>Your Cart</h2>
            {totalQty > 0 && (
              <p className="font-mono uppercase" style={{ fontSize: '0.5rem', letterSpacing: '0.16em', color: '#6a5a48', marginTop: 3 }}>
                {totalQty} {totalQty === 1 ? 'item' : 'items'}
              </p>
            )}
          </div>
          <button
            className="flex items-center justify-center transition-all duration-200"
            style={{ background: 'none', padding: 6, border: '1px solid rgba(196,98,45,0.18)', color: '#7a6a58', cursor: 'pointer' }}
            onMouseEnter={e => { e.currentTarget.style.color = '#F5ECD7'; e.currentTarget.style.borderColor = 'rgba(196,98,45,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#7a6a58'; e.currentTarget.style.borderColor = 'rgba(196,98,45,0.18)'; }}
            onClick={onClose}
            aria-label="Close cart"
          >
            <IconX />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-2.5" style={{ scrollbarWidth: 'thin', scrollbarColor: '#3d2818 #1A0F0A' }}>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3.5" style={{ height: 220 }}>
              <div className="flex items-center justify-center" style={{ width: 52, height: 52, border: '1px solid rgba(196,98,45,0.15)', color: '#3d2d1e' }}>
                <IconCart />
              </div>
              <p className="font-serif" style={{ fontSize: '1.05rem', color: '#5a4a38' }}>Your cart is empty.</p>
              <button className="filter-btn mt-1.5" onClick={onClose}>Continue Shopping</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.product.id} className="py-4" style={{ borderBottom: '1px solid rgba(196,98,45,0.1)' }}>
                {/* Top row */}
                <div className="flex gap-3 mb-2.5">
                  <img src={item.product.image} alt={item.product.name} className="shrink-0 rounded-sm object-cover" style={{ width: 48, height: 58 }} />
                  <div className="flex-1">
                    <p className="font-display text-cream" style={{ fontSize: '0.9rem', lineHeight: 1.2, marginBottom: 3 }}>{item.product.name}</p>
                    <p className="font-mono uppercase" style={{ fontSize: '0.48rem', letterSpacing: '0.14em', color: '#5a4a38', marginBottom: 4 }}>
                      {item.product.roast} · {item.product.weight}
                    </p>
                    <p className="font-mono text-cream-dim" style={{ fontSize: '0.78rem' }}>${item.product.price.toFixed(2)}</p>
                  </div>
                  <button
                    style={{ background: 'none', border: 'none', color: '#3d2d1e', cursor: 'pointer', fontSize: '1.1rem', lineHeight: 1, alignSelf: 'flex-start', padding: '2px 4px', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#C4622D'}
                    onMouseLeave={e => e.currentTarget.style.color = '#3d2d1e'}
                    onClick={() => onRemove(item.product.id)}
                    aria-label="Remove item"
                  >×</button>
                </div>

                {/* Bottom row: qty + line total */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <button className="qty-btn" onClick={() => onDecrement(item.product.id)} aria-label="Decrease">−</button>
                    <span className="font-mono text-cream text-center" style={{ width: 32, fontSize: '0.75rem' }}>{item.qty}</span>
                    <button className="qty-btn" onClick={() => onIncrement(item.product.id)} aria-label="Increase">+</button>
                  </div>
                  <span className="font-mono text-cream-dim" style={{ fontSize: '0.8rem' }}>
                    ${(item.product.price * item.qty).toFixed(2)}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="shrink-0 px-6 py-5" style={{ borderTop: '1px solid rgba(196,98,45,0.14)' }}>
            <div className="flex justify-between items-baseline mb-2">
              <span className="font-mono uppercase" style={{ fontSize: '0.56rem', letterSpacing: '0.14em', color: '#6a5a48' }}>Subtotal</span>
              <span className="font-mono text-cream" style={{ fontSize: '1rem' }}>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="font-mono uppercase" style={{ fontSize: '0.54rem', letterSpacing: '0.1em', color: '#6a5a48' }}>Shipping</span>
              <span className="font-mono" style={{ fontSize: '0.54rem', color: '#5a4a38' }}>Calculated at checkout</span>
            </div>

            <div className="fade-divider my-3.5" />

            <button className="btn-checkout">Proceed to Checkout</button>

            <p className="font-mono uppercase text-center mt-2.5" style={{ fontSize: '0.48rem', letterSpacing: '0.12em', color: '#3d2d1e' }}>
              Free shipping on orders over $50
            </p>
          </div>
        )}
      </aside>
    </>
  );
}
