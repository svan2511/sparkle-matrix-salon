import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="w-full py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-lowest border-t border-white/5 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-gutter max-w-container-max mx-auto">
        <div className="md:col-span-2">
          <div className="font-display-lg text-headline-md text-secondary mb-4">Sparkle Matrix</div>
          <p className="font-body-md text-on-surface-variant max-w-sm mb-6">
            The epitome of luxury and bespoke beauty services. Experience a transformation like never before.
          </p>
          <p className="font-body-md text-sm text-on-surface-variant">© {new Date().getFullYear()} Sparkle Matrix Salon. All Rights Reserved.</p>
        </div>
        
        <div>
          <h4 className="font-headline-md text-lg text-on-surface mb-4">Legal</h4>
          <Link to="#" className="block font-body-md text-on-surface-variant hover:text-primary transition-all duration-400 mb-3">Privacy Policy</Link>
          <Link to="#" className="block font-body-md text-on-surface-variant hover:text-primary transition-all duration-400 mb-3">Terms of Service</Link>
        </div>
        
        <div>
          <h4 className="font-headline-md text-lg text-on-surface mb-4">Company</h4>
          <Link to="#" className="block font-body-md text-on-surface-variant hover:text-primary transition-all duration-400 mb-3">Careers</Link>
          <Link to="#" className="block font-body-md text-on-surface-variant hover:text-primary transition-all duration-400 mb-3">FAQ</Link>
          <Link to="/contact" className="block font-body-md text-on-surface-variant hover:text-primary transition-all duration-400 mb-3">Contact Us</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
