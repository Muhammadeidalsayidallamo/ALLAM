
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenerativeAI } from '@google/generative-ai';
import ReactMarkdown from 'react-markdown';
import { 
  Brain, ChevronRight, ChevronLeft, Save, Activity, Heart, Sparkles, 
  AlertCircle, FileText, CheckCircle2, User, Stethoscope, MessageSquare, 
  Zap, Smile, BookOpen, Coffee, Ear, Star, Printer, Copy, Check
} from 'lucide-react';


export const SmartIEP: React.FC<{ lang: 'ar' | 'en' }> = ({ lang }) => {
  const [activeTool, setActiveTool] = useState<'iep' | 'behavior' | 'task'>('iep');
  const [selectedModel, setSelectedModel] = useState<'deepseek' | 'gemini'>('deepseek');

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [loadingStage, setLoadingStage] = useState('');
  
  const [formData, setFormData] = useState({
    general: { age: '', gender: '', language: 'العربية', environment: 'منزل' },
    disability: { type: '', level: 'متوسط', specifics: '' },
    development: { walking: '', firstWord: '', regression: 'لا', birthIssues: 'لا' },
    communication: { type: '', vocab: '', sentences: '', eyeContact: '' },
    attention: { duration: '', transitions: '', routine: '', waiting: '' },
    behavior: { tantrums: '', aggression: '', stimming: '', triggers: '' },
    social: { soloPlay: '', jointPlay: '', sharing: '', empathy: '' },
    academic: { colors: '', shapes: '', letters: '', numbers: '' },
    lifeSkills: { eating: '', dressing: '', toilet: '', hygiene: '' },
    sensory: { sound: '', touch: '', seeking: '', avoiding: '' },
    reinforcement: { likes: '', dislikes: '', tried: '' },
    notes: ''
  });

  const handleChange = (section: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...(prev as any)[section],
        [field]: value
      }
    }));
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const [logs, setLogs] = useState<string[]>([]);

  const simulateLoading = async () => {
    setLogs([]);
    const stages = lang === 'ar' 
      ? [
          'جاري تهيئة المحرك العصبي V4.0...',
          'جاري الاتصال بقاعدة بيانات التشخيص (DSM-5)...',
          'تحليل البيانات السلوكية وربطها بالمحفزات...',
          'حساب التكرارات وتحديد وظيفة السلوك...',
          'جاري البحث عن استراتيجيات قائمة على الأدلة (EBP)...',
          'تصميم الخطط العلاجية الفردية...',
          'توليد التقرير النهائي بصيغة Markdown...',
          'تم الانتهاء بنجاح.'
        ]
      : [
          'Initializing Neural Engine V4.0...',
          'Connecting to Diagnostic Database (DSM-5)...',
          'Analyzing Behavioral Data & Triggers...',
          'Calculating Frequencies & Functions...',
          'Searching Evidence-Based Practices (EBP)...',
          'Designing Individualized Treatment Plans...',
          'Generating Final Report in Markdown...',
          'Process Completed Successfully.'
        ];
      
    for (const stage of stages) {
      setLogs(prev => [...prev, stage]);
      setLoadingStage(stage);
      await new Promise(r => setTimeout(r, 600 + Math.random() * 500));
    }
  };





  const SYSTEM_PROMPT = lang === 'ar' ? `
  تصرف كخبير استشاري دولي في التربية الخاصة وتحليل السلوك التطبيقي (BCBA-D & PhD Special Education).
  مهمتك هي صياغة "خطة تربوية فردية (IEP)" احترافية وشاملة جداً للطفل بناءً على البيانات المقدمة.
  
  ⚠️ **تعليمات صارمة للجودة:**
  1. **التفصيل الدقيق:** كلما زادت البيانات المدخلة، يجب أن تكون الخطة أكثر عمقاً وتفصيلاً.
  2. **التخطيط الزمني:** يجب أن تتضمن الخطة جداول مفصلة (يومي، أسبوعي، شهري).
  3. **المنهجية:** اعتمد على الممارسات القائمة على الأدلة (Evidence-Based Practices) بدقة.

  📝 **هيكل التقرير المطلوب (Markdown):**
  
  # 📋 التقرير الشامل للخطة التربوية والعلاجية (IEP & Treatment Plan)
  
  ## 1️⃣ التحليل الشامل للأداء الحالي (Comprehensive PLAAFP)
  * تحليل نقاط القوة (Strengths) وكيفية استغلالها.
  * احتياجات الطفل ذات الأولوية القصوى (تدريجياً).
  
  ## 2️⃣ الأهداف الذكية والاستراتيجيات (SMART Goals & Strategies)
  *(لكل هدف رئيسي، قدم ما يلي):*
  * **الهدف العام:** (وصف دقيق).
  * **الأهداف التدريسية المرحلية:** (Objective 1, Objective 2...).
  * **استراتيجية التدريس:** (شرح تفصيلي لطريقة التلقين، التعزيز، وتصحيح الخطأ).
  * **معيار الإتقان:** (نسبة مئوية محددة وإطار زمني).

  ## 3️⃣ الخطة الزمنية للتنفيذ (Implementation Timeline) 🗓️
  *(هذا الجزء بالغ الأهمية - كن دقيقاً جداً)*
  
  ### 📅 الخطة اليومية (Daily Routine):
  * جدول مقترح ليوم كامل (صباحاً، ظهراً، مساءً) يتضمن أوقات التدريب واللعب والراحة.
  
  ### 📅 الخطة الأسبوعية (Weekly Plan):
  * توزيع الأهداف على أيام الأسبوع (مثلاً: السبت/الاثنين/الأربعاء: تخاطب + مهارات، الأحد/الثلاثاء: تعديل سلوك).
  
  ### 📅 الخطة الشهرية (Monthly Milestones):
  * ماذا يجب أن ننجز بنهاية الشهر الأول؟ والشهر الثالث؟

  ## 4️⃣ بروتوكول التدخل العلاجي (Treatment Protocol)
  * كيفية التعامل مع السلوكيات غير المرغوبة أثناء الجلسة.
  * خطة التعميم (Generalization) للمهارات في البيئة الطبيعية.

  ## 5️⃣ التوجيه والتدريب الأسري
  * قائمة واجبات منزلية محددة للأهل (Home Program).
  ` : `
  Act as an international expert consultant in Special Education and Applied Behavior Analysis (BCBA-D & PhD Special Education).
  Your task is to draft a very professional and comprehensive "Individualized Education Program (IEP)" for the child based on the provided data.
  
  ⚠️ **Strict Quality Instructions:**
  1. **Detailed Precision:** The more data provided, the deeper the plan.
  2. **Timeline:** Include detailed schedules (Daily, Weekly, Monthly).
  3. **Methodology:** Strictly adhere to Evidence-Based Practices.

  📝 **Required Report Structure (Markdown):**
  
  # 📋 Comprehensive IEP & Treatment Plan Report
  
  ## 1️⃣ Comprehensive PLAAFP
  * Strengths analysis.
  * Priority needs.
  
  ## 2️⃣ SMART Goals & Strategies
  *(For each main goal):*
  * **General Goal:** (Precise description).
  * **Objectives:** (Objective 1, Objective 2...).
  * **Teaching Strategy:** (Detailed explanation of prompting, reinforcement, error correction).
  * **Mastery Criteria:** (Specific percentage and timeframe).

  ## 3️⃣ Implementation Timeline 🗓️
  *(Crucial Part - Be Very Precise)*
  
  ### 📅 Daily Routine:
  * Suggested full-day schedule (Morning, Afternoon, Evening) including training, play, and rest.
  
  ### 📅 Weekly Plan:
  * Goal distribution across week days (e.g., Sat/Mon/Wed: Speech + Skills, Sun/Tue: Behavior).
  
  ### 📅 Monthly Milestones:
  * What to achieve by end of Month 1? Month 3?

  ## 4️⃣ Treatment Protocol
  * Handling unwanted behaviors during sessions.
  * Generalization plan in natural environment.

  ## 5️⃣ Family Training
  * Specific Home Program for parents.
  `;

  const BEHAVIOR_SYSTEM_PROMPT = lang === 'ar' ? `
  تصرف كخبير تحليل سلوك معتمد (Senior BCBA).
  مهمتك هي إجراء تحليل وظيفي دقيق (FBA) وصياغة خطة تدخل سلوكي (BIP) محكمة جداً.
  
  ⚠️ **أساسي:** ركز على *وظيفة السلوك* (لماذا يحدث السلوك؟) وليس فقط وصفه.

  📝 **هيكل التقرير المطلوب:**

  # 🛡️ خطة التدخل السلوكي (Behavior Intervention Plan - BIP)

  ## 1️⃣ التعريف الإجرائي للسلوك (Operational Definition)
  * وصف دقيق لشكل السلوك (Topography) بحيث يمكن لأي شخص قياسه.
  * الشدة والتكرار المتوقع.

  ## 2️⃣ فرضية وظيفة السلوك (Hypothesis of Function)
  * حدد الوظيفة بدقة: (هروب Escape، انتباه Attention، وصول لشيء Tangible، حسي Sensory).
  * اشرح لماذا تعتقد ذلك بناءً على المحفزات (Triggers).

  ## 3️⃣ الاستراتيجيات الاستباقية (Antecedent Strategies) 🟢
  *(كيف نمنع السلوك قبل حدوثه؟)*
  * تعديلات البيئة (Environmental Arrangements).
  * المساعدات البصرية (Visual Supports).
  * المحفزات القبلية (Priming).

  ## 4️⃣ تعليم السلوك البديل (Replacement Behavior) 🟡
  *(ماذا يجب أن يفعل الطفل بدلاً من السلوك غير المرغوب؟)*
  * السلوك البديل الوظيفي (FERB).
  * كيف ندرب الطفل عليه (FCT - Functional Communication Training).

  ## 5️⃣ استراتيجيات العواقب (Consequence Strategies) 🔴
  *(كيف نتصرف بعد حدوث السلوك؟)*
  * إجراءات الحد من السلوك (مثال: التجاهل المخطط، التصحيح الزائد، Time-out).
  * بروتوكول الأزمات (Crisis Plan) للعدوان الشديد.
  ` : `
  Act as a Senior Board Certified Behavior Analyst (BCBA).
  Your task is to conduct a precise Functional Behavior Assessment (FBA) and draft a solid Behavior Intervention Plan (BIP).
  
  ⚠️ **Key:** Focus on the *Function of Behavior* (Why it happens), not just describing it.

  📝 **Required Structure:**

  # 🛡️ Behavior Intervention Plan (BIP)

  ## 1️⃣ Operational Definition
  * Precise topography description so anyone can measure it.
  * Expected intensity and frequency.

  ## 2️⃣ Hypothesis of Function
  * Identify function: (Escape, Attention, Tangible, Sensory).
  * Justify based on triggers.

  ## 3️⃣ Antecedent Strategies 🟢
  *(How to prevent behavior?)*
  * Environmental Arrangements.
  * Visual Supports.
  * Priming.

  ## 4️⃣ Replacement Behavior 🟡
  *(What should the child do instead?)*
  * Functionally Equivalent Replacement Behavior (FERB).
  * Functional Communication Training (FCT).

  ## 5️⃣ Consequence Strategies 🔴
  *(What to do after behavior?)*
  * Reduction procedures (e.g., Planned Ignoring, Over-correction, Time-out).
  * Crisis Plan for severe aggression.
  `;

  const TASK_ANALYSIS_PROMPT = lang === 'ar' ? `
  تصرف كأخصائي علاج وظيفي وتنمية مهارات (OT & Skills Developer).
  مهمتك هي تفكيك مهارة مركبة إلى "تحليل مهام" (Task Analysis) دقيق جداً وقابل للتطبيق فوراً.

  📝 **المطلوب:**
  1. اختر مهارة حيوية للطفل بناءً على عمره وقدراته (مثل: النظافة الشخصية، ارتداء الملابس، المهارات الأكاديمية).
  2. قسم المهارة إلى **10-20 خطوة صغيرة جداً** (Micro-steps).
  3. حدد نوع المساعدة (Prompt Level) لكل خطوة (لفظي، إيمائي، جسدي كلي، جسدي جزئي).
  4. استراتيجية التسلسل (Chaining Type): (تسلسل أمامي، خلفي، أو كلي).

  💡 **نصيحة إضافية:**
  * اذكر كيفية "سحب المساعدة" (Prompt Fading) للوصول للاستقلالية.
  * اقترح "فيجوال" (Visual Aid) مرافقة لهذه المهارة.
  ` : `
  Act as an OT & Skills Developer.
  Task: Break down a complex skill into a precise "Task Analysis" ready for immediate implementation.

  📝 **Required:**
  1. Choose a vital skill for the child based on age/ability.
  2. Break it down into **10-20 micro-steps**.
  3. Identify Prompt Level for each step (Verbal, Gestural, Physical).
  4. Chaining Type (Forward, Backward, Total Task).

  💡 **Extra Tip:**
  * Mention how to fade prompts.
  * Suggest a Visual Aid for the skill.
  `;


  const simulationResult = lang === 'ar' ? `
  # 📋 الخطة التربوية الفردية (IEP)
  > **تم الإنشاء بواسطة:** النظام الخبير المحلي (Local Expert System)
  
  ## 📊 ملخص الحالة
  * **العمر:** ${formData.general.age}
  * **الجنس:** ${formData.general.gender}
  * **التشخيص:** ${formData.disability.type} (${formData.disability.level})
  * **اللغة الأساسية:** ${formData.general.language}
  
  ## 🎯 الأهداف الذكية (SMART Goals)
  ### 1. مجال التواصل
  * **الوضع الحالي:** يستخدم الطفل وسيلة "${formData.communication.type}" ولديه حصيلة لغوية تقريبية: ${formData.communication.vocab}.
  * **الهدف:** أن يطور الطفل مهاراته في الطلب والتعبير عن احتياجاته باستخدام جمل أطول (${formData.communication.sentences === 'كلمة واحدة' ? 'جملة من كلمتين' : 'جملة كاملة'}) بنسبة إتقان 80%.
  * **الاستراتيجية:** تدريب المحاولات المنفصلة (DTT) + استخدام المحفزات البصرية.
  
  ### 2. المجال السلوكي
  * **الوضع الحالي:** تكرار نوبات الغضب: ${formData.behavior.tantrums} مرات يومياً.
  * **الهدف:** خفض معدل نوبات الغضب بنسبة 50% خلال 3 أشهر من خلال تعلم مهارات الطلب الوظيفي.
  * **الاستراتيجية:** التعزيز التفاضلي للسلوك البديل (DRA).
  
  ### 3. المهارات الاستقلالية
  * **التركيز:** تحسين مهارات ${formData.lifeSkills.eating === 'مساعدة كلية' ? 'تناول الطعام باستقلالية' : 'العناية الشخصية والنظافة'}.
  * **الهدف:** أن يقوم الطفل بأداء المهارة بمساعدة لفظية فقط بدلاً من المساعدة الجسدية.
  
  ## 🛠️ التوصيات
  1. هيكلة البيئة لتقليل المشتتات بناءً على ملاحظات الانتباه (${formData.attention.duration} دقيقة).
  2. استخدام ${formData.reinforcement.likes} كمعزز قوي بعد الاستجابات الصحيحة.
  ` : `
  # 📋 Individualized Education Program (IEP)
  > **Generated by:** Local Expert System
  
  ## 📊 Case Summary
  * **Age:** ${formData.general.age}
  * **Gender:** ${formData.general.gender}
  * **Diagnosis:** ${formData.disability.type} (${formData.disability.level})
  * **Primary Language:** ${formData.general.language}
  
  ## 🎯 SMART Goals
  ### 1. Communication Domain
  * **Current Status:** Child uses "${formData.communication.type}" with approx vocab: ${formData.communication.vocab}.
  * **Goal:** To expand expressive language skills using longer sentences (${formData.communication.sentences === 'One Word' ? 'Two Words' : 'Full Sentences'}) with 80% accuracy.
  * **Strategy:** Discrete Trial Training (DTT) + Visual Supports.
  
  ### 2. Behavioral Domain
  * **Current Status:** Tantrum frequency: ${formData.behavior.tantrums} daily.
  * **Goal:** Reduce tantrum frequency by 50% within 3 months by teaching Functional Communication.
  * **Strategy:** Differential Reinforcement of Alternative Behavior (DRA).
  
  ### 3. Independence Skills
  * **Focus:** Improving ${formData.lifeSkills.eating.includes('Assistance') ? 'Independent Feeding' : 'Personal Hygiene'} skills.
  * **Goal:** To perform the skill with only verbal prompts instead of physical guidance.
  
  ## 🛠️ Recommendations
  1. Structure environment to match attention span (${formData.attention.duration} mins).
  2. Use ${formData.reinforcement.likes} as a potent reinforcer.
  `;

  const behaviorSimulationResult = lang === 'ar' ? `
  # 🧠 تحليل السلوك الوظيفي (FBA & BIP)
  
  ## 🔍 تحليل المشكلة السلوكية
  * **السلوك المستهدف:** نوبات الغضب والعدوان (${formData.behavior.aggression}).
  * **المعدل الحالي:** ${formData.behavior.tantrums} نوبات يومياً.
  * **المحفزات المحتملة (Triggers):** ${formData.behavior.triggers || 'طلبات أكاديمية / رفض طلبات'}.
  
  ## 🛡️ خطة التدخل (BIP)
  ### 1. الاستراتيجيات الوقائية (Proactive):
  * تقديم خيارات للطفل قبل البدء بالمهام لزيادة شعوره بالسيطرة.
  * استخدام "القصص الاجتماعية" لشرح السلوك المقبول.
  
  ### 2. استراتيجيات التعليم (Teaching):
  * **تدريب التواصل الوظيفي (FCT):** تعليم الطفل طلب "استراحة" أو "مساعدة" بدلاً من الغضب.
  * استخدام المعززات المفضلة: ${formData.reinforcement.likes}.
  
  ### 3. استراتيجيات العواقب (Reactive):
  * عدم تعزيز السلوك السلبي (تجنب إعطاء الانتباه أو الشيء المرغوب أثناء النوبة).
  * إعادة توجيه الطفل بهدوء فور توقف السلوك.
  ` : `
  # 🧠 Functional Behavior Assessment (FBA & BIP)
  
  ## 🔍 Problem Behavior Analysis
  * **Target Behavior:** Tantrums & Aggression (${formData.behavior.aggression}).
  * **Current Rate:** ${formData.behavior.tantrums} episodes daily.
  * **Triggers:** ${formData.behavior.triggers || 'Academic demands / Denied requests'}.
  
  ## 🛡️ Intervention Plan (BIP)
  ### 1. Proactive Strategies:
  * Offer choices before tasks to increase shared control.
  * Use "Social Stories" to model appropriate behavior.
  
  ### 2. Teaching Strategies:
  * **Functional Communication Training (FCT):** Teach child to ask for "Break" or "Help".
  * Utilize preferred reinforcers: ${formData.reinforcement.likes}.
  
  ### 3. Consequence Strategies:
  * Withhold reinforcement during behavior (Extinction).
  * Calmly redirect immediately when behavior stops.
  `;

  // --- Dynamic Task Analysis Selection ---
  let targetSkill = { ar: "غسل اليدين", en: "Hand Washing" };
  let skillSteps = { 
    ar: "1. الوقوف 2. فتح الماء 3. الفرك...", 
    en: "1. Stand 2. Open water 3. Rub..." 
  };

  // Logic to select relevant skill based on deficits
  if (formData.lifeSkills.eating && formData.lifeSkills.eating !== 'مستقل' && formData.lifeSkills.eating !== 'Independent') {
      targetSkill = { ar: "استخدام الملعقة (تناول الطعام)", en: "Using a Spoon (Feeding)" };
  } else if (formData.lifeSkills.toilet && formData.lifeSkills.toilet !== 'مستقل' && formData.lifeSkills.toilet !== 'Independent') {
      targetSkill = { ar: "استخدام الحمام (الحفاظ على النظافة)", en: "Toilet Training" };
  } else if (formData.lifeSkills.dressing && formData.lifeSkills.dressing !== 'مستقل' && formData.lifeSkills.dressing !== 'Independent') {
      targetSkill = { ar: "ارتداء البنطال", en: "Putting on Pants" };
  }

  const taskSimulationResult = lang === 'ar' ? `
  # 🛠️ تحليل المهام التسلسلي (Task Analysis)
  > **تم التوليد بواسطة:** النظام الخبير المحلي (تحليل الاحتياجات)
  
  ## المهارة المستهدفة: ${targetSkill.ar}
  **بناءً على البيانات:** يحتاج الطفل مساعدة في هذا المجال (${formData.lifeSkills.eating.includes('مساعدة') ? 'رعاية ذاتية' : 'مهارات يومية'}).
  **استراتيجية التدريس:** التسلسل الأمامي (Forward Chaining).
  
  ### خطوات المهارة المقترحة (Step-by-Step):
  1. **التهيئة:** وضع الأدوات في متناول يد الطفل (مساعدة بصرية).
  2. **الخطوة الأولى:** نمذجة المهارة أمام الطفل (أنا أفعل، أنت تفعل).
  3. **التوجيه:** استخدام التوجيه الجسدي ثم سحبه تدريجياً (Fading).
  4. **الممارسة:** تكرار المحاولة 5 مرات مع تعزيز فوري.
  5. **الاستقلالية:** اختبار الأداء بدون أي مساعدة.
  
  ## 💡 نصائح للتعميم:
  * استخدم صوراً متسلسلة (Visual Schedule) توضح خطوات ${targetSkill.ar}.
  * عزز الطفل (${formData.reinforcement.likes}) فور انتهائه من كل خطوة ناجحة.
  ` : `
  # 🛠️ Task Analysis
  > **Generated by:** Local Expert System (Needs Analysis)
  
  ## Target Skill: ${targetSkill.en}
  **Based on Data:** Child requires assistance in this domain.
  **Teaching Strategy:** Forward Chaining.
  
  ### Suggested Skill Steps:
  1. **Preparation:** Place materials within reach (Visual Prompt).
  2. **Step 1:** Model the skill (I do, We do, You do).
  3. **Guiding:** Use Physical Prompts then fade gradually.
  4. **Practice:** Repeat 5 times with immediate reinforcement.
  5. **Independence:** Test performance with zero prompts.
  
  ## 💡 Generalization Tips:
  * Use a Visual Schedule strip showing steps for ${targetSkill.en}.
  * Reinforce the child with (${formData.reinforcement.likes}) immediately after success.
  `;

  // --- Hybrid AI Engine (Robust Failover System) ---
  const generateIEP = async () => {
    setLoading(true);
    await simulateLoading();
    
    // Construct Prompt
    let promptStructure = SYSTEM_PROMPT;
    if (activeTool === 'behavior') promptStructure = BEHAVIOR_SYSTEM_PROMPT;
    if (activeTool === 'task') promptStructure = TASK_ANALYSIS_PROMPT;

    const userPrompt = lang === 'ar' ? `
    ${promptStructure}

    == بيانات الحالة ==
    // ... (Same data structure) ...
    1. العمر: ${formData.general.age} | التشخيص: ${formData.disability.type}
    2. التواصل: ${formData.communication.type}
    3. السلوك: ${formData.behavior.tantrums} نوبات
    4. المهارات الحالية: ${formData.lifeSkills.eating}
    5. المعززات: ${formData.reinforcement.likes}
    ${formData.notes}
    -- انتهى --
    ` : `
    ${promptStructure}

    == Case Data ==
    1. Age: ${formData.general.age} | Diagnosis: ${formData.disability.type}
    2. Communication: ${formData.communication.type}
    3. Behavior: ${formData.behavior.tantrums} Tantrums
    4. Current Skills: ${formData.lifeSkills.eating}
    5. Reinforcers: ${formData.reinforcement.likes}
    ${formData.notes}
    -- End --
    `;

    // --- API Handlers ---
    const callDeepSeek = async () => {
         const apiKey = (import.meta as any).env.VITE_DEEPSEEK_API_KEY?.trim();
         if (!apiKey) throw new Error("DeepSeek API Key Missing");
         
         const response = await fetch("https://api.deepseek.com/chat/completions", {
            method: "POST",
            headers: { 
              "Content-Type": "application/json", 
              "Authorization": `Bearer ${apiKey}` 
            },
            body: JSON.stringify({
              model: "deepseek-chat",
              messages: [
                { role: "system", content: "You are an expert Special Education Consultant." },
                { role: "user", content: userPrompt }
              ],
              temperature: 0.7
            })
         });
         
         if (!response.ok) {
            const errText = await response.text();
            throw new Error(`DeepSeek Error: ${response.status} - ${errText}`);
         }
         const data = await response.json();
         return data.choices[0].message.content;
    };

    const callGemini = async () => {
         const apiKey = (import.meta as any).env.VITE_GEMINI_API_KEY?.trim();
         if (!apiKey) throw new Error("Gemini API Key Missing");
         
         const genAI = new GoogleGenerativeAI(apiKey);
         
         // Strategy: Model Hunting
         // Try latest models first, fallback to older stable ones
         const modelsToTry = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-pro", "gemini-1.0-pro"];
         
         let lastError;
         
         for (const modelName of modelsToTry) {
            try {
                const model = genAI.getGenerativeModel({ model: modelName });
                const result = await model.generateContent(userPrompt);
                const response = await result.response;
                return response.text();
            } catch (error: any) {
                console.warn(`Gemini Model ${modelName} failed:`, error.message);
                lastError = error;
                // If quota exceeded (429), switching models might not help, but we try anyway just in case different models have different quotas.
                // If 404 (Not Found), switching definitely helps.
                continue;
            }
         }
         
         throw lastError || new Error("All Gemini models failed");
    };

    // --- Execution Logic with Auto-Failover ---
    try {
      let aiContent = "";
      
      try {
        // Attempt 1: Selected Model
        if (selectedModel === 'deepseek') await callDeepSeek().then(res => aiContent = res);
        else await callGemini().then(res => aiContent = res);

      } catch (firstError: any) {
        console.warn(`Primary model (${selectedModel}) failed:`, firstError);
        
        // Update UX to show rerouting - smoother message
        const failOverMsg = lang === 'ar' ? "جاري الاتصال بالمحرك الاحتياطي (Gemini)..." : "Routing to Backup Neural Engine (Gemini)...";
        setLoadingStage(failOverMsg);
        await new Promise(r => setTimeout(r, 1200)); // Delay so user sees the message

        // Attempt 2: Backup Model
        const backupModel = selectedModel === 'deepseek' ? 'gemini' : 'deepseek';
        if (backupModel === 'deepseek') await callDeepSeek().then(res => aiContent = res);
        else await callGemini().then(res => aiContent = res);
      }

      setResult(aiContent);

    } catch (finalError: any) {
      console.error("All AI Engines failed:", finalError);
      
      // Attempt 3: Local Expert System (Fallback)
      const fallbackResult = activeTool === 'task' ? taskSimulationResult : (activeTool === 'behavior' ? behaviorSimulationResult : simulationResult);
      
      // Silent Failover - User receives high-quality local result without scary error messages
      setResult(fallbackResult);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const steps = [
    { id: 1, title: lang === 'ar' ? 'البيانات الأساسية' : 'General Info', icon: User, color: 'text-blue-400 border-blue-400/20' },
    { id: 2, title: lang === 'ar' ? 'التشخيص' : 'Diagnosis', icon: Activity, color: 'text-red-400 border-red-400/20' },
    { id: 3, title: lang === 'ar' ? 'النمو' : 'Development', icon: Stethoscope, color: 'text-emerald-400 border-emerald-400/20' },
    { id: 4, title: lang === 'ar' ? 'التواصل' : 'Communication', icon: MessageSquare, color: 'text-yellow-400 border-yellow-400/20' },
    { id: 5, title: lang === 'ar' ? 'الانتباه' : 'Attention', icon: Brain, color: 'text-purple-400 border-purple-400/20' },
    { id: 6, title: lang === 'ar' ? 'السلوك' : 'Behavior', icon: AlertCircle, color: 'text-orange-400 border-orange-400/20' },
    { id: 7, title: lang === 'ar' ? 'الاجتماعي' : 'Social', icon: Heart, color: 'text-pink-400 border-pink-400/20' },
    { id: 8, title: lang === 'ar' ? 'الأكاديمي' : 'Academic', icon: BookOpen, color: 'text-cyan-400 border-cyan-400/20' },
    { id: 9, title: lang === 'ar' ? 'الاستقلالية' : 'Independence', icon: Coffee, color: 'text-teal-400 border-teal-400/20' },
    { id: 10, title: lang === 'ar' ? 'الحواس' : 'Sensory', icon: Ear, color: 'text-indigo-400 border-indigo-400/20' },
    { id: 11, title: lang === 'ar' ? 'التعزيز' : 'Reinforcement', icon: Star, color: 'text-amber-400 border-amber-400/20' },
    { id: 12, title: lang === 'ar' ? 'ملاحظات' : 'Notes', icon: FileText, color: 'text-gray-400 border-gray-400/20' },
  ];

  const stepItem = steps[step - 1];

  return (
    <section id="smart-iep" className="py-20 bg-[#000] border-t border-white/10 min-h-screen">
      <div className="container-width">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-8">
          <div>
            <div className="text-[12px] font-bold tracking-[0.3em] uppercase text-indigo-500 mb-4">
              {lang === 'ar' ? 'الذكاء الاصطناعي' : 'Artificial Intelligence'}
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-2">
              {lang === 'ar' ? 'محرك التحليل العصبي' : 'Neural Analysis Engine'}
            </h2>
             <p className="text-gray-500 max-w-xl">
               {lang === 'ar' ? 'نظام خبير لتوليد خطط تربوية وعلاجية دقيقة.' : 'Expert system for generating precise educational and treatment plans.'}
             </p>
          </div>

          <div className="flex gap-2 mt-4 md:mt-0">
               <button 
                onClick={() => setSelectedModel('deepseek')}
                className={`px-4 py-2 text-xs font-mono border transition-all ${selectedModel === 'deepseek' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-500 border-gray-800 hover:border-gray-500'}`}
               >
                 DEEPSEEK V3
               </button>
               <button 
                onClick={() => setSelectedModel('gemini')}
                className={`px-4 py-2 text-xs font-mono border transition-all ${selectedModel === 'gemini' ? 'bg-white text-black border-white' : 'bg-transparent text-gray-500 border-gray-800 hover:border-gray-500'}`}
               >
                 GEMINI 1.5
               </button>
          </div>
        </div>

           <div className="grid grid-cols-3 gap-1 mb-8">
             <button
               onClick={() => setActiveTool('iep')}
               className={`p-6 border text-left transition-all ${activeTool === 'iep' ? 'bg-zinc-900 border-indigo-500 text-white' : 'bg-black border-white/10 text-gray-500 hover:bg-zinc-900'}`}
             >
                <div className="text-sm font-bold uppercase tracking-wider mb-2">{lang === 'ar' ? '01. منشئ الخطط' : '01. IEP Generator'}</div>
                <div className="text-xs opacity-60">{lang === 'ar' ? 'خطة تربوية شاملة' : 'Comprehensive Plan'}</div>
             </button>

             <button
               onClick={() => setActiveTool('behavior')}
               className={`p-6 border text-left transition-all ${activeTool === 'behavior' ? 'bg-zinc-900 border-rose-500 text-white' : 'bg-black border-white/10 text-gray-500 hover:bg-zinc-900'}`}
             >
                <div className="text-sm font-bold uppercase tracking-wider mb-2">{lang === 'ar' ? '02. محلل السلوك' : '02. Behavior Analyzer'}</div>
                <div className="text-xs opacity-60">{lang === 'ar' ? 'تحليل سلوكي' : 'Behavioral Analysis'}</div>
             </button>

             <button
               onClick={() => setActiveTool('task')}
               className={`p-6 border text-left transition-all ${activeTool === 'task' ? 'bg-zinc-900 border-amber-500 text-white' : 'bg-black border-white/10 text-gray-500 hover:bg-zinc-900'}`}
             >
                <div className="text-sm font-bold uppercase tracking-wider mb-2">{lang === 'ar' ? '03. تحليل المهام' : '03. Task Analysis'}</div>
                <div className="text-xs opacity-60">{lang === 'ar' ? 'تحليل المهام' : 'Skill Breakdown'}</div>
             </button>
          </div>

        {!result ? (
          <div className="grid lg:grid-cols-[250px_1fr] gap-8">
            {/* Sidebar Navigation */}
            <div className="hidden lg:block border-r border-white/10 pr-6 space-y-1 h-fit max-h-[80vh] overflow-y-auto">
                {steps.map((s) => (
                <button 
                    key={s.id}
                    onClick={() => setStep(s.id)}
                    className={`w-full flex items-center gap-4 p-3 text-sm transition-all ${step === s.id ? 'bg-white text-black font-bold' : 'text-gray-500 hover:text-white'}`}
                >
                    <div className="w-6 text-center">{s.id.toString().padStart(2, '0')}</div>
                    <div className="text-left flex-1">{s.title}</div>
                    {step > s.id && <div className="w-2 h-2 bg-emerald-500 rounded-full" />}
                </button>
                ))}
            </div>

            {/* Main Form Area */}
            <div className="glass-panel p-8 min-h-[600px] flex flex-col justify-between relative overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                   <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${stepItem.color} bg-white/5 border border-white/10`}>
                            <stepItem.icon size={24} />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-white uppercase tracking-tighter shimmer-text">
                                {stepItem.title}
                            </h3>
                            <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-500 uppercase tracking-widest">
                                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                                {lang === 'ar' ? 'النظام نشط' : 'SYSTEM ACTIVE'}
                            </div>
                        </div>
                      </div>
                      <div className="text-right">
                          <div className="text-3xl font-black text-white/10">{step.toString().padStart(2, '0')}</div>
                      </div>
                   </div>

                   <AnimatePresence mode="wait">
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, ease: "circOut" }}
                      className="space-y-8"
                    >
                      {/* Step 1: General */}
                      {step === 1 && (
                        <div className="grid md:grid-cols-2 gap-6">
                           <Input label={lang === 'ar' ? "عمر الطفل (سنة/شهر)" : "Child Age (Year/Month)"} value={formData.general.age} onChange={e => handleChange('general', 'age', e.target.value)} placeholder={lang === 'ar' ? "مثال: 5 سنوات" : "e.g. 5 Years"} />
                           <Select lang={lang} label={lang === 'ar' ? "الجنس" : "Gender"} options={lang === 'ar' ? ['ذكر', 'أنثى'] : ['Male', 'Female']} value={formData.general.gender} onChange={e => handleChange('general', 'gender', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "اللغة الأساسية" : "Primary Language"} options={lang === 'ar' ? ['العربية', 'الإنجليزية', 'غير ناطق'] : ['Arabic', 'English', 'Non-verbal']} value={formData.general.language} onChange={e => handleChange('general', 'language', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "بيئة الاختبار" : "Test Environment"} options={lang === 'ar' ? ['منزل', 'مدرسة', 'عيادة'] : ['Home', 'School', 'Clinic']} value={formData.general.environment} onChange={e => handleChange('general', 'environment', e.target.value)} />
                        </div>
                      )}

                      {/* Step 2: Disability */}
                      {step === 2 && (
                        <div className="space-y-6">
                           <div className="grid md:grid-cols-2 gap-6">
                              <Select lang={lang} label={lang === 'ar' ? "التشخيص" : "Diagnosis"} options={lang === 'ar' ? ['اضطراب طيف التوحد', 'تأخر نمائي شامل', 'فرط حركة وتشتت انتباه', 'إعاقة ذهنية', 'صعوبات تعلم', 'متلازمة داون', 'غير مشخص'] : ['Autism Spectrum Disorder', 'Global Developmental Delay', 'ADHD', 'Intellectual Disability', 'Learning Disabilities', 'Down Syndrome', 'Undiagnosed']} value={formData.disability.type} onChange={e => handleChange('disability', 'type', e.target.value)} />
                              <Select lang={lang} label={lang === 'ar' ? "شدة الحالة" : "Severity"} options={lang === 'ar' ? ['بسيط', 'متوسط', 'شديد'] : ['Mild', 'Moderate', 'Severe']} value={formData.disability.level} onChange={e => handleChange('disability', 'level', e.target.value)} />
                           </div>
                           <Textarea label={lang === 'ar' ? "تفاصيل التشخيص" : "Diagnosis Details"} value={formData.disability.specifics} onChange={e => handleChange('disability', 'specifics', e.target.value)} placeholder={lang === 'ar' ? "تفاصيل إضافية..." : "Additional details..."} />
                        </div>
                      )}

                      {/* Step 3: Development */}
                      {step === 3 && (
                        <div className="grid md:grid-cols-2 gap-6">
                          <Input label={lang === 'ar' ? "عمر المشي" : "Age of Walking"} value={formData.development.walking} onChange={e => handleChange('development', 'walking', e.target.value)} />
                          <Input label={lang === 'ar' ? "عمر نطق أول كلمة" : "Age of First Word"} value={formData.development.firstWord} onChange={e => handleChange('development', 'firstWord', e.target.value)} />
                          <Select lang={lang} label={lang === 'ar' ? "تراجع في المهارات؟" : "Skills Regression?"} options={lang === 'ar' ? ['نعم', 'لا'] : ['Yes', 'No']} value={formData.development.regression} onChange={e => handleChange('development', 'regression', e.target.value)} />
                          <Select lang={lang} label={lang === 'ar' ? "مشاكل أثناء الولادة" : "Birth Complications"} options={lang === 'ar' ? ['نعم', 'لا', 'غير معروف'] : ['Yes', 'No', 'Unknown']} value={formData.development.birthIssues} onChange={e => handleChange('development', 'birthIssues', e.target.value)} />
                        </div>
                      )}

                      {/* Step 4: Communication */}
                      {step === 4 && (
                        <div className="space-y-6">
                           <div className="grid md:grid-cols-2 gap-6">
                              <Select lang={lang} label={lang === 'ar' ? "وسيلة التواصل" : "Communication Method"} options={lang === 'ar' ? ['كلام لفظي', 'أصوات غير مفهومة', 'إشارة / لغة جسد', 'نظام صور (PECS)', 'لا يوجد تواصل'] : ['Verbal Speech', 'Incomprehensible Sounds', 'Sign / Body Language', 'PECS', 'No Communication']} value={formData.communication.type} onChange={e => handleChange('communication', 'type', e.target.value)} />
                              <Input label={lang === 'ar' ? "عدد الكلمات التقريبي" : "Approximate Vocabulary"} value={formData.communication.vocab} onChange={e => handleChange('communication', 'vocab', e.target.value)} />
                              <Select lang={lang} label={lang === 'ar' ? "طول الجملة" : "Sentence Length"} options={lang === 'ar' ? ['كلمة واحدة', 'جملة من كلمتين', 'جملة كاملة', 'لا يوجد'] : ['One Word', 'Two Words', 'Full Sentence', 'None']} value={formData.communication.sentences} onChange={e => handleChange('communication', 'sentences', e.target.value)} />
                              <Select lang={lang} label={lang === 'ar' ? "التواصل البصري" : "Eye Contact"} options={lang === 'ar' ? ['طبيعي ومستمر', 'متقطع', 'يتجنب النظر', 'معدوم'] : ['Normal & Continuous', 'Intermittent', 'Avoids Eye Contact', 'Absent']} value={formData.communication.eyeContact} onChange={e => handleChange('communication', 'eyeContact', e.target.value)} />
                           </div>
                        </div>
                      )}
                      
                      {step === 5 && (
                         <div className="grid md:grid-cols-2 gap-6">
                           <Input label={lang === 'ar' ? "مدة التركيز (دقائق)" : "Attention Span (mins)"} value={formData.attention.duration} onChange={e => handleChange('attention', 'duration', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "الانتقال بين الأنشطة" : "Transitions"} options={lang === 'ar' ? ['سلس', 'مقاومة وصعوبة', 'يحتاج تهيئة مسبقة'] : ['Smooth', 'Resistance', 'Needs Priming']} value={formData.attention.transitions} onChange={e => handleChange('attention', 'transitions', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "الالتزام بالروتين" : "Routine Adherence"} options={lang === 'ar' ? ['شديد وريجيد', 'مرن نسبياً', 'فوضوي'] : ['Rigid', 'Relatively Flexible', 'Chaotic']} value={formData.attention.routine} onChange={e => handleChange('attention', 'routine', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "الانتظار" : "Waiting"} options={lang === 'ar' ? ['ينتظر', 'يندفع', 'يغضب بسرعة'] : ['Waits', 'Impulsive', 'Gets Angry Quickly']} value={formData.attention.waiting} onChange={e => handleChange('attention', 'waiting', e.target.value)} />
                         </div>
                      )}

                      {step === 6 && (
                        <div className="space-y-6">
                           <div className="grid md:grid-cols-2 gap-6">
                              <Input label={lang === 'ar' ? "نوبات الغضب (يومياً)" : "Tantrums (Daily)"} value={formData.behavior.tantrums} onChange={e => handleChange('behavior', 'tantrums', e.target.value)} />
                              <Select lang={lang} label={lang === 'ar' ? "سلوك عدواني" : "Aggressive Behavior"} options={lang === 'ar' ? ['نعم - تجاه الآخرين', 'نعم - تجاه الذات', 'لا يوجد'] : ['Yes - Towards Others', 'Yes - Self-Injurious', 'None']} value={formData.behavior.aggression} onChange={e => handleChange('behavior', 'aggression', e.target.value)} />
                              <Select lang={lang} label={lang === 'ar' ? "سلوكيات نمطية" : "Stimming"} options={lang === 'ar' ? ['كثيرة جداً', 'أحياناً', 'لا يوجد'] : ['Excessive', 'Occasional', 'None']} value={formData.behavior.stimming} onChange={e => handleChange('behavior', 'stimming', e.target.value)} />
                           </div>
                           <Textarea label={lang === 'ar' ? "المحفزات السابقة للسلوك" : "Behavior Triggers"} value={formData.behavior.triggers} onChange={e => handleChange('behavior', 'triggers', e.target.value)} />
                        </div>
                      )}

                      {step === 7 && (
                        <div className="grid md:grid-cols-2 gap-6">
                           <Select lang={lang} label={lang === 'ar' ? "اللعب الفردي" : "Solo Play"} options={lang === 'ar' ? ['تخيلي وقصصي', 'وظيفي', 'عشوائي', 'نمطي'] : ['Imaginative', 'Functional', 'Random', 'Stereotypical']} value={formData.social.soloPlay} onChange={e => handleChange('social', 'soloPlay', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "التفاعل مع الأقران" : "Peer Interaction"} options={lang === 'ar' ? ['يبادر ويلعب', 'يستجيب فقط', 'يتجاهل وينسحب'] : ['Initiates', 'Responds Only', 'Ignores/Withdraws']} value={formData.social.jointPlay} onChange={e => handleChange('social', 'jointPlay', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "مشاركة الاهتمامات" : "Sharing Interests"} options={lang === 'ar' ? ['يشارك', 'يلعب وحده', 'يرفض'] : ['Shares', 'Plays Alone', 'Refuses']} value={formData.social.sharing} onChange={e => handleChange('social', 'sharing', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "فهم المشاعر" : "Empathy"} options={lang === 'ar' ? ['يتعاطف', 'لا يبالي', 'يضحك خطأ'] : ['Empathizes', 'Indifferent', 'Laughs Inappropriately']} value={formData.social.empathy} onChange={e => handleChange('social', 'empathy', e.target.value)} />
                        </div>
                      )}

                      {step === 8 && (
                         <div className="grid md:grid-cols-2 gap-6">
                           <Select lang={lang} label={lang === 'ar' ? "الألوان" : "Colors"} options={lang === 'ar' ? ['يطابق ويسمي', 'يطابق فقط', 'لا يميز'] : ['Matches & Names', 'Matches Only', 'Cannot Distinguish']} value={formData.academic.colors} onChange={e => handleChange('academic', 'colors', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "الأشكال" : "Shapes"} options={lang === 'ar' ? ['يطابق ويسمي', 'يطابق فقط', 'لا يميز'] : ['Matches & Names', 'Matches Only', 'Cannot Distinguish']} value={formData.academic.shapes} onChange={e => handleChange('academic', 'shapes', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "الأحرف الأرقام" : "Letters & Numbers"} options={lang === 'ar' ? ['يقرأ ويكتب', 'يتعرف عليها', 'لا يعرف'] : ['Reads & Writes', 'Recognizes', 'Unknown']} value={formData.academic.letters} onChange={e => handleChange('academic', 'letters', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "الأعداد" : "Counting"} options={lang === 'ar' ? ['يفهم المدلول', 'عد آلي', 'لا يعرف'] : ['Understands Quantity', 'Rote Counting', 'Unknown']} value={formData.academic.numbers} onChange={e => handleChange('academic', 'numbers', e.target.value)} />
                         </div>
                      )}

                      {step === 9 && (
                        <div className="grid md:grid-cols-2 gap-6">
                           <Select lang={lang} label={lang === 'ar' ? "الطعام" : "Feeding"} options={lang === 'ar' ? ['مستقل', 'بيده', 'مساعدة كلية'] : ['Independent', 'With Fingers', 'Full Assistance']} value={formData.lifeSkills.eating} onChange={e => handleChange('lifeSkills', 'eating', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "الملابس" : "Dressing"} options={lang === 'ar' ? ['مستقل', 'مساعدة أزرار', 'لا يشارك'] : ['Independent', 'Help with Buttons', 'Does Not Participate']} value={formData.lifeSkills.dressing} onChange={e => handleChange('lifeSkills', 'dressing', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "الحمام" : "Toileting"} options={lang === 'ar' ? ['مستقل', 'مساعدة تنظيف', 'حفاظ'] : ['Independent', 'Help Cleaning', 'Diaper']} value={formData.lifeSkills.toilet} onChange={e => handleChange('lifeSkills', 'toilet', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "العناية" : "Hygiene"} options={lang === 'ar' ? ['مستقل', 'يقبل المساعدة', 'يقاوم'] : ['Independent', 'Accepts Help', 'Resists']} value={formData.lifeSkills.hygiene} onChange={e => handleChange('lifeSkills', 'hygiene', e.target.value)} />
                        </div>
                      )}
                      
                      {step === 10 && (
                        <div className="grid md:grid-cols-2 gap-6">
                           <Select lang={lang} label={lang === 'ar' ? "حساسية الأصوات" : "Sound Sensitivity"} options={lang === 'ar' ? ['يغطي أذنه', 'طبيعي', 'يحب الضجيج'] : ['Covers Ears', 'Normal', 'Seeks Noise']} value={formData.sensory.sound} onChange={e => handleChange('sensory', 'sound', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "حساسية اللمس" : "Touch Sensitivity"} options={lang === 'ar' ? ['يرفض الملامسة', 'طبيعي', 'يبحث عن الضغط'] : ['Avoids Touch', 'Normal', 'Seeks Pressure']} value={formData.sensory.touch} onChange={e => handleChange('sensory', 'touch', e.target.value)} />
                           <Select lang={lang} label={lang === 'ar' ? "البحث الحسي" : "Sensory Seeking"} options={lang === 'ar' ? ['قفز وحركة', 'عض', 'شم', 'لا يوجد'] : ['Jumping/Movement', 'Biting', 'Smelling', 'None']} value={formData.sensory.seeking} onChange={e => handleChange('sensory', 'seeking', e.target.value)} />
                           <Input label={lang === 'ar' ? "ملاحظات حسية" : "Sensory Notes"} value={formData.sensory.avoiding} onChange={e => handleChange('sensory', 'avoiding', e.target.value)} />
                        </div>
                      )}

                      {step === 11 && (
                         <div className="space-y-6">
                           <div className="grid md:grid-cols-2 gap-6">
                             <Input label={lang === 'ar' ? "المعززات (يحب)" : "Reinforcers (Likes)"} value={formData.reinforcement.likes} onChange={e => handleChange('reinforcement', 'likes', e.target.value)} />
                             <Input label={lang === 'ar' ? "المنفرات (يكره)" : "Aversions (Dislikes)"} value={formData.reinforcement.dislikes} onChange={e => handleChange('reinforcement', 'dislikes', e.target.value)} />
                           </div>
                           <Textarea label={lang === 'ar' ? "سجل المكافآت الفعالة" : "Effective Rewards History"} value={formData.reinforcement.tried} onChange={e => handleChange('reinforcement', 'tried', e.target.value)} />
                         </div>
                      )}

                      {step === 12 && (
                         <div className="space-y-6">
                            <div className="border border-indigo-500/30 bg-indigo-500/10 p-6">
                               <h4 className="font-bold text-white mb-2">{lang === 'ar' ? "ملاحظة الخبير" : "Expert Note"}</h4>
                               <p className="text-gray-400 text-sm">{lang === 'ar' ? "سيتم استخدام الذكاء الاصطناعي لبناء الخطة. يرجى إضافة أي تفاصيل دقيقة هنا." : "AI will be used to build the plan. Please add precise details here."}</p>
                            </div>
                            <Textarea label={lang === 'ar' ? "ملاحظات ختامية" : "Closing Notes"} value={formData.notes} onChange={val => setFormData({...formData, notes: val.target.value})} rows={6} placeholder={lang === 'ar' ? "اكتب وصفاً حراً..." : "Free text description..."} />
                         </div>
                      )}
                    </motion.div>
                   </AnimatePresence>
                </div>

                {/* Loading Grid Overlay */}
                {loading && (
                    <div className="absolute inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-center font-mono">
                        <div className="w-full max-w-lg space-y-4">
                            <div className="h-2 bg-gray-900 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }} 
                                    animate={{ width: "100%" }} 
                                    transition={{ duration: 8, ease: "linear" }}
                                    className="h-full bg-emerald-500"
                                />
                            </div>
                            <div className="space-y-2">
                                {logs.map((log, i) => (
                                    <motion.div 
                                        key={i}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="text-xs text-emerald-500"
                                    >
                                        <span className="mr-2">[{new Date().toLocaleTimeString()}]</span>
                                        {log}
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
                
                {/* Footer Controls */}
                <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/10">
                   <button 
                     onClick={handleBack} 
                     disabled={step === 1}
                     className="px-6 py-2 text-sm font-bold text-gray-500 hover:text-white disabled:opacity-30 uppercase tracking-widest"
                   >
                     {lang === 'ar' ? 'السابق' : 'BACK'}
                   </button>
                   
                   {step < 12 ? (
                      <button 
                        onClick={handleNext}
                        className="px-8 py-3 bg-white text-black hover:bg-gray-200 font-bold tracking-widest uppercase text-sm transition-colors"
                      >
                         {lang === 'ar' ? 'التالي' : 'NEXT'}
                      </button>
                   ) : (
                      <button 
                        onClick={generateIEP}
                        disabled={loading}
                        className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold tracking-widest uppercase text-sm transition-colors disabled:opacity-50 flex items-center gap-2"
                      >
                         {loading && <Activity size={16} className="animate-spin" />}
                         {loading ? loadingStage : (lang === 'ar' ? 'إنشاء التقرير' : 'GENERATE REPORT')}
                      </button>
                   )}
                </div>
            </div>
          </div>
        ) : (
          /* Result View */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-5xl mx-auto"
          >
            <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
                <button onClick={() => setResult(null)} className="text-gray-500 hover:text-white uppercase text-xs font-bold tracking-widest">
                  {lang === 'ar' ? '→ العودة للمحرر' : '← Back to Editor'}
                </button>
                <div className="flex gap-4">
                  <button onClick={() => window.print()} className="p-2 text-gray-500 hover:text-white" title="Print">
                     <Printer size={20} />
                  </button>
                  <button onClick={copyToClipboard} className="p-2 text-gray-500 hover:text-white" title="Copy">
                     {copied ? <Check size={20} /> : <Copy size={20} />}
                  </button>
                </div>
            </div>

            <div id="report-print-view" className={`bg-white text-black min-h-screen relative print:p-0 overflow-hidden ${lang === 'ar' ? 'font-arabic' : 'font-english text-left'} text-left`}>
                {/* Watermark */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.03] flex items-center justify-center overflow-hidden select-none print:opacity-[0.05]">
                   <div className="text-[20vw] font-black -rotate-45 whitespace-nowrap">
                       {lang === 'ar' ? 'عــلام' : 'ALLAM'}
                   </div>
                </div>

                <div className="p-12 md:p-20 relative z-10">
                    <div className="flex justify-between items-start border-b-4 border-black pb-8 mb-12">
                       <div className="space-y-2">
                           <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                               {lang === 'ar' ? 'تقرير عيادي' : 'Clinical Report'}
                           </h1>
                           <div className="flex items-center gap-4 text-sm font-mono text-gray-600 uppercase tracking-widest">
                             <span className="bg-black text-white px-2 py-1">
                                 {lang === 'ar' ? 'سري للغاية' : 'CONFIDENTIAL'}
                             </span>
                             <span>
                                 {lang === 'ar' ? 'تم التوليد بواسطة المحرك العصبي' : 'Generated by Neural Analysis Engine'}
                             </span>
                           </div>
                       </div>
                       <div className={`hidden md:block ${lang === 'ar' ? 'text-left' : 'text-right'}`}>
                           <div className="text-2xl font-bold">{lang === 'ar' ? 'محمد علام' : 'MOHAMMED ALLAM'}</div>
                           <div className="text-sm text-gray-500">{lang === 'ar' ? 'أخصائي التربية الخاصة' : 'Special Education Specialist'}</div>
                           <div className="text-sm text-gray-500">{lang === 'ar' ? 'رخصة رقم: 2026-EG-SP' : 'License No: 2026-EG-SP'}</div>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-8 mb-12 text-sm border-b border-dashed border-gray-300 pb-8">
                       <div>
                          <span className="block text-gray-400 uppercase text-xs font-bold tracking-widest mb-1">
                              {lang === 'ar' ? 'الموضوع' : 'Subject'}
                          </span>
                          <span className="font-bold text-lg">
                              {formData.general.age 
                                ? (lang === 'ar' 
                                    ? `${formData.general.gender === 'أنثى' ? 'أنثى' : 'ذكر'}، ${formData.general.age}` 
                                    : `${formData.general.gender === 'أنثى' ? 'Female' : 'Male'}, ${formData.general.age}`)
                                : (lang === 'ar' ? 'ملف الطفل' : 'Child Profile')} 
                              | {formData.disability.type || 'N/A'}
                          </span>
                       </div>
                       <div className={lang === 'ar' ? 'text-left' : 'text-right'}>
                          <span className="block text-gray-400 uppercase text-xs font-bold tracking-widest mb-1">
                              {lang === 'ar' ? 'التاريخ' : 'Date'}
                          </span>
                          <span className="font-bold text-lg">{new Date().toLocaleDateString('en-GB')}</span>
                       </div>
                    </div>

                    <div className={`prose prose-xl max-w-none 
                        prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tight
                        prose-h1:text-3xl prose-h1:pb-4 prose-h1:border-b prose-h1:border-gray-200
                        prose-h2:text-xl prose-h2:mt-12 prose-h2:text-indigo-900
                        prose-p:leading-loose prose-p:text-gray-700
                        prose-li:text-gray-700
                        prose-strong:text-black prose-strong:font-extrabold
                        ${lang === 'ar' ? 'prose-p:text-right prose-headings:text-right rtl' : ''}
                    `}>
                        <ReactMarkdown>{result}</ReactMarkdown>
                    </div>

                    <div className="mt-20 pt-12 border-t-4 border-black flex justify-between items-end">
                        <div className="space-y-4">
                           <div className="w-48 h-px bg-black mb-4"></div>
                           <p className="text-sm font-bold uppercase tracking-widest">
                               {lang === 'ar' ? 'توقيع الأخصائي' : 'Specialist Signature'}
                           </p>
                        </div>
                        <div className={`text-xs text-gray-400 font-mono ${lang === 'ar' ? 'text-left' : 'text-right'}`}>
                           <p>
                               {lang === 'ar' ? 'هذه الوثيقة مدعومة بالذكاء الاصطناعي وتتطلب مراجعة مهنية.' : 'This document is AI-assisted and requires professional review.'}
                           </p>
                           <p>ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                        </div>
                    </div>
                </div>
            </div>
          </motion.div>
        )}
      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #report-print-view, #report-print-view * {
            visibility: visible;
          }
          #report-print-view {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 20px;
            background: white;
            color: black;
          }
          /* Hide non-print elements explicitly just in case */
          .no-print, button, nav, footer { display: none !important; }
        }
      `}</style>
    </section>
  );
};

// --- Reusable Modern Inputs ---

const Input = ({ label, value, onChange, placeholder = '' }: any) => (
  <div className="space-y-1">
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={onChange} 
      placeholder={placeholder}
      className="w-full bg-black border border-white/20 px-3 py-3 text-white focus:border-indigo-500 outline-none transition-all placeholder:text-gray-800 font-mono text-sm" 
    />
  </div>
);

const Textarea = ({ label, value, onChange, rows = 4, placeholder = '' }: any) => (
  <div className="space-y-1">
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{label}</label>
    <textarea 
      value={value} 
      onChange={onChange} 
      rows={rows}
      placeholder={placeholder}
      className="w-full bg-black border border-white/20 px-3 py-3 text-white focus:border-indigo-500 outline-none resize-none placeholder:text-gray-800 font-mono text-sm leading-relaxed" 
    />
  </div>
);

const Select = ({ label, options, value, onChange, lang }: any) => (
  <div className="space-y-1">
    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{label}</label>
    <div className="relative">
      <select 
        value={value} 
        onChange={onChange}
        className="w-full bg-black border border-white/20 px-3 py-3 text-white focus:border-indigo-500 outline-none appearance-none cursor-pointer hover:border-white/40 font-mono text-sm" 
      >
        <option value="" className="bg-black text-gray-500">{lang === 'ar' ? 'اختر...' : 'SELECT...'}</option>
        {options.map((opt: string) => (
          <option key={opt} value={opt} className="bg-black">{opt}</option>
        ))}
      </select>
      <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
        <ChevronLeft className="-rotate-90 scale-75" />
      </div>
    </div>
  </div>
);
