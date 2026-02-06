import React from 'react';

export const Services: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const services = [
    {
      id: 1,
      title: lang === 'ar' ? 'الاستشارات التربوية الأسرية' : 'Family Educational Consultation',
      description: lang === 'ar' 
        ? 'بقدم خدمة استشارات شاملة مش بس للطفل، لكن للأسرة كلها. بنرسم سوا خريطة طريق واضحة لكل مرحلة عمرية، بنبدأ من فهم الاحتياجات الخاصة للطفل، وبنمر بتدريب الأهل على استراتيجيات التعامل اليومي في البيت، وصولاً للدعم النفسي عشان الأسرة تكون أول داعم وأقوى حصن للطفل. الهدف هو تحويل البيت لبيئة علاجية محفزة بتدعم تطور الطفل بشكل طبيعي ومستمر.'
        : 'Offering comprehensive consultation not just for the child, but for the entire family. We draw a clear roadmap for every developmental stage, starting from understanding specific needs, training parents on daily home strategies, to psychological support. The goal is to transform the home into a stimulating therapeutic environment that supports the child\'s natural and continuous development.',
      icon: '01'
    },
    {
      id: 2,
      title: lang === 'ar' ? 'تنمية المهارات الأكاديمية والذهنية' : 'Cognitive & Academic Development',
      description: lang === 'ar' 
        ? 'جلسات متخصصة جداً بتعتمد على أحدث برامج تنمية المهارات العالمية. بنشتغل على الذاكرة، الانتباه، والإدراك بأدوات مبتكرة، وبنؤسس الطفل أكاديمياً (قراءة، كتابة، حساب) بطرق تتناسب مع قدراته الفردية. مش بنحفظ، إحنا بنبني مهارات تفكير وحل مشكلات عشان الطفل يعتمد على نفسه ويكون عنده ثقة في قدراته العقلية.'
        : 'Highly specialized sessions based on the latest global skill development programs. We work on memory, attention, and perception using innovative tools, and establish academic foundations (reading, writing, math) in ways that suit individual abilities. We don\'t just teach rote memorization; we build critical thinking and problem-solving skills for independence and self-confidence.',
      icon: '02'
    },
    {
      id: 3,
      title: lang === 'ar' ? 'تكنولوجيا التعليم والحلول الرقمية' : 'Ed-Tech & Digital Solutions',
      description: lang === 'ar' 
        ? 'بصفتي مطور برمجيات، بدمج التكنولوجيا في خطط العلاج. بصمم تطبيقات وألعاب تعليمية مخصصة لحالة كل طفل، بتساعده يتعلم وهو بيلعب. كمان بستخدم الذكاء الاصطناعي لتحليل البيانات السلوكية وتوقع التطور، وده بيخلينا سابقين بخطوة دايماً ومتابعين التقدم بدقة متناهية.'
        : 'As a software developer, I integrate technology into treatment plans. I design educational apps and games customized for each child\'s case, helping them learn through play. I also use AI to analyze behavioral data and predict development, keeping us one step ahead and tracking progress with extreme precision.',
      icon: '03'
    },
    {
      id: 4,
      title: lang === 'ar' ? 'التدريب والتطوير المهني' : 'Professional Training & Development',
      description: lang === 'ar' 
        ? 'ورش عمل ودورات تدريبية بوجهها لزمايلي في المجال وللمعلمين في المدارس. بنقل خبرتي في دمج التكنولوجيا مع التربية الخاصة، وازاي نستخدم أدوات زي ChatGPT و AI في إعداد الخطط التربوية. هدفي إننا نرفع مستوى الخدمة المقدمة لأولادنا في كل مكان من خلال تمكين المتخصصين بأحدث الأدوات.'
        : 'Workshops and training courses for colleagues and teachers. I share my expertise in integrating technology with special education, and how to use tools like AI in preparing IEPs. My goal is to elevate the level of service provided to our children everywhere by empowering specialists with the latest tools.',
      icon: '04'
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#111] text-white">
      <div className="container-width">
        <div className="mb-20 border-t border-white/20 pt-8">
            <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-gray-500 mb-2">
                {lang === 'ar' ? 'الخبرات' : 'Expertise'}
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold">
                {lang === 'ar' ? 'ماذا أقدم؟' : 'What I Offer'}
            </h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service) => (
                <div key={service.id} className="glass-panel p-8 hover:-translate-y-2 transition-transform duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 text-6xl font-black text-white/5 font-mono select-none pointer-events-none group-hover:text-emerald-500/10 transition-colors">
                        {service.icon}
                    </div>

                    <h3 className="text-xl font-bold mb-6 pt-8 group-hover:text-emerald-400 transition-colors min-h-[3.5rem] flex items-end">
                        {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300 transition-colors">
                        {service.description}
                    </p>
                    
                    <div className="mt-8 h-1 w-12 bg-white/20 group-hover:bg-emerald-500 transition-colors duration-500 rounded-full" />
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};
