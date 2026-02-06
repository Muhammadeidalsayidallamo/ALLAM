
import React, { useState } from 'react';
import { Facebook, Linkedin } from 'lucide-react';

export const Contact: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [showWSSelector, setShowWSSelector] = useState(false);
  const [formData, setFormData] = useState({ name: '', message: '' });

  const numbers = [
    { label: lang === 'ar' ? 'فودافون' : 'Vodafone', num: '+201012379950' },
    { label: lang === 'ar' ? 'وي' : 'WE', num: '+201551659399' }
  ];

  const handleWSClick = (number: string) => {
    const text = lang === 'ar' 
      ? `أهلاً يا أستاذ محمد، أنا ${formData.name || 'زائر للموقع'}. ${formData.message}`
      : `Hello Mr. Allam, I am ${formData.name || 'a visitor'}. ${formData.message}`;
    
    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/${number.replace('+', '')}?text=${encodedText}`, '_blank');
    setShowWSSelector(false);
  };

  return (
    <section id="contact" className="py-32 bg-[#111] text-white overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-width relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          
          {/* Info Side */}
          <div>
            <h2 className="text-[12px] font-bold tracking-[0.3em] uppercase text-indigo-500 mb-8 border-l-2 border-indigo-500 pl-4">
              {lang === 'ar' ? 'تواصل معنا' : 'Contact'}
            </h2>
            <h3 className="text-5xl md:text-6xl font-black leading-tight mb-8">
              {lang === 'ar' ? 'لنبدأ معاً.' : 'Let\'s Start.'}
            </h3>
            <p className="text-xl text-gray-400 mb-12 font-light leading-relaxed">
              {lang === 'ar' 
                ? 'سواء كنت ولي أمر تبحث عن استشارة، أو مختص يرغب في تبادل الخبرات.' 
                : 'Whether you are a parent seeking consultation, or a specialist looking to share expertise.'}
            </p>

            <div className="space-y-8">
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                        {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </h4>
                    <p className="text-xl md:text-2xl font-bold hover:text-emerald-400 transition-colors cursor-pointer">muhammadeidalsayidallamo@gmail.com</p>
                </div>
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                        {lang === 'ar' ? 'الموقع' : 'Location'}
                    </h4>
                    <p className="text-xl md:text-2xl font-bold">{lang === 'ar' ? 'الزقازيق، مصر' : 'Zagazig, Egypt'}</p>
                </div>
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">{lang === 'ar' ? 'منصات التواصل' : 'Socials'}</h4>
                    <div className="flex gap-4">
                        <a href="https://www.facebook.com/muhammad.abn.allam" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 hover:scale-110 transition-all duration-300"><Facebook size={20} /></a>
                        <a href="https://x.com/alsayid_eid" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-black hover:border-white hover:scale-110 transition-all duration-300 font-bold text-xl">X</a>
                        <a href="https://www.linkedin.com/in/muhammad-eid-alsayed-allam-ahmed-hammad-35577625b" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-blue-700 hover:border-blue-700 hover:scale-110 transition-all duration-300"><Linkedin size={20} /></a>
                    </div>
                </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="glass-panel p-10 lg:p-12 relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-emerald-500/20 transition-colors duration-500" />
             
             <div className="space-y-8 relative z-10">
                <div className="group/input">
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 group-focus-within/input:text-emerald-500 transition-colors">
                        {lang === 'ar' ? 'الاسم' : 'Name'}
                    </label>
                    <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-black/50 border-b border-white/20 p-4 text-white focus:border-emerald-500 transition-all outline-none font-medium placeholder:text-white/20"
                        placeholder={lang === 'ar' ? 'اسمك الكريم' : 'Your Name'}
                    />
                </div>
                
                <div className="group/input">
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-3 group-focus-within/input:text-emerald-500 transition-colors">
                        {lang === 'ar' ? 'الرسالة' : 'Message'}
                    </label>
                    <textarea 
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-black/50 border-b border-white/20 p-4 text-white focus:border-emerald-500 transition-all outline-none font-medium resize-none placeholder:text-white/20"
                        placeholder={lang === 'ar' ? 'كيف يمكنني مساعدتك؟' : 'How can I help?'}
                    />
                </div>

                <button 
                    onClick={() => setShowWSSelector(true)}
                    className="w-full bg-white text-black py-5 font-bold uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all duration-300 mt-4 text-sm"
                >
                    {lang === 'ar' ? 'إرسال عبر واتساب' : 'Send via WhatsApp'}
                </button>
             </div>
          </div>
        </div>
      </div>

      {/* Modal for Numbers */}
      {showWSSelector && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
             <div className="bg-zinc-900 border border-white/10 p-8 w-full max-w-md relative">
                 <button 
                    onClick={() => setShowWSSelector(false)}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white"
                 >
                    ✕
                 </button>
                 <h3 className="text-2xl font-bold mb-8 text-center">{lang === 'ar' ? 'اختر الرقم' : 'Select Number'}</h3>
                 <div className="space-y-4">
                    {numbers.map((num, idx) => (
                        <button 
                           key={idx}
                           onClick={() => handleWSClick(num.num)}
                           className="w-full p-4 border border-white/10 hover:bg-white hover:text-black transition-all flex justify-between items-center group"
                        >
                            <span className="font-bold">{num.label}</span>
                            <span className="font-mono">{num.num}</span>
                        </button>
                    ))}
                 </div>
             </div>
          </div>
      )}
    </section>
  );
};
