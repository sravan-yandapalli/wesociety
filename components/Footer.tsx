import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-we-purple-dark text-white pt-16 pb-8 border-t-4 border-we-gold-main relative z-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        
        {/* 1. Brand & Mission */}
        <div className="flex flex-col">
          <Link href="#home" className="inline-block mb-4">
            <span className="text-4xl font-serif font-bold text-gold-gradient tracking-wider">
              WE
            </span>
            <span className="text-sm font-sans text-we-gold-light uppercase tracking-widest font-semibold ml-2">
              Society
            </span>
          </Link>
          <p className="text-gray-300 font-sans leading-relaxed">
            Together We Rise, Together We Lead. Building a community where every woman belongs, grows, and shines. Empowering women entrepreneurs in Visakhapatnam and beyond.
          </p>
        </div>

        {/* 2. Quick Scroll Links (SPA Anchors) */}
        <div>
          <h3 className="text-xl font-serif text-we-gold-main mb-6">Explore</h3>
          <ul className="space-y-3 font-sans text-gray-300">
            <li>
              <Link href="#home" className="hover:text-we-gold-light transition-colors duration-300 flex items-center gap-2">
                <span className="text-we-gold-main text-xs">▶</span> Home
              </Link>
            </li>
            <li>
              <Link href="#about" className="hover:text-we-gold-light transition-colors duration-300 flex items-center gap-2">
                <span className="text-we-gold-main text-xs">▶</span> Our Story
              </Link>
            </li>
            <li>
              <Link href="#initiatives" className="hover:text-we-gold-light transition-colors duration-300 flex items-center gap-2">
                <span className="text-we-gold-main text-xs">▶</span> Initiatives & Programs
              </Link>
            </li>
            <li>
              <Link href="#leadership" className="hover:text-we-gold-light transition-colors duration-300 flex items-center gap-2">
                <span className="text-we-gold-main text-xs">▶</span> Meet the Founders
              </Link>
            </li>
          </ul>
        </div>

        {/* 3. Location & Contact */}
        <div>
          <h3 className="text-xl font-serif text-we-gold-main mb-6">Contact Us</h3>
          <address className="not-italic text-gray-300 font-sans space-y-4">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-we-gold-main shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <p>
                RTIH, VMRDA – The Deck<br />
                Siripuram, Visakhapatnam (Vizag)<br />
                Andhra Pradesh, India
              </p>
            </div>
            
            <div className="flex flex-col space-y-2 pt-2 border-t border-we-gold-main/20">
              <p className="flex items-center gap-2">
                <span className="text-we-gold-main font-semibold">Vaghira Jonnada:</span> 
                <a href="tel:+919100463052" className="hover:text-we-gold-light transition-colors">+91 9100463052</a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-we-gold-main font-semibold">Smruthi Sree Sure:</span> 
                <a href="tel:+919700602581" className="hover:text-we-gold-light transition-colors">+91 9700602581</a>
              </p>
            </div>
          </address>
        </div>
      </div>

      {/* 4. Copyright Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-700/50 flex flex-col md:flex-row justify-between items-center text-sm font-sans text-gray-400 gap-4">
        <p>&copy; {new Date().getFullYear()} Women Entrepreneurs (WE) Society. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="#privacy" className="hover:text-we-gold-light transition-colors">Privacy Policy</Link>
          <Link href="#terms" className="hover:text-we-gold-light transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}