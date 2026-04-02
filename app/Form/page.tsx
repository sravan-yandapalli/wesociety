// @ts-nocheck - Bypasses React 19 / Framer Motion type clashes
"use client";

import { useState } from "react";
import { motion, Variants } from "framer-motion";

export default function RegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Fake form submission handler for demonstration
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate an API call / network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  // Animation variants
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } 
    }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <section id="join" className="py-24 px-6 bg-[#1A0524] text-white relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-full h-px bg-gradient-to-r from-transparent via-we-gold-main/50 to-transparent"></div>
      <div className="absolute -left-40 top-40 w-96 h-96 bg-we-purple-main/30 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Column: Text & Contact Info */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.div variants={fadeUpVariant}>
              <span className="text-we-gold-main uppercase tracking-[0.2em] font-sans font-bold text-sm mb-4 block">
                Join The Movement
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white font-bold mb-6 leading-tight">
                Ready to take <br className="hidden sm:block" /> your next step?
              </h2>
              <div className="w-16 h-1 bg-we-gold-main rounded-full mb-6"></div>
            </motion.div>

            <motion.p variants={fadeUpVariant} className="text-lg text-gray-300 font-sans leading-relaxed">
              Whether you want to register for our upcoming MSME Loan Mela, secure a booth at our next Expo, or simply join the WE Society community, we are here to support your journey.
            </motion.p>

            {/* Direct Contact Cards */}
            <motion.div variants={fadeUpVariant} className="space-y-4 pt-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-we-gold-main/10 flex items-center justify-center text-we-gold-main shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white">Email Us</h4>
                  <p className="text-sm text-gray-400 font-sans">contact@wesociety.in</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="w-12 h-12 rounded-full bg-we-gold-main/10 flex items-center justify-center text-we-gold-main shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-white">Call or WhatsApp</h4>
                  <p className="text-sm text-gray-400 font-sans">+91 9100463052 / +91 9700602581</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: The Form */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUpVariant}
            className="relative"
          >
            {/* Form Container with Premium Styling */}
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
              
              {/* Dynamic Success State */}
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 z-20 bg-[#1A0524]/95 backdrop-blur-xl flex flex-col items-center justify-center text-center p-8 rounded-3xl"
                >
                  <div className="w-20 h-20 bg-we-gold-main/20 rounded-full flex items-center justify-center text-we-gold-main mb-6">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <h3 className="text-3xl font-serif text-we-gold-light mb-4">Request Received!</h3>
                  <p className="text-gray-300 font-sans leading-relaxed">
                    Thank you for reaching out. A member of the WE Society leadership team will get back to you shortly.
                  </p>
                </motion.div>
              ) : null}

              {/* Actual Form */}
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-sans text-gray-300 ml-1">Full Name *</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-we-gold-main focus:ring-1 focus:ring-we-gold-main transition-all font-sans"
                      placeholder="Jane Doe"
                    />
                  </div>
                  
                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-sans text-gray-300 ml-1">WhatsApp Number *</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-we-gold-main focus:ring-1 focus:ring-we-gold-main transition-all font-sans"
                      placeholder="+91 00000 00000"
                    />
                  </div>
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-sans text-gray-300 ml-1">Email Address *</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-we-gold-main focus:ring-1 focus:ring-we-gold-main transition-all font-sans"
                    placeholder="jane@yourbusiness.com"
                  />
                </div>

                {/* Dropdown Selection */}
                <div className="space-y-2">
                  <label htmlFor="interest" className="text-sm font-sans text-gray-300 ml-1">I am interested in... *</label>
                  <select 
                    id="interest" 
                    required
                    defaultValue="" 
                    className="w-full bg-[#20042A] border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-we-gold-main focus:ring-1 focus:ring-we-gold-main transition-all font-sans appearance-none"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23FBE18D' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 1rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.5em 1.5em` }}
                  >
                    <option value="" disabled>Select an option</option>
                    <option value="membership">Joining WE Society Membership</option>
                    <option value="expo">Attending Upcoming Events/Expos</option>
                    <option value="loans">MSME Loan & Financial Guidance</option>
                    <option value="other">General Inquiry / Other</option>
                  </select>
                </div>

                {/* Message Textarea */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-sans text-gray-300 ml-1">Message / Business Details</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-we-gold-main focus:ring-1 focus:ring-we-gold-main transition-all font-sans resize-none"
                    placeholder="Tell us a bit about your business or your goals..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-we-gold-main text-we-purple-dark hover:bg-we-gold-light disabled:opacity-70 disabled:cursor-not-allowed py-4 rounded-xl font-sans font-bold text-lg shadow-[0_4px_14px_0_rgba(212,175,55,0.39)] transition-all duration-300 hover:-translate-y-1 mt-4 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-we-purple-dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                      Processing...
                    </>
                  ) : (
                    "Submit Registration"
                  )}
                </button>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}