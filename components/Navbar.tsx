import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../constants.ts';
import Logo from './Logo.tsx';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-xl py-3 border-b border-brand-border shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="group">
          <Logo size={36} />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-10">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500 hover:text-brand-navy transition-all duration-300 relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-6 py-2.5 bg-brand-navy text-white text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-brand-navyLight hover:shadow-xl hover:shadow-brand-navy/20 transition-all active:scale-95 border border-transparent hover:border-brand-accent/30"
          >
            Work with me
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button 
          className="md:hidden text-brand-navy p-2 hover:bg-brand-slate rounded-full transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <div className={`md:hidden absolute top-0 left-0 w-full bg-white h-screen transition-all duration-500 ease-in-out z-40 ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
        <div className="p-8 h-full flex flex-col justify-center items-center space-y-12">
           <button 
            className="absolute top-8 right-8 p-2 text-brand-navy"
            onClick={() => setIsOpen(false)}
          >
            <X size={32} />
          </button>
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-4xl font-display font-black text-brand-navy hover:text-brand-accent transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="px-12 py-4 bg-brand-navy text-white font-bold rounded-full text-lg shadow-2xl shadow-brand-navy/20"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;