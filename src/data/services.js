import hairStylingImg from '../assets/indian_hair.png';
import hairSpaImg from '../assets/indian_hair.png';
import bridalMakeupImg from '../assets/indian_bridal.png';
import facialCleanupImg from '../assets/indian_facial.png';
import hairColoringImg from '../assets/indian_hair.png';
import keratinTreatmentImg from '../assets/indian_hair.png';
import waxingThreadingImg from '../assets/indian_facial.png';
import maniPediImg from '../assets/indian_facial.png';

export const services = [
  {
    id: 'hair-styling',
    title: 'Hair Styling',
    icon: 'content_cut',
    shortDescription: 'Precision cuts and bespoke styling tailored to your unique persona.',
    detailedDescription: 'Our master stylists employ cutting-edge techniques to create bespoke hairstyles that perfectly complement your bone structure and personal style. Whether you are looking for a classic cut or a modern edge, our hair styling service ensures you leave looking and feeling your absolute best.',
    price: 'from ₹1,500',
    duration: '60 mins',
    image: hairStylingImg,
  },
  {
    id: 'hair-spa',
    title: 'Hair Spa',
    icon: 'spa',
    shortDescription: 'Deep nourishing treatments to restore vitality and shine to your locks.',
    detailedDescription: 'Indulge in a deeply restorative hair spa that penetrates the hair shaft to repair damage, hydrate, and restore brilliant shine. Using premium international products, our hair spa includes a relaxing scalp massage that promotes circulation and stress relief.',
    price: 'from ₹2,000',
    duration: '90 mins',
    image: hairSpaImg,
  },
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    icon: 'brush',
    shortDescription: 'Flawless, long-lasting makeup artistry for your most special day.',
    detailedDescription: 'Experience the pinnacle of bridal glamour. Our tailored bridal makeup packages ensure you radiate confidence with HD and airbrush options, pre-wedding consultations, and complete trousseau styling designed specifically for the Indian bride.',
    price: 'Custom',
    duration: 'Varies',
    image: bridalMakeupImg,
  },
  {
    id: 'facial-cleanup',
    title: 'Facial & Cleanup',
    icon: 'face_retouching_natural',
    shortDescription: 'Rejuvenating skincare routines for a glowing, youthful complexion.',
    detailedDescription: 'Restore your natural glow with our customized facial therapies. Incorporating advanced techniques, premium botanicals, and deep-cleansing rituals, this service purifies, hydrates, and breathes new life into your skin.',
    price: 'from ₹1,800',
    duration: '60 mins',
    image: facialCleanupImg,
  },
  {
    id: 'hair-coloring',
    title: 'Hair Coloring',
    icon: 'palette',
    shortDescription: 'Vibrant, long-lasting colors to match your personality.',
    detailedDescription: 'From subtle balayage to bold, vibrant transformations, our color experts use ammonia-free, high-end colors to achieve your desired look while maintaining the health and integrity of your hair.',
    price: 'from ₹3,500',
    duration: '120 mins',
    image: hairColoringImg,
  },
  {
    id: 'keratin-treatment',
    title: 'Keratin Treatment',
    icon: 'water_drop',
    shortDescription: 'Smooth, frizz-free hair with our premium keratin therapy.',
    detailedDescription: 'Transform frizzy, unruly hair into smooth, silky perfection. Our premium keratin treatment infuses your hair with essential proteins, locking out humidity and dramatically reducing styling time for up to three months.',
    price: 'from ₹5,000',
    duration: '150 mins',
    image: keratinTreatmentImg,
  },
  {
    id: 'waxing-threading',
    title: 'Waxing & Threading',
    icon: 'cut',
    shortDescription: 'Gentle and precise hair removal services.',
    detailedDescription: 'Experience smooth, flawless skin with our gentle waxing and precise threading services. We adhere to the highest hygiene standards, using soothing, skin-friendly products to minimize discomfort and redness.',
    price: 'from ₹500',
    duration: '30 mins',
    image: waxingThreadingImg,
  },
  {
    id: 'manicure-pedicure',
    title: 'Manicure & Pedicure',
    icon: 'pan_tool',
    shortDescription: 'Luxurious nail care treatments for hands and feet.',
    detailedDescription: 'Treat your hands and feet to the ultimate pampering. Our luxurious manicure and pedicure services include exfoliation, cuticle care, a relaxing massage, and your choice of premium polish.',
    price: 'from ₹1,200',
    duration: '60 mins',
    image: maniPediImg,
  }
];
