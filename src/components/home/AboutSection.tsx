'use client';
import { motion } from 'framer-motion';
import ToolsGrid from '@/components/home/ToolsGrid';
import LightRays from '@/components/ui/LightRays';

const skills = [
  'UI Design', 'UX Design', 'Design System', 'User Research',
  'Usability Testing', 'Interaction Design', 'Prototyping', 'Wireframing', 'AI Product Design',
  'Mobile Design', 'SaaS', 'Web Design', 'Branding',
];

export default function AboutSection() {
  return (
    <section style={{
      position: 'relative',
      width: '100%',
      minHeight: '100vh',
      background: '#0a0a0b',
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      padding: '120px 60px',
      gap: '80px',
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}>
        <LightRays
          raysOrigin="top"
          raysColor="#5227FF"
          raysSpeed={2}
          raysTwist={0}
          raysLuminosity={0.4}
        />
      </div>

      {/* Sol: Metin */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        style={{ position: 'relative', zIndex: 1, flex: 1 }}
      >
        <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#5227ff', marginBottom: '20px' }}>Hakkımda</p>
        <h2 style={{
          fontFamily: 'Georgia, serif',
          fontSize: 'clamp(36px, 4vw, 56px)',
          fontWeight: 400,
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
          color: '#f0ede8',
          marginBottom: '28px',
        }}>Tasarım bir<br /><em style={{ color: '#5227ff' }}>düşünce biçimi.</em></h2>
        <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#7a7876', maxWidth: '480px', marginBottom: '48px' }}>
        Tasarımı bir problem çözme aracı olarak görüyorum. Kullanıcı araştırmasından design system'e, wireframe'den lansmana kadar her adımda hem estetik hem de işlevselliği dengelerim. 100K+ günlük kullanıcıya ulaşan AI ürünlerinden 16M kullanıcılı sosyal platformlara kadar her ölçekte düşünmeye alışkınım.
        </p>

        {/* Deneyim yılları */}
        <div style={{ display: 'flex', gap: '40px', marginBottom: '48px' }}>
          {[
            { number: '7+', label: 'Yıl Deneyim' },
            { number: '2026', label: 'Müsait' },
            { number: '5 kıta', label: 'Pazar Deneyimi' },
          ].map((item) => (
            <div key={item.label}>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: '28px', color: '#fff', lineHeight: 1, marginBottom: '4px' }}>{item.number}</div>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#7a7876' }}>{item.label}</div>
            </div>
          ))}
        </div>

        {/* Yetenekler */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {skills.map((skill) => (
            <span key={skill} style={{
              padding: '8px 16px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              fontSize: '12px',
              letterSpacing: '0.08em',
              color: '#7a7876',
              borderRadius: '9999px',
              transition: 'all 0.3s',
              cursor: 'default',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = '#5227ff';
                e.currentTarget.style.color = '#5227ff';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#5227ff';
                e.currentTarget.style.color = '#7a7876';
              }}
            >{skill}</span>
          ))}
        </div>
      </motion.div>

      <ToolsGrid style={{ position: 'relative', zIndex: 1, flex: 1, minWidth: 0 }} />

    </section>
  );
}
