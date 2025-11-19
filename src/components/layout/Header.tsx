
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 transition-all duration-300 bg-transparent w-full">
      <div className="container mx-10 px-6 py-4">
        <div className="flex items-end gap-10">
          <a id="header-logo" href="#" className="text-3xl font-bold font-serif text-primary-text tracking-wider opacity-0">Aetheria Designs</a>
          {/* <nav id="nav-links" className="hidden md:flex gap-10 font-bold text-primary-text">
            <a href="#about" className="text-[#343434] hover:text-[#B18E6A] transition-colors duration-300">About</a>
            <a href="#projects" className="text-[#343434] hover:text-[#B18E6A] transition-colors duration-300">Projects</a>
            <a href="#contact" className="text-[#343434] hover:text-[#B18E6A] transition-colors duration-300">Contact</a>
          </nav> */}
          <button className="md:hidden text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
