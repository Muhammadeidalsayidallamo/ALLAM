import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Gallery: React.FC<{ lang: "ar" | "en" }> = ({ lang }) => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    {
      url: "https://i.pinimg.com/736x/10/b6/7a/10b67a4435d9d7acd1d53a0e4d58fd1a.jpg",
      title: lang === "ar" ? "قوة الإرادة" : "Willpower",
      desc: lang === "ar"
          ? "شوف النظرة دي.. دي مش نظرة ضعف، دي نظرة تحدي بتقول أنا هنا وهقدر. الإعاقة الحقيقية عمرها ما كانت في الجسم، الإعاقة في اللي بييأس. البطل ده بيعلمنا إن العزيمة بتكسر أي حاجز."
          : "Look at this gaze.. it speaks challenge and ability. True disability is despair; this hero teaches us determination."
    },
    {
      url: "https://i.pinimg.com/736x/da/92/c0/da92c0822d00a3836be0ff75dd6921ad.jpg",
      title: lang === "ar" ? "براءة وفهم" : "Innocence & Understanding",
      desc: lang === "ar"
          ? "اللحظة اللي الطفل بيبصلك فيها وبيحس إنك فاهمه، دي بالدنيا وما فيها. التواصل البصري ده لغة كاملة، بيقول: (أنا بحبك، أنا حاسس بالأمان). إحنا هنا عشان نترجم النظرات دي لأفعال."
          : "The moment a child feels understood is priceless. Eye contact is a language saying: I feel safe. We are here to translate that."
    },
    {
      url: "https://i.pinimg.com/736x/9a/55/5f/9a555f7819fa46ba10950986aea7edb6.jpg",
      title: lang === "ar" ? "خطوات واثقة" : "Confident Steps",
      desc: lang === "ar"
          ? "كل خطوة بيمشيها الطفل في طريق التعلم هي انتصار عظيم. المشوار ممكن يكون طويل، بس بالأمل والصبر كل شيء بيبقى ممكن. إيد في إيد هنوصل لبر الأمان."
          : "Every step in learning is a victory. The journey may be long, but with hope and patience, everything is possible."
    },
    {
      url: "https://i.pinimg.com/736x/50/75/5a/50755a8a19573b27afbb37e02ef028d0.jpg",
      title: lang === "ar" ? "لمسة حنان" : "A Caring Touch",
      desc: lang === "ar"
          ? "الحضن والدعم النفسي هو العلاج الأول لأي طفل. قبل الجلسات والتدريبات، لازم نحسسهم إنهم محبوبين ومقبولين زي ما هما. الحب هو الوقود اللي بيحرك طاقاتهم الكامنة."
          : "Hugs and support are the first therapy. Before training, they must feel loved and accepted. Love fuels their potential."
    },
    {
      url: "https://i.pinimg.com/736x/06/32/8e/06328ea655d491e293463b30ec56bbbf.jpg",
      title: lang === "ar" ? "فن وإبداع" : "Art & Creativity",
      desc: lang === "ar"
          ? "الألوان والرسم بتفتح شبابيك لنفوسهم اللي مليانة جمال. ساعات اللي مبيقدروش يقولوه بالكلام، بيرسموه بكل صدق. الفن لغة عالمية بتخرج أحلى ما فيهم."
          : "Colors and art open windows to their beautiful souls. What they can't say in words, they express in genuine art."
    },
    {
      url: "https://i.pinimg.com/736x/b5/2a/24/b52a24e95089a1c12ca8f34d8c442de4.jpg",
      title: lang === "ar" ? "فرحة النجاح" : "Joy of Success",
      desc: lang === "ar"
          ? "مفيش أجمل من ضحكة طفل لما ينجح يركب بازل أو يكتب حرف. الفرحة دي بتدينا طاقة نكمل وتعرفنا إن تعبنا مراحش هدر. كل إنجاز صغير هو عيد لينا."
          : "Nothing beats a child's smile when solving a puzzle. That joy fuels us and validates our efforts. Every small win is a celebration."
    },
    {
      url: "https://i.pinimg.com/736x/2c/a8/5f/2ca85f3fd027aa888f05ee065c3ce1c4.jpg",
      title: lang === "ar" ? "تكنولوجيا المستقبل" : "Future Tech",
      desc: lang === "ar"
          ? "التكنولوجيا مش رفاهية، دي حق وضرورة. لما نشوف طفل بيستخدم التابلت عشان يتعلم، بنعرف إن المستقبل لسه فيه خير وإن الأدوات دي اتعملت عشانهم."
          : "Tech is a right, not a luxury. Seeing a child learn with a tablet confirms a bright future where tools serve them."
    },
    {
      url: "https://i.pinimg.com/1200x/28/73/a6/2873a6e7dcd089bbebb8d602724645e8.jpg",
      title: lang === "ar" ? "تركيز عميق" : "Deep Focus",
      desc: lang === "ar"
          ? "بص على التركيز في الملامح، ده دليل على إن العقل شغال بيبني وصلات عصبية جديدة. إحنا وظيفتنا نهيأ الجو المناسب عشان التركيز ده يتحول لمهارة دايمة."
          : "Look at that focus; neural connections are building. Our job is to create the environment for this focus to become a skill."
    },
    {
      url: "https://i.pinimg.com/736x/a5/9b/ae/a59bae489a2dc43e72895f535afd8871.jpg",
      title: lang === "ar" ? "طاقة اللعب" : "Playful Energy",
      desc: lang === "ar"
          ? "اللعب هو شغل الطفل الشاغل، ومن خلاله بيتعلم كل حاجة عن الحياة. احنا بندمج اللعب بالعلاج عشان النتيجة تكون أسرع وأمتع. الضحكة وقت اللعب علاج."
          : "Play is a child's work and learning method. We blend play with therapy for faster, more enjoyable results. Laughter is therapy."
    },
    {
      url: "https://i.pinimg.com/1200x/eb/42/20/eb4220fb3599f8e6d4f3c878526113a4.jpg",
      title: lang === "ar" ? "مشاركة وتفاعل" : "Engagement",
      desc: lang === "ar"
          ? "المشاركة مع الأقران بتبني مهارات اجتماعية مفيش كتاب يقدر يعلمها. وجودهم وسط مجموعة بيعلمهم التعاون والمحبة وإنهم جزء مهم من المجتمع."
          : "Peer engagement builds social skills no book can teach. Being in a group teaches cooperation, love, and belonging."
    },
    {
      url: "https://i.pinimg.com/736x/b1/d6/37/b1d637ed7e96dde084f7679019267694.jpg",
      title: lang === "ar" ? "نظرة للمستقبل" : "Future Vision",
      desc: lang === "ar"
          ? "عينيهم شايفة بكرة أحلى من النهاردة. واحنا مسؤولين قدام ربنا إننا نحقق الرؤية دي ونخلي بكرة ده واقع جميل وعادل لكل طفل مميز."
          : "Their eyes see a better tomorrow. We are responsible for making that vision a beautiful, fair reality for every special child."
    },
    {
      url: "https://i.pinimg.com/1200x/f7/5c/aa/f75caa04f9c9207520e82a3f092f34de.jpg",
      title: lang === "ar" ? "هدوء وسكينة" : "Peace & Serenity",
      desc: lang === "ar"
          ? "في وسط دوشة العالم، محتاجين لحظات هدوء نعيد فيها ترتيب أفكارنا. الأطفال دول بيعلمونا إن السعادة في البساطة وإن الراحة النفسية أهم كنز."
          : "Amidst global noise, we need simple calm. These children teach us that happiness is simplicity and peace of mind is the treasure."
    }
  ];

  return (
    <section className="py-32 px-6 bg-[#0B1221] relative overflow-hidden bg-grain">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-indigo-900/10 to-transparent pointer-events-none" />

      <h2 className="text-5xl md:text-7xl font-black text-white text-center mb-24 tracking-tighter relative z-10">
        {lang === "ar" ? "لحظات فارقة" : "Defining Moments"}
      </h2>
      <div className="max-w-7xl mx-auto columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 relative z-10">
        {images.map((img, idx) => (
          <div
            key={idx}
            className="break-inside-avoid relative group overflow-hidden cursor-pointer border border-white/10 hover:border-emerald-500/50 transition-colors rounded-2xl"
            onClick={() => setSelectedImage(idx)}
          >
            <img
              src={img.url}
              alt={img.title}
              className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                {img.title}
              </h3>
              <p className="text-emerald-400 text-xs font-mono translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {lang === 'ar' ? 'اضغط للتكبير' : 'CLICK TO EXPAND'}
              </p>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/98 backdrop-blur-xl flex flex-col items-center justify-center p-4 md:p-8"
            onClick={() => setSelectedImage(null)}
          >
            {/* Professional Close Button */}
            <button 
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
              className="absolute top-8 right-8 z-[10000] group flex items-center gap-3 pr-2 pl-6 py-2 bg-white/5 border border-white/10 hover:bg-white hover:border-white rounded-full text-white hover:text-black transition-all duration-300"
            >
              <span className="font-bold tracking-wide text-sm">{lang === 'ar' ? 'إغلاق' : 'CLOSE'}</span>
              <div className="bg-white group-hover:bg-black text-black group-hover:text-white p-1.5 rounded-full transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </div>
            </button>

            {/* Content Container */}
            <div 
              className="w-full h-full max-w-7xl flex flex-col items-center justify-center gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Image Viewer - Guaranteed Full Visibility */}
              <div className="relative flex-1 w-full min-h-0 flex items-center justify-center">
                 <img
                  src={images[selectedImage].url}
                  className="max-h-full max-w-full object-contain drop-shadow-2xl rounded-lg"
                  alt={images[selectedImage].title}
                />
              </div>

              {/* Caption Card */}
              <div className="shrink-0 w-full max-w-3xl bg-slate-900/50 border border-white/10 p-6 rounded-2xl text-center backdrop-blur-xl">
                 <h3 className="text-2xl font-bold text-white mb-2">{images[selectedImage].title}</h3>
                 <p className="text-slate-300 font-light">{images[selectedImage].desc}</p>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
