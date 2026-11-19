/* ==========================================================================
   AURELIA AESTHETICS — MAIN JAVASCRIPT (ES6)
   Bilingual RTL/LTR Engine, Theme Persistence, Carousels, Orbit, Timeline & Forms
   ========================================================================== */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. TRANSLATION DICTIONARY (EN / AR)
     -------------------------------------------------------------------------- */
  const I18N = {
    en: {
      brandName: 'Aurelia',
      brandSub: 'Aesthetic Clinic',
      navHome1: 'Home 1',
      navHome2: 'Home 2',
      navAbout: 'About',
      navProcedures: 'Procedures',
      navSurgeons: 'Surgeons',
      navJourney: 'Our Journey',
      navLogin: 'Login',
      navDashboard: 'Dashboard',
      navPortal: 'Login',
      navContact: 'Contact',
      navBook: 'Book Consultation',
      langToggle: 'العربية',
      themeLight: 'Light',
      themeDark: 'Dark',
      footerDesc: 'A sanctuary of modern aesthetic surgery and personalized clinical care, uniting medical precision with natural harmony.',
      footerQuick: 'Quick Links',
      footerProc: 'Procedures',
      footerContact: 'Clinic Contact',
      footerAddress: 'Al Wasl Boulevard, Villa 400, Jumeirah',
      footerPhone: '+971 4 388 4500',
      footerEmail: 'concierge@aureliaaesthetics.com',
      footerHours: 'Mon – Sat: 09:00 – 20:00',
      footerPrivacy: 'Privacy Policy',
      footerTerms: 'Terms & Conditions',
      footerCopy: '© 2026 Aurelia Aesthetic Clinic. All rights reserved. Informational content only; clinical suitability requires medical assessment.',
      exploreDetails: 'Explore Details',
      viewProfile: 'View Profile',
      bookConsult: 'Book a Consultation',
      contactClinic: 'Contact Our Clinic',
      exploreProcedures: 'Explore Procedures',
      // Home 1 Hero & Sections
      h1Eyebrow: 'Luxury Aesthetic Medicine',
      h1Title: 'Enhancing Beauty. Inspiring Confidence.',
      h1Sub: 'Experience bespoke cosmetic surgery and non-surgical rejuvenation in a calm, sunlit clinical sanctuary guided by individualized treatment planning.',
      h1BadgeTitle: 'Private Clinical Suites',
      h1BadgeSub: 'Accredited care & dedicated recovery',
      h1Trust1: 'Personalized Assessment',
      h1Trust2: 'Modern Surgical Suites',
      h1Trust3: 'Dedicated Aftercare',
      scrollDown: 'Scroll to Explore',
      // Home 2 Hero
      h2Eyebrow: 'Editorial Aesthetic Care',
      h2Title: 'Confidence Begins With You.',
      h2Sub: 'Refined surgical artistry and non-invasive skin science tailored to your natural proportions and personal goals.',
      h2Cta1: 'Discover Our Treatments',
      h2Cta2: 'Book a Private Consultation',
      // Form validation
      errRequired: 'This field is required.',
      errEmail: 'Please enter a valid email address.',
      errPhone: 'Please enter a valid phone number.',
      errConsent: 'Please acknowledge the consultation consent notice.',
      formSuccess: 'Thank you. Your consultation enquiry has been received. A patient coordinator will contact you to arrange an assessment—no appointment is confirmed until reviewed.'
    },
    ar: {
      brandName: 'أوريليا',
      brandSub: 'عيادة التجميل',
      navHome1: 'الرئيسية 1',
      navHome2: 'الرئيسية 2',
      navAbout: 'من نحن',
      navProcedures: 'الإجراءات',
      navSurgeons: 'الأطباء',
      navJourney: 'مسيرتنا',
      navPortal: 'بوابة المريض',
      navContact: 'تواصل معنا',
      navBook: 'احجز استشارة',
      langToggle: 'English',
      themeLight: 'فاتح',
      themeDark: 'داكن',
      footerDesc: 'ملاذ متكامل لجراحة التجميل الحديثة والرعاية الطبية الشخصية، يجمع بين الدقة الطبية والتناغم الطبيعي.',
      footerQuick: 'روابط سريعة',
      footerProc: 'الإجراءات الطبية',
      footerContact: 'معلومات التواصل',
      footerAddress: 'بوليفارد الوصل، جناح 400 (عنوان تجريبي)',
      footerPhone: '+971 4 000 0000 (رقم تجريبي)',
      footerEmail: 'concierge@aurelia-clinic.example',
      footerHours: 'الإثنين – السبت: 09:00 – 20:00',
      footerPrivacy: 'سياسة الخصوصية',
      footerTerms: 'الشروط والأحكام',
      footerCopy: '© 2026 عيادة أوريليا للتجميل. جميع الحقوق محفوظة. المحتوى للتعريف فقط ويتطلب التقييم الطبي المختص.',
      exploreDetails: 'استكشف التفاصيل',
      viewProfile: 'عرض الملف',
      bookConsult: 'احجز استشارة',
      contactClinic: 'تواصل مع العيادة',
      exploreProcedures: 'تصفح الإجراءات',
      h1Eyebrow: 'طب التجميل الفاخر',
      h1Title: 'تعزيز الجمال. إلهام الثقة.',
      h1Sub: 'اختبر جراحة التجميل المصممة خصيصاً والعلاجات غير الجراحية في بيئة طبية مشرقة وهادئة تضع راحتك وسلامتك أولاً.',
      h1BadgeTitle: 'أجنحة طبية خاصة',
      h1BadgeSub: 'رعاية معتمدة ومتابعة شاملة',
      h1Trust1: 'تقييم طبي شخصي',
      h1Trust2: 'غرف عمليات حديثة',
      h1Trust3: 'رعاية ما بعد الإجراء',
      scrollDown: 'مرر للاستكشاف',
      h2Eyebrow: 'رعاية تجميلية متقدمة',
      h2Title: 'الثقة تبدأ منكِ.',
      h2Sub: 'تناغم جراحي دقيق وعناية متقدمة بالبشرة مصممة لتناسب ملامحك الطبيعية وأهدافك الشخصية.',
      h2Cta1: 'اكتشفي علاجاتنا',
      h2Cta2: 'احجزي استشارة خاصة',
      errRequired: 'هذا الحقل مطلوب.',
      errEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errPhone: 'يرجى إدخال رقم هاتف صحيح.',
      errConsent: 'يرجى الموافقة على إشعار الاستشارة.',
      formSuccess: 'شكراً لك. تم استلام طلب الاستشارة الخاص بك. سيتواصل معك منسق المرضى لترتيب موعد التقييم — لا يُعد الموعد مؤكداً إلا بعد المراجعة.'
    }
  };

  /* --------------------------------------------------------------------------
     2. SHARED DATA: PROCEDURES, SURGEONS, MILESTONES
     -------------------------------------------------------------------------- */
  const PROCEDURES_DATA = {
    rhinoplasty: {
      id: 'rhinoplasty',
      cat: 'facial',
      img: 'assets/images/26.jpg',
      en: {
        name: 'Rhinoplasty',
        category: 'Facial Procedures',
        short: 'Refining nasal proportions to harmonize with your natural facial structure and breathing comfort.',
        overview: 'Rhinoplasty is an individualized surgical procedure aimed at reshaping the nasal bridge, tip, or nostrils while supporting nasal airflow. Every surgical plan is tailored following an in-person anatomical assessment.',
        suitability: 'Adults in good general health with realistic expectations seeking structural balance or functional refinement. Final suitability requires direct evaluation by a qualified surgeon.',
        prep: 'Pre-operative medical screening, medication review, and photographic planning during your consultation.',
        recovery: 'Initial splint removal typically occurs within the first week, with gradual reduction of swelling over several weeks and months.'
      },
      ar: {
        name: 'تجميل الأنف',
        category: 'إجراءات الوجه',
        short: 'تنسيق أبعاد الأنف بما ينسجم مع ملامح الوجه الطبيعية ويدعم راحة التنفس.',
        overview: 'يُعد تجميل الأنف إجراءً جراحياً فردياً يهدف إلى تحسين شكل جسر الأنف أو أرنبة الأنف مع الحفاظ على وظيفة التنفس. يتم وضع الخطة بعد فحص تشريحي دقيق.',
        suitability: 'البالغون ذوو الصحة العامة الجيدة ممن يتطلعون إلى توازن طبيعي وتوقعات واقعية بعد تقييم الطبيب المختص.',
        prep: 'فحوصات طبية قبل العملية، مراجعة الأدوية، وتخطيط بصري خلال الاستشارة.',
        recovery: 'تُزال الجبيرة الأولية عادةً خلال الأسبوع الأول، مع تراجع التورم تدريجياً على مدى الأسابيع التالية.'
      }
    },
    facelift: {
      id: 'facelift',
      cat: 'facial',
      img: 'assets/images/25.jpg',
      en: {
        name: 'Facelift',
        category: 'Facial Procedures',
        short: 'Restoring natural mid-face and jawline definition with discreet, tissue-respecting techniques.',
        overview: 'A modern facelift addresses laxity in the lower face and neck by repositioning underlying support tissues rather than over-tightening skin, preserving natural expression.',
        suitability: 'Individuals noticing progressive jawline or neck laxity who are medically cleared for anesthesia.',
        prep: 'Comprehensive health evaluation, cessation of specified supplements, and post-operative support planning.',
        recovery: 'Quiet rest during the first 10–14 days with scheduled clinic follow-ups and gentle recovery guidance.'
      },
      ar: {
        name: 'شد الوجه',
        category: 'إجراءات الوجه',
        short: 'استعادة تحديد خط الفك ومنتصف الوجه بتقنيات دقيقة تحافظ على التعبيرات الطبيعية.',
        overview: 'يعالج شد الوجه الحديث ترهل أسفل الوجه والرقبة عبر دعم الأنسجة العميقة بلطف للحفاظ على مظهر طبيعي غير مشدود.',
        suitability: 'الأشخاص الذين يلاحظون ترهلاً في الفك أو الرقبة ويتمتعون بلياقة طبية مناسبة.',
        prep: 'تقييم صحي شامل وإيقاف المكملات المحددة وتنظيم فترة النقاهة.',
        recovery: 'راحة هادئة خلال أول 10 إلى 14 يوماً مع زيارات متابعة مجدولة.'
      }
    },
    'eyelid-surgery': {
      id: 'eyelid-surgery',
      cat: 'facial',
      img: 'assets/images/57.jpg',
      en: {
        name: 'Eyelid Surgery',
        category: 'Facial Procedures',
        short: 'Refreshing tired upper or lower eyelids for a brighter, rested periorbital appearance.',
        overview: 'Blepharoplasty gently addresses excess upper eyelid skin or under-eye fullness using fine incisions placed along natural creases.',
        suitability: 'Patients bothered by heavy upper lids or under-eye puffiness, subject to ophthalmic and surgical assessment.',
        prep: 'Eye health review, medication checklist, and clear pre-care instructions.',
        recovery: 'Cool compresses and head elevation during the first few days; most patients resume light routines within 7–10 days.'
      },
      ar: {
        name: 'تجميل الجفون',
        category: 'إجراءات الوجه',
        short: 'إنعاش الجفون العلوية أو السفلية لمنح منطقة العين مظهراً أكثر إشراقاً وراحة.',
        overview: 'يعالج تجميل الجفون الجلد الزائد أو الانتفاخات تحت العين عبر شقوق دقيقة ضمن الطيات الطبيعية.',
        suitability: 'المرضى الذين يعانون من ثقل الجفن العلوي أو انتفاخات تحت العين بعد الفحص الطبي.',
        prep: 'مراجعة صحة العين وقائمة الأدوية وتعليمات ما قبل الإجراء.',
        recovery: 'كمادات باردة ورفع الرأس خلال الأيام الأولى، والعودة للأنشطة الخفيفة خلال أسبوع تقريباً.'
      }
    },
    'facial-rejuvenation': {
      id: 'facial-rejuvenation',
      cat: 'facial',
      img: 'assets/images/17.jpg',
      en: {
        name: 'Facial Rejuvenation',
        category: 'Facial Procedures',
        short: 'Tailored multi-modality plans to restore skin luminosity, volume balance, and smooth texture.',
        overview: 'Combining clinical skincare, energy-based tightening, and subtle volume restoration, facial rejuvenation is customized to your skin quality and goals.',
        suitability: 'Adults seeking refreshed facial radiance without major downtime.',
        prep: 'Digital skin imaging analysis and personalized regimen review.',
        recovery: 'Minimal downtime depending on the chosen modality, with sun protection guidance.'
      },
      ar: {
        name: 'تجديد شباب الوجه',
        category: 'إجراءات الوجه',
        short: 'خطط متكاملة لاستعادة نضارة البشرة وتوازن الامتلاء ونعومة الملمس.',
        overview: 'يجمع بين العناية الطبية بالبشرة وتقنيات الشد الحديثة حسب حالة البشرة وأهداف المراجع.',
        suitability: 'البالغون الباحثون عن إشراقة متجددة دون فترة تعافٍ طويلة.',
        prep: 'تحليل رقمي للبشرة ومراجعة الروتين اليومي.',
        recovery: 'فترة نقاهة محدودة مع إرشادات الحماية من الشمس.'
      }
    },
    liposuction: {
      id: 'liposuction',
      cat: 'body',
      img: 'assets/images/55.jpg',
      en: {
        name: 'Liposuction',
        category: 'Body Procedures',
        short: 'Targeted body sculpting designed to refine localized contours resistant to diet and exercise.',
        overview: 'Precision liposuction gently removes localized fat deposits to enhance natural body proportions. It is a contouring procedure rather than a weight-loss method.',
        suitability: 'Patients near a stable weight with good skin elasticity, cleared by a qualified surgeon.',
        prep: 'Baseline lab work, garment sizing, and hydration guidance.',
        recovery: 'Wearing a supportive compression garment and attending lymphatic recovery follow-ups.'
      },
      ar: {
        name: 'شفط الدهون الدقيق',
        category: 'إجراءات الجسم',
        short: 'نحت موضعي للقوام لتنسيق المناطق المقاومة للنظام الغذائي والرياضة.',
        overview: 'إجراء لنحت القوام وإزالة التجمعات الدهنية الموضعية بلطف لتعزيز التناسق الطبيعي للجسم.',
        suitability: 'الأشخاص ذوو الوزن المستقر ومرونة الجلد الجيدة بعد التقييم الطبي.',
        prep: 'فحوصات مخبرية أولية وقياس المشد الطبي.',
        recovery: 'ارتداء المشد الضاغط وحضور جلسات المتابعة.'
      }
    },
    'body-contouring': {
      id: 'body-contouring',
      cat: 'body',
      img: 'assets/images/54.jpg',
      en: {
        name: 'Body Contouring',
        category: 'Body Procedures',
        short: 'Comprehensive sculpting and skin-firming plans tailored to harmonize your silhouette.',
        overview: 'Body contouring encompasses surgical and energy-assisted sculpting to refine waist, hip, arm, or thigh proportions.',
        suitability: 'Individuals seeking balanced body proportions following medical evaluation.',
        prep: '3D proportion planning and lifestyle readiness check.',
        recovery: 'Structured mobility, compression care, and scheduled clinical reviews.'
      },
      ar: {
        name: 'نحت وتنسيق القوام',
        category: 'إجراءات الجسم',
        short: 'خطط شاملة لنحت الجسم وشد الجلد بما يحقق تناسقاً طبيعياً.',
        overview: 'يشمل تقنيات جراحية ومساعدة لتنسيق الخصر والذراعين والفخذين وفق تقييم فردي.',
        suitability: 'الراغبون في تحسين تناسق الجسم بعد الفحص الطبي الشامل.',
        prep: 'تخطيط الأبعاد ومراجعة الاستعداد الصحي.',
        recovery: 'حركة تدريجية منظمة ورعاية طبية مستمرة.'
      }
    },
    'breast-surgery': {
      id: 'breast-surgery',
      cat: 'body',
      img: 'assets/images/56.jpg',
      en: {
        name: 'Breast Surgery',
        category: 'Body Procedures',
        short: 'Individualized augmentation, lift, or reduction focused on proportion, comfort, and safety.',
        overview: 'Breast procedures are planned around chest anatomy, posture, and personal preference, prioritizing natural balance and long-term comfort.',
        suitability: 'Adult patients in good health seeking proportion restoration or physical comfort.',
        prep: 'Detailed anatomical measurements and medical imaging as advised.',
        recovery: 'Supportive post-surgical bra and gradual return to upper-body exercise.'
      },
      ar: {
        name: 'جراحة الثدي التجميلية',
        category: 'إجراءات الجسم',
        short: 'إجراءات مخصصة للتكبير أو الشد أو التصغير تركز على التناسق والراحة والسلامة.',
        overview: 'تُصمم الخطة بناءً على قياسات الصدر وتفضيلات المريضة مع أولوية قصوى للسلامة والتناسق الطبيعي.',
        suitability: 'البالغات ذوات الصحة الجيدة بعد الفحص الطبي الكامل.',
        prep: 'قياسات دقيقة وفحوصات طبية موصى بها.',
        recovery: 'ارتداء حمالة طبية داعمة والعودة التدريجية للنشاط.'
      }
    },
    'tummy-tuck': {
      id: 'tummy-tuck',
      cat: 'body',
      img: 'assets/images/62.jpg',
      en: {
        name: 'Tummy Tuck',
        category: 'Body Procedures',
        short: 'Smoothing the abdominal profile and supporting core musculature with refined scar placement.',
        overview: 'Abdominoplasty removes excess abdominal skin and tightens weakened fascia when appropriate, creating a smoother waistline.',
        suitability: 'Patients with stable weight and abdominal skin laxity evaluated by a board-certified surgeon.',
        prep: 'Pre-operative health clearance and home recovery setup.',
        recovery: 'Gentle walking encouraged early; full core activity resumes gradually over 6 weeks.'
      },
      ar: {
        name: 'شد البطن',
        category: 'إجراءات الجسم',
        short: 'تنعيم محيط البطن ودعم عضلات الجذع مع عناية فائقة بموضع الندبة.',
        overview: 'يزيل شد البطن الجلد الزائد ويدعم جدار البطن عند الحاجة للحصول على خصر أكثر تناسقاً.',
        suitability: 'المرضى ذوو الوزن المستقر وترهل البطن بعد تقييم الجراح المختص.',
        prep: 'تقييم صحي شامل وتجهيز فترة النقاهة المنزلية.',
        recovery: 'مشي خفيف مبكر وعودة تدريجية للنشاط خلال 6 أسابيع.'
      }
    },
    'skin-treatments': {
      id: 'skin-treatments',
      cat: 'non-surgical',
      img: 'assets/images/15.jpg',
      en: {
        name: 'Skin Rejuvenation',
        category: 'Non-Surgical Treatments',
        short: 'Medical-grade hydration, resurfacing, and barrier renewal for luminous skin health.',
        overview: 'Targeted clinical facials, aqua-dermabrasion, and barrier-repair protocols designed to clarify tone and refine pores.',
        suitability: 'All skin types following a dermatologist or aesthetic clinician skin check.',
        prep: 'Pause active retinoids 48 hours prior if advised.',
        recovery: 'Immediate glow with minimal to no social downtime.'
      },
      ar: {
        name: 'علاجات نضارة البشرة',
        category: 'العلاجات غير الجراحية',
        short: 'ترطيب طبي عميق وتجديد لسطح البشرة لإشراقة صحية وملمس ناعم.',
        overview: 'جلسات طبية متقدمة لتنظيف المسام وتجديد حاجز البشرة وتوحيد اللون.',
        suitability: 'مناسب لمختلف أنواع البشرة بعد الفحص السريري.',
        prep: 'إيقاف المقشرات القوية قبل الجلسة بيومين عند التوجيه.',
        recovery: 'إشراقة فورية دون فترة تعطل.'
      }
    },
    'laser-treatments': {
      id: 'laser-treatments',
      cat: 'non-surgical',
      img: 'assets/images/9.jpg',
      en: {
        name: 'Laser Treatments',
        category: 'Non-Surgical Treatments',
        short: 'Precision light and laser platforms for pigment clarity, redness, and collagen renewal.',
        overview: 'Medical laser systems calibrated to your skin phototype to gently address uneven tone, sun damage, and fine texture.',
        suitability: 'Assessed individually based on skin tone and sun-exposure history.',
        prep: 'Strict sun avoidance and SPF usage prior to treatment.',
        recovery: 'Mild warmth for 24 hours; dedicated soothing aftercare provided.'
      },
      ar: {
        name: 'علاجات الليزر الطبية',
        category: 'العلاجات غير الجراحية',
        short: 'تقنيات ليزر دقيقة لتصفية التصبغات وتحفيز الكولاجين وتوحيد اللون.',
        overview: 'أجهزة ليزر طبية تُضبط وفق نوع البشرة لمعالجة التصبغات وآثار الشمس بلطف.',
        suitability: 'يتم تحديده فردياً حسب لون البشرة والتاريخ الصحي.',
        prep: 'تجنب الشمس واستخدام واقي الشمس قبل الجلسة.',
        recovery: 'احمرار خفيف ليوم واحد مع عناية مهدئة.'
      }
    },
    'injectable-treatments': {
      id: 'injectable-treatments',
      cat: 'non-surgical',
      img: 'assets/images/58.jpg',
      en: {
        name: 'Injectable Treatments',
        category: 'Non-Surgical Treatments',
        short: 'Subtle, anatomically guided neuromodulators and dermal fillers for natural balance.',
        overview: 'Administered exclusively by qualified medical practitioners to soften dynamic lines and support facial contours without overfilling.',
        suitability: 'Adults seeking conservative, natural-looking facial harmony.',
        prep: 'Facial mapping consultation and medical history review.',
        recovery: 'Resume normal daily activities immediately with simple aftercare.'
      },
      ar: {
        name: 'العلاجات بالحقن التجميلي',
        category: 'العلاجات غير الجراحية',
        short: 'حقن دقيقة وموجهة تشريحياً لتنعيم الخطوط واستعادة التوازن الطبيعي.',
        overview: 'تُجرى حصراً على يد أطباء مختصين للحفاظ على ملامح طبيعية غير مبالغ فيها.',
        suitability: 'البالغون الباحثون عن لمسة تجميلية متوازنة وطبيعية.',
        prep: 'تخطيط ملامح الوجه ومراجعة التاريخ الطبي.',
        recovery: 'عودة فورية للحياة اليومية مع تعليمات بسيطة.'
      }
    },
    'hair-restoration': {
      id: 'hair-restoration',
      cat: 'non-surgical',
      img: 'assets/images/63.jpg',
      en: {
        name: 'Hair Restoration',
        category: 'Non-Surgical Treatments',
        short: 'Micro-follicular transplantation and scalp vitality therapies for natural density.',
        overview: 'Combining trichoscopy diagnostics, supportive scalp therapies, and precision follicular techniques to restore natural hairlines.',
        suitability: 'Men and women experiencing pattern thinning after scalp evaluation.',
        prep: 'Digital trichoscopy assessment and donor-area planning.',
        recovery: 'Gentle scalp care protocol with scheduled growth follow-ups.'
      },
      ar: {
        name: 'زراعة واستعادة الشعر',
        category: 'العلاجات غير الجراحية',
        short: 'تقنيات دقيقة لبصيلات الشعر وعلاجات فروة الرأس لاستعادة الكثافة الطبيعية.',
        overview: 'يجمع بين فحص فروة الرأس الرقمي والعلاجات الداعمة وزراعة البصيلات بدقة عالية.',
        suitability: 'للرجال والنساء بعد تقييم فروة الرأس والمنطقة المانحة.',
        prep: 'تحليل رقمي لفروة الرأس وتخطيط خط الشعر.',
        recovery: 'بروتوكول عناية لطيف ومتابعة دورية للنمو.'
      }
    }
  };

  /* --------------------------------------------------------------------------
     3. DIRECTION (LTR / RTL) & THEME CONTROLLERS
     -------------------------------------------------------------------------- */
  const memoryStorage = {};

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return Object.prototype.hasOwnProperty.call(memoryStorage, key) ? memoryStorage[key] : null;
    }
  }

  function safeStorageSet(key, value) {
    memoryStorage[key] = value;
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage errors (e.g. private mode / restricted file:// context)
    }
  }

  function getLang() {
    return 'en';
  }

  function getDir() {
    return safeStorageGet('aurelia_dir') === 'rtl' ? 'rtl' : 'ltr';
  }

  function getTheme() {
    return safeStorageGet('aurelia_theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    document.documentElement.style.colorScheme = normalized;
    safeStorageSet('aurelia_theme', normalized);
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const icon = btn.querySelector('i');
      const label = btn.querySelector('.theme-label');
      if (icon) {
        icon.className = normalized === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars';
      }
      if (label) {
        label.textContent = normalized === 'dark' ? I18N.en.themeLight : I18N.en.themeDark;
      }
      btn.setAttribute('aria-pressed', normalized === 'dark' ? 'true' : 'false');
    });
  }

  function applyDirection(dir) {
    const normalized = dir === 'rtl' ? 'rtl' : 'ltr';
    const html = document.documentElement;
    html.setAttribute('lang', 'en');
    html.setAttribute('dir', normalized);
    safeStorageSet('aurelia_dir', normalized);

    document.querySelectorAll('[data-dir-toggle], [data-lang-toggle]').forEach((btn) => {
      const span = btn.querySelector('span');
      if (span) span.textContent = normalized === 'rtl' ? 'LTR' : 'RTL';
      btn.setAttribute('aria-label', normalized === 'rtl' ? 'Switch to Left-to-Right' : 'Switch to Right-to-Left');
    });

    document.dispatchEvent(new CustomEvent('aurelia:dirchange', { detail: { dir: normalized } }));
  }

  /* --------------------------------------------------------------------------
     4. HEADER, ACTIVE NAV & MOBILE DRAWER
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const header = document.querySelector('.site-header');
    if (header) {
      const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    const currentView = new URLSearchParams(window.location.search).get('view');
    document.querySelectorAll('.desktop-nav a, .mobile-nav-list a').forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (currentFile === 'patient-portal.html') {
        if (currentView === 'dashboard' && href.includes('view=dashboard')) {
          link.classList.add('active');
        } else if (currentView !== 'dashboard' && href.includes('view=login')) {
          link.classList.add('active');
        }
      } else if (href === currentFile) {
        link.classList.add('active');
      }
    });

    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('mobileBackdrop');
    const openBtn = document.getElementById('mobileMenuOpen');
    const closeBtn = document.getElementById('mobileMenuClose');

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setDrawer(false);
    });
  }

  /* --------------------------------------------------------------------------
     5. SCROLL REVEAL & TIMELINE PATH ANIMATION
     -------------------------------------------------------------------------- */
  function initScrollReveals() {
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-image-mask, .hero-home1-media');
    const pathEls = document.querySelectorAll('.timeline-svg-path');

    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('revealed'));
      pathEls.forEach((p) => p.classList.add('drawn'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            if (entry.target.classList.contains('timeline-svg-path')) {
              entry.target.classList.add('drawn');
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    const checkVisible = () => {
      revealEls.forEach((el) => {
        if (!el.classList.contains('revealed') && el.getBoundingClientRect().top < window.innerHeight * 1.05) {
          el.classList.add('revealed');
          observer.unobserve(el);
        }
      });
    };

    revealEls.forEach((el) => observer.observe(el));
    pathEls.forEach((el) => observer.observe(el));
    checkVisible();
    window.addEventListener('scroll', checkVisible, { passive: true });
  }

  /* --------------------------------------------------------------------------
     6. GENERIC CAROUSEL (ARROWS, DOTS, TOUCH SWIPE, RTL-AWARE)
     -------------------------------------------------------------------------- */
  function initCarousels() {
    document.querySelectorAll('[data-carousel]').forEach((root) => {
      const track = root.querySelector('.carousel-track');
      const slides = Array.from(root.querySelectorAll('.carousel-slide'));
      const prevBtn = root.querySelector('[data-carousel-prev]');
      const nextBtn = root.querySelector('[data-carousel-next]');
      const dotsWrap = root.querySelector('.carousel-dots');
      if (!track || slides.length === 0) return;

      if (root.dataset.infinite === 'true' && slides.length > 1) {
        let currentDot = 0;
        let busy = false;
        const total = slides.length;

        function updateDotsInfinite() {
          if (!dotsWrap) return;
          dotsWrap.innerHTML = '';
          for (let i = 0; i < total; i++) {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot' + (i === currentDot ? ' active' : '');
            dot.setAttribute('aria-label', `Slide ${i + 1}`);
            dotsWrap.appendChild(dot);
          }
        }

        function stepPx() {
          const first = track.firstElementChild;
          const gap = parseFloat(getComputedStyle(track).gap || '0');
          return first.getBoundingClientRect().width + gap;
        }

        function rotateNext() {
          if (busy) return;
          busy = true;
          const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
          const dist = stepPx();
          track.style.transition = 'transform 0.55s var(--transition-smooth)';
          track.style.transform = `translateX(${isRtl ? dist : -dist}px)`;
          const onEnd = () => {
            track.removeEventListener('transitionend', onEnd);
            track.style.transition = 'none';
            track.appendChild(track.firstElementChild);
            track.style.transform = 'translateX(0)';
            void track.offsetHeight;
            currentDot = (currentDot + 1) % total;
            updateDotsInfinite();
            busy = false;
          };
          track.addEventListener('transitionend', onEnd, { once: true });
        }

        function rotatePrev() {
          if (busy) return;
          busy = true;
          const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
          const dist = stepPx();
          track.style.transition = 'none';
          track.insertBefore(track.lastElementChild, track.firstElementChild);
          track.style.transform = `translateX(${isRtl ? dist : -dist}px)`;
          void track.offsetHeight;
          track.style.transition = 'transform 0.55s var(--transition-smooth)';
          track.style.transform = 'translateX(0)';
          const onEnd = () => {
            track.removeEventListener('transitionend', onEnd);
            currentDot = (currentDot - 1 + total) % total;
            updateDotsInfinite();
            busy = false;
          };
          track.addEventListener('transitionend', onEnd, { once: true });
        }

        if (prevBtn) prevBtn.addEventListener('click', rotatePrev);
        if (nextBtn) nextBtn.addEventListener('click', rotateNext);

        if (root.dataset.autoplay === 'true') {
          let timer = setInterval(rotateNext, 3800);
          root.addEventListener('mouseenter', () => clearInterval(timer));
          root.addEventListener('mouseleave', () => {
            clearInterval(timer);
            timer = setInterval(rotateNext, 3800);
          });
        }
        updateDotsInfinite();
        return;
      }

      let index = 0;

      function visibleCount() {
        if (root.dataset.singleSlide === 'true') return 1;
        if (window.innerWidth < 576) return 1;
        if (window.innerWidth < 992) return 2;
        return 3;
      }

      function maxIndex() {
        return Math.max(0, slides.length - visibleCount());
      }

      function renderDots() {
        if (!dotsWrap) return;
        const count = maxIndex() + 1;
        dotsWrap.innerHTML = '';
        for (let i = 0; i < count; i++) {
          const dot = document.createElement('button');
          dot.className = 'carousel-dot' + (i === index ? ' active' : '');
          dot.setAttribute('aria-label', `Slide ${i + 1}`);
          dot.addEventListener('click', () => goTo(i));
          dotsWrap.appendChild(dot);
        }
      }

      function goTo(target) {
        const max = maxIndex();
        if (max === 0) {
          index = 0;
        } else if (target > max) {
          index = 0;
        } else if (target < 0) {
          index = max;
        } else {
          index = target;
        }
        const slideWidth = slides[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(track).gap || '0');
        const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
        const offset = index * (slideWidth + gap);
        track.style.transform = `translateX(${isRtl ? offset : -offset}px)`;
        renderDots();
      }

      if (prevBtn) prevBtn.addEventListener('click', () => goTo(index - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goTo(index + 1));

      if (root.dataset.autoplay === 'true') {
        let timer = setInterval(() => goTo(index + 1), 4200);
        root.addEventListener('mouseenter', () => clearInterval(timer));
        root.addEventListener('mouseleave', () => {
          clearInterval(timer);
          timer = setInterval(() => goTo(index + 1), 4200);
        });
      }

      // Touch swipe
      let startX = 0;
      track.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
      }, { passive: true });

      track.addEventListener('touchend', (e) => {
        const diff = startX - e.changedTouches[0].clientX;
        const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
        if (Math.abs(diff) > 40) {
          const forward = isRtl ? diff < 0 : diff > 0;
          goTo(forward ? index + 1 : index - 1);
        }
      });

      window.addEventListener('resize', () => goTo(index));
      document.addEventListener('aurelia:dirchange', () => goTo(index));
      goTo(0);
    });
  }

  /* --------------------------------------------------------------------------
     7. HOME 1 VERTICAL TAB PORTFOLIO & TIMELINE MILESTONES
     -------------------------------------------------------------------------- */
  function initVerticalTabs() {
    document.querySelectorAll('[data-vtab-group]').forEach((group) => {
      const btns = group.querySelectorAll('[data-vtab-target]');
      const panels = group.querySelectorAll('[data-vtab-panel]');
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.getAttribute('data-vtab-target');
          btns.forEach((b) => b.classList.toggle('active', b === btn));
          panels.forEach((p) => {
            p.classList.toggle('d-none', p.getAttribute('data-vtab-panel') !== target);
          });
        });
      });
    });
  }

  function initTimelineMilestones() {
    document.querySelectorAll('[data-journey-timeline]').forEach((wrap) => {
      const nodes = wrap.querySelectorAll('.journey-node-card');
      const detailImg = wrap.querySelector('[data-journey-detail-img]');
      const detailTitle = wrap.querySelector('[data-journey-detail-title]');
      const detailYear = wrap.querySelector('[data-journey-detail-year]');
      const detailDesc = wrap.querySelector('[data-journey-detail-desc]');

      function selectNode(node) {
        nodes.forEach((n) => n.classList.toggle('active', n === node));
        const lang = getLang();
        if (detailImg && node.dataset.img) detailImg.src = node.dataset.img;
        if (detailYear) detailYear.textContent = node.getAttribute(lang === 'ar' ? 'data-year-ar' : 'data-year-en') || '';
        if (detailTitle) detailTitle.textContent = node.getAttribute(lang === 'ar' ? 'data-title-ar' : 'data-title-en') || '';
        if (detailDesc) detailDesc.textContent = node.getAttribute(lang === 'ar' ? 'data-desc-ar' : 'data-desc-en') || '';
      }

      nodes.forEach((node) => {
        node.addEventListener('click', () => selectNode(node));
        node.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectNode(node);
          }
        });
      });

      document.addEventListener('aurelia:langchange', () => {
        const active = wrap.querySelector('.journey-node-card.active') || nodes[0];
        if (active) selectNode(active);
      });
    });
  }

  /* --------------------------------------------------------------------------
     8. HOME 2: CIRCULAR ORBIT, FLOATING PORTRAITS & LIGHTBOX
     -------------------------------------------------------------------------- */
  function initCircularOrbit() {
    const stage = document.getElementById('orbitStage');
    if (!stage) return;

    const nodes = stage.querySelectorAll('.orbit-node');
    const centerImg = document.getElementById('orbitCenterImg');
    const titleEl = document.getElementById('orbitTitle');
    const catEl = document.getElementById('orbitCategory');
    const descEl = document.getElementById('orbitDesc');
    const linkEl = document.getElementById('orbitLink');

    function activate(node) {
      nodes.forEach((n) => n.classList.toggle('active', n === node));
      const procId = node.dataset.proc;
      const proc = PROCEDURES_DATA[procId];
      if (!proc) return;
      const lang = getLang();
      const info = proc[lang];
      if (centerImg) centerImg.src = proc.img;
      if (titleEl) titleEl.textContent = info.name;
      if (catEl) catEl.textContent = info.category;
      if (descEl) descEl.textContent = info.short;
      if (linkEl) linkEl.href = `procedure-details.html?procedure=${proc.id}`;
    }

    nodes.forEach((node) => {
      node.addEventListener('click', () => activate(node));
    });
    document.addEventListener('aurelia:langchange', () => {
      const active = stage.querySelector('.orbit-node.active') || nodes[0];
      if (active) activate(active);
    });
    if (nodes[0]) activate(nodes[0]);
  }

  function initFloatingPortraits() {
    const wrap = document.getElementById('floatingSurgeonShowcase');
    if (!wrap) return;

    const btns = wrap.querySelectorAll('.supporting-portrait-btn');
    const mainImg = document.getElementById('featuredSurgeonImg');
    const nameEl = document.getElementById('featuredSurgeonName');
    const roleEl = document.getElementById('featuredSurgeonRole');
    const bioEl = document.getElementById('featuredSurgeonBio');

    function selectSurgeon(btn) {
      btns.forEach((b) => b.classList.toggle('active', b === btn));
      const lang = getLang();
      if (mainImg) mainImg.src = btn.dataset.img;
      if (nameEl) nameEl.textContent = btn.getAttribute(lang === 'ar' ? 'data-name-ar' : 'data-name-en');
      if (roleEl) roleEl.textContent = btn.getAttribute(lang === 'ar' ? 'data-role-ar' : 'data-role-en');
      if (bioEl) bioEl.textContent = btn.getAttribute(lang === 'ar' ? 'data-bio-ar' : 'data-bio-en');
    }

    btns.forEach((btn) => btn.addEventListener('click', () => selectSurgeon(btn)));
    document.addEventListener('aurelia:langchange', () => {
      const active = wrap.querySelector('.supporting-portrait-btn.active') || btns[0];
      if (active) selectSurgeon(active);
    });
  }

  function initCarePathway() {
    const root = document.getElementById('carePathwayShowcase');
    if (!root) return;
    const rows = root.querySelectorAll('.pathway-step-row');
    const previewImg = document.getElementById('pathwayPreviewImg');
    const previewBadge = document.getElementById('pathwayPreviewBadge');
    const previewCaption = document.getElementById('pathwayPreviewCaption');

    rows.forEach((row) => {
      const activate = () => {
        rows.forEach((r) => r.classList.toggle('active', r === row));
        if (previewImg && row.dataset.img) previewImg.src = row.dataset.img;
        if (previewBadge && row.dataset.step) previewBadge.textContent = row.dataset.step;
        if (previewCaption && row.dataset.caption) previewCaption.textContent = row.dataset.caption;
      };
      row.addEventListener('click', activate);
      row.addEventListener('mouseenter', activate);
    });
  }

  function initMagazineLightbox() {
    const modalEl = document.getElementById('clinicLightboxModal');
    if (!modalEl || typeof bootstrap === 'undefined') return;
    const modal = new bootstrap.Modal(modalEl);
    const imgEl = document.getElementById('lightboxImg');
    const capEl = document.getElementById('lightboxCaption');

    document.querySelectorAll('[data-lightbox-img]').forEach((tile) => {
      tile.addEventListener('click', () => {
        const lang = getLang();
        if (imgEl) imgEl.src = tile.getAttribute('data-lightbox-img');
        if (capEl) capEl.textContent = tile.getAttribute(lang === 'ar' ? 'data-cap-ar' : 'data-cap-en') || '';
        modal.show();
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. PROCEDURES FILTER, PROCEDURE DETAILS & SURGEONS FILTER
     -------------------------------------------------------------------------- */
  function initProceduresFilter() {
    const grid = document.getElementById('proceduresCatalogGrid');
    if (!grid) return;

    const searchInput = document.getElementById('procedureSearchInput');
    const filterBtns = document.querySelectorAll('[data-proc-filter]');
    const cards = Array.from(grid.querySelectorAll('[data-proc-card]'));
    const emptyMsg = document.getElementById('proceduresEmptyMsg');
    let activeCat = 'all';

    function applyFilter() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const cat = card.getAttribute('data-cat');
        const text = card.textContent.toLowerCase();
        const matchCat = activeCat === 'all' || cat === activeCat;
        const matchQuery = !q || text.includes(q);
        const visible = matchCat && matchQuery;
        card.classList.toggle('d-none', !visible);
        if (visible) shown++;
      });
      if (emptyMsg) emptyMsg.classList.toggle('d-none', shown > 0);
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-proc-filter');
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        applyFilter();
      });
    });

    if (searchInput) searchInput.addEventListener('input', applyFilter);
  }

  function initProcedureDetailsPage() {
    const root = document.getElementById('procedureDetailsRoot');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const key = params.get('procedure') || 'rhinoplasty';
    const proc = PROCEDURES_DATA[key] || PROCEDURES_DATA.rhinoplasty;

    function renderDetails() {
      const lang = getLang();
      const info = proc[lang];
      const img = document.getElementById('procDetailHeroImg');
      if (img) img.src = proc.img;
      const set = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      };
      set('procDetailCategory', info.category);
      set('procDetailTitle', info.name);
      set('procDetailShort', info.short);
      set('procDetailOverview', info.overview);
      set('procDetailSuitability', info.suitability);
      set('procDetailPrep', info.prep);
      set('procDetailRecovery', info.recovery);
    }

    document.addEventListener('aurelia:langchange', renderDetails);
    renderDetails();
  }

  function initSurgeonsFilter() {
    const strips = Array.from(document.querySelectorAll('.standards-stack .standard-strip'));
    if (strips.length) {
      let sIdx = 0;
      const setStrip = (i) => {
        sIdx = i;
        strips.forEach((el, k) => el.classList.toggle('active', k === sIdx));
      };
      setStrip(0);
      let sTimer = setInterval(() => setStrip((sIdx + 1) % strips.length), 3200);
      strips.forEach((el, k) => {
        el.addEventListener('mouseenter', () => {
          clearInterval(sTimer);
          setStrip(k);
        });
        el.addEventListener('mouseleave', () => {
          clearInterval(sTimer);
          sTimer = setInterval(() => setStrip((sIdx + 1) % strips.length), 3200);
        });
      });
    }

    const grid = document.getElementById('surgeonsDirectoryGrid');
    if (!grid) return;

    const searchInput = document.getElementById('surgeonSearchInput');
    const filterBtns = document.querySelectorAll('[data-surgeon-filter]');
    const cards = Array.from(grid.querySelectorAll('[data-surgeon-card]'));
    let activeSpec = 'all';

    function applyFilter() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      cards.forEach((card) => {
        const spec = card.getAttribute('data-specialty');
        const text = card.textContent.toLowerCase();
        const visible = (activeSpec === 'all' || spec === activeSpec) && (!q || text.includes(q));
        card.classList.toggle('d-none', !visible);
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSpec = btn.getAttribute('data-surgeon-filter');
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        applyFilter();
      });
    });

    if (searchInput) searchInput.addEventListener('input', applyFilter);
  }

  /* --------------------------------------------------------------------------
     10. PATIENT PORTAL DEMO (NO REAL AUTH/RECORDS IN LOCALSTORAGE)
     -------------------------------------------------------------------------- */
  function initPatientPortal() {
    const loginCard = document.getElementById('portalLoginView');
    const registerCard = document.getElementById('portalRegisterView');
    const authWrapper = document.getElementById('portalAuthScreen');
    const dashView = document.getElementById('portalDashboardView');
    const loginForm = document.getElementById('portalLoginForm');
    const registerForm = document.getElementById('portalRegisterForm');
    const logoutBtn = document.getElementById('portalLogoutBtn');
    const passInput = document.getElementById('portalPasswordInput');
    if (!loginCard || !dashView) return;

    function setView(mode) {
      const isDash = mode === 'dashboard';
      const isReg = mode === 'register';
      if (authWrapper) authWrapper.classList.toggle('d-none', isDash);
      loginCard.classList.toggle('d-none', isReg || isDash);
      if (registerCard) registerCard.classList.toggle('d-none', !isReg || isDash);
      dashView.classList.toggle('d-none', !isDash);
    }

    const viewParam = new URLSearchParams(window.location.search).get('view');
    setView(viewParam === 'dashboard' ? 'dashboard' : viewParam === 'register' ? 'register' : 'login');

    document.querySelectorAll('[data-auth-switch]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        setView(btn.getAttribute('data-auth-switch'));
      });
    });

    document.querySelectorAll('[data-toggle-pass]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-toggle-pass'));
        if (!target) return;
        const isPass = target.type === 'password';
        target.type = isPass ? 'text' : 'password';
        btn.innerHTML = isPass ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
      });
    });

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const idVal = document.getElementById('portalPatientId')?.value.trim();
        const passVal = passInput?.value.trim();
        const errEl = document.getElementById('portalLoginError');
        if (!idVal || !passVal) {
          if (errEl) errEl.classList.remove('d-none');
          return;
        }
        if (errEl) errEl.classList.add('d-none');
        setView('dashboard');
      });
    }

    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fn = document.getElementById('regFirstName')?.value.trim();
        const ln = document.getElementById('regLastName')?.value.trim();
        const em = document.getElementById('regEmail')?.value.trim();
        const p1 = document.getElementById('regPassword')?.value || '';
        const p2 = document.getElementById('regConfirmPassword')?.value || '';
        const agree = document.getElementById('regAgree')?.checked;
        const errEl = document.getElementById('portalRegisterError');
        if (!fn || !ln || !em || p1.length < 6 || p1 !== p2 || !agree) {
          if (errEl) errEl.classList.remove('d-none');
          return;
        }
        if (errEl) errEl.classList.add('d-none');
        setView('dashboard');
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener('click', () => {
        if (passInput) passInput.value = '';
        window.location.href = 'index.html';
      });
    }

    const tabBtns = dashView.querySelectorAll('[data-portal-tab]');
    const tabPanels = dashView.querySelectorAll('[data-portal-panel]');
    const sidebarDrawer = document.getElementById('portalSidebarDrawer');
    const sidebarBackdrop = document.getElementById('portalSidebarBackdrop');
    const sidebarOpen = document.getElementById('portalSidebarOpen');
    const sidebarClose = document.getElementById('portalSidebarClose');

    function setSidebar(open) {
      if (!sidebarDrawer || !sidebarBackdrop) return;
      sidebarDrawer.classList.toggle('open', open);
      sidebarBackdrop.classList.toggle('open', open);
    }

    if (sidebarOpen) sidebarOpen.addEventListener('click', () => setSidebar(true));
    if (sidebarClose) sidebarClose.addEventListener('click', () => setSidebar(false));
    if (sidebarBackdrop) sidebarBackdrop.addEventListener('click', () => setSidebar(false));

    function activatePortalTab(target) {
      tabBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-portal-tab') === target));
      tabPanels.forEach((p) => p.classList.toggle('d-none', p.getAttribute('data-portal-panel') !== target));
      setSidebar(false);
    }
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => activatePortalTab(btn.getAttribute('data-portal-tab')));
    });
    dashView.querySelectorAll('[data-portal-jump]').forEach((btn) => {
      btn.addEventListener('click', () => activatePortalTab(btn.getAttribute('data-portal-jump')));
    });
  }

  /* --------------------------------------------------------------------------
     11. CONTACT CONSULTATION FORM VALIDATION
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById('consultationEnquiryForm');
    if (!form) return;

    const feedback = document.getElementById('contactFormFeedback');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const lang = getLang();
      const dict = I18N[lang];
      let valid = true;

      const name = form.querySelector('#contactName');
      const email = form.querySelector('#contactEmail');
      const phone = form.querySelector('#contactPhone');
      const date = form.querySelector('#contactDate');
      const proc = form.querySelector('#contactProcedure');
      const consent = form.querySelector('#contactConsent');

      const setErr = (input, msg) => {
        const errBox = input?.parentElement?.querySelector('.invalid-feedback');
        if (msg) {
          input.classList.add('is-invalid');
          if (errBox) errBox.textContent = msg;
          valid = false;
        } else {
          input.classList.remove('is-invalid');
        }
      };

      setErr(name, name.value.trim() ? '' : dict.errRequired);
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
      setErr(email, emailOk ? '' : dict.errEmail);
      const phoneOk = /^[+\d\s()-]{7,20}$/.test(phone.value.trim());
      setErr(phone, phoneOk ? '' : dict.errPhone);
      setErr(date, date.value ? '' : dict.errRequired);
      setErr(proc, proc.value ? '' : dict.errRequired);

      const consentErr = document.getElementById('contactConsentError');
      if (!consent.checked) {
        if (consentErr) {
          consentErr.textContent = dict.errConsent;
          consentErr.classList.remove('d-none');
        }
        valid = false;
      } else if (consentErr) {
        consentErr.classList.add('d-none');
      }

      if (valid && feedback) {
        feedback.textContent = dict.formSuccess;
        feedback.classList.remove('d-none');
        form.reset();
      }
    });
  }

  function initTechDrawer() {
    const root = document.getElementById('techDrawerShowcase');
    if (!root) return;
    const btns = root.querySelectorAll('.tech-drawer-btn');
    const bodies = root.querySelectorAll('.tech-drawer-body');
    const tagEl = document.getElementById('techActiveTag');

    btns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        btns.forEach((b, k) => b.classList.toggle('active', k === idx));
        bodies.forEach((body, k) => body.classList.toggle('d-none', k !== idx));
        if (tagEl && btn.dataset.tag) tagEl.textContent = btn.dataset.tag;
      });
    });
  }

  function initBackToTop() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-to-top-btn';
    btn.setAttribute('aria-label', 'Back to Top');
    btn.innerHTML = '<i class="bi bi-arrow-up"></i>';
    document.body.appendChild(btn);

    const toggle = () => btn.classList.toggle('visible', window.scrollY > 320);
    window.addEventListener('scroll', toggle, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    toggle();
  }

  function initHeroAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    function animateHeroHeading(headingSelector, phrases) {
      const heroHeading = document.querySelector(headingSelector);
      if (!heroHeading) return;

      const accentEl = heroHeading.querySelector('em.text-gold');
      let charIndex = 0;

      Array.from(heroHeading.childNodes).forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0) {
          const frag = document.createDocumentFragment();
          const words = node.textContent.split(/(\s+)/);
          words.forEach((segment) => {
            if (/^\s+$/.test(segment)) {
              frag.appendChild(document.createTextNode(segment));
              return;
            }
            const wordWrap = document.createElement('span');
            wordWrap.style.display = 'inline-block';
            wordWrap.style.whiteSpace = 'nowrap';
            for (const ch of segment) {
              const span = document.createElement('span');
              span.className = 'hero-char';
              span.style.setProperty('--char-i', String(charIndex++));
              span.textContent = ch;
              wordWrap.appendChild(span);
            }
            frag.appendChild(wordWrap);
          });
          heroHeading.replaceChild(frag, node);
        }
      });

      if (accentEl && Array.isArray(phrases) && phrases.length > 1) {
        let idx = 0;
        setInterval(() => {
          accentEl.classList.add('is-switching');
          setTimeout(() => {
            idx = (idx + 1) % phrases.length;
            accentEl.textContent = phrases[idx];
            accentEl.classList.remove('is-switching');
          }, 380);
        }, 3200);
      }
    }

    function addHeroStars(sectionSelector, starPositions) {
      const heroSection = document.querySelector(sectionSelector);
      if (!heroSection || heroSection.querySelector('.hero-stars-layer')) return;
      const starsLayer = document.createElement('div');
      starsLayer.className = 'hero-stars-layer';
      starsLayer.setAttribute('aria-hidden', 'true');
      starPositions.forEach(([left, top, size, dur, delay]) => {
        const star = document.createElement('span');
        star.className = 'hero-star';
        star.style.left = `${left}%`;
        star.style.top = `${top}%`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.setProperty('--star-dur', `${dur}s`);
        star.style.setProperty('--star-delay', `${delay}s`);
        star.innerHTML = '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4Z"/></svg>';
        starsLayer.appendChild(star);
      });
      heroSection.insertBefore(starsLayer, heroSection.querySelector('.container'));
    }

    animateHeroHeading('.hero-home1 h1', ['Confidence.', 'Radiance.', 'Elegance.', 'Harmony.']);
    animateHeroHeading('.hero-home2-content h1', ['With You.', 'In Precision.', 'Naturally.', 'With Care.']);

    addHeroStars('.hero-home1', [
      [54, 16, 13, 3.2, 0.2], [66, 12, 10, 4.1, 1.0], [88, 18, 14, 2.9, 0.5],
      [92, 42, 11, 3.7, 1.3], [58, 48, 9, 4.3, 0.7], [86, 68, 15, 3.1, 0.4],
      [62, 76, 10, 3.9, 1.5], [76, 86, 12, 3.4, 0.9], [46, 26, 9, 4.2, 1.7]
    ]);

    addHeroStars('.hero-home2', [
      [12, 18, 13, 3.2, 0.2], [24, 12, 9, 4.1, 1.1], [38, 22, 11, 2.8, 0.6],
      [62, 16, 14, 3.7, 0.4], [78, 14, 10, 4.4, 1.5], [88, 26, 15, 3.1, 0.8],
      [9, 52, 11, 3.9, 1.3], [18, 72, 14, 2.9, 0.5], [31, 84, 9, 4.2, 1.7],
      [72, 78, 13, 3.4, 0.9], [85, 64, 16, 2.7, 0.3], [92, 46, 10, 4.5, 1.2],
      [48, 10, 10, 3.6, 1.8], [55, 88, 12, 3.3, 0.7], [15, 36, 8, 4.0, 2.0],
      [82, 38, 9, 3.5, 1.6], [68, 28, 8, 4.3, 0.1], [28, 62, 8, 3.8, 1.4]
    ]);
  }

  /* --------------------------------------------------------------------------
     12. BOOTSTRAP INITIALIZATION
     -------------------------------------------------------------------------- */
  function bootstrapApp() {
    applyTheme(getTheme());
    applyDirection(getDir());

    document.addEventListener('click', (e) => {
      const dirBtn = e.target.closest('[data-dir-toggle], [data-lang-toggle]');
      if (dirBtn) {
        const currentDir = document.documentElement.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr';
        applyDirection(currentDir === 'ltr' ? 'rtl' : 'ltr');
        return;
      }

      const themeBtn = e.target.closest('[data-theme-toggle]');
      if (themeBtn) {
        const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        applyTheme(currentTheme === 'light' ? 'dark' : 'light');
      }
    });

    initNavigation();
    initBackToTop();
    initScrollReveals();
    initCarousels();
    initVerticalTabs();
    initTimelineMilestones();
    initCircularOrbit();
    initFloatingPortraits();
    initCarePathway();
    initMagazineLightbox();
    initProceduresFilter();
    initTechDrawer();
    initProcedureDetailsPage();
    initSurgeonsFilter();
    initPatientPortal();
    initContactForm();
    initHeroAnimations();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapApp);
  } else {
    bootstrapApp();
  }
})();
