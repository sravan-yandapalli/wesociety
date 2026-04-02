// @ts-nocheck - Bypasses React 19 / Framer Motion type clashes
"use client";

import { motion, Variants } from "framer-motion";

export default function About() {
  // Explicitly typed animation variants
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
    <section id="about" className="py-24 px-6 bg-white dark:bg-[#1A0524] relative overflow-hidden">
      {/* Decorative Gold Line */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-1.5 bg-we-gold-main rounded-b-full shadow-[0_4px_10px_rgba(212,175,55,0.5)]"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-we-gold-dark dark:text-we-gold-main uppercase tracking-[0.2em] font-sans font-bold text-sm mb-4 block">
            Our Story
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-we-purple-main dark:text-white font-bold mb-6">
            Empowering Women to <br className="hidden sm:block" /> Show Up & Shine
          </h2>
          <div className="w-20 h-1 bg-we-gold-main mx-auto rounded-full"></div>
        </motion.div>

        {/* Split Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: The Origin Story */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.h3 variants={fadeUpVariant} className="text-2xl md:text-3xl font-serif text-we-purple-dark dark:text-we-gold-light mb-4">
              The Spark of Realization
            </motion.h3>
            
            <motion.div variants={fadeUpVariant} className="text-lg text-gray-700 dark:text-gray-300 font-sans leading-relaxed space-y-4">
              <p>
                WE Society was born out of a shared, deep-rooted desire to give back. As professional women, we successfully navigated the demanding worlds of board meetings, income tax filings, and managing our families.
              </p>
              <p>
                Professionally, we were satisfied. But internally, we realized something crucial was missing. Despite our achievements, there was a profound need for a dedicated platform to share our experiences, uplift other women, and give back to the society that shaped us.
              </p>
            </motion.div>

            {/* Quote block */}
            <motion.blockquote variants={fadeUpVariant} className="mt-8 border-l-4 border-we-gold-main pl-6 py-2 bg-gray-50 dark:bg-white/5 rounded-r-lg">
              <p className="italic text-xl font-serif text-we-purple-main dark:text-we-gold-light">
                "Because success is about how many women keep showing up for their dreams."
              </p>
            </motion.blockquote>
          </motion.div>

          {/* Right Column: Mission & Core Pillars */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="relative"
          >
            {/* Background glowing accent */}
            <div className="absolute -inset-4 bg-gradient-to-r from-we-gold-main/20 to-we-purple-main/20 dark:from-we-gold-main/10 dark:to-we-purple-main/30 rounded-3xl blur-2xl -z-10"></div>
            
            <div className="bg-white dark:bg-[#1A0524] border border-gray-100 dark:border-gray-800 rounded-2xl p-8 md:p-10 shadow-xl backdrop-blur-sm">
              <motion.h3 variants={fadeUpVariant} className="text-2xl md:text-3xl font-serif text-we-purple-dark dark:text-white mb-4">
                Our Vision for the Future
              </motion.h3>
              
              <motion.p variants={fadeUpVariant} className="text-gray-600 dark:text-gray-400 font-sans leading-relaxed mb-8">
                We are building a community where every aspiring and established businesswoman belongs, grows, and shines. We provide the exact tools and financial roadmaps needed to turn ambitious dreams into sustainable realities.
              </motion.p>

              {/* Core Value Badges */}
              <motion.div variants={staggerContainer} className="flex flex-col gap-4">
                
                {/* Value 1 */}
                <motion.div variants={fadeUpVariant} className="group flex items-center gap-5 p-4 rounded-xl border border-gray-50 dark:border-gray-800 bg-gray-50 dark:bg-white/5 hover:border-we-gold-main/50 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full bg-white dark:bg-[#1A0524] shadow-sm flex items-center justify-center text-we-gold-main group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                  </div>
                  <h4 className="font-sans font-bold text-lg text-we-purple-dark dark:text-gray-200">Professional Empowerment</h4>
                </motion.div>

                {/* Value 2 */}
                <motion.div variants={fadeUpVariant} className="group flex items-center gap-5 p-4 rounded-xl border border-gray-50 dark:border-gray-800 bg-gray-50 dark:bg-white/5 hover:border-we-gold-main/50 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full bg-white dark:bg-[#1A0524] shadow-sm flex items-center justify-center text-we-gold-main group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                  </div>
                  <h4 className="font-sans font-bold text-lg text-we-purple-dark dark:text-gray-200">Community & Belonging</h4>
                </motion.div>

                {/* Value 3 */}
                <motion.div variants={fadeUpVariant} className="group flex items-center gap-5 p-4 rounded-xl border border-gray-50 dark:border-gray-800 bg-gray-50 dark:bg-white/5 hover:border-we-gold-main/50 transition-colors duration-300">
                  <div className="w-12 h-12 rounded-full bg-white dark:bg-[#1A0524] shadow-sm flex items-center justify-center text-we-gold-main group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                  </div>
                  <h4 className="font-sans font-bold text-lg text-we-purple-dark dark:text-gray-200">Sustainable Growth</h4>
                </motion.div>

              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}