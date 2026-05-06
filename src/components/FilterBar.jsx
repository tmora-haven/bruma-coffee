import { FILTERS } from '../data/products';

export default function FilterBar({ active, onChange }) {
  return (
    <div
      className="sticky z-20 px-10"
      style={{ top: 64, background: 'rgba(13,8,5,0.96)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(196,98,45,0.14)' }}
    >
      <div className="max-w-screen-xl mx-auto flex items-center gap-2.5 py-4 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        <span className="font-mono shrink-0 mr-1.5" style={{ fontSize: '0.52rem', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(196,98,45,0.45)' }}>
          Filter:
        </span>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-btn${active === f ? ' active' : ''}`}
            onClick={() => onChange(f)}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}
