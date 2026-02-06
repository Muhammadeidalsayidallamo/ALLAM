
import React from 'react';

export const Skills: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const groups = [
    {
      title: lang === 'ar' ? 'التربية الخاصة وتحليل السلوك' : 'Special Ed & Behavior Analysis',
      desc: lang === 'ar' 
        ? 'خبرة ميدانية عميقة في تطبيق استراتيجيات تحليل السلوك التطبيقي (ABA) وتصميم الخطط التربوية الفردية (IEP). أستخدم أدوات تقييم عالمية مثل (VB-MAPP & ABLLS-R) لتحديد نقاط القوة والضعف بدقة.'
        : 'Deep field experience in applying Applied Behavior Analysis (ABA) strategies and designing Individualized Education Plans (IEPs). Utilizing global assessment tools like VB-MAPP & ABLLS-R.',
      skills: lang === 'ar' 
        ? ['تحليل السلوك التطبيقي (ABA)', 'تصميم الخطط التربوية (IEP)', 'التكامل الحسي', 'نظام PECS', 'التدخل المبكر']
        : ['Applied Behavior Analysis (ABA)', 'IEP Design & Implementation', 'Sensory Integration Therapy', 'PECS Communication', 'Early Intervention']
    },
    {
      title: lang === 'ar' ? 'تطوير البرمجيات (Full Stack)' : 'Full Stack Development',
      desc: lang === 'ar'
        ? 'بناء منصات تعليمية تفاعلية من الصفر. التركيز على "إمكانية الوصول" (Accessibility) كمعيار أساسي، لضمان أن كل كود أكتبه قابل للاستخدام من قبل ذوي الإعاقة (WCAG 2.1 Compliant).'
        : 'Building interactive educational platforms from scratch. Focusing on Accessibility as a core standard, ensuring every line of code is usable by people with disabilities (WCAG 2.1 Compliant).',
      skills: ['React.js & Next.js', 'Node.js & Express', 'TypeScript', 'TailwindCSS', lang === 'ar' ? 'إدارة قواعد البيانات' : 'Database Management']
    },
    {
      title: lang === 'ar' ? 'الذكاء الاصطناعي والبيانات' : 'AI & Data Science',
      desc: lang === 'ar'
        ? 'توظيف خوارزميات التعلم الآلي (Machine Learning) لتحليل الأنماط السلوكية للأطفال، وإنشاء نماذج تنبؤية تساعد في اتخاذ قرارات علاجية دقيقة مبنية على البيانات.'
        : 'Leveraging Machine Learning algorithms to analyze children\'s behavioral patterns, and creating predictive models that assist in making precise, data-driven therapeutic decisions.',
      skills: lang === 'ar' 
        ? ['Python لتحليل البيانات', 'دمج تعلم الآلة', 'النمذجة التنبؤية', 'تصور البيانات السلوكية']
        : ['Python for Data Analysis', 'ML Integration', 'Predictive Modeling', 'Behavioral Data Visualization']
    },
    {
      title: lang === 'ar' ? 'التكنولوجيا المساعدة' : 'Assistive Technology',
      desc: lang === 'ar'
        ? 'القدرة على اختيار وتطوير وتكييف الحلول التقنية (Hardware & Software) لتلائم الاحتياجات الفردية لكل حالة، من أجهزة التواصل البديل إلى برامج قراءة الشاشة.'
        : 'Ability to select, develop, and adapt technical solutions (Hardware & Software) to suit individual needs, from AAC devices to screen reading software.',
      skills: lang === 'ar'
        ? ['إعداد أجهزة AAC', 'قارئات الشاشة (NVDA/JAWS)', 'أنظمة تتبع العين', 'تقنيات الوصول عبر المحولات']
        : ['AAC Devices Setup', 'Screen Readers (NVDA/JAWS)', 'Eye-Tracking Systems', 'Switch Access Tech']
    }
  ];

  return (
    <section id="skills" className="py-32 bg-[#111] text-white overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-width relative z-10">
         <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
                <div className="sticky top-32">
                    <h2 className="text-[12px] font-bold tracking-[0.3em] uppercase text-gray-500 mb-8 border-l-2 border-emerald-500 pl-4">
                    {lang === 'ar' ? 'ترسانة المهارات' : 'Skill Arsenal'}
                    </h2>
                    <h3 className="text-4xl font-bold mb-6 leading-tight">
                        {lang === 'ar' ? 'الجمع بين العلم والتكنولوجيا.' : 'Merging Science with Technology.'}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        {lang === 'ar' 
                            ? 'مجموعة أدوات متكاملة تتيح لي بناء حلول من الألف إلى الياء، بدءاً من التشخيص ووصولاً إلى البرمجة.'
                            : 'A comprehensive toolkit enabling me to build solutions from scratch, from diagnosis to coding.'}
                    </p>
                </div>
            </div>
            
            <div className={`lg:col-span-2 grid md:grid-cols-2 gap-6 ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
                {groups.map((group, i) => (
                    <div key={i} className="group glass-panel p-8 hover:border-emerald-500/50 transition-colors duration-500 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full blur-2xl -translate-y-10 translate-x-10 group-hover:bg-emerald-500/20 transition-colors" />
                        
                        <h4 className="text-xl font-bold mb-4 text-white group-hover:text-emerald-400 transition-colors relative z-10">{group.title}</h4>
                        <p className="text-sm text-gray-400 mb-8 leading-relaxed h-20 relative z-10 font-light">
                            {group.desc}
                        </p>
                        <div className="flex flex-wrap gap-2 relative z-10">
                            {group.skills.map((skill, j) => (
                                <span key={j} className="text-[10px] font-bold border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300 rounded-full hover:bg-emerald-500 hover:border-emerald-500 hover:text-white transition-all cursor-default uppercase tracking-wider shadow-sm">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </div>
    </section>
  );
};
