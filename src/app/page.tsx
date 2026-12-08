import Link from 'next/link';
import { LinkedinIcon, GithubIcon, AtSignIcon, InstagramIcon } from "@animateicons/react/lucide";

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
          <div>
            <p className="text-5xl font-light">
              Krish Sehgal
            </p>
            <p className="text-3xl font-light">
              Full Stack Web Developer
            </p>
          </div>
          <div className='flex flex-col gap-2'>
            <p className='mt-4 font-light'>More about me:</p>
            <ul className="flex gap-4">
              <li>
                <Link href='https://linkedin.com/in/krishsehgal'>
                  <LinkedinIcon size={20} duration={1} color="#ffffff" />
                </Link>
              </li>
              <li>
                <Link href='https://github.com/krish-sehgal'>
                  <GithubIcon size={20} duration={1} color="#ffffff" />
                </Link>
              </li>
              <li>
                <Link href='mailto:krishsehgal08@gmail.com'>
                  <AtSignIcon size={20} duration={1} color="#ffffff" />
                </Link>
              </li>
              <li>
                <Link href='instagram.com/krish.json'>
                  <InstagramIcon size={20} duration={1} color="#ffffff" />
                </Link>
              </li>
            </ul>
          </div>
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
      {/* <SnowFall /> */}
    </div>
  );
}
