'use client'
import React, { useState } from 'react';
import { contactInfo } from '@/data/portfolio';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }
    const mailtoLink = `mailto:ahkhan.nafrok@gmail.com?subject=${encodeURIComponent(formData.subject || 'Contact from Website')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoLink;
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 sm:mb-20">
          <div className="flex items-center gap-4 sm:gap-6 mb-6 sm:mb-8">
            <span className="text-[9px] sm:text-[10px] font-mono text-gray-600 tracking-wider">006</span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-extralight tracking-[0.15em]">
              CONTACT
            </h2>
          </div>
          <div className="h-px w-full bg-gradient-to-r from-white/50 via-white/20 to-transparent" />
        </div>

        <div className="border border-white/5 bg-white/[0.01] p-6 sm:p-10 backdrop-blur-sm">
          <div className="space-y-4 sm:space-y-6">
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="group">
                <label className="block text-[9px] sm:text-[10px] font-light tracking-[0.25em] sm:tracking-[0.3em] text-gray-600 mb-2 sm:mb-3">NAME</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-0 py-2 sm:py-3 bg-transparent border-b border-white/10 text-white text-xs sm:text-sm font-light tracking-wide focus:border-white/30 focus:outline-none transition-all"
                />
              </div>
              <div className="group">
                <label className="block text-[9px] sm:text-[10px] font-light tracking-[0.25em] sm:tracking-[0.3em] text-gray-600 mb-2 sm:mb-3">EMAIL</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-0 py-2 sm:py-3 bg-transparent border-b border-white/10 text-white text-xs sm:text-sm font-light tracking-wide focus:border-white/30 focus:outline-none transition-all"
                />
              </div>
            </div>
            <div className="group">
              <label className="block text-[9px] sm:text-[10px] font-light tracking-[0.25em] sm:tracking-[0.3em] text-gray-600 mb-2 sm:mb-3">SUBJECT</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({...formData, subject: e.target.value})}
                className="w-full px-0 py-2 sm:py-3 bg-transparent border-b border-white/10 text-white text-xs sm:text-sm font-light tracking-wide focus:border-white/30 focus:outline-none transition-all"
              />
            </div>
            <div className="group">
              <label className="block text-[9px] sm:text-[10px] font-light tracking-[0.25em] sm:tracking-[0.3em] text-gray-600 mb-2 sm:mb-3">MESSAGE</label>
              <textarea
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full px-0 py-2 sm:py-3 bg-transparent border-b border-white/10 text-white text-xs sm:text-sm font-light tracking-wide focus:border-white/30 focus:outline-none transition-all resize-none"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="group relative w-full px-6 sm:px-8 py-3 sm:py-4 bg-white text-black hover:bg-transparent hover:text-white border border-white transition-all duration-500 text-[9px] sm:text-[10px] font-light tracking-[0.25em] sm:tracking-[0.3em] overflow-hidden"
            >
              <span className="relative z-10">SEND MESSAGE</span>
              <div className="absolute inset-0 bg-white translate-x-0 group-hover:-translate-x-full transition-transform duration-500" />
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-px bg-white/5 mt-8 sm:mt-12">
          {contactInfo.map((info, idx) => (
            <div key={idx} className="bg-black p-6 sm:p-8 text-center border border-white/5">
              <h4 className="text-[9px] sm:text-[10px] font-light tracking-[0.25em] sm:tracking-[0.3em] text-white/90 mb-2 sm:mb-3">{info.title}</h4>
              <p className="text-[9px] sm:text-[10px] text-gray-600 font-light tracking-wide">{info.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;