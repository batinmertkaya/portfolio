'use client';
import GradientBlinds from './GradientBlinds';

export default function HeroBackground() {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
    }}>
      <GradientBlinds
        gradientColors={['#FF9FFC', '#5227FF']}
        angle={10}
        noise={0.4}
        blindCount={28}
        blindMinWidth={100}
        spotlightRadius={0.35}
        spotlightSoftness={1.2}
        spotlightOpacity={0.5}
        mouseDampening={0.22}
        distortAmount={0}
        shineDirection="left"
        mixBlendMode="normal" className={undefined} dpr={undefined}      />
    </div>
  );
}
