import React, { useState } from 'react';
import { WHATSAPP_NUMBER } from '../constants/contact';

const floatingLabelClass = (value) =>
  `absolute left-0 font-label-sm uppercase tracking-widest transition-all duration-400 pointer-events-none ${
    value ? 'top-0 text-[10px] text-primary' : 'top-6 text-label-sm text-on-surface-variant'
  } peer-focus:top-0 peer-focus:text-primary peer-focus:text-[10px]`;

const AppointmentForm = ({ variant = 'solid', submitButtonText = 'Submit Request' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let messageBody = `Hi Sparkle Matrix,\n\nI would like to request an appointment.\n\n`;
    messageBody += `*Name:* ${formData.name}\n`;
    if (formData.email) messageBody += `*Email:* ${formData.email}\n`;
    messageBody += `*Phone:* ${formData.phone}\n`;
    if (formData.service) messageBody += `*Service:* ${formData.service}\n`;
    if (formData.message) messageBody += `*Message:* ${formData.message}\n`;

    const encodedMessage = encodeURIComponent(messageBody);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  if (variant === 'underline') {
    const inputClass =
      'peer w-full min-w-0 bg-transparent border-0 border-b border-surface-container-highest text-on-background text-base focus:ring-0 focus:border-primary transition-colors duration-400 pt-8 pb-3 px-0';

    return (
      <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="relative min-h-[4.25rem]">
            <input required name="name" value={formData.name} onChange={handleChange} className={inputClass} id="contact-name" placeholder=" " type="text"/>
            <label className={floatingLabelClass(formData.name)} htmlFor="contact-name">Your Name</label>
          </div>
          <div className="relative min-h-[4.25rem]">
            <input name="email" value={formData.email} onChange={handleChange} className={inputClass} id="contact-email" placeholder=" " type="email"/>
            <label className={floatingLabelClass(formData.email)} htmlFor="contact-email">Email Address</label>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="relative min-h-[4.25rem]">
            <input required name="phone" value={formData.phone} onChange={handleChange} className={inputClass} id="contact-phone" placeholder=" " type="tel"/>
            <label className={floatingLabelClass(formData.phone)} htmlFor="contact-phone">Phone Number</label>
          </div>
          <div className="relative min-h-[4.25rem] flex flex-col justify-end border-b border-surface-container-highest pb-3">
            <span className="font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest mb-2">Service (Optional)</span>
            <select name="service" value={formData.service} onChange={handleChange} className="w-full min-w-0 bg-transparent border-0 text-on-background text-base focus:ring-0 px-0 appearance-none">
              <option value="" className="bg-background text-on-surface-variant">Select Service Category</option>
              <option value="Hair Styling & Care" className="bg-background">Hair Styling & Care</option>
              <option value="Bridal Makeup" className="bg-background">Bridal Makeup</option>
              <option value="Skincare & Facials" className="bg-background">Skincare & Facials</option>
            </select>
          </div>
        </div>

        <div className="relative min-h-[7rem]">
          <textarea name="message" value={formData.message} onChange={handleChange} className={`${inputClass} resize-none`} id="contact-message" placeholder=" " rows={4}></textarea>
          <label className={floatingLabelClass(formData.message)} htmlFor="contact-message">Your Message</label>
        </div>
        <button className="w-full md:w-auto font-label-sm text-label-sm uppercase tracking-widest bg-primary text-on-primary px-10 py-4 rounded hover:shadow-[0_0_20px_rgba(233,195,73,0.3)] transition-all duration-400" type="submit">
          {submitButtonText}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input required name="name" value={formData.name} onChange={handleChange} className="w-full bg-surface-container/50 border border-white/10 text-on-surface placeholder:text-on-surface-variant rounded-DEFAULT focus:ring-secondary focus:border-secondary p-4" placeholder="Your Full Name" type="text"/>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input required name="phone" value={formData.phone} onChange={handleChange} className="w-full bg-surface-container/50 border border-white/10 text-on-surface placeholder:text-on-surface-variant rounded-DEFAULT focus:ring-secondary focus:border-secondary p-4" placeholder="Phone Number" type="tel"/>
        <input name="email" value={formData.email} onChange={handleChange} className="w-full bg-surface-container/50 border border-white/10 text-on-surface placeholder:text-on-surface-variant rounded-DEFAULT focus:ring-secondary focus:border-secondary p-4" placeholder="Email (Optional)" type="email"/>
      </div>
      <select name="service" value={formData.service} onChange={handleChange} className="w-full bg-surface-container/50 border border-white/10 text-on-surface rounded-DEFAULT focus:ring-secondary focus:border-secondary p-4">
        <option value="" className="bg-background text-on-surface-variant">Select Service Category</option>
        <option value="Hair Styling & Care" className="bg-background">Hair Styling & Care</option>
        <option value="Bridal Makeup" className="bg-background">Bridal Makeup</option>
        <option value="Skincare & Facials" className="bg-background">Skincare & Facials</option>
      </select>
      <textarea name="message" value={formData.message} onChange={handleChange} className="w-full bg-surface-container/50 border border-white/10 text-on-surface placeholder:text-on-surface-variant rounded-DEFAULT focus:ring-secondary focus:border-secondary p-4 resize-none" placeholder="Your Message (Optional)" rows={3}></textarea>

      <button type="submit" className="w-full btn-primary py-4 font-label-sm rounded-DEFAULT uppercase tracking-widest mt-6">
        {submitButtonText}
      </button>
    </form>
  );
};

export default AppointmentForm;
