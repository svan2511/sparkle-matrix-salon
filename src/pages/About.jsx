import React from 'react';
import salonInteriorImg from '../assets/salon_interior.png';
import hairStylingImg from '../assets/indian_hair.png';
import bridalMakeupImg from '../assets/indian_bridal.png';
import facialSpaImg from '../assets/indian_facial.png';
import AppointmentForm from '../components/AppointmentForm';

const About = () => {
  return (
    <div className="overflow-hidden">
      {/* 1. Refined Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-gutter pt-24 pb-16">
        <div className="absolute inset-0 z-0">
          <img alt="Hero Image" className="w-full h-full object-cover transform scale-105 motion-safe:animate-[pulse_20s_ease-in-out_infinite_alternate]" src={salonInteriorImg}/>
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/60 to-background"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center mt-12 md:mt-0">
          <span className="font-label-sm text-secondary uppercase tracking-[0.3em] mb-6 block animate-fade-in">Our Heritage</span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-[5.5rem] text-on-surface mb-8 leading-tight drop-shadow-2xl">
            The Art of <span className="text-primary italic">Beauty</span>
          </h1>
          <p className="font-body-lg text-xl text-on-surface-variant max-w-2xl mx-auto font-light leading-relaxed">
            Where exceptional skill meets unparalleled luxury. We craft more than just looks; we curate unforgettable, transformative experiences.
          </p>
        </div>
      </section>

      {/* 2. Enhanced Story Section */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop px-gutter max-w-container-max mx-auto relative z-10 -mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="order-2 md:order-1 relative group">
            <div className="absolute -inset-4 bg-primary/20 rounded-2xl blur-xl group-hover:bg-primary/30 transition-colors duration-700"></div>
            <img alt="Salon Details" className="relative rounded-2xl shadow-2xl w-full object-cover aspect-[4/5] border border-white/10" src={hairStylingImg}/>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 glass-panel p-6 rounded-xl border border-secondary/30 hidden sm:block shadow-2xl animate-bounce-slow">
              <p className="font-display-lg text-4xl text-secondary mb-1">10+</p>
              <p className="font-label-sm text-xs text-on-surface uppercase tracking-widest">Years of<br/>Excellence</p>
            </div>
          </div>
          <div className="order-1 md:order-2 glass-panel p-10 lg:p-14 rounded-2xl border border-white/5">
            <span className="font-label-sm text-primary uppercase tracking-widest mb-4 block">The Genesis</span>
            <h2 className="font-display-lg text-4xl lg:text-5xl text-on-surface mb-8">A Journey of <span className="text-secondary italic">Excellence</span></h2>
            <div className="w-16 h-1 bg-primary rounded-full mb-8"></div>
            <p className="font-body-md text-lg text-on-surface-variant mb-6 leading-relaxed">
              Sparkle Matrix was founded on a singular vision: to elevate the standard of beauty services into a true art form. Every detail of our salon, from the curated ambient lighting to the meticulously selected premium products, is designed to immerse you in absolute luxury.
            </p>
            <p className="font-body-md text-lg text-on-surface-variant leading-relaxed">
              We believe that true beauty is deeply personal. Our master stylists undergo rigorous global training, ensuring that every cut, color, and treatment is perfectly tailored to your individual style, bone structure, and skin tone.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Core Values Grid */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-low border-y border-white/5 relative">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-16 md:mb-24">
            <h2 className="font-display-lg text-headline-lg md:text-5xl text-on-surface mb-6">Our <span className="text-secondary italic">Philosophy</span></h2>
            <p className="font-body-md text-lg text-on-surface-variant max-w-2xl mx-auto">The pillars that uphold the Sparkle Matrix standard.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-10 rounded-2xl border border-primary/10 hover:border-primary/40 transition-all duration-500 card-hover text-center group">
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-4xl text-primary">diamond</span>
              </div>
              <h3 className="font-headline-md text-2xl text-on-surface mb-4">Uncompromising Quality</h3>
              <p className="font-body-md text-on-surface-variant">We partner exclusively with top-tier international brands to ensure your hair and skin receive nothing but the finest, safest formulations.</p>
            </div>
            
            <div className="glass-panel p-10 rounded-2xl border border-secondary/20 hover:border-secondary/60 transition-all duration-500 transform md:-translate-y-8 shadow-2xl text-center group bg-surface-container-high relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-[50px]"></div>
              <div className="w-20 h-20 mx-auto rounded-full bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-4xl text-secondary">brush</span>
              </div>
              <h3 className="font-headline-md text-2xl text-on-surface mb-4">Bespoke Artistry</h3>
              <p className="font-body-md text-on-surface-variant">No two clients are the same. We take the time to understand your unique aesthetic, crafting a customized look that highlights your natural radiance.</p>
            </div>

            <div className="glass-panel p-10 rounded-2xl border border-primary/10 hover:border-primary/40 transition-all duration-500 card-hover text-center group">
              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-4xl text-primary">spa</span>
              </div>
              <h3 className="font-headline-md text-2xl text-on-surface mb-4">Sanctuary of Serenity</h3>
              <p className="font-body-md text-on-surface-variant">Step away from the chaos of the world. Our salon environment is meticulously designed to provide a calming, rejuvenating escape for the senses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Team Section */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface relative">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-surface-container-highest pb-8">
            <div className="max-w-2xl">
              <span className="font-label-sm text-primary uppercase tracking-widest mb-4 block">The Artists</span>
              <h2 className="font-display-lg text-headline-lg md:text-5xl text-on-surface">Meet the <span className="text-secondary italic">Masters</span></h2>
            </div>
            <p className="font-body-md text-on-surface-variant max-w-sm mt-6 md:mt-0 text-right hidden md:block">
              Our team of award-winning professionals are dedicated to pushing the boundaries of contemporary beauty.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* Team Member 1 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-6">
                <img alt="Creative Director" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=600&h=800&fit=crop"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-headline-md text-3xl text-on-surface mb-1">Aisha Khan</h3>
                  <p className="font-label-sm text-secondary uppercase tracking-widest text-xs">Creative Director & Founder</p>
                </div>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-6">
                <img alt="Master Esthetician" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" src="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=600&h=800&fit=crop"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-headline-md text-3xl text-on-surface mb-1">Riya Sharma</h3>
                  <p className="font-label-sm text-primary uppercase tracking-widest text-xs">Master Esthetician</p>
                </div>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-6">
                <img alt="Lead Bridal Artist" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=600&h=800&fit=crop"/>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="font-headline-md text-3xl text-on-surface mb-1">Priya Patel</h3>
                  <p className="font-label-sm text-primary uppercase tracking-widest text-xs">Lead Bridal Artist</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Milestones/Stats Banner */}
      <section className="py-16 bg-surface-container-highest border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img alt="Texture" className="w-full h-full object-cover" src={facialSpaImg}/>
        </div>
        <div className="max-w-container-max mx-auto px-gutter relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
            <div className="flex flex-col justify-center">
              <span className="font-display-lg text-4xl md:text-5xl text-secondary mb-2">10+</span>
              <span className="font-label-sm text-xs uppercase tracking-widest text-on-surface-variant">Years Exp.</span>
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-display-lg text-4xl md:text-5xl text-secondary mb-2">5k+</span>
              <span className="font-label-sm text-xs uppercase tracking-widest text-on-surface-variant">Happy Clients</span>
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-display-lg text-4xl md:text-5xl text-secondary mb-2">50+</span>
              <span className="font-label-sm text-xs uppercase tracking-widest text-on-surface-variant">Bridal Looks</span>
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-display-lg text-4xl md:text-5xl text-secondary mb-2">15</span>
              <span className="font-label-sm text-xs uppercase tracking-widest text-on-surface-variant">Stylists</span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Call To Action (Booking) */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop relative overflow-hidden">
        <div className="absolute inset-0">
          <img alt="Bridal Background" className="w-full h-full object-cover opacity-30" src={bridalMakeupImg}/>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/80"></div>
        </div>
        <div className="max-w-container-max mx-auto px-gutter relative z-10 flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2 space-y-8">
            <span className="font-label-sm text-secondary uppercase tracking-[0.2em]">Join the Matrix</span>
            <h2 className="font-display-lg text-headline-lg md:text-6xl text-on-surface leading-tight">Ready for your <br/><span className="text-primary italic">Transformation?</span></h2>
            <p className="font-body-md text-xl text-on-surface-variant max-w-lg leading-relaxed">
              Experience the pinnacle of luxury beauty. Book your appointment today and let our master stylists reveal your most radiant self.
            </p>
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-4">
                <img alt="Client" className="w-12 h-12 rounded-full border-2 border-background object-cover" src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop"/>
                <img alt="Client" className="w-12 h-12 rounded-full border-2 border-background object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"/>
                <div className="w-12 h-12 rounded-full border-2 border-background bg-surface-container-highest flex items-center justify-center font-label-sm text-xs text-on-surface">+5k</div>
              </div>
              <p className="font-label-sm text-sm text-on-surface-variant uppercase tracking-widest">Trusted by Elites</p>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="glass-panel p-8 md:p-12 rounded-2xl shadow-2xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 blur-[100px] rounded-full"></div>
              <h3 className="font-headline-md text-2xl mb-8 text-on-surface">Book Your Session</h3>
              <AppointmentForm variant="solid" submitButtonText="Request Appointment" />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
