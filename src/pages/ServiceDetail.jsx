import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { services } from '../data/services';

const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const service = services.find(s => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <section className="pt-40 pb-20 text-center min-h-screen">
        <h1 className="text-display-lg text-secondary mb-6">Service Not Found</h1>
        <button onClick={() => navigate('/services')} className="bg-primary text-on-primary px-8 py-3 rounded">
          Back to Services
        </button>
      </section>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt={service.title} className="w-full h-full object-cover opacity-40 object-center" src={service.image} />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30"></div>
        </div>
        <div className="relative z-10 text-center px-gutter max-w-4xl mx-auto mt-20">
          <span className="material-symbols-outlined text-secondary text-5xl mb-6" style={{ fontVariationSettings: "'FILL' 0" }}>{service.icon}</span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-6">
            {service.title}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop px-gutter relative bg-surface-container-lowest">
        <div className="max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="glass-panel p-10 md:p-16 rounded-xl">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-6">About the Treatment</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8 leading-relaxed">
              {service.detailedDescription}
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-10 border-t border-surface-container-highest pt-8">
              <div>
                <span className="block text-secondary font-label-sm uppercase tracking-widest mb-2">Duration</span>
                <span className="text-on-background font-headline-md">{service.duration}</span>
              </div>
              <div>
                <span className="block text-secondary font-label-sm uppercase tracking-widest mb-2">Pricing</span>
                <span className="text-on-background font-headline-md">{service.price}</span>
              </div>
            </div>

            <button onClick={() => navigate('/contact')} className="w-full bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-widest px-8 py-4 rounded hover:shadow-[0_0_20px_rgba(233,195,73,0.3)] transition-all duration-400">
              Book This Service
            </button>
          </div>
          <div className="relative hidden md:block">
            <div className="absolute -inset-4 bg-primary/10 rounded-xl blur-2xl"></div>
            <img alt={service.title} className="relative rounded-xl w-full object-cover shadow-2xl h-[600px]" src={service.image} />
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
