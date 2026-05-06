import { IconInstagram, IconTwitterX } from './icons';

const SHOP_LINKS = ['Light Roasts', 'Medium Roasts', 'Dark Roasts', 'Blends', 'Brewing Gear', 'Subscriptions'];
const INFO_LINKS = ['Our Story', 'Farm Partners', 'The Process', 'Wholesale', 'Contact', 'Shipping'];

export default function Footer() {
  return (
    <footer className="px-10 pt-16 pb-10" style={{ background: '#0D0805', borderTop: '1px solid rgba(196,98,45,0.14)' }}>
      <div className="max-w-screen-xl mx-auto">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="font-display text-cream" style={{ fontSize: '1.5rem', letterSpacing: '0.25em' }}>BRUMA</div>
            <div className="font-mono text-terracotta uppercase" style={{ fontSize: '0.45rem', letterSpacing: '0.42em', marginTop: 2 }}>Coffee Co.</div>

            <p className="font-serif mt-5" style={{ fontSize: '1rem', lineHeight: 1.75, color: '#7a6a58', maxWidth: 310 }}>
              Born from the mist of Puerto Rico's Cordillera Central.
              We source directly from highland family farms and roast in small batches
              that honor the terroir and soul of the island.
            </p>

            <div className="flex gap-3.5 mt-5">
              {[IconInstagram, IconTwitterX].map((Icon, i) => (
                <span key={i} className="cursor-pointer flex items-center transition-colors duration-200"
                  style={{ color: '#4a3828' }}
                  onMouseEnter={e => e.currentTarget.style.color = '#C4622D'}
                  onMouseLeave={e => e.currentTarget.style.color = '#4a3828'}>
                  <Icon />
                </span>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <p className="font-mono uppercase mb-5" style={{ fontSize: '0.52rem', letterSpacing: '0.24em', color: '#C4622D' }}>Shop</p>
            {SHOP_LINKS.map(l => <span key={l} className="footer-link">{l}</span>)}
          </div>

          {/* Info */}
          <div>
            <p className="font-mono uppercase mb-5" style={{ fontSize: '0.52rem', letterSpacing: '0.24em', color: '#C4622D' }}>Info</p>
            {INFO_LINKS.map(l => <span key={l} className="footer-link">{l}</span>)}
          </div>
        </div>

        <div className="fade-divider mb-6" />

        <div className="flex flex-wrap justify-between items-center gap-3">
          <span className="font-mono uppercase" style={{ fontSize: '0.5rem', letterSpacing: '0.1em', color: '#3a2a1a' }}>
            © 2026 Bruma Coffee Co. All rights reserved.
          </span>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Accessibility'].map(l => (
              <span key={l} className="footer-link" style={{ marginBottom: 0 }}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
