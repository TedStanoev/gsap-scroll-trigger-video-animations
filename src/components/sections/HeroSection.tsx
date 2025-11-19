import React, { useRef } from 'react';

const HeroSection: React.FC = () => {
  return (
    <>
      <section
        id="hero-section"
        className="h-screen w-full flex items-end justify-start fixed z-10"
      >
        <div className="p-6 mb-24 bottom-0">
          <h1 id="hero-header-logo"className="text-5xl md:text-8xl font-extrabold font-serif tracking-tight leading-tight text-primary-text fixed bottom-0">
            Aetheria Designs
          </h1>
          <h1 id="hero-heading" className="text-5xl md:text-8xl font-extrabold font-serif tracking-tight leading-tight text-primary-text">
            Crafting Spaces,
            <br />
            Inspiring Lives.
          </h1>
          <p id="hero-paragraph" className="mt-6 text-lg md:text-xl max-w-2xl pl-2 text-primary-text">
            Aetheria Designs, led by Aria Sterling, transforms environments into
            timeless works of art.
          </p>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
