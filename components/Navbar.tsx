import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';

export const Navbar: React.FC<{ lang: 'ar' | 'en'; toggleLang: () => void }> = ({ lang, toggleLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: lang === 'ar' ? 'الخدمات' : 'Services' },
    { href: '#awareness', label: lang === 'ar' ? 'التوعية' : 'Awareness' },
    { href: '#portfolio', label: lang === 'ar' ? 'الأعمال' : 'Portfolio' },
    { href: '#smart-iep', label: lang === 'ar' ? 'المستشار الذكي' : 'IEP AI' },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled || mobileMenuOpen ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'bg-transparent py-4'
      }`}
    >
      <div className="container-width flex justify-between items-center h-16 md:h-20">
        
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 z-50 group">
           <div className="relative">
             <div className="absolute inset-0 bg-emerald-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
             <Logo className="w-10 h-10 text-white relative z-10" />
           </div>
           <span className="font-english font-black text-xl tracking-[0.2em] text-white">
               {lang === 'ar' ? 'عــلام' : 'ALLAM'}
           </span>
        </a>

        {/* Desktop Links (Center) */}
        <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2 bg-white/5 px-8 py-3 rounded-full border border-white/5 backdrop-blur-md">
           {navLinks.map((link) => (
             <a 
               key={link.href} 
               href={link.href}
               className="text-xs font-bold text-gray-400 hover:text-white transition-colors duration-200 uppercase tracking-widest hover:scale-105 transform"
             >
               {link.label}
             </a>
           ))}
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-6">
          <button 
            onClick={toggleLang} 
            className="text-xs font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest"
          >
            {lang === 'ar' ? 'EN' : 'AR'}
          </button>
          
          <a href="#contact" className="hidden lg:block">
            <button className="bg-white text-black px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all duration-300">
              {lang === 'ar' ? 'تواصل معي' : 'Let\'s Talk'}
            </button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="lg:hidden z-50 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? '✕' : (lang === 'ar' ? 'القائمة' : 'Menu')}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-[#111] z-40 flex flex-col items-center justify-center gap-8 lg:hidden animate-fade-in">
           {navLinks.map((link) => (
             <a 
               key={link.href} 
               href={link.href}
               onClick={() => setMobileMenuOpen(false)}
               className="text-2xl font-medium text-white hover:text-gray-300"
             >
               {link.label}
             </a>
           ))}
           <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
             <button className="btn-primary w-full px-12">
               {lang === 'ar' ? 'تواصل معي' : 'Contact'}
             </button>
           </a>
           <button onClick={() => { toggleLang(); setMobileMenuOpen(false); }} className="text-white/60 mt-4">
             {lang === 'ar' ? 'English' : 'عربي'}
           </button>
        </div>
      )}
    </nav>
  );
};
