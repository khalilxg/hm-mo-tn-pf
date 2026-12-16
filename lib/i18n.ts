/**
 * Site text in Arabic (/), French (/fr) and English (/en).
 * Arabic is the original copy; French and English are faithful translations.
 * Each workspace accepts one script: Morched Kanoun (law) Arabic only,
 * Finance and the other workspaces Latin script only (French or English).
 */
export type Lang = "ar" | "fr" | "en"

export const LANGS: Lang[] = ["ar", "fr", "en"]
export const SITE = "https://legale.morched.tn"

export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr")
export const homePath = (lang: Lang) => (lang === "ar" ? "/" : `/${lang}`)
export const arrow = (lang: Lang) => (lang === "ar" ? "←" : "→")

type Item = { title: string; text: string }
type FAQ = { question: string; answer: string }

export interface Dict {
  langName: string
  meta: { title: string; description: string; ogDescription: string; ogImage: string; ogAlt: string; locale: string }
  banner: { lead: string; rest: string; jort: string; details: string }
  nav: { how: string; features: string; enterprise: string; pricing: string; faq: string; contact: string; login: string }
  hero: {
    words: string[]
    caption: string
    h1: string
    lead: string
    login: string
    subscribe: string
    trial: string
    hint: string
    langNote: string
    figures: { value: string; count?: number; prefix?: string; suffix?: string; label: string }[]
  }
  how: { title: string; intro: string; steps: { label: string; title: string; text: string }[]; sampleLabel: string; sample: string }
  features: {
    title: string
    intro: string
    bigSmall: string
    bigH3: string
    bigB: string
    bigP: string
    vsP: string
    tags: [string, string]
    speedH3: string
    speedB: string
    accH3: string
    accB: string
    fullB: string
    fullP: string
  }
  bands: { kicker: string; title: [string, string, string] }[]
  enterprise: { title: string; intro: string; caps: [string, string][] }
  disclaimer: { title: string; intro: string; points: Item[] }
  pricing: {
    manifesto: [string, string, string]
    free: { tag: string; name: string; price: string; vat: string; items: string[]; cta: string }
    year: { tag: string; name: string; per: string; vat: string; items: string[]; cta: string }
    ent: { tag: string; name: string; price: string; vat: string; items: string[]; cta: string }
    payTitle: string
    payText: string
    refund: [string, string, string]
    cgv: string
    refundBtn: string
    note: string
    buyAria: string
    buy: string
  }
  faq: { title: string; items: FAQ[] }
  cta: { title: string; text: string; subscribe: string; contact: string }
  contact: {
    title: string
    intro: string
    address: string
    name: string
    namePh: string
    email: string
    message: string
    messagePh: string
    send: string
    sending: string
    sent: string
    error: string
    errName: string
    errEmail: string
    errEmailBad: string
    errMessage: string
    mailSubject: string
    mailName: string
    mailEmail: string
  }
  footer: {
    brand: string
    about: string
    quote: string
    platform: string
    subscription: string
    features: string
    enterprise: string
    questions: string
    aboutCol: string
    disclaimer: string
    contact: string
    legal: string
    rights: string
  }
  donate: {
    fab: string
    aria: string
    title: string
    text: string
    amount: string
    currency: string
    cta: string
    close: string
    thanks: string
    failed: string
    payFailed: string
  }
  social: { linkedin: string; facebook: string }
}

const ar: Dict = {
  langName: "العربية",
  meta: {
    title: "مرشد | المساعد القانوني الذكي في تونس",
    description:
      "مرشد، المساعد القانوني الذكي في تونس: افهم القانون التونسي وراجعه بالاعتماد على أكثر من 5000 وثيقة قانونية. تجربة مجانية واشتراك بـ 94 دينارًا في السنة.",
    ogDescription: "افهم القانون التونسي وراجع دروسك ومراجعك بمساعدة مرشد، المساعد القانوني الذكي في تونس.",
    ogImage: "/og-image.jpg",
    ogAlt: "مرشد — المساعد القانوني الذكي في تونس",
    locale: "ar_TN",
  },
  banner: {
    lead: "مرشد أداة تعليمية بالذكاء الاصطناعي",
    rest: " وليست بديلاً عن استشارة محامٍ مختص — المرجع الرسمي الوحيد هو",
    jort: "الرائد الرسمي للجمهورية التونسية",
    details: "التفاصيل",
  },
  nav: {
    how: "كيف يعمل",
    features: "المميزات",
    enterprise: "المؤسسات",
    pricing: "الأسعار",
    faq: "الأسئلة",
    contact: "اتصل بنا",
    login: "الدخول إلى منصتك",
  },
  hero: {
    words: ["مرشد", "قانون", "تونس", "قانون"],
    caption: "مرشد — رفيقك الذكي لفهم القانون التونسي ومراجعته، للطلبة والباحثين والمؤسسات.",
    h1: "المعرفة القانونية التونسية، في متناولكم خلال ثوانٍ.",
    lead: "مرشد منصة مساعد قانوني ذكي تتيح الوصول إلى أكثر من 5000 وثيقة قانونية تونسية، وتقدّم شروحًا منظمة مع مصادرها، لتسهيل المراجعة والبحث والتحضير للامتحانات.",
    login: "الدخول إلى منصتك",
    subscribe: "اشترك — 94 دينار / سنة",
    trial: "تجربة 10 رسائل مجانًا",
    hint: "تجربة الطلبة: 10 رسائل فقط · المشتركون: رسائل غير محدودة طوال السنة",
    langNote: "مرشد قانون: الكتابة بالعربية فقط · المالية وبقية المساحات: بالحروف اللاتينية فقط (الفرنسية أو الإنجليزية).",
    figures: [
      { value: "+5000", count: 5000, prefix: "+", label: "وثيقة قانونية تونسية" },
      { value: "94", count: 94, label: "دينار سنويًا، رسائل غير محدودة" },
      { value: "100%", count: 100, suffix: "%", label: "علامة بيضاء للمؤسسات" },
      { value: "24/7", label: "متاح على كل الأجهزة" },
    ],
  },
  how: {
    title: "كيف يعمل مرشد؟",
    intro:
      "بكل بساطة: من السؤال إلى شرح منظم ومسنود بالمراجع. لكل مساحة كتابة واحدة حسب مصادرها: مرشد قانون بالعربية فقط، والمالية وبقية المساحات بالحروف اللاتينية فقط.",
    steps: [
      { label: "الخطوة الأولى", title: "اطرح سؤالك القانوني", text: "اكتب سؤالك حول درس أو مفهوم أو نص قانوني تونسي بلغة واضحة." },
      { label: "الخطوة الثانية", title: "تحليل مبني على القانون التونسي", text: "يساعدك مرشد على استكشاف المراجع القانونية التونسية وفهم ما يتصل بسؤالك." },
      { label: "الخطوة الثالثة", title: "إجابة مبسطة مع مصادرها", text: "تحصل على شرح منظم يساعدك في المراجعة، مع ضرورة الرجوع إلى المصدر الرسمي للتحقق." },
    ],
    sampleLabel: "مثال على سؤال",
    sample: "ما هي شروط صحة العقد حسب مجلة الالتزامات والعقود؟",
  },
  features: {
    title: "لماذا مرشد؟ أكثر من مجرد تطبيق مراسلة.",
    intro: "أداة مصممة للبحث والفهم في سياق القانون التونسي تحديدًا، على قاعدة مراجع تُحدَّث دوريًا.",
    bigSmall: "مرشد القانوني التونسي",
    bigH3: "قاعدة بيانات القانون الوطنية",
    bigB: "مراجع قانونية تونسية",
    bigP: "مكتبة متخصصة تساعدك على الرجوع إلى النصوص والمراجع القانونية التونسية. تُحدَّث قاعدة البيانات دوريًا.",
    vsP: "يعطي إجابات قانونية عامة، بينما مرشد مصمم لمساعدتك على البحث والفهم في سياق القانون التونسي.",
    tags: ["مخصص للسياق القانوني التونسي", "أداة تعليمية، ليست استشارة قانونية"],
    speedH3: "الرد السريع",
    speedB: "فوريًا",
    accH3: "الدقة",
    accB: "عالية",
    fullB: "المطبوعات ومراجع القانون التونسي",
    fullP: "تُحدَّث قاعدة المعلومات دوريًا؛ تحقّق من الرائد الرسمي عند الحاجة إلى آخر تعديل.",
  },
  bands: [
    { kicker: "مرشد القانوني التونسي", title: ["القانون التونسي، ", "أوضح", " وأقرب إليك."] },
    { kicker: "ذكاء اصطناعي مخصص", title: ["إجابات منظمة، ", "مسنودة بالمراجع", " التونسية."] },
    { kicker: "الاشتراك السنوي", title: ["94 دينار في السنة. ", "رسائل غير محدودة.", ""] },
    { kicker: "من تطوير AIBC", title: ["حلول برمجية وسحابية، ", "صُنعت في تونس.", ""] },
  ],
  enterprise: {
    title: "حل مؤسسي متكامل",
    intro: "نسخة خاصة كاملة من مرشد (Instance) لمؤسستكم: بياناتكم تبقى عندكم، ومزوّد الذكاء الاصطناعي تحت تحكّمكم، والواجهة باسمكم.",
    caps: [
      ["نسخة خاصة كاملة", "منصة مستقلة لمؤسستكم، منفصلة عن النسخة العامة."],
      ["نشر كصورة Docker", "تثبيت على بنيتكم التحتية أو سحابتكم الخاصة."],
      ["نطاق DNS خاص وعلامة بيضاء 100%", "المنصة على نطاقكم وباسم مؤسستكم."],
      ["إدارة المستخدمين والأذونات", "تحكّم في من يصل إلى ماذا داخل فرقكم."],
      ["تكامل API وروبوت المراسلة", "اربطوا مرشد بأدواتكم وقنوات تواصلكم الداخلية."],
      ["أمان كامل على خوادمكم", "تحكم كامل في مزود الذكاء الاصطناعي وفي مكان البيانات."],
    ],
  },
  disclaimer: {
    title: "إخلاء المسؤولية",
    intro: "ما يجب معرفته قبل الاعتماد على إجابات مرشد.",
    points: [
      { title: "أداة تعليمية معلوماتية", text: "مرشد أداة تعليمية ومعلوماتية تعتمد على الذكاء الاصطناعي لتبسيط القانون التونسي، ولا تُعد استشارة قانونية ولا بديلاً عن محامٍ مرخّص." },
      { title: "المصدر الرسمي الوحيد", text: "المرجع القانوني المعتمد رسميًا هو الرائد الرسمي للجمهورية التونسية (الجريدة الرسمية) والمنشورات الرسمية للدولة التونسية، وليس أي محتوى مولّد آليًا." },
      { title: "تحديث دوري لقاعدة البيانات", text: "تُحدَّث قاعدة المعلومات القانونية بشكل دوري. قد تتأخر بعض الإجابات عن أحدث التعديلات التشريعية إلى حين موعد التحديث القادم." },
      { title: "تقنية ذكاء اصطناعي من مزودين متخصصين", text: "تعتمد المنصة على نماذج ذكاء اصطناعي مقدَّمة من جهات خارجية متخصصة، كأي تطبيق ذكاء اصطناعي عادي، وقد تحتوي الإجابات أخطاءً تقنية." },
      { title: "حدود المسؤولية", text: "لا تتحمّل منصة مرشد مسؤولية أي قرار يُتخذ بالاعتماد فقط على إجابات المنصة. يُنصح دائمًا بالتحقق من المصادر الرسمية أو استشارة محامٍ مختص." },
    ],
  },
  pricing: {
    manifesto: ["قوة القانون، مع ذكاء اصطناعي ", "يفهمك ويدعمك ويوفر عليك ساعات العمل", ". لأن مستقبلك يستحق أفضل الأدوات وأسرع الحلول، أنشأنا مرشد القانوني التونسي من أجلك."],
    free: { tag: "للتجربة", name: "تجربة الطلبة", price: "مجانًا", vat: "بدون دفع وبدون التزام", items: ["10 رسائل مع مرشد", "مساحة القانون مباشرة", "لاكتشاف المنصة قبل الاشتراك"], cta: "ابدأ التجربة المجانية" },
    year: { tag: "العرض الأكثر اختيارًا", name: "الاشتراك السنوي", per: "دينار / السنة", vat: "السعر بالدينار التونسي (TND) شامل الأداء على القيمة المضافة (TVA)", items: ["اشتراك لمدة 12 شهرًا كاملة", "رسائل غير محدودة مع الذكاء الاصطناعي", "الوصول إلى مكتبة المراجع والنصوص القانونية المتاحة على المنصة"], cta: "اشترك الآن عبر Flouci" },
    ent: { tag: "للمؤسسات", name: "الخطة المؤسسية", price: "حل مخصص", vat: "احصل على نسختك الخاصة (Instance) — تواصل معنا لتفاصيل الأسعار والتنفيذ.", items: ["نسخة خاصة كاملة، نشر كصورة Docker", "نطاق DNS خاص وعلامة بيضاء 100%", "إدارة المستخدمين والأذونات", "تكامل API وروبوت المراسلة", "تحكم كامل على مزود الذكاء الاصطناعي", "أمان كامل على خوادمك"], cta: "اطلب نسختك الخاصة" },
    payTitle: "الدفع الإلكتروني عبر Flouci",
    payText: "انقر على «اشترك الآن» وسيتم توجيهك بأمان إلى صفحة دفع Flouci. بعد إتمام الدفع ستحصل على الوصول إلى المنصة.",
    refund: ["لاسترجاع المصاريف في حال الدفع الخطأ، اضغط على «طلب استرجاع المبلغ» وراسلنا على ", ". الرجاء الاطلاع على ", " قبل إرسال الطلب."],
    cgv: "الشروط العامة للبيع",
    refundBtn: "طلب استرجاع المبلغ",
    note: "جميع الأسعار المعروضة معلنة بالدينار التونسي (TND) وتشمل الأداء على القيمة المضافة (TVA) المعمول به قانونيًا في تونس. أي عملية شراء إضافية خارج نطاق الباقة المشترَك فيها (مثل رسائل إضافية أو خدمات تكميلية) تخضع للـ TVA بشكل منفصل وتُضاف إلى السعر المعلن وقت الشراء.",
    buyAria: "اشترِ باقة مرشد — 94 دينار / سنة",
    buy: "شراء",
  },
  faq: { title: "أسئلة شائعة", items: [] },
  cta: { title: "هل أنت مستعد للبدء برحلتك القانونية؟", text: "ابدأ في فهم المفاهيم القانونية ومراجعة دروسك بمساعدة مرشد.", subscribe: "اشترك الآن — 94 دينارًا سنويًا", contact: "اتصل بنا" },
  contact: {
    title: "اتصل بنا",
    intro: "لديك سؤال أو تحتاج مساعدة؟ راسلنا عبر النموذج أو مباشرة عبر البريد الإلكتروني.",
    address: "AIBC SARL — Pépinière de l'ISTC، برج السدرية 8020، تونس",
    name: "الاسم الكامل",
    namePh: "اسمك",
    email: "البريد الإلكتروني",
    message: "رسالتك",
    messagePh: "اكتب رسالتك هنا...",
    send: "إرسال الرسالة",
    sending: "جاري الإرسال...",
    sent: "تم إرسال رسالتك بنجاح، سنتواصل معك قريباً.",
    error: "حدث خطأ أثناء الإرسال، يرجى المحاولة لاحقاً.",
    errName: "الاسم مطلوب",
    errEmail: "البريد الإلكتروني مطلوب",
    errEmailBad: "الرجاء إدخال بريد إلكتروني صالح",
    errMessage: "الرجاء كتابة رسالة لا تقل عن 10 أحرف",
    mailSubject: "رسالة من الموقع - ",
    mailName: "الاسم: ",
    mailEmail: "البريد الإلكتروني: ",
  },
  footer: {
    brand: "مرشد القانوني التونسي",
    about: "مرشد .. أول منصة للمساعد القانوني الذكي في تونس. منصة مرشد قانون تساعد طلبة الحقوق على الوصول إلى أكثر من 5000 وثيقة قانونية تونسية، وتسهيل المراجعة والتحضير للامتحانات.",
    quote: "ابدأ رحلتك في إتقان القانون التونسي مع مرشد قانون",
    platform: "المنصة",
    subscription: "الاشتراك",
    features: "المميزات",
    enterprise: "المؤسسات",
    questions: "الأسئلة",
    aboutCol: "عن المنصة",
    disclaimer: "إخلاء المسؤولية",
    contact: "اتصل بنا",
    legal: "قانوني",
    rights: "© 2026 مرشد قانون. جميع الحقوق محفوظة.",
  },
  donate: {
    fab: "تبرع",
    aria: "تبرع لدعم مرشد",
    title: "ادعم مرشد",
    text: "دعمك يساعد على تطوير الذكاء الاصطناعي في خدمة التعليم في تونس، وإبقاء تجربة الطلبة مجانية، والاستمرار في النمو لفائدة أكبر عدد ممكن من الطلبة والباحثين.",
    amount: "المبلغ (دينار تونسي)",
    currency: "د.ت",
    cta: "تبرع الآن عبر Flouci",
    close: "إغلاق",
    thanks: "شكرًا لدعمك مرشد 💛 ساهمت في دعم الذكاء الاصطناعي من أجل التعليم والنمو في تونس.",
    failed: "لم تكتمل عملية التبرع. يمكنك إعادة المحاولة في أي وقت 🙏",
    payFailed: "لم تكتمل عملية الدفع. يمكنك إعادة المحاولة أو مراسلتنا على contact@aibc.tn",
  },
  social: { linkedin: "AIBC على LinkedIn", facebook: "مرشد على Facebook" },
}

const fr: Dict = {
  langName: "Français",
  meta: {
    title: "Morched | Assistant juridique IA pour le droit tunisien",
    description:
      "Morched, l'assistant juridique IA pour comprendre et réviser le droit tunisien, à partir de plus de 5 000 textes juridiques. Essai gratuit, 94 DT par an.",
    ogDescription: "Comprenez et révisez le droit tunisien avec Morched, l'assistant juridique IA conçu pour la Tunisie.",
    ogImage: "/og-image-fr.jpg",
    ogAlt: "Morched — l'assistant juridique IA pour le droit tunisien",
    locale: "fr_TN",
  },
  banner: {
    lead: "Morched est un outil pédagogique basé sur l'IA",
    rest: " et ne remplace pas la consultation d'un avocat — la seule source officielle est le",
    jort: "Journal Officiel de la République Tunisienne (JORT)",
    details: "Détails",
  },
  nav: {
    how: "Fonctionnement",
    features: "Atouts",
    enterprise: "Entreprises",
    pricing: "Tarifs",
    faq: "FAQ",
    contact: "Contact",
    login: "Accéder à votre espace",
  },
  hero: {
    words: ["Morched", "Droit", "Tunisie", "Droit"],
    caption: "Morched — votre assistant intelligent pour comprendre et réviser le droit tunisien, pour les étudiants, les chercheurs et les entreprises.",
    h1: "Le droit tunisien, accessible en quelques secondes.",
    lead: "Morched est un assistant juridique intelligent qui donne accès à plus de 5 000 textes juridiques tunisiens et fournit des explications structurées avec leurs sources, pour faciliter la révision, la recherche et la préparation des examens.",
    login: "Accéder à votre espace",
    subscribe: "S'abonner — 94 DT / an",
    trial: "Essai gratuit, 10 messages",
    hint: "Essai étudiant : 10 messages · Abonnés : messages illimités toute l'année",
    langNote: "Morched Kanoun (droit) : saisie en arabe uniquement · Finance et autres espaces : alphabet latin uniquement (français ou anglais).",
    figures: [
      { value: "5000+", count: 5000, suffix: "+", label: "textes juridiques tunisiens" },
      { value: "94", count: 94, label: "DT par an, messages illimités" },
      { value: "100%", count: 100, suffix: "%", label: "marque blanche pour les entreprises" },
      { value: "24/7", label: "disponible sur tous les appareils" },
    ],
  },
  how: {
    title: "Comment fonctionne Morched ?",
    intro:
      "Simplement : de la question à une explication structurée et sourcée. Chaque espace accepte une seule écriture, selon ses sources : Morched Kanoun (droit) en arabe uniquement, Finance et les autres espaces en alphabet latin uniquement (français ou anglais).",
    steps: [
      { label: "Étape 1", title: "Posez votre question juridique", text: "Rédigez clairement votre question sur un cours, une notion ou un texte du droit tunisien." },
      { label: "Étape 2", title: "Une analyse fondée sur le droit tunisien", text: "Morched vous aide à explorer les références juridiques tunisiennes liées à votre question." },
      { label: "Étape 3", title: "Une réponse claire, avec ses sources", text: "Vous obtenez une explication structurée pour réviser, à vérifier toujours auprès de la source officielle." },
    ],
    sampleLabel: "Exemple de question dans l'espace droit (saisie en arabe)",
    sample: "ما هي شروط صحة العقد حسب مجلة الالتزامات والعقود؟",
  },
  features: {
    title: "Pourquoi Morched ? Bien plus qu'une messagerie.",
    intro: "Un outil conçu pour la recherche et la compréhension dans le contexte du droit tunisien, sur une base de références mise à jour régulièrement.",
    bigSmall: "Morched, l'assistant juridique tunisien",
    bigH3: "Base de données du droit national",
    bigB: "Références juridiques tunisiennes",
    bigP: "Une bibliothèque spécialisée pour retrouver les textes et références du droit tunisien. La base est mise à jour régulièrement.",
    vsP: "donne des réponses juridiques générales ; Morched est conçu pour vous aider à chercher et à comprendre dans le contexte du droit tunisien.",
    tags: ["Pensé pour le contexte juridique tunisien", "Outil pédagogique, pas un conseil juridique"],
    speedH3: "Réponse",
    speedB: "Instantanée",
    accH3: "Précision",
    accB: "Élevée",
    fullB: "Publications et références du droit tunisien",
    fullP: "La base est mise à jour régulièrement ; vérifiez au JORT pour la dernière modification d'un texte.",
  },
  bands: [
    { kicker: "Morched, assistant juridique tunisien", title: ["Le droit tunisien, ", "plus clair", " et plus proche de vous."] },
    { kicker: "Une IA spécialisée", title: ["Des réponses structurées, ", "appuyées sur les sources", " tunisiennes."] },
    { kicker: "Abonnement annuel", title: ["94 DT par an. ", "Messages illimités.", ""] },
    { kicker: "Développé par AIBC", title: ["Solutions logicielles et cloud, ", "conçues en Tunisie.", ""] },
  ],
  enterprise: {
    title: "Une solution complète pour les entreprises",
    intro: "Une instance privée complète de Morched pour votre organisation : vos données restent chez vous, le fournisseur d'IA est sous votre contrôle et l'interface porte votre marque.",
    caps: [
      ["Instance privée complète", "Une plateforme indépendante, séparée de la version publique."],
      ["Déploiement en image Docker", "Installation sur votre infrastructure ou votre cloud privé."],
      ["Domaine DNS dédié, marque blanche 100 %", "La plateforme sur votre domaine, à votre nom."],
      ["Gestion des utilisateurs et des droits", "Contrôlez qui accède à quoi dans vos équipes."],
      ["Intégration API et chatbot", "Connectez Morched à vos outils et canaux internes."],
      ["Sécurité totale sur vos serveurs", "Maîtrise complète du fournisseur d'IA et de l'emplacement des données."],
    ],
  },
  disclaimer: {
    title: "Avertissement",
    intro: "Ce qu'il faut savoir avant de vous fier aux réponses de Morched.",
    points: [
      { title: "Outil pédagogique et informatif", text: "Morched est un outil pédagogique et informatif basé sur l'IA pour simplifier le droit tunisien. Il ne constitue ni une consultation juridique ni un substitut à un avocat inscrit au barreau." },
      { title: "La seule source officielle", text: "La référence juridique officielle est le Journal Officiel de la République Tunisienne (JORT) et les publications officielles de l'État tunisien, et non un contenu généré automatiquement." },
      { title: "Base mise à jour périodiquement", text: "La base juridique est actualisée régulièrement. Certaines réponses peuvent ne pas refléter les modifications les plus récentes jusqu'à la prochaine mise à jour." },
      { title: "IA fournie par des prestataires spécialisés", text: "La plateforme utilise des modèles d'IA fournis par des prestataires tiers spécialisés, comme toute application d'IA ; les réponses peuvent contenir des erreurs." },
      { title: "Limites de responsabilité", text: "Morched n'est pas responsable d'une décision prise sur la seule base de ses réponses. Vérifiez toujours auprès des sources officielles ou consultez un avocat." },
    ],
  },
  pricing: {
    manifesto: ["La force du droit, avec une IA ", "qui vous comprend, vous accompagne et vous fait gagner des heures", ". Parce que votre avenir mérite les meilleurs outils, nous avons créé Morched pour vous."],
    free: { tag: "Pour essayer", name: "Essai étudiant", price: "Gratuit", vat: "Sans paiement ni engagement", items: ["10 messages avec Morched", "Accès direct à l'espace droit", "Pour découvrir la plateforme avant de s'abonner"], cta: "Commencer l'essai gratuit" },
    year: { tag: "L'offre la plus choisie", name: "Abonnement annuel", per: "DT / an", vat: "Prix en dinars tunisiens (TND), TVA incluse", items: ["Abonnement de 12 mois", "Messages illimités avec l'IA", "Accès à la bibliothèque de références et de textes juridiques de la plateforme"], cta: "S'abonner via Flouci" },
    ent: { tag: "Pour les entreprises", name: "Offre Entreprise", price: "Sur mesure", vat: "Votre instance privée — contactez-nous pour le tarif et le déploiement.", items: ["Instance privée complète, image Docker", "Domaine DNS dédié, marque blanche 100 %", "Gestion des utilisateurs et des droits", "Intégration API et chatbot", "Contrôle total du fournisseur d'IA", "Sécurité totale sur vos serveurs"], cta: "Demander votre instance" },
    payTitle: "Paiement en ligne via Flouci",
    payText: "Cliquez sur « S'abonner » : vous serez redirigé en toute sécurité vers la page de paiement Flouci. Une fois le paiement effectué, vous accédez à la plateforme.",
    refund: ["Pour un remboursement en cas d'erreur de paiement, cliquez sur « Demander un remboursement » et écrivez-nous à ", ". Merci de consulter les ", " avant d'envoyer votre demande."],
    cgv: "conditions générales de vente",
    refundBtn: "Demander un remboursement",
    note: "Tous les prix sont affichés en dinars tunisiens (TND) et incluent la TVA applicable en Tunisie. Tout achat supplémentaire hors de la formule souscrite (messages supplémentaires, services complémentaires) est soumis à la TVA séparément, ajoutée au prix affiché au moment de l'achat.",
    buyAria: "Acheter l'abonnement Morched — 94 DT / an",
    buy: "Acheter",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      { question: "Qu'est-ce que Morched ?", answer: "Morched est une plateforme intelligente qui aide les étudiants en droit et les praticiens grâce à une large bibliothèque et à l'IA, pour simplifier les notions juridiques et préparer les examens." },
      { question: "À qui s'adresse la plateforme ?", answer: "Aux étudiants en droit de tous niveaux, aux avocats, aux juristes et à toute personne ayant besoin d'un accès rapide aux références juridiques tunisiennes." },
      { question: "Comment m'aide-t-elle à réviser et à préparer mes examens ?", answer: "Elle fournit des explications simplifiées, des réponses intelligentes à vos questions et une organisation des références et des journaux officiels pour faciliter la révision." },
      { question: "Que comprend l'abonnement ?", answer: "L'abonnement annuel donne accès à la plateforme et à sa bibliothèque, avec des messages illimités selon l'offre affichée." },
      { question: "Quelles sont les formules disponibles ?", answer: "Trois formules : un essai gratuit de 10 messages, un abonnement annuel de 94 DT avec messages illimités, et une offre Entreprise sur mesure (instance privée). Écrivez-nous par e-mail pour les détails et les tarifs." },
      { question: "Comment payer ?", answer: "Le paiement se fait en ligne via la passerelle Flouci ou les moyens de paiement pris en charge. Après le paiement, l'accès est confirmé et vos identifiants vous sont envoyés." },
      { question: "Quand vais-je recevoir mes identifiants ?", answer: "Après vérification du paiement, l'équipe vous envoie vos identifiants par e-mail." },
      { question: "Les prix incluent-ils la TVA ?", answer: "Oui. Les prix des formules, affichés en dinars tunisiens, incluent la TVA applicable en Tunisie. Tout achat supplémentaire hors formule est soumis à la TVA séparément, ajoutée au prix affiché au moment de l'achat." },
      { question: "Les réponses de Morched constituent-elles un conseil juridique ?", answer: "Non. Morched est un outil pédagogique et informatif qui aide à comprendre et à chercher ; il ne constitue pas une consultation juridique et ne remplace pas un avocat. La seule source officielle du droit tunisien est le JORT. Vérifiez toujours les sources officielles avant toute décision juridique." },
      { question: "Les informations sont-elles toujours à jour ?", answer: "La base juridique est mise à jour régulièrement pour intégrer les dernières modifications législatives. Certaines réponses peuvent toutefois précéder une modification récente jusqu'à la prochaine mise à jour : confirmez toute information sensible auprès de la source officielle." },
      { question: "La plateforme fonctionne-t-elle sur mobile et ordinateur ?", answer: "Oui, elle fonctionne sur tous les appareils (téléphone, ordinateur, tablette) et elle est disponible 24 h/24." },
    ],
  },
  cta: { title: "Prêt à commencer votre parcours juridique ?", text: "Comprenez les notions juridiques et révisez vos cours avec l'aide de Morched.", subscribe: "S'abonner — 94 DT par an", contact: "Nous contacter" },
  contact: {
    title: "Contact",
    intro: "Une question ou besoin d'aide ? Écrivez-nous via le formulaire ou directement par e-mail.",
    address: "AIBC SARL — Pépinière de l'ISTC, Borj Cedria 8020, Tunisie",
    name: "Nom complet",
    namePh: "Votre nom",
    email: "E-mail",
    message: "Votre message",
    messagePh: "Écrivez votre message ici…",
    send: "Envoyer le message",
    sending: "Envoi en cours…",
    sent: "Votre message a bien été envoyé, nous vous répondrons rapidement.",
    error: "Une erreur est survenue lors de l'envoi, veuillez réessayer plus tard.",
    errName: "Le nom est obligatoire",
    errEmail: "L'e-mail est obligatoire",
    errEmailBad: "Veuillez saisir un e-mail valide",
    errMessage: "Veuillez écrire un message d'au moins 10 caractères",
    mailSubject: "Message du site - ",
    mailName: "Nom : ",
    mailEmail: "E-mail : ",
  },
  footer: {
    brand: "Morched",
    about: "Morched, la première plateforme d'assistant juridique intelligent en Tunisie. Elle aide les étudiants en droit à accéder à plus de 5 000 textes juridiques tunisiens et à préparer leurs examens.",
    quote: "Commencez à maîtriser le droit tunisien avec Morched",
    platform: "Plateforme",
    subscription: "Abonnement",
    features: "Atouts",
    enterprise: "Entreprises",
    questions: "FAQ",
    aboutCol: "À propos",
    disclaimer: "Avertissement",
    contact: "Contact",
    legal: "Juridique",
    rights: "© 2026 Morched. Tous droits réservés.",
  },
  donate: {
    fab: "Soutenir",
    aria: "Faire un don pour soutenir Morched",
    title: "Soutenez Morched",
    text: "Votre soutien aide à développer l'IA au service de l'éducation en Tunisie, à garder l'essai étudiant gratuit et à toucher le plus grand nombre d'étudiants et de chercheurs.",
    amount: "Montant (dinars tunisiens)",
    currency: "DT",
    cta: "Faire un don via Flouci",
    close: "Fermer",
    thanks: "Merci pour votre soutien à Morched 💛 Vous contribuez à l'IA au service de l'éducation en Tunisie.",
    failed: "Le don n'a pas abouti. Vous pouvez réessayer à tout moment 🙏",
    payFailed: "Le paiement n'a pas abouti. Vous pouvez réessayer ou nous écrire à contact@aibc.tn",
  },
  social: { linkedin: "AIBC sur LinkedIn", facebook: "Morched sur Facebook" },
}

const en: Dict = {
  langName: "English",
  meta: {
    title: "Morched | AI Legal Assistant for Tunisian Law",
    description:
      "Morched is the AI legal assistant for understanding and studying Tunisian law, built on 5,000+ Tunisian legal texts. Free trial, 94 TND per year.",
    ogDescription: "Understand and study Tunisian law with Morched, the AI legal assistant built for Tunisia.",
    ogImage: "/og-image-en.jpg",
    ogAlt: "Morched — the AI legal assistant for Tunisian law",
    locale: "en_US",
  },
  banner: {
    lead: "Morched is an AI-powered educational tool",
    rest: " and not a substitute for advice from a qualified lawyer — the only official source is the",
    jort: "Official Gazette of the Republic of Tunisia (JORT)",
    details: "Details",
  },
  nav: {
    how: "How it works",
    features: "Features",
    enterprise: "Enterprise",
    pricing: "Pricing",
    faq: "FAQ",
    contact: "Contact",
    login: "Go to your workspace",
  },
  hero: {
    words: ["Morched", "Law", "Tunisia", "Law"],
    caption: "Morched — your smart companion for understanding and studying Tunisian law, for students, researchers and organizations.",
    h1: "Tunisian legal knowledge, at your fingertips in seconds.",
    lead: "Morched is an AI legal assistant with access to more than 5,000 Tunisian legal texts. It gives structured explanations with their sources, to make studying, research and exam preparation easier.",
    login: "Go to your workspace",
    subscribe: "Subscribe — 94 TND / year",
    trial: "Free trial, 10 messages",
    hint: "Student trial: 10 messages · Subscribers: unlimited messages all year",
    langNote: "Morched Kanoun (law): Arabic input only · Finance and other workspaces: Latin script only (French or English).",
    figures: [
      { value: "5000+", count: 5000, suffix: "+", label: "Tunisian legal texts" },
      { value: "94", count: 94, label: "TND per year, unlimited messages" },
      { value: "100%", count: 100, suffix: "%", label: "white label for organizations" },
      { value: "24/7", label: "available on every device" },
    ],
  },
  how: {
    title: "How does Morched work?",
    intro:
      "Simply: from your question to a structured, sourced explanation. Each workspace accepts one script, following its sources: Morched Kanoun (law) Arabic only, Finance and other workspaces Latin script only (French or English).",
    steps: [
      { label: "Step 1", title: "Ask your legal question", text: "Write a clear question about a course, a concept or a Tunisian legal text." },
      { label: "Step 2", title: "Analysis grounded in Tunisian law", text: "Morched helps you explore the Tunisian legal references related to your question." },
      { label: "Step 3", title: "A clear answer, with its sources", text: "You get a structured explanation to study from, always to be checked against the official source." },
    ],
    sampleLabel: "Example question in the law workspace (Arabic input)",
    sample: "ما هي شروط صحة العقد حسب مجلة الالتزامات والعقود؟",
  },
  features: {
    title: "Why Morched? More than a chat app.",
    intro: "A tool designed for research and understanding in the specific context of Tunisian law, on a regularly updated base of references.",
    bigSmall: "Morched, the Tunisian legal assistant",
    bigH3: "National law database",
    bigB: "Tunisian legal references",
    bigP: "A specialized library for finding Tunisian legal texts and references. The database is updated regularly.",
    vsP: "gives general legal answers; Morched is designed to help you research and understand within the context of Tunisian law.",
    tags: ["Built for the Tunisian legal context", "An educational tool, not legal advice"],
    speedH3: "Response",
    speedB: "Instant",
    accH3: "Accuracy",
    accB: "High",
    fullB: "Tunisian law publications and references",
    fullP: "The database is updated regularly; check the JORT for the latest amendment to a text.",
  },
  bands: [
    { kicker: "Morched, the Tunisian legal assistant", title: ["Tunisian law, ", "clearer", " and closer to you."] },
    { kicker: "Specialized AI", title: ["Structured answers, ", "backed by Tunisian", " sources."] },
    { kicker: "Yearly plan", title: ["94 TND a year. ", "Unlimited messages.", ""] },
    { kicker: "Built by AIBC", title: ["Software and cloud solutions, ", "made in Tunisia.", ""] },
  ],
  enterprise: {
    title: "A complete solution for organizations",
    intro: "A full private instance of Morched for your organization: your data stays with you, the AI provider is under your control and the interface carries your brand.",
    caps: [
      ["Full private instance", "An independent platform, separate from the public version."],
      ["Deployed as a Docker image", "Install on your own infrastructure or private cloud."],
      ["Dedicated DNS domain, 100% white label", "The platform on your domain, under your name."],
      ["User and permission management", "Control who can access what across your teams."],
      ["API integration and chatbot", "Connect Morched to your internal tools and channels."],
      ["Full security on your servers", "Complete control over the AI provider and where data lives."],
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    intro: "What to know before relying on Morched's answers.",
    points: [
      { title: "An educational, informational tool", text: "Morched is an AI-based educational and informational tool that simplifies Tunisian law. It is not legal advice and not a substitute for a licensed lawyer." },
      { title: "The only official source", text: "The official legal reference is the Official Gazette of the Republic of Tunisia (JORT) and official publications of the Tunisian state, not automatically generated content." },
      { title: "Regularly updated database", text: "The legal database is updated periodically. Some answers may not reflect the latest amendments until the next update." },
      { title: "AI from specialized providers", text: "The platform uses AI models supplied by specialized third parties, like any AI application, and answers may contain errors." },
      { title: "Limits of liability", text: "Morched is not responsible for any decision made solely on the basis of its answers. Always check official sources or consult a lawyer." },
    ],
  },
  pricing: {
    manifesto: ["The power of law, with an AI that ", "understands you, supports you and saves you hours", ". Because your future deserves the best tools, we built Morched for you."],
    free: { tag: "Try it", name: "Student trial", price: "Free", vat: "No payment, no commitment", items: ["10 messages with Morched", "Direct access to the law workspace", "Discover the platform before subscribing"], cta: "Start the free trial" },
    year: { tag: "Most popular", name: "Yearly plan", per: "TND / year", vat: "Price in Tunisian dinars (TND), VAT included", items: ["Full 12-month subscription", "Unlimited AI messages", "Access to the platform's library of legal references and texts"], cta: "Subscribe with Flouci" },
    ent: { tag: "For organizations", name: "Enterprise", price: "Custom", vat: "Your own private instance — contact us for pricing and deployment.", items: ["Full private instance, Docker image", "Dedicated DNS domain, 100% white label", "User and permission management", "API integration and chatbot", "Full control over the AI provider", "Full security on your servers"], cta: "Request your instance" },
    payTitle: "Online payment with Flouci",
    payText: "Click \"Subscribe\" and you'll be redirected securely to the Flouci payment page. Once payment is complete, you get access to the platform.",
    refund: ["For a refund after a mistaken payment, click \"Request a refund\" and email us at ", ". Please read the ", " before sending your request."],
    cgv: "terms of sale",
    refundBtn: "Request a refund",
    note: "All prices are shown in Tunisian dinars (TND) and include the VAT applicable in Tunisia. Any additional purchase outside your plan (extra messages, add-on services) is subject to VAT separately, added to the displayed price at the time of purchase.",
    buyAria: "Buy the Morched plan — 94 TND / year",
    buy: "Buy",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      { question: "What is Morched?", answer: "Morched is a smart platform that helps law students and practitioners with a large library and AI features, to simplify legal concepts and prepare for exams." },
      { question: "Who is the platform for?", answer: "Law students at every level, lawyers, legal professionals and anyone who needs quick access to Tunisian legal references." },
      { question: "How does it help me study and prepare for exams?", answer: "It provides simplified explanations, smart answers to your questions, and organizes references and official gazettes to make studying easier." },
      { question: "What does the subscription include?", answer: "The yearly plan gives you access to the platform and its library, with unlimited messages as per the published offer." },
      { question: "Which plans are available?", answer: "Three: a free trial with 10 messages, a yearly plan at 94 TND with unlimited messages, and a custom Enterprise plan (private instance). Email us for details and pricing." },
      { question: "How do I pay?", answer: "Payment is made online through the Flouci gateway or supported payment methods. After payment, access is confirmed and your login details are sent to you." },
      { question: "When do I get my login details?", answer: "Once your payment is verified, the team sends your login details by email." },
      { question: "Do the prices include VAT?", answer: "Yes. Plan prices, shown in Tunisian dinars, include the VAT applicable in Tunisia. Any purchase outside your plan is subject to VAT separately, added to the displayed price at the time of purchase." },
      { question: "Are Morched's answers legal advice?", answer: "No. Morched is an educational and informational tool that helps you understand and research; it is not legal advice and does not replace a lawyer. The only official source of Tunisian law is the JORT. Always check official sources before any legal decision." },
      { question: "Is the legal information always up to date?", answer: "The legal database is updated regularly to include the latest legislative amendments. Some answers may still predate a recent change until the next update, so confirm any sensitive information with the official source." },
      { question: "Does it work on mobile and desktop?", answer: "Yes, it works on every device (phone, computer, tablet) and is available around the clock." },
    ],
  },
  cta: { title: "Ready to start your legal journey?", text: "Understand legal concepts and review your courses with Morched's help.", subscribe: "Subscribe — 94 TND per year", contact: "Contact us" },
  contact: {
    title: "Contact",
    intro: "A question or need help? Write to us with the form or directly by email.",
    address: "AIBC SARL — Pépinière de l'ISTC, Borj Cedria 8020, Tunisia",
    name: "Full name",
    namePh: "Your name",
    email: "Email",
    message: "Your message",
    messagePh: "Write your message here…",
    send: "Send message",
    sending: "Sending…",
    sent: "Your message has been sent. We'll get back to you soon.",
    error: "Something went wrong while sending. Please try again later.",
    errName: "Name is required",
    errEmail: "Email is required",
    errEmailBad: "Please enter a valid email",
    errMessage: "Please write a message of at least 10 characters",
    mailSubject: "Message from the website - ",
    mailName: "Name: ",
    mailEmail: "Email: ",
  },
  footer: {
    brand: "Morched",
    about: "Morched, the first AI legal assistant platform in Tunisia. It helps law students access more than 5,000 Tunisian legal texts and prepare for their exams.",
    quote: "Start mastering Tunisian law with Morched",
    platform: "Platform",
    subscription: "Subscription",
    features: "Features",
    enterprise: "Enterprise",
    questions: "FAQ",
    aboutCol: "About",
    disclaimer: "Disclaimer",
    contact: "Contact",
    legal: "Legal",
    rights: "© 2026 Morched. All rights reserved.",
  },
  donate: {
    fab: "Donate",
    aria: "Donate to support Morched",
    title: "Support Morched",
    text: "Your support helps develop AI for education in Tunisia, keep the student trial free, and reach as many students and researchers as possible.",
    amount: "Amount (Tunisian dinars)",
    currency: "TND",
    cta: "Donate with Flouci",
    close: "Close",
    thanks: "Thank you for supporting Morched 💛 You're helping AI serve education in Tunisia.",
    failed: "The donation didn't go through. You can try again anytime 🙏",
    payFailed: "The payment didn't go through. You can try again or email us at contact@aibc.tn",
  },
  social: { linkedin: "AIBC on LinkedIn", facebook: "Morched on Facebook" },
}

export const dict: Record<Lang, Dict> = { ar, fr, en }

/** Language of a pathname (/fr..., /en..., otherwise Arabic). */
export const langFromPath = (path: string | null | undefined): Lang =>
  path?.startsWith("/fr") ? "fr" : path?.startsWith("/en") ? "en" : "ar"
