import Navbar from '@/components/ui/Navbar';
import HeroBackground from '@/components/ui/HeroBackground';
import HeroContent from '@/components/home/HeroContent';
import BrandMarquee from '@/components/home/BrandMarquee';
import AboutSection from '@/components/home/AboutSection';

export default function Home() {
  return (
    <main>
      <Navbar />
      <section style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#0a0a0b',
      }}>
        <HeroBackground />
        <div style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
        }}>
          <HeroContent />
        </div>
      </section>
      <BrandMarquee />
      <AboutSection />
    </main>
  );
}
