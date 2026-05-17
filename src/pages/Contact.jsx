import React from 'react';
import AppointmentForm from '../components/AppointmentForm';
import { PHONE_DISPLAY } from '../constants/contact';

const Contact = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative px-gutter max-w-container-max mx-auto mb-section-padding-desktop mt-12 text-center pt-32">
        <div className="absolute inset-0 glow-halo -z-10 w-[800px] h-[800px] left-1/2 -translate-x-1/2 -top-1/4"></div>
        <h1 className="font-display-lg text-display-lg text-secondary mb-6 tracking-tight">Connect With Us</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Step into a world of luminous elegance. We invite you to reach out for appointments, inquiries, or to simply discover more about our exclusive services.
        </p>
      </section>

      {/* Main Content Layout */}
      <section className="px-gutter max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Contact Info & Map */}
        <div className="lg:col-span-5 space-y-12">
          {/* Contact Cards Container */}
          <div className="space-y-6">
            <div className="glass-panel p-8 rounded-lg flex items-start space-x-6 hover:-translate-y-1 transition-transform duration-400">
              <span className="material-symbols-outlined text-primary text-3xl">call</span>
              <div>
                <h3 className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2">Call Us</h3>
                <p className="font-body-md text-body-md text-on-background">{PHONE_DISPLAY}</p>
              </div>
            </div>
            <div className="glass-panel p-8 rounded-lg flex items-start space-x-6 hover:-translate-y-1 transition-transform duration-400">
              <span className="material-symbols-outlined text-primary text-3xl">mail</span>
              <div>
                <h3 className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2">Email</h3>
                <p className="font-body-md text-body-md text-on-background">hello@sparklematrix.com</p>
              </div>
            </div>
            <div className="glass-panel p-8 rounded-lg flex items-start space-x-6 hover:-translate-y-1 transition-transform duration-400">
              <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
              <div>
                <h3 className="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-2">Visit Us</h3>
                <p className="font-body-md text-body-md text-on-background leading-relaxed">
                    DSO Compound Court Road<br/>
                    Haqikatnagar, Dara Shivpuri<br/>
                    Saharanpur, Uttar Pradesh 247001
                </p>
              </div>
            </div>
          </div>
          
          {/* Map */}
          <div className="glass-panel p-2 rounded-lg overflow-hidden h-[300px] md:h-[400px] relative group">
            <iframe 
              src="https://maps.google.com/maps?q=Sparkle%20Matrix%20Salon,%20DSO%20Compound%20Court%20Road%20Haqikatnagar,%20Dara%20Shivpuri,%20Saharanpur,%20Uttar%20Pradesh%20247001&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              className="w-full h-full object-cover rounded-lg" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Sparkle Matrix Salon Location"
            ></iframe>
          </div>
        </div>

        {/* Right Column: Form & Hours */}
        <div className="lg:col-span-7 space-y-12">
          {/* Contact Form */}
          <div className="glass-panel p-6 sm:p-10 lg:p-14 rounded-lg relative overflow-visible">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full"></div>
            <h2 className="font-headline-lg text-headline-lg text-secondary mb-8">Send an Inquiry</h2>
            <AppointmentForm variant="underline" submitButtonText="Send Message" />
          </div>
          
          {/* Working Hours */}
          <div className="glass-panel p-10 rounded-lg">
            <h3 className="font-headline-md text-headline-md text-secondary mb-6 border-b border-surface-container-highest pb-4">Working Hours</h3>
            <ul className="space-y-4">
              <li className="flex justify-between items-center font-body-md text-body-md">
                <span className="text-on-surface-variant">Monday - Friday</span>
                <span className="text-on-background">10:00 AM - 8:00 PM</span>
              </li>
              <li className="flex justify-between items-center font-body-md text-body-md">
                <span className="text-on-surface-variant">Saturday</span>
                <span className="text-on-background">9:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between items-center font-body-md text-body-md text-primary">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
