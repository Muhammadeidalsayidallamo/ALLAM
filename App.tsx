
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Vision } from './components/Vision';
import { Portfolio } from './components/Portfolio';
import { Gallery } from './components/Gallery';
import { Services } from './components/Services';
import { SmartIEP } from './components/SmartIEP';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Awareness } from './components/Awareness';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const App: React.FC = () => {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    document.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <div className={`min-h-screen bg-[#111] text-white ${lang === 'ar' ? 'font-arabic' : 'font-english'} bg-grain`}>
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-emerald-500 origin-left z-[100]"
        style={{ scaleX }}
      />
      
      <Navbar lang={lang} toggleLang={() => setLang(l => l === 'ar' ? 'en' : 'ar')} />
      <FloatingWhatsApp lang={lang} />
      
      <main className="w-full relative">
        <Hero lang={lang} />
        <Services lang={lang} />
        <About lang={lang} />
        <Vision lang={lang} />
        <div className="container-width py-20 grid lg:grid-cols-2 gap-12">
            <Experience lang={lang} />
            <Education lang={lang} />
        </div>
        <Skills lang={lang} />
        <Portfolio lang={lang} />
        <SmartIEP lang={lang} />
        <Awareness lang={lang} />
        <Gallery lang={lang} />
        <Contact lang={lang} />
      </main>
      
      <Footer lang={lang} />
    </div>
  );
};

export default App;
