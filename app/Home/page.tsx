// @ts-nocheck - Bypasses React 19 / Framer Motion type clashes
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, Variants } from "framer-motion";

/**
 * A sub-component to handle individual gallery images.
 * If an image fails to load (like your g5.png), it will simply return null
 * so the marquee stays clean without empty boxes.
 */
function MarqueeImage({ src, index }: { src: string; index: number }) {
  const [error, setError] = useState(false);

  if (error) return null; // Completely hide the card if image is missing

  return (
    <div className="relative w-60 h-36 md:w-80 md:h-52 shrink-0 rounded-2xl overflow-hidden border border-we-gold-main/20 shadow-2xl bg-we-purple-dark/20">
      <Image
        src={src}
        alt={`Gallery Image ${index + 1}`}
        fill
        sizes="(max-width: 768px) 240px, 320px"
        className="object-cover opacity-90 hover:opacity-100 transition-opacity duration-300"
        onError={() => setError(true)}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-we-purple-dark/60 via-transparent to-transparent pointer-events-none"></div>
    </div>
  );
}

export default function Home() {
  // Array of all 24 photos
  const previewPhotos = Array.from({ length: 24 }, (_, i) => `/g${i + 1}.png`);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    },
  };

  const bounceVariants: Variants = {
    animate: {
      y: [0, 10, 0],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
    },
  };

  return (
    <section 
      id="home" 
      className="bg-we-gradient min-h-screen flex flex-col justify-center items-center text-center px-6 pt-32 pb-48 relative overflow-hidden"
    >
      {/* Background Visual Effects */}
      <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5 pointer-events-none mix-blend-overlay"></div>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-1/4 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-we-gold-main/10 rounded-full blur-[120px] pointer-events-none"
      />

      {/* Main Content Container */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="z-10 max-w-5xl mx-auto flex flex-col items-center mb-16"
      >
        <motion.span 
          variants={itemVariants}
          className="text-we-gold-light uppercase tracking-[0.2em] text-sm font-sans font-semibold mb-6 block"
        >
          Welcome to the
        </motion.span>

        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-gold-gradient mb-6 leading-tight drop-shadow-lg"
        >
          Women Entrepreneurs <br className="hidden md:block" /> (WE) Society
        </motion.h1>
        
        <motion.p 
          variants={itemVariants}
          className="text-xl md:text-3xl text-gray-100 mb-10 font-sans font-light tracking-wide max-w-3xl"
        >
          Together We <span className="text-we-gold-main font-medium">Rise</span>, 
          Together We <span className="text-we-gold-main font-medium">Lead</span>.
        </motion.p>
        
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full"
        >
          <Link 
            href="#join" 
            className="group relative bg-we-gold-main text-we-purple-dark px-10 py-4 rounded-md font-bold text-lg w-full sm:w-auto overflow-hidden shadow-[0_4px_20px_0_rgba(212,175,55,0.4)] transition-transform hover:-translate-y-1"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Join Our Community
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </span>
          </Link>

          <Link 
            href="#highlights" 
            className="bg-transparent border border-we-gold-light/50 text-we-gold-light hover:bg-we-gold-light/10 hover:border-we-gold-light transition-all duration-300 px-10 py-4 rounded-md font-semibold text-lg w-full sm:w-auto backdrop-blur-sm"
          >
            View Highlights
          </Link>
        </motion.div>
      </motion.div>

      {/* INFINITE PHOTO MARQUEE */}
      <div className="absolute bottom-12 left-0 w-full overflow-hidden py-6 pointer-events-none">
        <motion.div 
          className="flex gap-4 md:gap-6 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ 
            duration: 60, // Slower speed for 24 photos
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          {/* Double the list for seamless looping */}
          {[...previewPhotos, ...previewPhotos].map((photo, index) => (
            <MarqueeImage key={index} src={photo} index={index} />
          ))}
        </motion.div>
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20"
      >
        <Link href="#about" aria-label="Scroll down">
          <motion.div 
            variants={bounceVariants}
            animate="animate"
            className="flex flex-col items-center cursor-pointer text-we-gold-light/60 hover:text-we-gold-main transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </motion.div>
        </Link>
      </motion.div>
    </section>
  );
}