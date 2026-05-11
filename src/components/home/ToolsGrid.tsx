'use client';
import { useState, type CSSProperties } from 'react';

const categories = [
  { label: 'No-Code Tools', color: '#5227FF', items: [{ name: 'Framer', icon: '/logos/framer-logo.svg' }, { name: 'Webflow', icon: '/logos/webflow-logo.svg' }, { name: 'Flutterflow', icon: '/logos/flutterflow-logo.svg' }] },
  { label: 'Design Tools', color: '#5227FF', items: [{ name: 'Figma', icon: '/logos/figma-logo.svg' }, { name: 'Illustrator', icon: '/logos/illustrator-logo.svg' }, { name: 'Photoshop', icon: '/logos/photoshop-logo.svg' }] },
  { label: 'Dev Skills', color: '#5227FF', items: [{ name: 'HTML/CSS', icon: '/logos/New HTML Logo.svg' }, { name: 'JavaScript', icon: '/logos/New JS Logo.svg' }, { name: 'React Native', icon: '/logos/New React Logo.svg' }] },
  { label: 'Motion Design', color: '#5227FF', items: [{ name: 'After Effects', icon: '/logos/after-effects-logo.svg' }, { name: 'Premiere Pro', icon: '/logos/premiere-logo.svg' }, { name: 'Capcut', icon: '/logos/capcut-logo.svg' }] },
  { label: 'Vibe Tools', color: '#5227FF', items: [{ name: 'Claude', icon: '/logos/Claude logo.svg' }, { name: 'Cursor', icon: '/logos/cursor-logo.svg' }, { name: 'Framer', icon: '/logos/framer-logo.svg' }] },
  { label: 'Languages', color: '#5227FF', items: [{ name: 'Turkish', icon: '/logos/tr-flag.svg' }, { name: 'English', icon: '/logos/british-flag.svg' }, { name: 'Russian', icon: '/logos/russia-flag.svg' }] },
];

export default function ToolsGrid({ style }: { style?: CSSProperties }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div style={{ padding: '80px 60px', ...style }}>
      <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#ffffff', marginBottom: '48px' }}>Araçlar & Beceriler</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {categories.map((cat, i) => (
          <div
            key={cat.label}
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            onMouseLeave={() => setOpenIndex(null)}
            style={{
              background: openIndex === i ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${openIndex === i ? cat.color + '60' : 'rgba(255,255,255,0.08)'}`,
              borderRadius: '20px',
              padding: '40px 32px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {/* Logolar */}
            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'center', minHeight: '56px' }}>
              {openIndex === i ? cat.items.map((item) => (
                <div key={item.name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <img src={item.icon} alt={item.name} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
                  <span style={{ fontSize: '9px', color: '#7a7876', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{item.name}</span>
                </div>
              )) : (
                <div style={{ display: 'flex', gap: '8px' }}>
                  {cat.items.map((item) => (
                    <img key={item.name} src={item.icon} alt={item.name} style={{ width: '28px', height: '28px', objectFit: 'contain', opacity: 0.4, filter: 'grayscale(100%)' }} />
                  ))}
                </div>
              )}
            </div>
            {/* Label */}
            <div>
              <p style={{ fontSize: '13px', fontWeight: 500, color: '#f0ede8', marginBottom: '4px' }}>{cat.label}</p>
              <p style={{ fontSize: '11px', color: '#7a7876' }}>{cat.items.map((it) => it.name).join(' · ')}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
