
import React from 'react';
import type { Project, Testimonial } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'The Sunstone Villa',
    description: 'A harmonious blend of modern architecture and natural elements, creating a tranquil desert oasis.',
    imageUrl: 'https://picsum.photos/seed/sunstone/800/600',
    category: 'Residential'
  },
  {
    id: 2,
    title: 'Azure Loft',
    description: 'An open-concept urban loft featuring bold colors and industrial textures for a vibrant, creative living space.',
    imageUrl: 'https://picsum.photos/seed/azure/800/600',
    category: 'Urban Living'
  },
  {
    id: 3,
    title: 'Serenity Cabin',
    description: 'A cozy, minimalist cabin designed to maximize views and foster a deep connection with the surrounding forest.',
    imageUrl: 'https://picsum.photos/seed/serenity/800/600',
    category: 'Retreat'
  },
  {
    id: 4,
    title: 'The Monolith Office',
    description: 'A forward-thinking commercial space that encourages collaboration and creativity through flexible layouts and biophilic design.',
    imageUrl: 'https://picsum.photos/seed/monolith/800/600',
    category: 'Commercial'
  },
  {
    id: 5,
    title: 'Coastal Haven',
    description: 'Light, airy, and inviting. This beachfront property uses a soft palette and natural materials to echo the beauty of the coast.',
    imageUrl: 'https://picsum.photos/seed/haven/800/600',
    category: 'Residential'
  },
  {
    id: 6,
    title: 'Heirloom Restaurant',
    description: 'A dining experience where heritage meets contemporary design, featuring custom furniture and artisanal finishes.',
    imageUrl: 'https://picsum.photos/seed/heirloom/800/600',
    category: 'Hospitality'
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: "Aria didn't just design our house; she crafted our home. Her vision and attention to detail are simply unparalleled. We are forever grateful.",
    author: 'The Chen Family',
    location: 'Malibu, California'
  },
  {
    id: 2,
    quote: "Working with Aetheria Designs was a dream. The process was seamless, creative, and the final result exceeded all our expectations. Our space is now our sanctuary.",
    author: 'David & Emily Carter',
    location: 'Aspen, Colorado'
  },
  {
    id: 3,
    quote: "The ability to transform a simple brief into a breathtaking reality is Aria's superpower. Our boutique hotel has become a landmark, thanks to her incredible talent.",
    author: 'Sophia Dubois',
    location: 'Paris, France'
  }
];

export const socialLinks = [
  { name: 'Instagram', href: '#', icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c-4.42 0-7.8 3.38-7.8 7.8s3.38 7.8 7.8 7.8 7.8-3.38 7.8-7.8S16.735 2 12.315 2zM1.344 12C1.344 6.3 6.3 1.344 12 1.344s10.656 4.956 10.656 10.656S17.7 22.656 12 22.656 1.344 17.7 1.344 12z" clipRule="evenodd" /><path fillRule="evenodd" d="M12 5.832c-3.418 0-6.168 2.75-6.168 6.168 0 3.418 2.75 6.168 6.168 6.168 3.418 0 6.168-2.75 6.168-6.168 0-3.418-2.75-6.168-6.168-6.168zm0 10.336c-2.3 0-4.168-1.868-4.168-4.168S9.7 7.832 12 7.832s4.168 1.868 4.168 4.168-1.868 4.168-4.168 4.168zm6.408-7.304c-.624 0-1.128.504-1.128 1.128s.504 1.128 1.128 1.128 1.128-.504 1.128-1.128-.504-1.128-1.128-1.128z" clipRule="evenodd" /></svg> },
  { name: 'Pinterest', href: '#', icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.633 7.825 6.25 9.395-.128-.84.02-1.77.29-2.525.26-.73.66-2.28.66-2.28s-.16-.32-.16-.8c0-.74.43-1.3 1-1.3.46 0 .68.34.68.76 0 .46-.3 1.15-.45 1.78-.12.52.26 1 .76 1 1.25 0 2.2-1.32 2.2-3.23 0-1.58-1.12-2.7-2.5-2.7-1.78 0-2.8 1.33-2.8 2.6 0 .48.18.98.4 1.28.05.08.06.15.04.23-.08.3-.26.86-.3.96-.03.08-.1.1-.22.04-1-.5-1.62-2-1.62-3.24 0-2.26 1.6-4.16 4.5-4.16 2.4 0 4.2 1.7 4.2 3.8 0 2.4-1.5 4.3-3.6 4.3-.7 0-1.38-.36-1.6-.78 0 0-.36 1.44-.44 1.8-.18.66-.75 1.54-1.12 2.05.96.3 1.98.46 3.03.46 5.523 0 10-4.477 10-10S17.523 2 12 2z" /></svg> },
  { name: 'LinkedIn', href: '#', icon: <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg> },
];

