import React from 'react';

export const Hero: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  return (
    <section id="hero" className="h-[90vh] md:h-screen w-full relative flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background (Simulated Premium Dark Atmosphere) */}
      <div className="absolute inset-0 bg-[#111]">
         <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-20" />
      </div>

      <div className="relative z-10 container-width flex flex-col items-center text-center space-y-8">
        
        {/* Main Title - Impactful */}
        <div className="space-y-6 relative z-10">
          <div className="inline-block glass px-6 py-2 rounded-full border border-white/5 mb-4">
              <h2 className="text-xs md:text-sm font-bold tracking-[0.5em] text-emerald-400 uppercase animate-pulse">
                {lang === 'ar' ? 'أهلاً بك في عالمي' : 'WELCOME TO MY WORLD'}
              </h2>
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white animate-slide-up leading-[0.9]">
             {lang === 'ar' ? 'محمد' : 'MOHAMMED'}
             <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-500 to-gray-700">
               {lang === 'ar' ? 'عــلام' : 'ALLAM'}
             </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="max-w-2xl text-lg md:text-2xl text-gray-400 font-light leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
           {lang === 'ar' 
             ? 'رائد في تكنولوجيا التعليم الخاص. أقوم بترويض الذكاء الاصطناعي لخدمة ذوي الهمم.' 
             : 'Bridging Special Education with Artificial Intelligence.'}
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-6 pt-10 animate-slide-up" style={{ animationDelay: '0.4s' }}>
           <a href="#smart-iep" className="px-8 py-4 bg-white text-black font-bold text-sm tracking-widest hover:bg-emerald-400 hover:text-white transition-all duration-500 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)]">
              {lang === 'ar' ? 'المستشار الذكي' : 'SMART CONSULTANT'}
           </a>
           <a href="#portfolio" className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold text-sm tracking-widest hover:bg-white hover:text-black transition-all duration-500 rounded-full backdrop-blur-md">
              {lang === 'ar' ? 'قصص النجاح' : 'SUCCESS STORIES'}
           </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce hidden md:flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
           <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
           <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </div>
      </div>
    </section>
  );
};
