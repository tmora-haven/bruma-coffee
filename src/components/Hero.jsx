import { HERO_IMAGE, PRODUCTS } from '../data/products';

const featured = PRODUCTS.find(p => p.id === 3); // La Cordillera

export default function Hero({ onShopClick }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Full-bleed background photo */}
      <img
        src={HERO_IMAGE}
        alt="Coffee cherries on the plant in Puerto Rico's highland farms"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: 'brightness(0.55) saturate(0.9)' }}
      />

      {/* Dark vignette overlays */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(105deg, rgba(13,8,5,0.82) 0%, rgba(13,8,5,0.45) 55%, rgba(13,8,5,0.65) 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 80% at 75% 55%, rgba(196,98,45,0.12) 0%, transparent 65%)' }} />

      <div className="relative z-10 max-w-screen-xl mx-auto px-10 w-full py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Copy */}
          <div>
            <p className="eyebrow fu fu1 mb-6">Est. 2018 · Cordillera Central · Puerto Rico</p>

            <h1
              className="font-display fu fu2"
              style={{ fontSize: 'clamp(3.5rem, 7vw, 6.5rem)', lineHeight: 0.95, letterSpacing: '-0.03em', color: '#F5ECD7' }}
            >
              Single<br />
              Origin.<br />
              <em style={{ color: '#C4622D' }}>Small Batch.</em>
            </h1>

            <p
              className="font-serif fu fu3 text-cream-muted mt-7"
              style={{ fontSize: '1.25rem', lineHeight: 1.75, maxWidth: 420 }}
            >
              Grown in the highland mist of Puerto Rico's Cordillera Central.
              Harvested by hand. Roasted to order in small batches that honor each bean's story.
            </p>

            <div className="fu fu4 flex gap-6 items-center mt-9">
              <button className="btn-primary" onClick={onShopClick}>Shop the Collection</button>
              <span className="nav-link">Learn Our Story →</span>
            </div>
          </div>

          {/* Featured product card */}
          <div className="hidden lg:flex justify-center">
            <div
              className="relative overflow-hidden flex flex-col justify-end"
              style={{ width: 300, height: 400, borderRadius: 2, border: '1px solid rgba(196,98,45,0.25)', boxShadow: '0 32px 80px rgba(0,0,0,0.7), 0 0 40px rgba(196,98,45,0.08)' }}
            >
              <img
                src={featured.image}
                alt={featured.name}
                className="absolute inset-0 w-full h-full object-cover"
                style={{ filter: 'brightness(0.75) saturate(1.1)' }}
              />
              {/* Color treatment */}
              <div className="absolute inset-0" style={{ background: `${featured.accent}20`, mixBlendMode: 'multiply' }} />
              {/* Bottom gradient */}
              <div className="absolute bottom-0 left-0 right-0" style={{ height: '60%', background: 'linear-gradient(to top, rgba(13,8,5,0.95) 0%, transparent 100%)' }} />

              {/* Label */}
              <div className="relative z-10 p-7">
                <p className="eyebrow mb-1.5">Featured</p>
                <h3 className="font-display text-cream" style={{ fontSize: '1.5rem', letterSpacing: '-0.02em', marginBottom: 6 }}>
                  {featured.name}
                </h3>
                <p className="font-mono uppercase" style={{ fontSize: '0.5rem', color: '#6a5a48', letterSpacing: '0.16em', marginBottom: 12 }}>
                  {featured.origin} · {featured.roast}
                </p>
                <p className="font-serif text-cream-muted" style={{ fontSize: '0.88rem', lineHeight: 1.5 }}>
                  {featured.notes}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: 100, background: 'linear-gradient(to bottom, transparent, #1A0F0A)' }} />
    </section>
  );
}
