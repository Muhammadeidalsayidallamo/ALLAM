import React from 'react';
import { Facebook, Linkedin, Instagram, Mail } from 'lucide-react';

export const Footer: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  return (
    <footer className="py-24 bg-black text-white border-t border-white/10 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-zinc-900 via-transparent to-transparent pointer-events-none" />

      <div className="container-width relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-16 mb-24">
            
            {/* Brand */}
            <div className="space-y-8 max-w-sm">
               <div className="flex items-center gap-3">
                 <div className="w-10 h-10 bg-emerald-500 rounded-full blur-xl absolute opacity-20" />
                 <h3 className="text-4xl font-black tracking-tighter relative z-10">ALLAM</h3>
               </div>
               <p className="text-gray-400 text-lg font-light leading-relaxed">
                 {lang === 'ar' 
                  ? 'ببني كباري بين "الاحتياجات الخاصة" و "الحلول الذكية". لأن كل طفل يستحق فرصة عادلة في عالم رقمي.'
                  : 'Building bridges between Special Needs and Smart Solutions. Because every child deserves a fair chance in a digital world.'}
               </p>
            </div>

            {/* Links */}
            <div className="flex flex-wrap gap-20">
               <div className="space-y-6">
                  <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-emerald-500">{lang === 'ar' ? 'خريطة الموقع' : 'Sitemap'}</h4>
                  <ul className="space-y-4 text-sm text-gray-400">
                     <li><a href="#about" className="hover:text-white hover:translate-x-2 transition-all block">{lang === 'ar' ? 'من أنا' : 'About Me'}</a></li>
                     <li><a href="#awareness" className="hover:text-white hover:translate-x-2 transition-all block">{lang === 'ar' ? 'رحلة التوعية' : 'Awareness Journey'}</a></li>
                     <li><a href="#smart-iep" className="hover:text-white hover:translate-x-2 transition-all block">{lang === 'ar' ? 'محرك الذكاء الاصطناعي' : 'AI Engine'}</a></li>
                     <li><a href="#portfolio" className="hover:text-white hover:translate-x-2 transition-all block">{lang === 'ar' ? 'قصص نجاح' : 'Success Stories'}</a></li>
                  </ul>
               </div>
               <div className="space-y-6">
                  <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-emerald-500">{lang === 'ar' ? 'تواصل معي' : 'Connect'}</h4>
                  <ul className="space-y-4 text-sm text-gray-400">
                     <li>
                        <a href="https://www.linkedin.com/in/muhammad-eid-alsayed-allam-ahmed-hammad-35577625b" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-3">
                           <Linkedin size={18} /> LinkedIn
                        </a>
                     </li>
                     <li>
                        <a href="https://x.com/alsayid_eid" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-3">
                           X (Twitter)
                        </a>
                     </li>
                     <li>
                        <a href="https://www.facebook.com/muhammad.abn.allam" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-3">
                           <Facebook size={18} /> Facebook
                        </a>
                     </li>
                  </ul>
               </div>
            </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold text-gray-600 uppercase tracking-[0.2em]">
           <p>© 2026 {lang === 'ar' ? 'محمد علام. جميع الحقوق محفوظة.' : 'Mohammed Allam. All Rights Reserved.'}</p>
           <p>{lang === 'ar' ? 'تم التصميم والبناء بالذكاء الاصطناعي' : 'Designed & Built with AI'}</p>
        </div>
      </div>
    </footer>
  );
};
