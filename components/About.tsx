
import React from 'react';
import { motion } from 'framer-motion';

export const About: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const stats = [
    { label: lang === 'ar' ? 'سنة خبرة ميدانية' : 'Years Field Work', value: '2+' },
    { label: lang === 'ar' ? 'حالة تم تشخيصها' : 'Cases Analyzed', value: '180+' },
    { label: lang === 'ar' ? 'برنامج IEP ذكي' : 'Smart IEPs', value: '250+' },
    { label: lang === 'ar' ? 'مشروع Ed-Tech' : 'Ed-Tech Projects', value: '20+' }
  ];

  return (
    <section id="about" className="py-48 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-500 rounded-full blur-[180px]" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600 rounded-full blur-[180px]" />
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-14"
          >
            <div className="inline-flex items-center gap-4 px-8 py-3 rounded-full glass border-emerald-500/20 text-emerald-400 font-black text-xs uppercase tracking-widest">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
              {lang === 'ar' ? 'فلسفتي العلمية' : 'Scientific Philosophy'}
            </div>
            
            <h2 className="text-6xl md:text-[120px] font-black text-white leading-none tracking-tighter">
              {lang === 'ar' ? 'لماذا اخترت "الكود"؟' : 'WHY I CHOSE CODE?'}
            </h2>

            <div className="space-y-10 text-slate-300 text-2xl leading-relaxed font-light">
              {lang === 'ar' ? (
                <>
                  <p className="border-r-4 border-emerald-500 pr-8">
                    أنا محمد علام، باحث في التربية الخاصة وجامعة الأزهر كانت محطتي الأولى. طول عمري بشوف إن "الإعاقة" مش في الفرد، الإعاقة الحقيقية في "الأدوات" اللي المجتمع بيقدمها ليه.
                  </p>
                  <p>
                    لما درست البرمجة، مكنتش بدرسها عشان أعمل App وخلاص.. كنت بدرسها عشان أفك شفرة العقل البشري. ليه الطفل التوحدي بيشوف العالم بشكل مختلف؟ وإزاي ممكن "كود برمجي" يكون هو المترجم اللي بيوصل صوته للعالم؟
                  </p>
                  <div className="bg-emerald-500/10 p-12 rounded-[50px] border border-emerald-500/20 shadow-2xl italic text-emerald-100 relative group overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-blue-500" />
                    "أؤمن أن المستقبل ليس في التعليم التقليدي، بل في 'التكنولوجيا الشاملة'. نحن لا نبني مجرد تطبيقات؛ نحن نبني جسوراً لعقول تركها العالم خلفه."
                  </div>
                  <p>
                    في مدرسة التربية الفكرية بالزقازيق، قدرت أحول الفصول التقليدية لمختبرات ذكية. بستخدم الـ AI عشان أحلل سلوك الطفل وأعرف هو محتاج إيه قبل ما يتكلم. دي رسالتي، وده اللي هتلاقيه في كل سطر كود بكتبه.
                  </p>
                </>
              ) : (
                <>
                  <p className="border-l-4 border-emerald-500 pl-8">
                    I am Mohammed Allam. As a Special Education researcher, I believe disability isn't in the individual; it's in the tools we provide.
                  </p>
                  <p>
                    I didn't learn to code for apps; I learned to decode the human mind. How can a line of code be the translator for an autistic child?
                  </p>
                  <div className="bg-emerald-500/10 p-12 rounded-[50px] border border-emerald-500/20 shadow-2xl italic text-emerald-100">
                    "I believe the future isn't in traditional teaching; it's in Inclusive Tech. We are building minds, and code is our blueprint."
                  </div>
                </>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-white/5">
              {stats.map((s, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-5xl font-black text-white">{s.value}</div>
                  <div className="text-[9px] text-emerald-500 font-black uppercase tracking-widest opacity-70">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative sticky top-32"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-blue-600/20 blur-[100px] rounded-full" />
            <div className="relative glass p-6 rounded-[80px] border border-white/10 group overflow-hidden">
                <img 
                  src="https://i.pinimg.com/736x/fb/ff/bc/fbffbc7c0be4df6257ea82cc7c236782.jpg" 
                  className="w-full h-auto rounded-[70px] grayscale group-hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105" 
                  alt="Mohammed Allam Strategy" 
                />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="absolute bottom-16 left-16 right-16 text-white translate-y-20 group-hover:translate-y-0 transition-all duration-700">
                 <p className="text-3xl md:text-4xl font-black italic tracking-tighter leading-tight">
                    {lang === 'ar' 
                      ? '"البرمجة هي تجسيد رقمي للتعاطف الإنساني."' 
                      : '"Coding is empathy in digital form."'}
                 </p>
               </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
