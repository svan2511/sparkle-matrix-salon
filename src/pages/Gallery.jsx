import React, { useState } from 'react';
import salonInteriorImg from '../assets/salon_interior.png';
import bridalMakeupImg from '../assets/indian_bridal.png';
import facialSpaImg from '../assets/indian_facial.png';
import hairStylingImg from '../assets/indian_hair.png';
import hairBeforeImg from '../assets/indian_hair_before.png';
import hairAfterImg from '../assets/indian_hair_after.png';

const galleryItems = [
  { id: 1, category: 'Bridal', src: bridalMakeupImg, alt: 'Elegant bridal hairstyle with intricate braids and floral accents', title: 'Bridal Elegance', rowSpan: 'row-span-2' },
  { id: 2, category: 'Hair', src: hairStylingImg, alt: 'Modern chic bob haircut with subtle highlights', title: 'Modern Chic', rowSpan: '' },
  { id: 3, category: 'Interior', src: salonInteriorImg, alt: 'Luxurious salon interior with plush seating and soft lighting', title: 'The Lounge', rowSpan: 'row-span-2' },
  { id: 4, category: 'Skin', src: facialSpaImg, alt: 'Close-up of flawless makeup application with dramatic eyes', title: 'Flawless Artistry', rowSpan: '' },
  { id: 5, category: 'Hair', src: hairStylingImg, alt: 'Stylist working on client\'s hair in a premium setting', title: 'The Process', rowSpan: 'col-span-1 md:col-span-2' }
];

const filters = ['All', 'Hair', 'Bridal', 'Skin', 'Interior'];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  const openLightbox = (index) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'auto';
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  return (
    <>
      {/* Hero Section */}
      <section className="px-gutter max-w-container-max mx-auto mb-section-padding-desktop text-center pt-32">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-6">Our Masterpieces</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Explore a curated collection of our finest work, showcasing the pinnacle of beauty and style at Sparkle Matrix.
        </p>
      </section>

      {/* Category Filters */}
      <section className="px-gutter max-w-container-max mx-auto mb-16 flex flex-wrap justify-center gap-4">
        {filters.map(filter => (
          <button 
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 rounded-full border font-label-sm uppercase tracking-widest smooth-hover transition-colors ${
              activeFilter === filter 
                ? 'border-primary text-primary bg-primary/10' 
                : 'border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary hover:bg-primary/5'
            }`}
          >
            {filter}
          </button>
        ))}
      </section>

      {/* Masonry Gallery */}
      <section className="px-gutter max-w-container-max mx-auto mb-section-padding-desktop min-h-[400px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[300px]">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id} 
              className={`glass-card rounded-lg overflow-hidden relative group cursor-pointer ${item.rowSpan}`}
              onClick={() => openLightbox(index)}
            >
              <img alt={item.alt} className="w-full h-full object-cover smooth-hover group-hover:scale-105 opacity-80 group-hover:opacity-100 transition-transform duration-700" src={item.src}/>
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 smooth-hover flex items-end p-6 transition-opacity duration-300">
                <span className="font-headline-md text-headline-md text-secondary drop-shadow-md">{item.title}</span>
              </div>
            </div>
          ))}
        </div>
        {filteredItems.length === 0 && (
          <div className="text-center text-on-surface-variant py-12 font-body-lg">
            No masterpieces found for this category.
          </div>
        )}
      </section>

      {/* Lightbox Slider Modal */}
      {lightboxOpen && filteredItems.length > 0 && (
        <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex items-center justify-center transition-opacity" onClick={closeLightbox}>
          <button 
            className="absolute top-6 right-6 text-on-surface hover:text-primary transition-colors z-[110] p-2"
            onClick={closeLightbox}
          >
            <span className="material-symbols-outlined text-4xl">close</span>
          </button>
          
          <button 
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-on-surface hover:text-primary transition-colors z-[110] p-3 bg-surface-container/50 hover:bg-surface-container backdrop-blur-sm rounded-full flex items-center justify-center"
            onClick={prevImage}
          >
            <span className="material-symbols-outlined text-3xl">chevron_left</span>
          </button>

          <div className="relative max-w-6xl w-full max-h-[90vh] px-4 md:px-24 flex flex-col items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <img 
              src={filteredItems[currentIndex].src} 
              alt={filteredItems[currentIndex].alt}
              className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl animate-[pulse_0.2s_ease-out_1]"
            />
            <div className="absolute -bottom-16 left-0 right-0 text-center">
              <h3 className="text-secondary font-headline-md text-2xl">{filteredItems[currentIndex].title}</h3>
              <p className="text-on-surface-variant font-label-sm uppercase tracking-widest text-xs mt-2">
                {currentIndex + 1} / {filteredItems.length}
              </p>
            </div>
          </div>

          <button 
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-on-surface hover:text-primary transition-colors z-[110] p-3 bg-surface-container/50 hover:bg-surface-container backdrop-blur-sm rounded-full flex items-center justify-center"
            onClick={nextImage}
          >
            <span className="material-symbols-outlined text-3xl">chevron_right</span>
          </button>
        </div>
      )}

      {/* Before / After Section */}
      <section className="px-gutter max-w-container-max mx-auto mb-section-padding-mobile">
        <h2 className="font-headline-lg text-headline-lg text-on-background mb-12 text-center">Transformations</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Transformation 1 */}
          <div className="glass-card p-6 rounded-xl flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <div className="absolute top-2 left-2 bg-background/80 text-on-background px-2 py-1 text-xs uppercase tracking-widest rounded z-10 backdrop-blur-sm">Before</div>
              <img alt="Before transformation hair" className="w-full h-48 object-cover rounded opacity-90" src={hairBeforeImg}/>
            </div>
            <div className="flex-1 relative">
              <div className="absolute top-2 left-2 bg-primary/90 text-on-primary px-2 py-1 text-xs uppercase tracking-widest rounded z-10 backdrop-blur-sm">After</div>
              <img alt="After transformation hair" className="w-full h-48 object-cover rounded shadow-[0_20px_50px_rgba(0,0,0,0.5)]" src={hairAfterImg}/>
            </div>
          </div>
          {/* Transformation 2 */}
          <div className="glass-card p-6 rounded-xl flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <div className="absolute top-2 left-2 bg-background/80 text-on-background px-2 py-1 text-xs uppercase tracking-widest rounded z-10 backdrop-blur-sm">Before</div>
              <img alt="Before transformation makeup" className="w-full h-48 object-cover rounded opacity-90" src={facialSpaImg}/>
            </div>
            <div className="flex-1 relative">
              <div className="absolute top-2 left-2 bg-primary/90 text-on-primary px-2 py-1 text-xs uppercase tracking-widest rounded z-10 backdrop-blur-sm">After</div>
              <img alt="After transformation makeup" className="w-full h-48 object-cover rounded shadow-[0_20px_50px_rgba(0,0,0,0.5)]" src={bridalMakeupImg}/>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Gallery;
