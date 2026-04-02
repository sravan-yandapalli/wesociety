// @ts-nocheck - Bypasses React 19 / Framer Motion type clashes
"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

export default function Leadership() {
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
    <section id="leadership" className="py-24 px-6 bg-gray-50 dark:bg-[#1A0524] relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute top-40 left-0 w-72 h-72 bg-we-gold-main/5 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-40 right-0 w-72 h-72 bg-we-purple-main/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="text-center mb-20"
        >
          <span className="text-we-gold-dark dark:text-we-gold-main uppercase tracking-[0.2em] font-sans font-bold text-sm mb-4 block">
            Meet the Founders
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-we-purple-main dark:text-white font-bold mb-6">
            The Visionaries Behind <br className="hidden sm:block" /> WE Society
          </h2>
          <div className="w-20 h-1 bg-we-gold-main mx-auto rounded-full"></div>
          <p className="mt-8 text-lg text-gray-600 dark:text-gray-300 font-sans max-w-2xl mx-auto">
            Guided by expertise in law, finance, and corporate strategy, our leadership team provides the ultimate foundation for your business growth.
          </p>
        </motion.div>

        {/* Leadership Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 max-w-5xl mx-auto"
        >
          
          {/* Founder 1: Vaghira Jonnada */}
          <motion.div 
            variants={fadeUpVariant}
            className="group relative bg-white dark:bg-we-purple-dark/40 border border-gray-100 dark:border-gray-800 rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 backdrop-blur-sm"
          >
            <div className="absolute top-0 left-10 right-10 h-1 bg-gradient-to-r from-transparent via-we-gold-main to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="flex flex-col items-center text-center">
              {/* Profile Image Circle */}
              <div className="relative w-40 h-40 mb-6">
                {/* Animated Ring */}
                <div className="absolute inset-0 bg-we-gold-main rounded-full animate-[spin_8s_linear_infinite] opacity-20 group-hover:opacity-60 transition-opacity"></div>
                {/* Image Container */}
                <div className="absolute inset-1.5 rounded-full overflow-hidden border-2 border-we-gold-main/30 group-hover:border-we-gold-main transition-colors bg-gray-200">
                  <Image 
                    src="/f2.png" // Change to your actual file path
                    alt="Vaghira Jonnada"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>

              <h3 className="text-3xl font-serif text-we-purple-dark dark:text-white mb-2">
                Vaghira Jonnada
              </h3>
              <p className="text-we-gold-dark dark:text-we-gold-main font-bold font-sans tracking-wide uppercase text-sm mb-4">
                Founder, WE Society
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <span className="px-3 py-1 bg-we-purple-light/10 dark:bg-we-gold-main/10 text-we-purple-main dark:text-we-gold-light text-xs font-semibold rounded-full font-sans border border-we-purple-light/20 dark:border-we-gold-main/20">CS</span>
                <span className="px-3 py-1 bg-we-purple-light/10 dark:bg-we-gold-main/10 text-we-purple-main dark:text-we-gold-light text-xs font-semibold rounded-full font-sans border border-we-purple-light/20 dark:border-we-gold-main/20">LLB</span>
                <span className="px-3 py-1 bg-we-purple-light/10 dark:bg-we-gold-main/10 text-we-purple-main dark:text-we-gold-light text-xs font-semibold rounded-full font-sans border border-we-purple-light/20 dark:border-we-gold-main/20">Trademark & IPR Attorney</span>
              </div>

              <p className="text-gray-600 dark:text-gray-300 font-sans leading-relaxed mb-8">
                With deep expertise in Corporate Law and Intellectual Property Rights (IPR), Vaghira ensures that every woman entrepreneur in our society builds her business on a legally impenetrable foundation.
              </p>

              <a 
                href="tel:+919100463052" 
                className="mt-auto inline-flex items-center gap-2 text-we-purple-main dark:text-we-gold-main hover:text-we-gold-dark dark:hover:text-we-gold-light font-bold font-sans transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                +91 9100463052
              </a>
            </div>
          </motion.div>

          {/* Founder 2: Smruthi Sree Sure */}
          <motion.div 
            variants={fadeUpVariant}
            className="group relative bg-white dark:bg-we-purple-dark/40 border border-gray-100 dark:border-gray-800 rounded-2xl p-8 md:p-10 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 backdrop-blur-sm"
          >
             <div className="absolute top-0 left-10 right-10 h-1 bg-gradient-to-r from-transparent via-we-gold-main to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="flex flex-col items-center text-center">
              {/* Profile Image Circle */}
              <div className="relative w-40 h-40 mb-6">
                {/* Animated Ring (Reverse Spin) */}
                <div className="absolute inset-0 bg-we-gold-main rounded-full animate-[spin_8s_linear_infinite_reverse] opacity-20 group-hover:opacity-60 transition-opacity"></div>
                {/* Image Container */}
                <div className="absolute inset-1.5 rounded-full overflow-hidden border-2 border-we-gold-main/30 group-hover:border-we-gold-main transition-colors bg-gray-200">
                  <Image 
                    src="/f.png" // Change to your actual file path
                    alt="Smruthi Sree Sure"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>

              <h3 className="text-3xl font-serif text-we-purple-dark dark:text-white mb-2">
                Smruthi Sree Sure
              </h3>
              <p className="text-we-gold-dark dark:text-we-gold-main font-bold font-sans tracking-wide uppercase text-sm mb-4">
                Co-Founder, WE Society
              </p>
              
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                <span className="px-3 py-1 bg-we-purple-light/10 dark:bg-we-gold-main/10 text-we-purple-main dark:text-we-gold-light text-xs font-semibold rounded-full font-sans border border-we-purple-light/20 dark:border-we-gold-main/20">FCA</span>
                <span className="px-3 py-1 bg-we-purple-light/10 dark:bg-we-gold-main/10 text-we-purple-main dark:text-we-gold-light text-xs font-semibold rounded-full font-sans border border-we-purple-light/20 dark:border-we-gold-main/20">FCS</span>
                <span className="px-3 py-1 bg-we-purple-light/10 dark:bg-we-gold-main/10 text-we-purple-main dark:text-we-gold-light text-xs font-semibold rounded-full font-sans border border-we-purple-light/20 dark:border-we-gold-main/20">Finance & Strategy</span>
              </div>

              <p className="text-gray-600 dark:text-gray-300 font-sans leading-relaxed mb-8">
                As a distinguished Chartered Accountant and Company Secretary, Smruthi brings unparalleled financial acumen to help scale your venture sustainably.
              </p>

              <a 
                href="tel:+919700602581" 
                className="mt-auto inline-flex items-center gap-2 text-we-purple-main dark:text-we-gold-main hover:text-we-gold-dark dark:hover:text-we-gold-light font-bold font-sans transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                +91 9700602581
              </a>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}