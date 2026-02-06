
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CaseStudy {
  id: number;
  title: string;
  titleEn: string;
  category: string;
  image: string;
  icon: string;
  analysis: string;
}

export const Portfolio: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [selected, setSelected] = useState<CaseStudy | null>(null);

  const cases: CaseStudy[] = [
    {
      id: 1,
      title: "اضطراب طيف التوحد",
      titleEn: "Autism Spectrum",
      category: lang === 'ar' ? 'تحليل' : 'Analysis',
      image: "https://i.pinimg.com/736x/98/30/e6/9830e6a542904ce70ac206607209e9d7.jpg",
      icon: "🧩",
      analysis: lang === 'ar' ? 'تحليل شامل وسلوك تكيفي.' : 'Comprehensive analysis and adaptive behavior.'
    },
    {
      id: 2,
      title: "متلازمة داون",
      titleEn: "Down Syndrome",
      category: lang === 'ar' ? 'تطوير' : 'Development',
      image: "https://i.pinimg.com/736x/26/2f/42/262f429a7c145292029b5599b5590e4e.jpg",
      icon: "💙",
      analysis: lang === 'ar' ? 'تنمية المهارات الاستقلالية.' : 'Independence skill development.'
    },
    {
      id: 3,
      title: "صعوبات التعلم",
      titleEn: "Learning Disabilities",
      category: lang === 'ar' ? 'تعليم' : 'Education',
      image: "https://i.pinimg.com/1200x/7e/19/3c/7e193cdeed39718d71162be3834bf7fa.jpg",
      icon: "📚",
      analysis: lang === 'ar' ? 'استراتيجيات تعليمية متقدمة.' : 'Advanced educational strategies.'
    },
    // ... (Keep other items similarly simplified if needed, or mapping strictly to visual layout)
  ];

  return (
    <section id="portfolio" className="py-32 bg-[#111] text-white overflow-hidden relative">
       {/* Background Decor */}
       <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-width relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
                <h2 className="text-[12px] font-bold tracking-[0.3em] uppercase text-gray-500 mb-4 border-l-2 border-indigo-500 pl-4">
                    {lang === 'ar' ? 'الأعمال' : 'Portfolio'}
                </h2>
                <h3 className="text-4xl md:text-6xl font-bold leading-none">
                    {lang === 'ar' ? 'قصص نجاح' : 'Success Stories'}
                </h3>
            </div>
            <a href="#" className="btn-outline hidden md:block">
                {lang === 'ar' ? 'عرض الكل' : 'View All'}
            </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map((item) => (
            <motion.div 
                key={item.id} 
                layoutId={`card-${item.id}`}
                onClick={() => setSelected(item)}
                className="group relative h-[500px] rounded-3xl overflow-hidden cursor-pointer border border-white/10"
            >
               <img 
                 src={item.image} 
                 alt={item.titleEn} 
                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
               
               <div className="absolute bottom-0 left-0 w-full p-8">
                  <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-2">{item.category}</div>
                  <h4 className="text-3xl font-bold text-white mb-2">{lang === 'ar' ? item.title : item.titleEn}</h4>
                  <p className="text-sm text-gray-300 line-clamp-2 opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.analysis}
                  </p>
                  
                  <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-y-4 group-hover:translate-y-0">
                    <span>{lang === 'ar' ? 'اقرأ الحالة' : 'Read Case'}</span>
                    <span className="bg-white text-black rounded-full w-6 h-6 flex items-center justify-center">→</span>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }}
                    onClick={() => setSelected(null)}
                    className="absolute inset-0 bg-black/90 backdrop-blur-md"
                />
                
                <motion.div 
                    layoutId={`card-${selected.id}`}
                    className="bg-[#111] w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 relative z-10"
                >
                    <div className="relative h-[400px]">
                        <img src={selected.image} className="w-full h-full object-cover" alt="cover" />
                        <button 
                            onClick={() => setSelected(null)}
                            className="absolute top-8 right-8 bg-black/50 hover:bg-black text-white p-2 rounded-full backdrop-blur-md transition-colors"
                        >
                            ✕
                        </button>
                        <div className="absolute bottom-0 left-0 w-full p-12 bg-gradient-to-t from-[#111] to-transparent">
                            <span className="text-emerald-500 font-bold uppercase tracking-widest text-sm mb-2 block">{selected.category}</span>
                            <h2 className="text-5xl font-bold">{lang === 'ar' ? selected.title : selected.titleEn}</h2>
                        </div>
                    </div>

                    <div className="p-12 grid md:grid-cols-3 gap-12">
                        <div className="md:col-span-2 space-y-8">
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">{lang === 'ar' ? 'التحدي' : 'The Challenge'}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {lang === 'ar' 
                                        ? 'واجه هذا الطفل صعوبات كبيرة في التكيف مع البيئة المدرسية التقليدية، مما أدى إلى نوبات غضب متكررة وانعزال اجتماعي. الأدوات التقليدية لم تكن كافية لفهم محفزات سلوكه.'
                                        : 'This child faced significant difficulties adapting to the traditional school environment, leading to frequent tantrums and social isolation. Traditional tools were insufficient to understand his behavioral triggers.'}
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">{lang === 'ar' ? 'الحل التقني' : 'Technical Solution'}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {lang === 'ar'
                                        ? 'تم تصميم برنامج تدخل مبني على البيانات باستخدام تطبيق مخصص يجمع بيانات السلوك اليومية. خوارزميات التحليل كشفت عن أنماط حسية محددة، مما ساعدنا في تصميم بيئة تعليمية مخصصة.'
                                        : 'A data-driven intervention program was designed using a custom app to collect daily behavioral data. Analysis algorithms revealed specific sensory patterns, helping us design a tailored learning environment.'}
                                </p>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white mb-4 border-b border-white/10 pb-2">{lang === 'ar' ? 'النتيجة' : 'The Result'}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {lang === 'ar'
                                        ? 'انخفاض نوبات الغضب بنسبة 85% خلال 3 أشهر، وتحسن ملحوظ في المشاركة الاجتماعية. الطفل الآن قادر على التعبير عن احتياجاته باستخدام وسيلة تواصل بديلة.'
                                        : '85% reduction in tantrums within 3 months, and significant improvement in social participation. The child is now able to express needs using an alternative communication method.'}
                                </p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">
                                    {lang === 'ar' ? 'الجدول الزمني' : 'Timeline'}
                                </span>
                                <span className="block text-xl font-bold">
                                    {lang === 'ar' ? '٣ أشهـر' : '3 Months'}
                                </span>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">
                                    {lang === 'ar' ? 'الأدوات المستخدمة' : 'Tools Used'}
                                </span>
                                <span className="block text-xl font-bold">
                                    {lang === 'ar' ? 'تحليل سلوك، تطبيق محمول' : 'ABA, React Native App'}
                                </span>
                            </div>
                            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
                                <span className="block text-xs text-gray-500 uppercase tracking-widest mb-1">
                                    {lang === 'ar' ? 'الأثر' : 'Impact'}
                                </span>
                                <span className="block text-xl font-bold text-emerald-500">
                                    {lang === 'ar' ? 'مرتفع' : 'High'}
                                </span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        )}
      </AnimatePresence>
    </section>
  );
};
