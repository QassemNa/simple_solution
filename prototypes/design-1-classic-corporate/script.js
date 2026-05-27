// ============================================================================
// Design 1 — Classic Corporate
// Bilingual EN/AR with full RTL switching.
// ============================================================================

const translations = {
  ar: {
    "util.hours": "السبت–الخميس · 8:00–17:00 بتوقيت السعودية",
    "util.emergency": "خدمة طوارئ على مدار الساعة",
    "brand.name": "شركة الحلول البسيطة للصناعة",
    "brand.tag": "أنظمة هيدروليكية ونيوماتيكية · تأسست 2008",
    "nav.about": "من نحن",
    "nav.divisions": "أقسامنا",
    "nav.products": "المنتجات",
    "nav.industries": "القطاعات",
    "nav.partners": "الشركاء",
    "nav.certifications": "الاعتمادات",
    "nav.contact": "تواصل معنا",
    "cta.quote": "طلب عرض سعر",
    "cta.capabilities": "استعرض قدراتنا",

    "hero.eyebrow": "شركة صناعية سعودية · منذ 2008",
    "hero.title": "أنظمة قوى الموائع المهندَسة لأثقل قطاعات المملكة.",
    "hero.sub": "من المدينة الصناعية الثانية بالدمام، نصنّع ونجمّع الخراطيم الهيدروليكية والنيوماتيكية والحلقات الزنبركية والوصلات والأسطوانات لقطاعات الطاقة والتعدين والجهات الحكومية في المملكة العربية السعودية.",
    "hero.card.iktva": "اكتفاء",
    "hero.card.iktvaVal": "مسجّلون",
    "hero.card.content": "المحتوى المحلي",
    "hero.card.contentVal": "معتمدون",
    "hero.card.support": "الدعم",
    "hero.card.supportVal": "٢٤ / ٧",
    "hero.card.based": "المقر",
    "hero.card.basedVal": "الدمام، السعودية",

    "stat.years": "سنة من العمل",
    "stat.owned": "مملوكة سعودياً بالكامل",
    "stat.divisions": "أقسام متكاملة",
    "stat.response": "استجابة ميدانية",

    "about.eyebrow": "عن الشركة",
    "about.title": "شريك موثوق للقطاع الصناعي في المملكة.",
    "about.p1": "تأسست شركة الحلول البسيطة للصناعة عام 2008 ومقرها المدينة الصناعية الثانية بالدمام. الشركة مملوكة سعودياً بالكامل ومتخصصة في أنظمة قوى الموائع، حيث نصنّع ونجمّع المكونات الهيدروليكية والنيوماتيكية داخلياً ونرفقها بخدمات صيانة وقائية وإصلاح طارئ على مدار الساعة.",
    "about.p2": "عملاؤنا هم المشغّلون الذين لا يحتمل عملهم التوقف — شركات الطاقة الوطنية، ومقاولو التعدين، والأساطيل الحكومية، ومصانع الأغذية والمشروبات التي تخدم المنطقة. سواء احتجتم إلى إعادة بناء أسطوانة واحدة أو اتفاقية توريد طويلة الأمد، فإن فريقنا مهيأ لإبقاء معداتكم في الخدمة.",
    "about.link": "تحدّث إلى فريقنا الهندسي ←",

    "div.eyebrow": "أقسامنا",
    "div.title": "ثلاثة أقسام متكاملة بمسؤولية واحدة.",
    "div.supply.title": "حلول سلسلة الإمداد",
    "div.supply.body": "توريد وتخزين مكونات هيدروليكية ونيوماتيكية معتمدة من موردين دوليين ومحليين موثوقين، نسلّمها وفق أوامر الشراء والمواعيد المتفق عليها.",
    "div.supply.b1": "خراطيم وحلقات ووصلات بجودة المصنّع الأصلي",
    "div.supply.b2": "مخزون جاهز لتوريد سريع",
    "div.supply.b3": "اتفاقيات توريد مخصصة للمشاريع",
    "div.mfg.title": "التصنيع",
    "div.mfg.body": "تجميع وتصنيع داخلي لمجموعات الخراطيم الهيدروليكية والحلقات والوصلات والأسطوانات النيوماتيكية وفق المواصفات التي تتطلبها معداتكم.",
    "div.mfg.b1": "تصنيع مجموعات الخراطيم حسب المواصفات",
    "div.mfg.b2": "تصنيع وإعادة بناء الأسطوانات",
    "div.mfg.b3": "فحص الجودة لكل دفعة",
    "div.svc.title": "الإصلاح والصيانة",
    "div.svc.body": "برامج صيانة وقائية وخدمات إصلاح طارئ على مدار الساعة — في موقعكم أو في ورشتنا بالدمام — لكي لا يتحوّل عطل بسيط إلى توقف لخط الإنتاج.",
    "div.svc.b1": "استجابة طوارئ على مدار الساعة",
    "div.svc.b2": "صيانة وقائية مجدولة",
    "div.svc.b3": "خدمات العمرة في الورشة",

    "prod.eyebrow": "المنتجات",
    "prod.title": "مكونات مصمَّمة لمتطلبات القطاعات الثقيلة.",
    "prod.hoses.title": "الخراطيم الهيدروليكية",
    "prod.hoses.body": "مجموعات عالية الضغط، مكبوسة ومختبرة وفق المواصفات.",
    "prod.pneumatic.title": "الخراطيم النيوماتيكية",
    "prod.pneumatic.body": "خطوط هواء موثوقة للاستخدام في المصانع والمواقع.",
    "prod.seals.title": "الحلقات الزنبركية",
    "prod.seals.body": "حلقات قياسية ومخصّصة بمختلف فئات المواد.",
    "prod.fittings.title": "الوصلات",
    "prod.fittings.body": "محولات وقارنات بمختلف فئات الضغط والأسنان.",
    "prod.cylinders.title": "الأسطوانات",
    "prod.cylinders.body": "أسطوانات هيدروليكية ونيوماتيكية، تصنيع وإعادة بناء.",
    "prod.custom.title": "التصاميم المخصصة",
    "prod.custom.body": "أرسلوا لنا الرسم — ونصمّم وفق تطبيقكم.",

    "ind.eyebrow": "القطاعات التي نخدمها",
    "ind.title": "مصمَّمون للمشغّلين الذين يحافظون على حركة المملكة.",
    "ind.energy": "الطاقة والنفط والغاز",
    "ind.mining": "التعدين والمعدات الثقيلة",
    "ind.gov": "الأساطيل الحكومية والدفاعية",
    "ind.fnb": "تصنيع الأغذية والمشروبات",
    "ind.vehicles": "المركبات التجارية",
    "ind.general": "الصناعات العامة",

    "partners.eyebrow": "الشركاء",
    "partners.title": "وكلاء معتمدون لأبرز ماركات قوى الموائع في العالم.",
    "partners.intro": "من أنظمة قوى الموائع الهيدروليكية والنيوماتيكية إلى الحلقات الدقيقة، وآلات تجميع الخراطيم، والأدوات الصناعية — نمثّل المصنّعين الذين يحدّدون المعيار العالمي، ونعزّز ذلك داخل المملكة بمخزون جاهز ودعم فني وخدمة ميدانية على مدار الساعة.",
    "partners.cat.danfoss": "حلول الطاقة الهيدروليكية",
    "partners.cat.eaton": "الهيدروليكا وقوى الموائع",
    "partners.cat.trelleborg": "حلول الإحكام",
    "partners.cat.graco": "معدات مناولة الموائع",
    "partners.cat.sealmaker": "حلقات دقيقة وحلقات O",
    "partners.cat.uniflex": "آلات تجميع الخراطيم",
    "partners.cat.hpe": "مكوّنات الضغط العالي",
    "partners.cat.greenerd": "مكابس هيدروليكية",
    "partners.cat.drillmax": "حفّارات ومعدات حفر",
    "partners.cat.pelican": "حافظات حماية",
    "partners.cat.ega": "أدوات يدوية صناعية",
    "partners.cat.dcl": "مناولة المواد السائبة",
    "partners.ctaTitle": "كن مورّداً أو موزّعاً معتمداً.",
    "partners.ctaBody": "إذا كنتم تصنّعون منتجات هيدروليكية أو نيوماتيكية معتمدة وتبحثون عن وكيل داخل المملكة، فيسعدنا التواصل معكم.",
    "partners.ctaBtn": "تحدّث إلى فريق الشراكات ←",

    "cert.eyebrow": "الاعتمادات",
    "cert.title": "منسجمون مع توجّه المحتوى المحلي في المملكة.",
    "cert.iktva.title": "مسجّلون في اكتفاء",
    "cert.iktva.body": "اكتفاء — برنامج القيمة المضافة الإجمالية داخل المملكة — موردون مسجّلون ضمن برنامج التوطين الوطني لأرامكو السعودية.",
    "cert.lc.title": "معتمدون من المحتوى المحلي",
    "cert.lc.body": "معتمدون من هيئة المحتوى المحلي والمشتريات الحكومية — مساهمون موثّقون في توطين الصناعة ضمن رؤية 2030.",

    "cta.eyebrow": "تحدّث إلينا",
    "cta.title": "أخبرنا بما تحتاجه لإبقاء عملك دائراً.",
    "cta.body": "أرسلوا رسماً أو رقم قطعة أو وصفاً للمشكلة. يردّ فريقنا الهندسي خلال يوم عمل واحد — وأسرع إذا كان خطّكم متوقفاً.",
    "cta.callLabel": "اتصل بالمبيعات",
    "cta.emergencyLabel": "الطوارئ على مدار الساعة",
    "cta.emailLabel": "البريد الإلكتروني",

    "form.name": "الاسم الكامل",
    "form.company": "الشركة",
    "form.email": "البريد الإلكتروني",
    "form.phone": "الهاتف",
    "form.message": "كيف يمكننا مساعدتك؟",
    "form.submit": "إرسال الطلب",

    "footer.addr": "الدمام، المدينة الصناعية الثانية، السعودية",
    "footer.explore": "استكشف",
    "footer.contactTitle": "تواصل",
    "footer.hours": "السبت–الخميس · 8:00–17:00",
    "footer.credTitle": "الاعتمادات",
    "footer.iktva": "مسجّلون في اكتفاء",
    "footer.lc": "معتمدون من المحتوى المحلي",
    "footer.saudi": "مملوكة سعودياً 100%",
    "footer.rights": "© 2026 شركة الحلول البسيطة للصناعة. جميع الحقوق محفوظة.",
    "footer.est": "تأسست عام 2008"
  }
};

function applyLanguage(lang) {
  const html = document.documentElement;
  if (lang === 'ar') {
    html.lang = 'ar';
    html.dir = 'rtl';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations.ar[key]) el.textContent = translations.ar[key];
    });
    const btn = document.querySelector('.lang-toggle .lang-en');
    if (btn) btn.textContent = 'English';
  } else {
    html.lang = 'en';
    html.dir = 'ltr';
    // Reload to restore English (kept simple for a static prototype)
    location.reload();
  }
  try { localStorage.setItem('sst-lang', lang); } catch (_) {}
}

document.addEventListener('DOMContentLoaded', () => {
  const stored = (() => { try { return localStorage.getItem('sst-lang'); } catch (_) { return null; } })();
  if (stored === 'ar') applyLanguage('ar');

  const toggle = document.getElementById('langToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.lang === 'ar' ? 'ar' : 'en';
      applyLanguage(current === 'ar' ? 'en' : 'ar');
    });
  }
});
