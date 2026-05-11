'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import StarBorder from './StarBorder';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      style={{
        position: 'fixed',
        top: '20px',
        left: '0',
        right: '0',
        marginLeft: 'auto',
        marginRight: 'auto',
        width: 'fit-content',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '240px',
        padding: '18px 20px',
        borderRadius: '12px',
        background: 'rgba(10,10,11,0.55)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
      }}
    >
      {/* Logo */}
      <Link href="/">
        <img
          src="/svg/logo-white.svg"
          alt="Logo"
          style={{ height: '24px', width: 'auto', display: 'block'}}
        />
      </Link>

      {/* Links */}
      <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
        {['Projeler', 'Hakkımda', 'Blog'].map((item) => (
          <Link
            key={item}
            href={`/${item.toLowerCase()}`}
            style={{
              fontSize: '12px',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#7a7876',
              textDecoration: 'none',
              transition: 'color 0.3s',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
            onMouseLeave={e => (e.currentTarget.style.color = '#7a7876')}
          >
            {item}
          </Link>
        ))}
      </div>

      {/* CTA */}
      <StarBorder
        as="a"
        href="/contact"
        color="#FF9FFC"
        speed="6s"
        style={{
          fontSize: '14px',
          fontWeight: 400,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          
          color: '#f0ede8',
          textDecoration: 'none',
        }}
      >
        İletişime geç
      </StarBorder>
    </motion.nav>
  );
}
