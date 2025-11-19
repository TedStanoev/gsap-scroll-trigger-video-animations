import React, { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { SplitText } from 'gsap/all';

import Header from './components/layout/Header';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import TestimonialsSection from './components/sections/TestimonialsSection';
import Footer from './components/layout/Footer';

const App: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useGSAP(() => {
    videoRef.current.onloadedmetadata = () => {
      gsap.to(videoRef.current, {
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        currentTime: videoRef.current.duration,
      });
    };

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: 'section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    const logoSplit = new SplitText('#hero-header-logo', { type: 'words' });
    const heroSplit = new SplitText('#hero-heading', { type: 'lines' });
    const heroPSplit = new SplitText('#hero-paragraph', { type: 'lines' });

    gsap.from(logoSplit.words[0], {
      x: -1000,
      y: 0,
      duration: 0.6,
      stagger: 0.4,
    });
    gsap.from(logoSplit.words[1], {
      y: -1000,
      duration: 0.6,
      stagger: 0.4,
      delay: 0.6,
    });

    timeline
      .fromTo(
        '#hero-header-logo',
        {
          fontSize: '6rem',
        },
        {
          maxWidth: 'none',
          fontSize: '1.875rem',
          letterSpacing: '0.05rem',
          top: 0,
          bottom: 'auto',
        },
      )
      .set('#header-logo', {
        opacity: 1,
      })
      .set('#hero-header-logo', {
        opacity: 0,
      });

    timeline.from(heroSplit.lines, {
      y: 1000,
      duration: 0.8,
      opacity: 0,
      stagger: 0.4,
    });
    timeline.from(heroPSplit.lines, {
      y: 1000,
      duration: 0.8,
      opacity: 0,
    });
    timeline.to(
      '#hero-heading',
      {
        y: -500,
        duration: 0.8,
        opacity: 0,
        stagger: 1,
      },
      '>0.8'
    );
    timeline.to(
      '#hero-paragraph',
      {
        y: -500,
        duration: 0.8,
        opacity: 0,
        stagger: 1,
      },
      '<'
    );
  }, []);

  return (
    <>
      <div className="bg-primary text-[#343434] antialiased">
        <Header />
        <main className="mx-10 relative">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <TestimonialsSection />
        </main>
        <Footer />
      </div>

      <video
        src="sakura-background-web.mp4"
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
        width="100%"
        height="100%"
        preload="auto"
        ref={videoRef}
        muted
        playsInline
      />
    </>
  );
};

export default App;
