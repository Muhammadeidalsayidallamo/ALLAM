
import React from 'react';

export const Experience: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const experiences = [
    {
      role: lang === 'ar' ? 'أخصائي تربية خاصة أول' : 'Senior Special Education Specialist',
      company: lang === 'ar' ? 'مدرسة التربية الفكرية بالزقازيق' : 'Zagazig Intellectual Education School',
      period: lang === 'ar' ? '٢٠٢٣ - الآن' : '2023 - Present',
      description: lang === 'ar' 
        ? 'مسؤول عن إدارة التقييمات النفسية والتربوية باستخدام مقاييس عالمية مثل (Stanford-Binet 5). أقوم بقيادة فريق العمل في تصميم وتنفيذ الخطط التربوية الفردية (IEP) لأكثر من 50 طالب سنوياً، مع التركيز على دمج التكنولوجيا المساعدة داخل الفصول لتعزيز الاستقلالية والتواصل الفعال للطلاب ذوي الإعاقات الذهنية والتوحد.'
        : 'Responsible for managing psycho-educational assessments using global scales like Stanford-Binet 5. Leading the team in designing and implementing Individualized Education Plans (IEPs) for over 50 students annually, focusing on integrating assistive technology in classrooms to enhance independence and effective communication for students with intellectual disabilities and autism.'
    },
    {
      role: lang === 'ar' ? 'مطور حلول تكنولوجية تعليمية (Ed-Tech)' : 'Ed-Tech Solutions Architect',
      company: lang === 'ar' ? 'عمل حر وبحث علمي' : 'Freelance & Research',
      period: lang === 'ar' ? '٢٠٢١ - الآن' : '2021 - Present',
      description: lang === 'ar'
        ? 'العمل على سد الفجوة بين التكنولوجيا والتربية الخاصة من خلال تطوير تطبيقات ويب وتطبيقات هواتف ذكية تخدم العملية التعليمية. قمت ببناء منصات لتحليل البيانات السلوكية (Behavioral Data Analysis) تساعد الأخصائيين وأولياء الأمور على تتبع تقدم الطفل بدقة، بالإضافة لتطوير أدوات تقييم تفاعلية تجعل عملية الاختبار أقل توتراً وأكثر دقة للأطفال.'
        : 'Bridging the gap between technology and special education by developing web and mobile apps that serve the educational process. Built platforms for Behavioral Data Analysis helping specialists and parents track child progress precisely, in addition to developing interactive assessment tools that make testing less stressful and more accurate for children.'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-[#111] text-white border-t border-white/10">
      <div className="container-width">
        <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
                <h2 className="text-[12px] font-bold tracking-[0.3em] uppercase text-gray-500 mb-8">
                {lang === 'ar' ? 'الخبرة' : 'Experience'}
                </h2>
            </div>
            
            <div className="lg:col-span-2 space-y-12 relative border-l border-white/10 ml-3 pl-12 md:pl-16">
            {experiences.map((exp, i) => (
                <div key={i} className="group relative">
                    {/* Timeline Dot */}
                    <div className="absolute -left-[53px] md:-left-[69px] top-2 w-4 h-4 rounded-full bg-[#111] border-2 border-emerald-500 group-hover:bg-emerald-500 group-hover:scale-125 transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                    
                    <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-4">
                        <h3 className="text-3xl font-bold text-white group-hover:text-emerald-400 transition-colors">{exp.role}</h3>
                        <span className="text-sm font-mono text-emerald-500 mt-2 md:mt-0 font-bold">{exp.period}</span>
                    </div>
                    
                    <div className="text-xl text-white/60 mb-6 font-medium">{exp.company}</div>
                    <p className="text-gray-400 max-w-2xl leading-relaxed text-lg font-light">
                        {exp.description}
                    </p>
                </div>
            ))}
            </div>
        </div>
      </div>
    </section>
  );
};
