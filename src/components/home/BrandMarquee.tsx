'use client';

const brands = [
  'posteffect', 'grower', 'baykar', 'henryschein', 'gdh', 'comfygo',
  'linqi', 'scorp', 'sony', 'unilever', 'futuretea', 'philips', 'nmq'
];

export default function BrandMarquee() {
  return (
    <div style={{
      width: '100%',
      background: '#0a0a0b',
      borderTop: '1px solid rgba(255,159,252,0.08)',
      borderBottom: '1px solid rgba(255,159,252,0.08)',
      padding: '32px 0',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex',
        animation: 'marquee 30s linear infinite',
        width: 'max-content',
      }}>
        {[...brands, ...brands].map((brand, i) => (
          <div key={i} style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '60px',
            padding: '0 60px',
            flexShrink: 0,
          }}>
            <img
              src={`/logos/${brand}.svg`}
              alt={brand}
              style={{
                height: '28px',
                width: 'auto',
                opacity: 0.4,
                filter: 'brightness(0) invert(1)',
                transition: 'opacity 0.3s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.4')}
            />
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
