import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { services } from '../data/services';
import salonInteriorImg from '../assets/salon_interior.png';
import bridalMakeupImg from '../assets/indian_bridal.png';
import facialSpaImg from '../assets/indian_facial.png';
import hairStylingImg from '../assets/indian_hair.png';
import hairBeforeImg from '../assets/indian_hair_before.png';
import hairAfterImg from '../assets/indian_hair_after.png';
import AppointmentForm from '../components/AppointmentForm';
import { WHATSAPP_NUMBER, PHONE_DISPLAY, PHONE_TEL } from '../constants/contact';

const testimonials = [
  {
    text: "Absolutely stunning experience! The bridal makeup was flawless and lasted perfectly through all the ceremonies. The team is so professional and the environment is pure luxury.",
    name: "Sneha Sharma",
    role: "Bridal Client",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJjNoTS3pbSMpkmOL_XaUI1295SSCNcduYpuq4fFcOPoXiEr2SWLX-89EAxn6xhtKy_rWKJzVbdI5V2cvCpVMDKGHwMfo90Dyxm6-uVWdEtfXDtT2x9rDKfrGFfpCOTBmmus1ditK0N_JGLnwH-tgy3dCovzH8Q7xgqKuFbDs5CsHHoTZBypvFY4GIo7YeKq82JODjpJZqbocc1YflN4oI8O3yHH1NoJ4oQ4EIvl9kFRZGs2GC7a_vYp8nmiimXUYndXgOxB4IV_w"
  },
  {
    text: "The best balayage I've ever had! The stylists really understand color theory and gave me exactly what I wanted. My hair feels incredibly healthy despite the lightening.",
    name: "Priya Patel",
    role: "Regular Client",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop"
  },
  {
    text: "Their keratin treatment completely transformed my frizzy hair. The entire process was so relaxing, and the results lasted for months. Highly recommend their services!",
    name: "Anjali Desai",
    role: "Hair Care Client",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
  }
];

const Home = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* 2. Cinematic Hero */}
      <header className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background z-10"></div>
          <img alt="Luxurious high-end salon interior" className="w-full h-full object-cover object-center transform scale-105 motion-safe:animate-[pulse_20s_ease-in-out_infinite_alternate]" src={salonInteriorImg}/>
        </div>
        <div className="relative z-20 text-center px-gutter max-w-4xl mx-auto flex flex-col items-center mt-12 md:mt-0">
          <span className="font-label-sm text-secondary uppercase tracking-[0.3em] mb-6 block">The Epitome of Luxury</span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mb-8 leading-tight">
            Refine Your Radiance at <span className="text-primary italic">Sparkle Matrix</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">
            Step into a world of cinematic beauty. Experience bespoke hair and skin artistry in an ultra-exclusive, serene environment designed for the modern elite.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full sm:w-auto">
            <Link to="/contact" className="btn-primary px-8 py-4 font-label-sm rounded-DEFAULT uppercase tracking-widest w-full sm:w-auto text-center">
              Book Appointment
            </Link>
            <Link to="/services" className="btn-secondary px-8 py-4 font-label-sm rounded-DEFAULT uppercase tracking-widest w-full sm:w-auto text-center">
              Explore Services
            </Link>
          </div>
        </div>

        {/* Floating Stats Glass Card */}
        <div className="absolute bottom-12 right-12 z-20 hidden lg:block">
          <div className="glass-panel p-6 rounded-lg flex items-center space-x-6">
            <div className="flex -space-x-4">
              <img alt="Client 1" className="w-12 h-12 rounded-full border-2 border-background object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhUE88_j-qIa3DxcAADJcnA6aYLT6rJtNt_MRagKDQJKjFLTYBNpdExjRS7g7UTwz7LcLm7alASqfj4IFXa1ahiUYkbSZkMWaycZtcr-JPcWrp_4VLlGNp-yhEOMjMV99aVfy83IPopmN85QsBbK3OT8q5YGbc7vUu6_5ft6h4dfSk8rtY28IKN8Fpi1po6OABfXRzmRGTx0PcYCCoeSdAcvnfl-b2LgBGJDbq9LlbhnogtzRhIcQ8XF2O5cYy5CJj81jRZ5bMwRE"/>
              <img alt="Client 2" className="w-12 h-12 rounded-full border-2 border-background object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAW_aUW709koVSSYdZDcYIiUoiWwNMQOwCRW0XhM2c5ojoPwLLtuJpUXESS_U9_y7cCka7C8Q7DDX5C3aqFEajItn3oCr7C3tmd-Qz-19aQtm3GE7ZCeMdsOf8fTSS-jkKV94kokka1JSVfhhYF5LGnZIXv6ijzkSJ4ww-QLnBkXOf9mCLvjGYqmMsFwbRsYxBoZg986ttIejtjVzSVZVAhmdyfC6OSvYoy9QyJiSfNW1eY0zu59vB4Qh4uEq4Th2qD6SuvrNRDWwY"/>
              <img alt="Client 3" className="w-12 h-12 rounded-full border-2 border-background object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1CCiExSXWRLEW3L0I7ghh_rz4BwAw9iPjXU_Zr-LJJXxS9GIx-R3yN7ZrTVJlp8eoebI6YaU_m1vF1boYWQg3Fr8Wcu1f3El6GyCMufuogjCaAkrw8DNOXm5Q8TykfHKV4aRBHZN-DhQ_bY4JUStXA825EvUGT11Hbsjh1CMAXQ0FiT5ls7Fcw6VwDXK3HFHaRv7fhPltEI_LrdRzZwm_EkOLwObc22PZQlZoniroK-3NooieAXly1MQYLbjivYZ7i0OUwMXlvC8"/>
            </div>
            <div>
              <p className="font-headline-md text-headline-md text-primary">5k+</p>
              <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">Elite Clients</p>
            </div>
          </div>
        </div>
      </header>

      {/* 3. Trusted By Customers */}
      <section className="py-16 bg-surface-container border-y border-white/5 relative z-10">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col items-center">
            <span className="font-display-lg text-display-lg-mobile text-primary mb-2">99%</span>
            <span className="font-label-sm uppercase tracking-widest text-on-surface-variant">Satisfaction</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display-lg text-display-lg-mobile text-primary mb-2">10+</span>
            <span className="font-label-sm uppercase tracking-widest text-on-surface-variant">Years Experience</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display-lg text-display-lg-mobile text-primary mb-2">5k+</span>
            <span className="font-label-sm uppercase tracking-widest text-on-surface-variant">Happy Clients</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display-lg text-display-lg-mobile text-primary mb-2">15+</span>
            <span className="font-label-sm uppercase tracking-widest text-on-surface-variant">Beauty Experts</span>
          </div>
        </div>
      </section>

      {/* 4. About Salon Preview */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface relative">
        <div className="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-1/2 space-y-6">
            <h2 className="font-display-lg text-headline-lg text-on-surface">The Essence of <span className="text-secondary italic">Elegance</span></h2>
            <div className="w-20 h-1 bg-primary rounded-full"></div>
            <p className="font-body-md text-on-surface-variant leading-relaxed">
                Welcome to Sparkle Matrix, where beauty meets mastery. Nestled in the heart of Saharanpur, our salon is a sanctuary of style and sophistication. We believe in enhancing your natural grace through bespoke treatments, utilizing only the most premium products and cutting-edge techniques.
            </p>
            <Link to="/about" className="btn-secondary px-8 py-4 font-label-sm uppercase tracking-widest rounded-DEFAULT inline-block mt-4 text-center">
                Discover Our Story
            </Link>
          </div>
          <div className="w-full md:w-1/2 relative">
            <div className="glass-panel p-4 rounded-xl relative z-10 transform translate-x-4 translate-y-4">
              <img alt="Luxury Salon Interior" className="w-full h-auto rounded-lg object-cover shadow-2xl" src={salonInteriorImg}/>
            </div>
            <div className="absolute inset-0 border-2 border-primary/30 rounded-xl transform -translate-x-4 -translate-y-4 z-0"></div>
          </div>
        </div>
      </section>

      {/* 5. Featured Services */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-low relative">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-16">
            <h2 className="font-display-lg text-headline-lg text-on-surface mb-4">Our Signature <span className="text-secondary italic">Services</span></h2>
            <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">Indulge in a curated selection of premium beauty treatments designed to rejuvenate and transform.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 8).map((service, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-xl card-hover flex flex-col items-center text-center group">
                <span className="material-symbols-outlined text-4xl text-primary mb-4 group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 0" }}>{service.icon}</span>
                <h3 className="font-headline-md text-on-surface mb-2">{service.title}</h3>
                <p className="font-body-md text-sm text-on-surface-variant mb-4 flex-grow">{service.shortDescription}</p>
                <Link to={`/services/${service.id}`} className="text-primary font-label-sm uppercase tracking-wider mt-auto group-hover:underline">Explore</Link>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/services" className="btn-primary px-8 py-4 font-label-sm uppercase tracking-widest rounded-DEFAULT inline-block">View All Services</Link>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface relative overflow-hidden">
        <div className="max-w-container-max mx-auto px-gutter relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-display-lg text-headline-lg text-on-surface mb-4">Why Choose <span className="text-secondary italic">Sparkle Matrix</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'verified', title: 'Certified Experts', desc: 'Highly trained professionals dedicated to their craft.' },
              { icon: 'diamond', title: 'Premium Products', desc: 'We use only top-tier international beauty brands.' },
              { icon: 'clean_hands', title: 'Strict Hygiene', desc: 'Impeccable cleanliness standards for your safety.' },
              { icon: 'person_search', title: 'Personalized Styling', desc: 'Custom looks tailored to your individual features.' },
              { icon: 'chair', title: 'Modern Equipment', desc: 'State-of-the-art tools for precision and comfort.' },
              { icon: 'local_cafe', title: 'Luxury Experience', desc: 'Relax in a plush, welcoming environment.' }
            ].map((feature, idx) => (
               <div key={idx} className="flex items-start gap-4">
                 <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                   <span className="material-symbols-outlined text-primary">{feature.icon}</span>
                 </div>
                 <div>
                   <h3 className="font-headline-md text-lg text-on-surface mb-2">{feature.title}</h3>
                   <p className="font-body-md text-on-surface-variant text-sm">{feature.desc}</p>
                 </div>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Before & After Transformation */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-low border-t border-white/5">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h2 className="font-display-lg text-headline-lg text-on-surface mb-12">Stunning <span className="text-secondary italic">Transformations</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-2 rounded-xl">
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden flex">
                <div className="w-1/2 h-full bg-cover bg-center border-r border-white/10" style={{ backgroundImage: `url(${hairBeforeImg})` }}>
                  <div className="w-full h-full bg-black/20 flex items-end p-4">
                    <span className="text-white font-label-sm tracking-widest drop-shadow-md">BEFORE</span>
                  </div>
                </div>
                <div className="w-1/2 h-full bg-cover bg-center" style={{ backgroundImage: `url(${hairAfterImg})` }}>
                  <div className="w-full h-full bg-black/20 flex items-end p-4">
                    <span className="text-white font-label-sm tracking-widest drop-shadow-md">AFTER</span>
                  </div>
                </div>
              </div>
              <h3 className="font-headline-md text-lg mt-4 mb-2 text-primary">Balayage & Styling</h3>
            </div>
            
            <div className="glass-panel p-2 rounded-xl">
              <div className="relative h-64 md:h-80 rounded-lg overflow-hidden flex">
                <div className="w-1/2 h-full bg-cover bg-center border-r border-white/10" style={{ backgroundImage: `url(${facialSpaImg})` }}>
                  <div className="w-full h-full bg-black/20 flex items-end p-4">
                    <span className="text-white font-label-sm tracking-widest drop-shadow-md">BEFORE</span>
                  </div>
                </div>
                <div className="w-1/2 h-full bg-cover bg-center" style={{ backgroundImage: `url(${bridalMakeupImg})` }}>
                  <div className="w-full h-full bg-black/20 flex items-end p-4">
                    <span className="text-white font-label-sm tracking-widest drop-shadow-md">AFTER</span>
                  </div>
                </div>
              </div>
              <h3 className="font-headline-md text-lg mt-4 mb-2 text-primary">Bridal Glamour</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Bridal Makeup Highlight */}
      <section className="relative py-section-padding-mobile md:py-section-padding-desktop overflow-hidden">
        <div className="absolute inset-0">
          <img alt="Bridal Background" className="w-full h-full object-cover opacity-60" src={bridalMakeupImg}/>
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent"></div>
        </div>
        <div className="max-w-container-max mx-auto px-gutter relative z-10 flex flex-col md:flex-row items-center">
          <div className="w-full md:w-1/2 space-y-6">
            <span className="font-label-sm text-primary uppercase tracking-widest">Exclusive</span>
            <h2 className="font-display-lg text-headline-lg md:text-display-lg-mobile text-on-surface">Flawless <span className="text-secondary italic">Bridal</span> Artistry</h2>
            <p className="font-body-md text-on-surface-variant max-w-lg">Your special day demands absolute perfection. Our bespoke bridal packages ensure you radiate confidence and timeless elegance from every angle.</p>
            <ul className="space-y-3 font-body-md text-on-surface-variant">
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Pre-wedding Consultations & Trials</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> HD & Airbrush Makeup Options</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-sm">check_circle</span> Complete Trousseau Styling</li>
            </ul>
            <Link to="/services" className="btn-primary px-8 py-4 font-label-sm uppercase tracking-widest rounded-DEFAULT mt-6 inline-block">Explore Bridal Packages</Link>
          </div>
        </div>
      </section>

      {/* 9. Special Offers / Membership */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface border-y border-white/5">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h2 className="font-display-lg text-headline-lg text-on-surface mb-12">Exclusive <span className="text-secondary italic">Privileges</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="glass-panel p-8 rounded-xl border border-primary/20 hover:border-primary/50 card-hover flex flex-col">
              <h3 className="font-headline-md text-xl mb-2 text-on-surface">Radiance Plan</h3>
              <div className="font-display-lg text-3xl text-secondary mb-4">₹2,999<span className="text-sm font-body-md text-on-surface-variant">/mo</span></div>
              <ul className="space-y-3 text-sm text-on-surface-variant mb-8 text-left flex-grow">
                <li>✓ 2 Signature Haircuts</li>
                <li>✓ 1 Deep Conditioning Spa</li>
                <li>✓ 10% off Retail Products</li>
              </ul>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Sparkle%20Matrix%2C%20I%20am%20interested%20in%20joining%20the%20Radiance%20Plan%20membership.`} target="_blank" rel="noopener noreferrer" className="w-full btn-secondary py-3 font-label-sm uppercase tracking-widest rounded-DEFAULT mt-auto text-center block">Join Now</a>
            </div>
            <div className="glass-panel p-8 rounded-xl border border-secondary hover:border-secondary/80 card-hover transform scale-105 shadow-2xl relative bg-surface-container-high flex flex-col z-10">
              <div className="absolute top-0 right-0 bg-secondary text-on-secondary px-3 py-1 font-label-sm text-[10px] rounded-bl-lg rounded-tr-xl tracking-widest">POPULAR</div>
              <h3 className="font-headline-md text-xl mb-2 text-on-surface">Luminous Elite</h3>
              <div className="font-display-lg text-3xl text-secondary mb-4">₹5,499<span className="text-sm font-body-md text-on-surface-variant">/mo</span></div>
              <ul className="space-y-3 text-sm text-on-surface-variant mb-8 text-left flex-grow">
                <li>✓ Unlimited Standard Haircuts</li>
                <li>✓ 2 Luxury Facials</li>
                <li>✓ Free Manicure/Pedicure</li>
                <li>✓ Priority Booking</li>
              </ul>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Sparkle%20Matrix%2C%20I%20am%20interested%20in%20joining%20the%20Luminous%20Elite%20membership.`} target="_blank" rel="noopener noreferrer" className="w-full btn-primary py-3 font-label-sm uppercase tracking-widest rounded-DEFAULT mt-auto text-center block">Join Now</a>
            </div>
            <div className="glass-panel p-8 rounded-xl border border-primary/20 hover:border-primary/50 card-hover flex flex-col">
              <h3 className="font-headline-md text-xl mb-2 text-on-surface">Bridal Bliss</h3>
              <div className="font-display-lg text-3xl text-secondary mb-4">Custom</div>
              <ul className="space-y-3 text-sm text-on-surface-variant mb-8 text-left flex-grow">
                <li>✓ Tailored Bridal Regimen</li>
                <li>✓ Pre-wedding Trials</li>
                <li>✓ On-location Services</li>
              </ul>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20Sparkle%20Matrix%2C%20I%20am%20interested%20in%20the%20Bridal%20Bliss%20custom%20package.`} target="_blank" rel="noopener noreferrer" className="w-full btn-secondary py-3 font-label-sm uppercase tracking-widest rounded-DEFAULT mt-auto text-center block">Inquire</a>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Customer Testimonials */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-lowest overflow-hidden border-y border-white/5">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <h2 className="font-display-lg text-headline-lg text-on-surface mb-16">Words of <span className="text-secondary italic">Adoration</span></h2>
          <div className="relative max-w-4xl mx-auto min-h-[250px]">
            <span className="absolute -top-12 -left-8 text-8xl text-secondary/20 font-serif z-0">"</span>
            
            <div className="relative z-10 transition-opacity duration-500">
              <div className="glass-panel p-12 rounded-2xl">
                <p className="font-body-md text-xl text-on-surface-variant italic mb-8 leading-relaxed">"{testimonials[currentTestimonial].text}"</p>
                <div className="flex items-center justify-center gap-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-secondary">
                    <img alt="Client Profile" className="w-full h-full object-cover" src={testimonials[currentTestimonial].image}/>
                  </div>
                  <div className="text-left">
                    <h4 className="font-headline-md text-lg text-on-surface">{testimonials[currentTestimonial].name}</h4>
                    <span className="text-sm font-label-sm uppercase tracking-wider text-secondary">{testimonials[currentTestimonial].role}</span>
                  </div>
                </div>
              </div>
            </div>

            <span className="absolute -bottom-16 -right-8 text-8xl text-secondary/20 font-serif rotate-180 z-0">"</span>
            
            <div className="flex justify-center gap-2 mt-8 relative z-20">
              {testimonials.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setCurrentTestimonial(idx)}
                  className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${idx === currentTestimonial ? 'bg-secondary' : 'bg-surface-container-high hover:bg-secondary/50'}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Beauty Tips & Trends */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-16">
            <span className="font-label-sm text-primary uppercase tracking-widest mb-2 block">The Luminous Journal</span>
            <h2 className="font-display-lg text-headline-lg text-on-surface">Latest <span className="text-secondary italic">Trends</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="relative h-96 rounded-xl overflow-hidden mb-6">
                <img alt="Blog Post 1" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKMmQ50jOR8WSSJMQZ9BLT5zKQNJAm9-wBFjO6q6H5sibcjuWa9CKyvrgSv5o7bBO9TZfVjUFwgoduJbzGa_F3qjUqUn1kZsuXG9hAABSAJyCQM4oLrPXg_818V1VWwE_FtXYvrAuZx1qykFJQbntJA2_1J3MPmAZA-O96IJP4E1d1J3ualiqWcEqsaecxOr8tM8ZsIAbWPs0ChgATV6jTZaqSDT8Hai_GJD4HFW5fo9d6AHpLVuZ1dzpkTnyM7B_0VvXnFQOK_pQ"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-xs font-label-sm text-secondary mb-3 block uppercase tracking-widest">Hair Care</span>
                  <h3 className="font-headline-md text-2xl text-white mb-2 leading-tight">5 Secrets to Maintaining Vibrant Hair Color</h3>
                </div>
              </div>
              <a className="text-primary font-label-sm uppercase text-xs tracking-widest flex items-center gap-2 group-hover:text-secondary transition-colors" href="#">Read Article <span className="material-symbols-outlined text-sm">arrow_forward</span></a>
            </div>
            
            <div className="group cursor-pointer">
              <div className="relative h-96 rounded-xl overflow-hidden mb-6">
                <img alt="Blog Post 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc46lQNHcZNUTBICBYT5cFuCUQy9xRTAH1qpLrq_Tmtyzhe0bUS9t-S2UCmXaC1XbNMUQZRWzPyQqXL2TvV7c69ySR81chQY77ELjpSk_31NLp1j9ygAI1XpU7XZa6UgsoyEfvROYuQYKScBdwjOlRNhU65NO1VVgWZzuokPzLvAalA_H1fuhLaBrF3Bj3w4sZR26wA9OAp2yVUFjMEDYGX4cfyXMD9kn9V-XrmInAAkugkdUh6fdfLbYEAg7gnjhz1pnXUfrADV8"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-xs font-label-sm text-secondary mb-3 block uppercase tracking-widest">Skin Care</span>
                  <h3 className="font-headline-md text-2xl text-white mb-2 leading-tight">The Ultimate Pre-Wedding Skincare Routine</h3>
                </div>
              </div>
              <a className="text-primary font-label-sm uppercase text-xs tracking-widest flex items-center gap-2 group-hover:text-secondary transition-colors" href="#">Read Article <span className="material-symbols-outlined text-sm">arrow_forward</span></a>
            </div>
            
            <div className="group cursor-pointer">
              <div className="relative h-96 rounded-xl overflow-hidden mb-6">
                <img alt="Blog Post 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6nTvTorRxwoxygNTkymvkxIgfBgn5oy5jjqRZ3uVAZKWcbbsFXICvGa3SLO8OnCpiubHkkAokl9RaSciSm_wkn2epixY_D086EGRx_3hB9T5GfIV9LtwwXwTJpoo9VNracna-u-RlGT06w0ym-kIDZxq-xYvsacujrv3lmp0EB9t8tlQDvEEv8Yag4fhrKshV2PIDP1FQUxCg-Bf3fzwR78kLnkyLz8mF29C4WgXmr0IG2PY0AlxDCOdQ89yf8p_9aNT3ZXKHOOo"/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-xs font-label-sm text-secondary mb-3 block uppercase tracking-widest">Trends</span>
                  <h3 className="font-headline-md text-2xl text-white mb-2 leading-tight">Top Bridal Makeup Trends for 2024</h3>
                </div>
              </div>
              <a className="text-primary font-label-sm uppercase text-xs tracking-widest flex items-center gap-2 group-hover:text-secondary transition-colors" href="#">Read Article <span className="material-symbols-outlined text-sm">arrow_forward</span></a>
            </div>
          </div>
          <div className="mt-12 text-center">
            <button className="btn-secondary px-8 py-3 font-label-sm uppercase tracking-widest rounded-DEFAULT text-on-surface transition-all">View All Articles</button>
          </div>
        </div>
      </section>

      {/* 12 & 13. Salon Ambience & Social Feed Showcase */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface-container-low border-t border-white/5">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-16">
            <h2 className="font-display-lg text-headline-lg text-on-surface mb-4">The <span className="text-secondary italic">Matrix</span> Experience</h2>
            <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">Step into a world of refined luxury.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
            <div className="col-span-2 row-span-2 rounded-xl overflow-hidden group relative">
              <img alt="Ambience" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90" src={salonInteriorImg}/>
              <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-4xl drop-shadow-lg">zoom_in</span>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden group relative">
              <img alt="Gallery 2" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90" src={facialSpaImg}/>
              <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="rounded-xl overflow-hidden group relative">
              <img alt="Gallery 3" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90" src={hairStylingImg}/>
              <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="col-span-2 rounded-xl overflow-hidden group relative">
              <img alt="Gallery 4" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90" src={bridalMakeupImg}/>
              <div className="absolute inset-0 bg-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <a className="inline-flex items-center justify-center gap-2 btn-secondary px-8 py-3 font-label-sm uppercase tracking-widest rounded-DEFAULT text-secondary transition-all" href="#">
              <span className="material-symbols-outlined text-sm">photo_camera</span> Follow @SparkleMatrix
            </a>
          </div>
        </div>
      </section>

      {/* 14. Appointment Booking CTA */}
      <section className="py-section-padding-mobile md:py-section-padding-desktop bg-surface relative overflow-hidden border-y border-white/5">
        <div className="absolute inset-0 opacity-20">
          <img alt="Abstract Background" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTkaXFA3JTHu-8OZHSiwFjSTj1Si0egzUUq8NkFITrhEPQFFQcr_WVJNO5Iu0glNtx4SwL1bHJUPNXrHLTOs3ZpH--Bp2JZ2CfyzZDP6YQ_ryMW8cTqYAGwvTRi0vnkE0CaG6iHm19ACqlzoSJoTPdGiNDzebsFQI53LbMbbPB-CBnS_LjORYEchcw7KfTt5bAeossy9jJK2TWxFp2xfXtHdPKTL8mmSLZ3_YQSSKCyHwpqtrnfcZptsJ85QDl6NyCEoQcED2am88"/>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50"></div>
        <div className="max-w-container-max mx-auto px-gutter relative z-10 flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2">
            <h2 className="font-display-lg text-headline-lg mb-6 text-on-surface">Ready for your <span className="text-secondary italic">Transformation?</span></h2>
            <p className="font-body-md text-on-surface-variant mb-8 max-w-lg">Book your appointment today and step into a world of luxury and elegance.</p>
            <div className="flex flex-col sm:flex-row gap-6 mb-8">
              <a className="flex items-center justify-center gap-3 font-headline-md text-lg text-primary hover:text-secondary transition-colors" href={PHONE_TEL}>
                <span className="material-symbols-outlined p-3 rounded-full bg-primary/10">call</span> {PHONE_DISPLAY}
              </a>
              <a className="flex items-center justify-center gap-3 font-headline-md text-lg text-primary hover:text-secondary transition-colors" href={`https://wa.me/${WHATSAPP_NUMBER}`}>
                <span className="material-symbols-outlined p-3 rounded-full bg-primary/10">chat</span> WhatsApp Us
              </a>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <div className="glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl">
              <h3 className="font-headline-md text-xl mb-6 text-on-surface text-center">Request an Appointment</h3>
              <AppointmentForm variant="solid" submitButtonText="Submit Request" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
