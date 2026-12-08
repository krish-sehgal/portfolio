import Link from 'next/link';

import SplashCursor from '@/components/SplashCursor';
import SnowFall from '@/components/SnowFall';

export default function Home() {
  return (
    <div>
      <div className="w-full h-screen flex flex-col justify-center items-center">
        <div className="absolute top-5 right-5">
          <Link href='tel:+919410887716' className="text-sm">
            +91 9410887716
          </Link>
        </div>
        <div>
          <p className="text-5xl font-light">Krish Sehgal</p>
          <p className="text-3xl font-light">Full Stack Web Developer</p  >
        </div>
      </div>
      <SplashCursor
        rainbow={false}
        size={1}
        force={1}
        swirl={3}
        trail={1}
        clickSplash
        colorSpeed={1}
        intensity={1}
        momentum={1}
        shading={1}
        glow={0}
        quality="high"
        intro
        contained={false}
      />
      <SnowFall />
    </div>
  );
}
