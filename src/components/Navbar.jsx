import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 font-body-md uppercase tracking-widest ${isScrolled ? 'bg-surface-container-low/90 backdrop-blur-md border-b border-white/10 shadow-xl py-4' : 'bg-transparent backdrop-blur-sm border-b border-white/5 py-6'}`}>
      <div className="flex justify-between items-center px-gutter max-w-container-max mx-auto">
        <Link to="/" className="font-display-lg text-headline-lg text-secondary capitalize tracking-normal hover:opacity-80 transition-opacity">
          Sparkle Matrix
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `transition-all duration-400 hover:opacity-80 ${
                  isActive
                    ? 'text-primary border-b-2 border-primary pb-1'
                    : 'text-on-surface hover:text-primary'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>
        
        <Link to="/contact" className="hidden md:block btn-primary px-6 py-3 font-label-sm rounded-DEFAULT uppercase tracking-widest text-center">
          Book Appointment
        </Link>
        
        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-primary hover:text-secondary transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface-container-high border-b border-white/10 shadow-2xl flex flex-col items-center py-6 space-y-6 animate-fade-in">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                `text-lg tracking-widest transition-colors ${
                  isActive ? 'text-primary' : 'text-on-surface'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Link 
            to="/contact" 
            onClick={() => setIsMobileMenuOpen(false)}
            className="btn-primary px-8 py-3 font-label-sm rounded-DEFAULT uppercase tracking-widest w-4/5 text-center"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
