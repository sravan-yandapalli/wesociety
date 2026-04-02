// @ts-nocheck - Bypasses React 19 / Framer Motion type clashes
"use client";

import { motion, Variants } from "framer-motion";

export default function Initiatives() {
  // Animation variants
  const fadeUpVariant: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } 
    }
  };

  const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  // Data for the initiative cards based on WE Society's core activities
  const initiativesData = [
    {
      title: "Financial & Loan Guidance",
      desc: "Direct connections with MSME schemes, SBI banking solutions, and comprehensive funding opportunities through our dedicated Loan Melas.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    },
    {
      title: "Networking Meets",
      desc: "Dynamic events designed for you to connect, collaborate, and pitch ideas with hundreds of fellow women entrepreneurs and industry leaders.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    },
    {
      title: "Workshops & Seminars",
      desc: "Adding essential skills to your talent pool, including education on women's legal rights, IP protection, and business compliance.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    },
    {
      title: "Empowerment Activities",
      desc: "Step-by-step business guidance and mentorship to help you scale your operations with absolute confidence and clarity.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
    },
    {
      title: "Community Service",
      desc: "We believe in lifting others as we climb. Join us in our community service activities to strengthen the foundation of our society together.",
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    }
  ];

  return (
    <section id="initiatives" className="py-24 px-6 bg-we-purple-dark text-white relative overflow-hidden">
      
      {/* Background ambient lighting effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-we-purple-main/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-we-gold-main/10 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariant}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-we-gold-main uppercase tracking-[0.2em] font-sans font-bold text-sm mb-4 block">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white font-bold mb-6">
            How WE Support <br className="hidden sm:block" /> Your Journey
          </h2>
          <div className="w-20 h-1 bg-we-gold-main mx-auto rounded-full"></div>
          <p className="mt-8 text-lg text-gray-300 font-sans max-w-2xl mx-auto">
            From funding your first idea to scaling your established enterprise, our initiatives are designed to bridge the gap between ambition and success.
          </p>
        </motion.div>

        {/* Initiatives Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center"
        >
          {initiativesData.map((item, index) => (
            <motion.div 
              key={index}
              variants={fadeUpVariant}
              className={`group relative p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-we-gold-main/50 transition-all duration-500 overflow-hidden ${
                // Make the last item centered if it's alone on the bottom row (in a 3-col grid)
                index === 4 ? "lg:col-start-2" : ""
              }`}
            >
              {/* Subtle hover glow inside the card */}
              <div className="absolute inset-0 bg-gradient-to-br from-we-gold-main/0 via-we-gold-main/0 to-we-gold-main/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                {/* Icon Container */}
                <div className="w-16 h-16 rounded-xl bg-we-purple-main border border-we-gold-main/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-we-gold-main group-hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300">
                  <svg className="w-8 h-8 text-we-gold-light" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    {item.icon}
                  </svg>
                </div>
                
                {/* Text Content */}
                <h3 className="text-2xl font-serif text-we-gold-light mb-4 group-hover:text-we-gold-main transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-300 font-sans leading-relaxed group-hover:text-white transition-colors">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action Banner at the bottom of the section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUpVariant}
          className="mt-20 text-center"
        >
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-we-purple-main via-we-gold-main to-we-purple-main">
            <a 
              href="#join" 
              className="block bg-we-purple-dark hover:bg-we-purple-main text-white px-8 py-3 rounded-full font-sans font-semibold transition-colors duration-300"
            >
              Ready to take the next step? <span className="text-we-gold-main ml-2">Join an upcoming event &rarr;</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}