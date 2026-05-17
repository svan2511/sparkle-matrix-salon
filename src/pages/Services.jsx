import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { services } from '../data/services';
import salonInteriorImg from '../assets/salon_interior.png';

const Services = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Luxury Hero */}
      <section className="relative min-h-[819px] flex items-center justify-center pt-32 pb-section-padding-mobile md:pb-section-padding-desktop overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Hero Background" className="w-full h-full object-cover opacity-30 object-center" src={salonInteriorImg}/>
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background"></div>
        </div>
        <div className="relative z-10 text-center px-gutter max-w-container-max mx-auto">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-6">
              Discover Our <span className="text-secondary italic">Signature Services</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-10">
              Experience the pinnacle of beauty and relaxation. Our meticulously curated treatments are designed to elevate your natural radiance in an environment of unparalleled luxury.
          </p>
          <button onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })} className="bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-widest px-8 py-4 rounded hover:shadow-[0_0_20px_rgba(233,195,73,0.3)] transition-all duration-400">
              Explore Menu
          </button>
        </div>
      </section>

      {/* Service Categories (Bento Grid) */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop px-gutter relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] glow-bg rounded-full -z-10 blur-3xl pointer-events-none"></div>
        <div className="max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {services.map((service, idx) => {
              const colSpan = (idx % 4 === 0 || idx % 4 === 3) ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <div key={idx} className={`${colSpan} glass-panel rounded-lg overflow-hidden group relative min-h-[400px] cursor-pointer`} onClick={() => navigate(`/services/${service.id}`)}>
                  <img alt={service.title} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-[800ms] ease-out" src={service.image}/>
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
                  <div className="relative h-full flex flex-col justify-end p-8 z-10">
                    <span className="material-symbols-outlined text-secondary text-4xl mb-4" style={{ fontVariationSettings: "'FILL' 0" }}>{service.icon}</span>
                    <h3 className="font-headline-lg text-headline-lg text-on-background mb-2">{service.title}</h3>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md">{service.shortDescription}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Pricing (Service List with Hover Effects) */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop px-gutter bg-surface-container-lowest">
        <div className="max-w-[1000px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-4">Curated Offerings</h2>
            <p className="font-body-lg text-body-lg text-secondary uppercase tracking-widest text-sm">A la Carte</p>
          </div>
          <div className="space-y-0 border-t border-secondary/20">
            {services.map((service, idx) => (
              <div key={idx} onClick={() => navigate(`/services/${service.id}`)} className="service-list-item group flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-b border-secondary/20 transition-all duration-400 cursor-pointer hover:bg-surface/50 px-4 -mx-4 rounded-lg">
                <div className="mb-4 md:mb-0">
                  <h4 className="service-title font-body-lg text-body-lg text-on-background text-xl transition-all duration-400">{service.title}</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-2 text-sm max-w-md">{service.shortDescription}</p>
                </div>
                <div className="flex items-center space-x-6">
                  <span className="font-headline-md text-headline-md text-secondary">{service.price}</span>
                  <button className="w-10 h-10 rounded-full border border-secondary flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-background transition-colors duration-400">
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
