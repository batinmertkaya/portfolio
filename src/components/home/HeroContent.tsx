'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

function CountUp({ target, suffix = '' }: { target: number, suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const step = 16;
    const increment = target / (duration / step);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);

    return () => clearInterval(timer);
  }, [target]);

  return <>{count}{suffix}</>;
}

export default function HeroContent() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', pointerEvents: 'none' }}>

      {/* Dev isim tipografisi */}
      <div style={{
        position: 'absolute',
        top: '35%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '100%',
        textAlign: 'center',
        zIndex: 1,
        userSelect: 'none',
        lineHeight: 0.95,
        pointerEvents: 'none',
      }}>
        <div style={{
          fontSize: 'clamp(80px, 13vw, 180px)',
          fontFamily: 'Georgia, serif',
          fontWeight: 700,
          color: 'transparent',
          WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.2)',
          letterSpacing: '-0.02em',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}>BATIN</div>
        <div style={{
          fontSize: 'clamp(80px, 13vw, 180px)',
          fontFamily: 'Georgia, serif',
          fontWeight: 700,
          color: 'rgba(255, 255, 255, 0.15)',
          letterSpacing: '-0.02em',
          whiteSpace: 'nowrap',
          pointerEvents: 'none',
        }}>MERT KAYA</div>
      </div>

      {/* Fotoğraf */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'clamp(800px, 35vw, 520px)',
        height: '90%',
        zIndex: 2,
        pointerEvents: 'none',
      }}>
        <img
          src="/pp-color.png"
          alt="Batın Mert Kaya"
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '75%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
      </div>

      {/* Sol alt */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        style={{ position: 'absolute', bottom: '48px', left: '60px', zIndex: 3, pointerEvents: 'none' }}
      >
        <p style={{ fontSize: '13px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#FFfFFf', marginBottom: '12px' }}>Product Designer · Istanbul</p>
        <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#7a7876', maxWidth: '280px', marginBottom: '32px' }}>7+ yıldır global markalar ve startuplar için insan odaklı dijital deneyimler tasarlıyorum.</p>
        <Link href="/projects" style={{
          display: 'inline-flex', alignItems: 'center', gap: '10px',
          padding: '14px 32px', background: '#5227FF', color: '#ffffff',
          fontSize: '12px', fontWeight: 500, letterSpacing: '0.12em',
          textTransform: 'uppercase', textDecoration: 'none', borderRadius: '12px',
          pointerEvents: 'auto',
          transition: 'background 0.3s',
        }}
          onMouseEnter={e => (e.currentTarget.style.background = '#6b3fff')}
          onMouseLeave={e => (e.currentTarget.style.background = '#5227FF')}
        >Projeleri Gör →</Link>
      </motion.div>

      {/* Sağ alt istatistikler */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        style={{ position: 'absolute', bottom: '48px', right: '60px', zIndex: 3, display: 'flex', gap: '48px', alignItems: 'flex-end', pointerEvents: 'none' }}
      >
        {[
          { target: 7, suffix: '+', label: 'Yıl Deneyim' },
          { target: 16, suffix: 'M+', label: 'Kullanıcı' },
          { target: 5, suffix: '', label: 'Global Marka' },
        ].map((stat) => (
          <div key={stat.label} style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '8px', pointerEvents: 'none' }}>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: '36px', color: '#Ffffff', lineHeight: 1, marginBottom: '4px', pointerEvents: 'none' }}>
              <CountUp target={stat.target} suffix={stat.suffix} />
            </div>
            <div style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7a7876', pointerEvents: 'none' }}>{stat.label}</div>
          </div>
        ))}
      </motion.div>

    </div>
  );
}
