
import React from 'react';
import { TESTIMONIALS } from '../../constants';
import AnimatedSection from './AnimatedSection';

const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-center mb-12">Words of Praise</h2>
        </AnimatedSection>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {TESTIMONIALS.map((testimonial, index) => (
            <AnimatedSection key={testimonial.id} delay={`delay-${index * 200}`}>
                <div className="p-8">
                    <p className="text-lg italic text-gray-700 leading-relaxed">"{testimonial.quote}"</p>
                    <p className="mt-6 font-bold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-[#B18E6A]">{testimonial.location}</p>
                </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
