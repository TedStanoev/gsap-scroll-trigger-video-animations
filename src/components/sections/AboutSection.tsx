import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 md:py-32 z-10 absolute top-full"
    >
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6 text-primary-text">
            Our Philosophy
          </h2>
          <p className="text-primary-text mb-4 leading-relaxed">
            At Aetheria Designs, we believe that a well-designed space has the
            power to enhance your life. Our design philosophy is rooted in the
            synthesis of beauty and function, creating environments that are not
            only visually stunning but also deeply personal and practical.
          </p>
          <p className="text-primary-text leading-relaxed">
            We are committed to sustainable practices, sourcing local materials
            and collaborating with skilled artisans to craft bespoke interiors.
            Every project is a unique story, and we are here to help you tell
            yours.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
