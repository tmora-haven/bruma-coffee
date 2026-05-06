import { IconCart } from './icons';

export default function Navbar({ cartCount, onCartOpen }) {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-10 h-16"
      style={{ background: 'rgba(13,8,5,0.92)', backdropFilter: 'blur(16px) saturate(160%)', borderBottom: '1px solid rgba(196,98,45,0.14)' }}
    >
      {/* Left links */}
      <div className="hidden md:flex gap-8">
        <span className="nav-link">Origins</span>
        <span className="nav-link">Process</span>
        <span className="nav-link">Subscriptions</span>
      </div>

      {/* Centered logo */}
      <div className="flex flex-col items-center absolute left-1/2 -translate-x-1/2">
        <span className="font-display text-cream" style={{ fontSize: '1.1rem', letterSpacing: '0.35em', lineHeight: 1 }}>
          BRUMA
        </span>
        <span className="font-mono text-terracotta uppercase" style={{ fontSize: '0.45rem', letterSpacing: '0.45em', marginTop: '2px' }}>
          Coffee Co.
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-8">
        <span className="nav-link hidden md:block">Our Story</span>
        <span className="nav-link hidden md:block">Wholesale</span>
        <button className="cart-btn" onClick={onCartOpen} aria-label="Open cart">
          <IconCart />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  );
}
