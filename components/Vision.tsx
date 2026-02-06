
import React from 'react';

export const Vision: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  return (
    <section className="py-32 bg-[#000] text-white overflow-hidden relative">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900/50 via-black to-black opacity-80" />
      
      <div className="container-width relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-16">
            
                <div className="inline-block">
                    <h2 className="text-[12px] font-bold tracking-[0.5em] uppercase text-emerald-500 mb-4 animate-pulse">
                        {lang === 'ar' ? 'الرؤية' : 'Vision'}
                    </h2>
                    <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50" />
                </div>

                <div className="space-y-8">
                    <h3 className="text-4xl md:text-6xl font-black leading-tight text-white tracking-tight">
                        "{lang === 'ar' 
                        ? 'كود واحد.. يفتح ألف باب.'
                        : 'One line of code.. opens a thousand doors.'}"
                    </h3>
                    
                    <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed max-w-4xl mx-auto">
                        {lang === 'ar'
                        ? 'الإتاحة التكنولوجية ليست رفاهية، بل هي حق. نحن لا نبني مجرد برمجيات، نحن نبني "كرامة رقمية" لكل طفل، لنثبت للعالم أن الإعاقة تكمن في البيئة الجامدة، لا في الإنسان.'
                        : 'Digital Accessibility is a right, not a luxury. We are building "Digital Dignity", proving that disability lies in the rigid environment, not the human.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
                    <div className="glass-panel p-8 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl -mr-10 -mt-10 transition-colors group-hover:bg-emerald-500/10" />
                         <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 text-emerald-500 group-hover:text-white transition-all duration-300">
                            <span className="text-3xl">🚀</span>
                         </div>
                         <h3 className="text-xl font-bold mb-4 text-white group-hover:text-emerald-400 transition-colors">{lang === 'ar' ? 'ابتكار جذري' : 'Radical Innovation'}</h3>
                         <p className="text-sm text-gray-400 leading-relaxed font-light">{lang === 'ar' ? 'تجاوز الحلول التقليدية إلى أفق الذكاء الاصطناعي.' : 'Transcending traditional solutions into the AI horizon.'}</p>
                    </div>
                    
                    <div className="glass-panel p-8 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl -mr-10 -mt-10 transition-colors group-hover:bg-blue-500/10" />
                         <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-500 text-blue-500 group-hover:text-white transition-all duration-300">
                            <span className="text-3xl">🤝</span>
                         </div>
                         <h3 className="text-xl font-bold mb-4 text-white group-hover:text-blue-400 transition-colors">{lang === 'ar' ? 'تصميم تشاركي' : 'Co-Design'}</h3>
                         <p className="text-sm text-gray-400 leading-relaxed font-light">{lang === 'ar' ? 'الطفل والأسرة شركاء في تصميم الحل، وليسوا مجرد مستخدمين.' : 'The child and family are partners in design, not just users.'}</p>
                    </div>

                    <div className="glass-panel p-8 hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl -mr-10 -mt-10 transition-colors group-hover:bg-purple-500/10" />
                         <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500 text-purple-500 group-hover:text-white transition-all duration-300">
                            <span className="text-3xl">⚖️</span>
                         </div>
                         <h3 className="text-xl font-bold mb-4 text-white group-hover:text-purple-400 transition-colors">{lang === 'ar' ? 'الإنصاف الرقمي' : 'Digital Equity'}</h3>
                         <p className="text-sm text-gray-400 leading-relaxed font-light">{lang === 'ar' ? 'التكنولوجيا كأداة لتحقيق العدالة الاجتماعية.' : 'Technology as a tool for social justice.'}</p>
                    </div>
                </div>
        </div>
      </div>
    </section>
  );
};
