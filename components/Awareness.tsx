import React from 'react';
import { motion } from 'framer-motion';

export const Awareness: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const topics = [
    {
      title: lang === 'ar' ? 'صعوبات التعلم' : 'Learning Disabilities',
      content: lang === 'ar' 
        ? "صعوبات التعلم مش معناها إن الطفل قدراته محدودة أو ذكائه قليل، بالعكس! أطفال كتير عندهم صعوبات تعلم بيكونوا عباقرة ومبدعين جدًا. الفكرة كلها إن مخهم بيستقبل ويعالج المعلومات بطريقة مختلفة عن الطريقة التقليدية. دورنا هنا مش إننا نضغط عليهم عشان يكونوا زي غيرهم، لأ، دورنا نكتشف مفاتيح عقولهم ونستخدم طرق تدريس مرنة تناسب اختلافهم. لما بنفهم إن 'ديسليكسيا' أو 'عسر القراءة' هي مجرد اختلاف في المعالجة اللغوية، بنبدأ نشوف الطفل ده كمشروع فنان أو مهندس عظيم، مش طالب فاشل. الصبر والتشجيع واستخدام التكنولوجيا المساعدة هما الجناحات اللي بيطير بيها الطفل ده."
        : "Learning disabilities do not imply limited intelligence; on the contrary, many are geniuses. Their brains just process information differently. Our role is to find the keys to their minds and use flexible teaching methods.",
      images: [
        "https://i.pinimg.com/1200x/7e/19/3c/7e193cdeed39718d71162be3834bf7fa.jpg",
        "https://i.pinimg.com/736x/97/6c/6b/976c6bd8e7de989a1771f5fdc8ba49cb.jpg"
      ]
    },
    {
      title: lang === 'ar' ? 'الإعاقة الحركية' : 'Motor Disability',
      content: lang === 'ar'
        ? "الإعاقة الحركية عمرها ما كانت حاجز بيوقف الطموح، هي بس تحدي بيحتاج إرادة من حديد وتجهيزات خاصة. البطل اللي بيواجه الحياة بكرسي متحرك أو بطرف صناعي ده بيعلمنا كل يوم معنى القوة. إحنا كمتخصصين ومجتمع لازم نهيأ البيئة حواليهم، مش بس 'رامبات' وأسانسيرات، لأ، كمان تهيئة نفسية واجتماعية. التكنولوجيا الحديثة دلوقتي بقت الجسر اللي بيعدي بيهم لأي حلم.. من أول الأطراف الذكية لحد النظارات اللي بتتحكم في الكمبيوتر. الإعاقة مش في الجسم، الإعاقة في العقول اللي مش شايفة قدراتهم الجبارة."
        : "Motor disability is never a barrier to ambition, just a challenge requiring iron will. We must prepare the environment physically and socially. Modern tech is the bridge to their dreams.",
      images: [
        "https://i.pinimg.com/736x/ff/aa/7e/ffaa7e7cbea6575b02eecce9bb41ba06.jpg"
      ]
    },
    {
      title: lang === 'ar' ? 'آثار التنمر' : 'Impact of Bullying',
      content: lang === 'ar'
        ? "التنمر ده خنجر مسموم بيتغرس في نفسية الطفل وبيدمر ثقته بنفسه لسنين قدام. لما طفل يتريق على زميله عشان شكله أو طريقته في الكلام أو مشيته، هو مش بس بيضايقه، هو بيقتل فيه روح المبادرة وبيخليه ينعزل ويكره المدرسة والحياة. الآثار النفسية للتنمر ممكن توصل للاكتئاب والقلق الشديد. لازم نعلم أولادنا إن الاختلاف رحمة، وإن الكلمة الطيبة صدقة، وإن القوة الحقيقية في إنك تسند غيرك مش تكسره."
        : "Bullying is a poisoned dagger that destroys a child's self-confidence. It leads to isolation, depression, and hatred for school. We must teach that difference is mercy and kindness is strength.",
      images: [
        "https://i.pinimg.com/1200x/53/3b/20/533b20c3b10fbdfcfe3248cf8dd75c7d.jpg"
      ]
    },
    {
      title: lang === 'ar' ? 'مواجهة التنمر' : 'Facing Bullying',
      content: lang === 'ar'
        ? "مواجهة التنمر بتبدأ من البيت والمدرسة. لازم نزرع في أولادنا إنهم ما يسكتوش عن حقهم، بس بأدب وحكمة. لازم نوعي المتنمر نفسه إنه عنده مشكلة وإن سلوكه ده ضعف مش قوة. الدعم النفسي للضحية أهم مليون مرة من العقاب، لازم نحسسه بقيمته ونكبر مميزاته. المدرسة لازم تكون بيئة آمنة تمامًا، فيها قوانين صارمة ضد أي إيذاء لفظي أو بدني. إحنا كلنا مسؤولين.. أسرة، مدرسين، ومجتمع عشان نخلق جيل سوي نفسيًا."
        : "Facing bullying starts at home and school. Victims must engage with wisdom, and bullies must understand their behavior is weakness. Psychological support is key.",
      images: [
        "https://i.pinimg.com/736x/ab/77/33/ab7733fc554b82f9d7aeb509b762c00c.jpg"
      ]
    },
    {
      title: lang === 'ar' ? 'الإعاقة البصرية' : 'Visual Impairment',
      content: lang === 'ar'
        ? "فقدان البصر مش معناه فقدان البصيرة. أصحاب الإعاقة البصرية بيمتلكوا قدرات حسية وذهنية جبارة بتعوضهم عن النظر. هما بيشوفوا بقلوبهم وبيحسوا بجمال العالم بطرق مختلفة. دورنا نوفرلهم كتب برايل، برامج ناطقة، ومسارات آمنة للحركة. في عصر الذكاء الاصطناعي، الموبايل بقى 'عين' بتوصف كل حاجة حواليهم. لازم نركز على تنمية مهارات السمع واللمس عندهم عشان يقدروا يستقلوا بحياتهم ويبدعوا في مجالات زي الموسيقى، الأدب، والبرمجة كمان."
        : "Visual impairment isn't loss of insight. They see with their hearts. We must provide Braille, audio tools, and safe paths. AI is now an eye detailing the world.",
      images: [
        "https://i.pinimg.com/736x/2d/f1/34/2df134adbc4b3ef7fcbe669173956788.jpg"
      ]
    },
    {
      title: lang === 'ar' ? 'الإعاقة السمعية' : 'Hearing Impairment',
      content: lang === 'ar'
        ? "لغة الإشارة هي لغة الروح، وهي الكوبري اللي بيوصلنا بعالم الصم والبكم الجميل. الإعاقة السمعية بتخلي الشخص يركز جدًا في التفاصيل البصرية ولغة الجسد. لازم المجتمع كله يتعلم ولو مبادئ لغة الإشارة عشان نكسر حاجز العزلة. القوقعة الإلكترونية والسماعات الحديثة عملت طفرة، بس الأهم هو القبول والدمج الحقيقي في المدارس والشغل. هما ليهم صوت، وصوتهم مسموع جدًا بأفعالهم وإنجازاتهم، مش بس بكلامهم."
        : "Sign language is the soul's language. We must learn it to break isolation. Cochlear implants help, but acceptance and real inclusion are more important.",
      images: [
        "https://i.pinimg.com/736x/36/1a/d3/361ad3faefefd5b8b332f7abbf5c81b0.jpg"
      ]
    },
    {
      title: lang === 'ar' ? 'الإعاقة الذهنية' : 'Intellectual Disability',
      content: lang === 'ar'
        ? "أصحاب الإعاقة الذهنية هما 'ملائكة الأرض' بجد. قلوبهم بيضا ومشاعرهم في منتهى الصدق والبراءة. التعامل معاهم محتاج حب وصبر وتبسيط للمعلومة. الهدف مش إنهم يحفظوا مناهج معقدة، الهدف إنهم يكتسبوا مهارات الحياة اليومية ويعتمدوا على نفسهم في الأكل واللبس والتعامل. التدخل المبكر وتنمية المهارات الحسية والحركية بيفرق جدًا في تطورهم. كل خطوة صغيرة بيتعلموها هي إنجاز عظيم بنحتفل بيه كلنا."
        : "Those with intellectual disabilities are angels on earth. They need love, patience, and simplified information focused on daily life skills and independence.",
      images: [
        "https://i.pinimg.com/736x/56/4f/38/564f381371def7a5e1640b0d8fd93f59.jpg"
      ]
    },
    {
      title: lang === 'ar' ? 'اضطراب طيف التوحد' : 'Autism Spectrum',
      content: lang === 'ar'
        ? "التوحد مش مرض، هو نظام تشغيل مختلف للمخ. طفل التوحد ممكن يكون عنده ذاكرة فوتوغرافية، أو عبقرية في الأرقام، أو حس فني رهيب. مشكلتهم الأساسية بتكون في التواصل الاجتماعي وفهم المشاعر المعقدة. مفتاح التعامل معاهم هو الروتين، الوضوح، واستخدام الصور والرموز في التواصل (PECS). لازم نتقبل طريقتهم الفريدة في التعبير عن نفسهم سواء بالرفرفة أو تكرار الكلام، ونحاول ندخل عالمهم بحب عشان نقدر نخرجهم لعالمنا."
        : "Autism is a different operating system, not a disease. They may have photographic memory or genius traits. Visual communication and routine are key.",
      images: [
        "https://i.pinimg.com/736x/98/30/e6/9830e6a542904ce70ac206607209e9d7.jpg",
        "https://i.pinimg.com/736x/e1/dc/ce/e1dcce382c9bff0d9a7456db56923c74.jpg"
      ]
    },
    {
      title: lang === 'ar' ? 'متلازمة داون' : 'Down Syndrome',
      content: lang === 'ar'
        ? "متلازمة الحب والضحكة الصافية. أطفال متلازمة داون هما مصدر طاقة إيجابية لأي مكان بيكونوا فيه. عندهم قدرة اجتماعية وذكاء عاطفي عالي جدًا رغم التحديات الذهنية. الدمج معاهم بيحقق نتايج مذهلة، وبيخليهم يتطوروا لغويًا واجتماعيًا بسرعة. العضلات الدقيقة ممكن تكون ضعيفة شوية، فبنركز على العلاج الطبيعي والوظيفي. هما مش عبء، هما نعمة وهدية بتعلمنا المعنى الحقيقي للبراءة والرضا."
        : "Down Syndrome children are sources of positive energy. They include high social and emotional intelligence. Inclusion yields amazing results with them.",
      images: [
        "https://i.pinimg.com/736x/26/2f/42/262f429a7c145292029b5599b5590e4e.jpg"
      ]
    },
    {
      title: lang === 'ar' ? 'رسالة للجميع' : 'A Message to All',
      content: lang === 'ar'
        ? "يا جماعة، التربية الخاصة مش مجرد شغلانة أو تخصص دراسي، دي رسالة إنسانية عظيمة. كلنا معرضين في أي لحظة نكون مكان أي حد من الأبطال دول. الفرق الوحيد بينا وبينهم هو 'الإتاحة'. لو وفرنا بيئة دامجة وأدوات مساعدة، الفرق ده هيختفي. خلونا كلنا نكون سفراء للدمج، نحترم الاختلاف، وندعم كل أم وأب بيجاهدوا عشان ولادهم. الكلمة الحلوة بتفرق، والنظرة الرحيمة بتفرق. إحنا بيهم ومعاهم بنكمل الصورة الإنسانية."
        : "Special Education is a humanitarian mission. We are all vulnerable. Accessibility is the only difference. Let's be ambassadors for inclusion and support every striving parent.",
      images: [
        "https://i.pinimg.com/736x/e1/dc/ce/e1dcce382c9bff0d9a7456db56923c74.jpg"
      ]
    }
  ];

  return (
    <section id="awareness" className="py-32 bg-[#111] text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-0 w-full h-[800px] bg-gradient-to-b from-indigo-900/5 to-transparent skew-y-6 pointer-events-none" />

      <div className="container-width px-6 relative z-10">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-32 text-center max-w-4xl mx-auto"
        >
          <h2 className="text-[12px] font-bold tracking-[0.3em] uppercase text-emerald-500 mb-6">
            {lang === 'ar' ? 'رحلة التوعية' : 'Awareness Journey'}
          </h2>
          <h3 className="text-4xl md:text-6xl font-black text-white leading-tight">
            {lang === 'ar' ? 'فهم الاختلاف.. بداية القبول' : 'Understanding Difference.. Begins Acceptance'}
          </h3>
        </motion.div>

        <div className="space-y-32">
          {topics.map((topic, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 items-center group`}
            >
              {/* Image Section */}
              <div className="flex-1 w-full relative">
                 <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-[40px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                 <div className="relative glass-panel rounded-[40px] overflow-hidden p-2">
                   <div className="relative rounded-[32px] overflow-hidden aspect-[4/3]">
                     {topic.images.map((img, imgIdx) => (
                       <img 
                        key={imgIdx}
                        src={img} 
                        alt={topic.title} 
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                       />
                     ))}
                   </div>
                 </div>
              </div>

              {/* Text Section */}
              <div className="flex-1 space-y-8">
                 <h3 className="text-3xl md:text-5xl font-bold text-white group-hover:text-emerald-400 transition-colors">
                   {topic.title}
                 </h3>
                 <p className="text-gray-400 text-lg leading-loose font-light">
                   {topic.content}
                 </p>
                 <div className="flex gap-3">
                   <div className="w-2 h-2 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
                   <div className="w-2 h-2 rounded-full bg-blue-500/50 group-hover:bg-blue-500 transition-colors delay-75" />
                   <div className="w-2 h-2 rounded-full bg-purple-500/50 group-hover:bg-purple-500 transition-colors delay-150" />
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
