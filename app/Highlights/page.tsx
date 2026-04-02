// @ts-nocheck - Bypasses React 19 / Framer Motion type clashes
"use client";

import { motion, Variants } from "framer-motion";

export default function Highlights() {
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
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <section id="highlights" className="py-24 px-6 bg-white dark:bg-we-purple-dark relative overflow-hidden">
      
      {/* Decorative Gold Lines */}
      <div className="absolute top-0 right-10 w-1 h-32 bg-gradient-to-b from-we-gold-main to-transparent opacity-50"></div>
      <div className="absolute top-0 left-10 w-1 h-20 bg-gradient-to-b from-we-gold-main to-transparent opacity-50"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-we-gold-dark dark:text-we-gold-main uppercase tracking-[0.2em] font-sans font-bold text-sm mb-4 block">
            Impact & Milestones
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-we-purple-main dark:text-white font-bold mb-6">
            Driving the Movement <br className="hidden sm:block" /> Forward
          </h2>
          <div className="w-20 h-1 bg-we-gold-main mx-auto rounded-full"></div>
          <p className="mt-8 text-lg text-gray-600 dark:text-gray-300 font-sans max-w-2xl mx-auto leading-relaxed">
            WE Society is more than an organization; it is a thriving movement for women-led business, innovation, and unstoppable creativity.
          </p>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col gap-12"
        >
          {/* FEATURED HIGHLIGHT: Women's Day Expo */}
          <motion.div 
            variants={fadeUpVariant}
            className="relative bg-gray-50 dark:bg-[#1A0524] border border-gray-100 dark:border-gray-800 rounded-3xl overflow-hidden shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              
              {/* Image/Visual Side (Placeholder for actual event photo) */}
              <div className="relative min-h-[300px] lg:min-h-full bg-we-purple-main flex items-center justify-center p-10 overflow-hidden">
                {/* Abstract graphic representing networking */}
                <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="relative z-10 text-center">
                  <div className="w-24 h-24 mx-auto border-4 border-we-gold-main rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(212,175,55,0.4)]">
                    <span className="text-4xl font-serif text-we-gold-light">W</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-serif text-white mb-2">Women's Day Expo</h3>
                  <p className="text-we-gold-main font-sans font-semibold tracking-widest uppercase">Visakhapatnam</p>
                </div>
              </div>

              {/* Content Side */}
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <div className="inline-block px-4 py-1.5 bg-we-gold-main/10 border border-we-gold-main/30 text-we-gold-dark dark:text-we-gold-main font-sans text-xs font-bold uppercase tracking-widest rounded-full mb-6 w-max">
                  Flagship Event
                </div>
                <h3 className="text-3xl font-serif text-we-purple-dark dark:text-white mb-6 leading-tight">
                  One platform. Hundreds of women entrepreneurs. Endless inspiration.
                </h3>
                <div className="space-y-4 text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
                  <p>
                    Supported by <strong>Kalam Dream Labs</strong>, our massive two-day expo brought together the brightest female minds in the region. Designed for both aspiring and existing women entrepreneurs, the event celebrated women-led businesses and creativity.
                  </p>
                  <p>
                    The expo was deeply honored by visits from Visakhapatnam Commissioner of Police, <strong>Shri Bagchi garu</strong>, and VMRDA Chairman, <strong>MV Pranav Gopal garu</strong>, who personally interacted with and encouraged our brilliant women entrepreneurs.
                  </p>
                </div>
                
                {/* Key Takeaways Grid */}
                <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
                  <div>
                    <span className="block text-2xl font-serif text-we-gold-main mb-1">500+</span>
                    <span className="text-sm font-sans text-gray-500 dark:text-gray-400">Attendees</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-serif text-we-gold-main mb-1">2 Days</span>
                    <span className="text-sm font-sans text-gray-500 dark:text-gray-400">Of Networking</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SECONDARY HIGHLIGHTS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Highlight Card 1: Loan Mela */}
            <motion.div 
              variants={fadeUpVariant}
              className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-we-purple-light/10 dark:bg-we-gold-main/10 rounded-xl flex items-center justify-center text-we-purple-main dark:text-we-gold-main mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h4 className="text-2xl font-serif text-we-purple-dark dark:text-white mb-3">MSME & Bank Loan Mela</h4>
              <p className="text-sm text-we-gold-dark dark:text-we-gold-main font-bold font-sans mb-4 uppercase tracking-wider">RTIH, VMRDA – The Deck</p>
              <p className="text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
                Knowledge is power. We hosted an exclusive opportunity for members to explore MSME schemes and direct bank loan options. By interacting face-to-face with bank representatives, our entrepreneurs gained the financial roadmap needed to scale their businesses with confidence.
              </p>
            </motion.div>

            {/* Highlight Card 2: Educational Workshops */}
            <motion.div 
              variants={fadeUpVariant}
              className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-we-purple-light/10 dark:bg-we-gold-main/10 rounded-xl flex items-center justify-center text-we-purple-main dark:text-we-gold-main mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H15M9 11l3 3L22 4"></path></svg>
              </div>
              <h4 className="text-2xl font-serif text-we-purple-dark dark:text-white mb-3">Strategic Masterclasses</h4>
              <p className="text-sm text-we-gold-dark dark:text-we-gold-main font-bold font-sans mb-4 uppercase tracking-wider">Ongoing Initiative</p>
              <p className="text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
                We continuously dive into essential business mechanics. From understanding Women's Legal Rights and IPR protection with founder Vaghira Jonnada, to breaking down complex SBI schemes and corporate strategies with co-founder Smruthi Sree Sure, we ensure no woman is left behind in her entrepreneurial journey.
              </p>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}