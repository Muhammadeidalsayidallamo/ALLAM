
import React from 'react';

export const Education: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  return (
    <section id="education" className="py-20 bg-[#111] text-white border-t border-white/10">
       <div className="container-width">
         <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
                <h2 className="text-[12px] font-bold tracking-[0.3em] uppercase text-gray-500 mb-8">
                  {lang === 'ar' ? 'التعليم' : 'Education'}
                </h2>
            </div>
            
            <div className="lg:col-span-2 relative border-l border-white/10 ml-3 pl-12 md:pl-16">
                <div className="group relative">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[53px] md:-left-[69px] top-2 w-4 h-4 rounded-full bg-[#111] border-2 border-emerald-500 group-hover:bg-emerald-500 group-hover:scale-125 transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />

                    <div className="space-y-4">
                        <span className="text-sm font-mono text-emerald-500 font-bold">2021 - 2025</span>
                        <h3 className="text-4xl font-bold group-hover:text-emerald-400 transition-colors">{lang === 'ar' ? 'جامعة الأزهر' : 'Al-Azhar University'}</h3>
                        <p className="text-2xl text-white/60 font-medium">
                        {lang === 'ar' ? 'بكالوريوس التربية الخاصة - قسم اللغة الإنجليزية' : 'Bachelor of Special Education - English Dept'}
                        </p>
                        <p className="text-gray-400 max-w-xl pt-4 leading-relaxed text-lg font-light">
                            {lang === 'ar' 
                            ? 'خريج جامعة الأزهر، كلية التربية الخاصة، قسم اللغة الإنجليزية. تخصص دقيق: إعاقة عقلية. دراستي لم تكن مجرد مواد أكاديمية، بل كانت رحلة بحثية تعمقت فيها في سيكولوجية الفئات الخاصة، وطرق التدريس الحديثة، واستراتيجيات الدمج الشامل.' 
                            : 'Graduate of Al-Azhar University, Faculty of Special Education, English Department. Exact Specialization: Intellectual Disability. My study was a research journey deepening into special needs psychology, modern teaching methods, and inclusive strategies.'}
                        </p>
                    </div>
                </div>
            </div>
         </div>
       </div>
    </section>
  );
};
