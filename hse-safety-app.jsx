import { useState, useEffect, useRef } from "react";

// ===== DATA =====
const TRANSLATIONS = {
  ar: {
    appTitle: "مرجع السلامة والصحة المهنية",
    appSubtitle: "المرجع الشامل للسلامة وتأمين بيئة العمل",
    search: "ابحث في المراجع...",
    searchBtn: "بحث",
    home: "الرئيسية",
    chapters: "الأبواب",
    searchResults: "نتائج البحث",
    noResults: "لا توجد نتائج للبحث",
    source: "المصدر",
    standard: "المعيار",
    back: "رجوع",
    readMore: "قراءة المزيد",
    keyPoints: "النقاط الرئيسية",
    references: "المراجع والمصادر",
    designer: "تصميم وإبداع",
    allRights: "جميع حقوق الملكية الفكرية محفوظة",
    searchIn: "بحث في",
    foundIn: "موجود في",
    loading: "جاري البحث...",
    categories: "التصنيفات",
    overview: "نظرة عامة",
    regulations: "اللوائح والمتطلبات",
    hazards: "المخاطر",
    controls: "وسائل السيطرة",
    ppe: "مهمات الوقاية الشخصية",
    emergency: "الطوارئ",
    lang: "English",
  },
  en: {
    appTitle: "HSE Safety Reference",
    appSubtitle: "Comprehensive Occupational Health, Safety & Environment Guide",
    search: "Search references...",
    searchBtn: "Search",
    home: "Home",
    chapters: "Chapters",
    searchResults: "Search Results",
    noResults: "No results found",
    source: "Source",
    standard: "Standard",
    back: "Back",
    readMore: "Read More",
    keyPoints: "Key Points",
    references: "References & Sources",
    designer: "Designed & Innovated by",
    allRights: "All Intellectual Property Rights Reserved",
    searchIn: "Search in",
    foundIn: "Found in",
    loading: "Searching...",
    categories: "Categories",
    overview: "Overview",
    regulations: "Regulations & Requirements",
    hazards: "Hazards",
    controls: "Control Measures",
    ppe: "Personal Protective Equipment",
    emergency: "Emergency Response",
    lang: "عربي",
  },
};

const CHAPTERS = [
  {
    id: "osha",
    icon: "🛡️",
    color: "#E63946",
    gradient: "linear-gradient(135deg, #E63946, #c1121f)",
    titleAr: "معايير OSHA",
    titleEn: "OSHA Standards",
    descAr: "معايير إدارة السلامة والصحة المهنية الأمريكية",
    descEn: "US Occupational Safety and Health Administration Standards",
    subtopics: ["general_industry", "construction", "maritime", "hazcom"],
  },
  {
    id: "iosh",
    icon: "🎓",
    color: "#2196F3",
    gradient: "linear-gradient(135deg, #2196F3, #0d47a1)",
    titleAr: "معايير IOSH",
    titleEn: "IOSH Standards",
    descAr: "معهد السلامة والصحة المهنية البريطاني",
    descEn: "Institution of Occupational Safety and Health",
    subtopics: ["managing_safely", "working_safely", "risk_assessment"],
  },
  {
    id: "scaffolding",
    icon: "🏗️",
    color: "#FF9800",
    gradient: "linear-gradient(135deg, #FF9800, #e65100)",
    titleAr: "السقالات",
    titleEn: "Scaffolding",
    descAr: "معايير وأنواع السقالات ومتطلبات السلامة",
    descEn: "Scaffolding Types, Standards & Safety Requirements",
    subtopics: ["types", "inspection", "erection", "dismantling"],
  },
  {
    id: "lifting",
    icon: "🏋️",
    color: "#9C27B0",
    gradient: "linear-gradient(135deg, #9C27B0, #4a148c)",
    titleAr: "الرفع والتصبين",
    titleEn: "Lifting & Rigging",
    descAr: "معايير عمليات الرفع والتصبين وحمل الأحمال",
    descEn: "Lifting Operations, Rigging & Load Handling Standards",
    subtopics: ["slings", "cranes", "load_calculation", "signal_man"],
  },
  {
    id: "electrical",
    icon: "⚡",
    color: "#FFC107",
    gradient: "linear-gradient(135deg, #FFC107, #ff6f00)",
    titleAr: "السلامة الكهربائية",
    titleEn: "Electrical Safety",
    descAr: "معايير السلامة الكهربائية ومخاطر الكهرباء",
    descEn: "Electrical Safety Standards & Hazards",
    subtopics: ["lockout_tagout", "arc_flash", "grounding", "permits"],
  },
  {
    id: "environment",
    icon: "🌿",
    color: "#4CAF50",
    gradient: "linear-gradient(135deg, #4CAF50, #1b5e20)",
    titleAr: "البيئة",
    titleEn: "Environment",
    descAr: "إدارة البيئة والتأثيرات البيئية",
    descEn: "Environmental Management & Impact Assessment",
    subtopics: ["waste", "air_quality", "spill_response", "iso14001"],
  },
  {
    id: "iso",
    icon: "📋",
    color: "#00BCD4",
    gradient: "linear-gradient(135deg, #00BCD4, #006064)",
    titleAr: "معايير ISO",
    titleEn: "ISO Standards",
    descAr: "المعايير الدولية للسلامة وإدارة الجودة",
    descEn: "International Standards for Safety & Quality Management",
    subtopics: ["iso45001", "iso14001", "iso9001", "audit"],
  },
  {
    id: "fire",
    icon: "🔥",
    color: "#FF5722",
    gradient: "linear-gradient(135deg, #FF5722, #bf360c)",
    titleAr: "السلامة من الحرائق",
    titleEn: "Fire Safety",
    descAr: "الوقاية من الحرائق وأنظمة الإطفاء",
    descEn: "Fire Prevention & Suppression Systems",
    subtopics: ["classes", "extinguishers", "evacuation", "detection"],
  },
  {
    id: "chemicals",
    icon: "⚗️",
    color: "#607D8B",
    gradient: "linear-gradient(135deg, #607D8B, #263238)",
    titleAr: "المواد الكيميائية",
    titleEn: "Chemical Safety",
    descAr: "سلامة المواد الكيميائية الخطرة وبطاقات MSDS",
    descEn: "Hazardous Chemical Safety & MSDS/SDS Cards",
    subtopics: ["ghs", "sds", "storage", "hazard_classes"],
  },
  {
    id: "confined",
    icon: "🕳️",
    color: "#795548",
    gradient: "linear-gradient(135deg, #795548, #3e2723)",
    titleAr: "الأماكن المحصورة",
    titleEn: "Confined Spaces",
    descAr: "متطلبات الدخول للأماكن المحصورة والمحيطة",
    descEn: "Permit-Required Confined Space Entry",
    subtopics: ["classification", "permits", "atmospheric_testing", "rescue"],
  },
  {
    id: "ppe",
    icon: "🦺",
    color: "#3F51B5",
    gradient: "linear-gradient(135deg, #3F51B5, #1a237e)",
    titleAr: "معدات الوقاية الشخصية",
    titleEn: "Personal Protective Equipment",
    descAr: "أنواع معدات الوقاية الشخصية ومعايير الاستخدام",
    descEn: "PPE Types, Standards & Proper Usage",
    subtopics: ["head", "eye", "respiratory", "body", "foot", "hand"],
  },
  {
    id: "ergonomics",
    icon: "🧑‍💼",
    color: "#009688",
    gradient: "linear-gradient(135deg, #009688, #004d40)",
    titleAr: "الهندسة البشرية",
    titleEn: "Ergonomics",
    descAr: "الهندسة البشرية وإجهاد العمل المتكرر",
    descEn: "Ergonomics & Repetitive Strain Injury Prevention",
    subtopics: ["manual_handling", "workstation", "vibration", "posture"],
  },
];

const CHAPTER_CONTENT = {
  osha: {
    overview: {
      ar: `OSHA (إدارة السلامة والصحة المهنية) هي وكالة حكومية أمريكية تأسست عام 1970 بموجب قانون السلامة والصحة المهنية. مهمتها ضمان ظروف عمل آمنة وصحية للعمال عن طريق وضع وإنفاذ المعايير وتقديم التدريب والتعليم والمساعدة.`,
      en: `OSHA (Occupational Safety and Health Administration) is a US government agency established in 1970 under the Occupational Safety and Health Act. Its mission is to ensure safe and healthful working conditions for workers by setting and enforcing standards and providing training, outreach, education, and assistance.`,
    },
    keyPoints: {
      ar: [
        "معيار 29 CFR 1910 - الصناعة العامة: يشمل معايير الحماية من السقوط، والمعدات الكهربائية، والمركبات الصناعية",
        "معيار 29 CFR 1926 - البناء والإنشاء: يتضمن متطلبات السقالات، والحفريات، والرافعات",
        "معيار 29 CFR 1915 - الأعمال البحرية: يشمل بناء السفن والإصلاح",
        "HazCom 2012: معيار الاتصال بالمخاطر المبني على نظام GHS العالمي",
        "معيار الدخول للأماكن المحصورة 29 CFR 1910.146",
        "معيار قفل/وسم الطاقة 29 CFR 1910.147",
        "معيار التنفس 29 CFR 1910.134",
        "معيار السقوط في البناء 29 CFR 1926.502",
        "الغرامات الحالية: حتى $15,625 للانتهاك الواحد و$156,259 للانتهاكات المتعمدة",
      ],
      en: [
        "29 CFR 1910 - General Industry: Covers fall protection, electrical equipment, powered industrial trucks",
        "29 CFR 1926 - Construction: Includes scaffolding, excavations, cranes requirements",
        "29 CFR 1915 - Maritime: Covers shipbuilding and repair",
        "HazCom 2012: Hazard Communication Standard aligned with GHS",
        "Confined Space Entry Standard 29 CFR 1910.146",
        "Lockout/Tagout Standard 29 CFR 1910.147",
        "Respiratory Protection 29 CFR 1910.134",
        "Fall Protection in Construction 29 CFR 1926.502",
        "Current penalties: up to $15,625 per violation and $156,259 for willful violations",
      ],
    },
    regulations: {
      ar: [
        { title: "قانون OSH 1970", detail: "يوفر الحق لكل عامل في الحصول على مكان عمل آمن وصحي. يحظر التمييز ضد العمال الذين يمارسون حقوقهم." },
        { title: "الإبلاغ عن الحوادث", detail: "يجب إبلاغ OSHA خلال 8 ساعات عن أي وفاة. وخلال 24 ساعة عن أي إصابة تستلزم بترا أو فقدان عين أو دخول المستشفى." },
        { title: "حق التفتيش", detail: "يحق لـ OSHA دخول مواقع العمل دون إشعار مسبق لإجراء تفتيش في حالة الشكاوى أو الحوادث الخطيرة." },
        { title: "سجلات الإصابات", detail: "أصحاب العمل الذين لديهم 10 موظفين أو أكثر ملزمون بتسجيل الإصابات والأمراض المهنية في نموذج OSHA 300." },
      ],
      en: [
        { title: "OSH Act 1970", detail: "Provides every worker the right to a safe and healthy workplace. Prohibits discrimination against workers who exercise their rights." },
        { title: "Incident Reporting", detail: "Employers must report any worker fatality to OSHA within 8 hours. Amputations, loss of eye, or in-patient hospitalization must be reported within 24 hours." },
        { title: "Inspection Rights", detail: "OSHA may enter workplaces without advance notice to conduct inspections in response to complaints or serious incidents." },
        { title: "Injury Records", detail: "Employers with 10 or more employees must record occupational injuries and illnesses on OSHA Form 300." },
      ],
    },
    hazards: {
      ar: ["السقوط من الارتفاع - السبب الرئيسي للوفيات في قطاع البناء", "الصعق الكهربائي", "الإصابة بأجسام متساقطة أو بارزة", "الانحشار بين آلتين أو جسمين", "تعرض الجسم للمعدات الدوارة", "مخاطر المواد الكيميائية", "الضجيج المفرط والاهتزاز"],
      en: ["Falls from height - leading cause of deaths in construction", "Electrocution", "Struck by falling or flying objects", "Caught in/between equipment", "Body exposure to rotating equipment", "Chemical hazards exposure", "Excessive noise and vibration"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#1a1a2e" rx="12"/>
      <text x="200" y="30" fill="#E63946" font-size="14" text-anchor="middle" font-weight="bold">OSHA Hierarchy of Controls</text>
      <!-- Pyramid -->
      <polygon points="200,60 80,240 320,240" fill="none" stroke="#E63946" stroke-width="2"/>
      <line x1="120,120 " y1="120" x2="280" y2="120" stroke="#E63946" stroke-width="1" stroke-dasharray="4"/>
      <line x1="100" y1="170" x2="300" y2="170" stroke="#E63946" stroke-width="1" stroke-dasharray="4"/>
      <line x1="85" y1="210" x2="315" y2="210" stroke="#E63946" stroke-width="1" stroke-dasharray="4"/>
      <text x="200" y="100" fill="#4CAF50" font-size="10" text-anchor="middle">Elimination / الحذف</text>
      <text x="200" y="148" fill="#8BC34A" font-size="10" text-anchor="middle">Substitution / الاستبدال</text>
      <text x="200" y="192" fill="#FFC107" font-size="10" text-anchor="middle">Engineering Controls / الضبط الهندسي</text>
      <text x="200" y="225" fill="#FF9800" font-size="10" text-anchor="middle">Admin Controls / الضبط الإداري</text>
      <text x="200" y="258" fill="#F44336" font-size="10" text-anchor="middle">PPE / معدات الوقاية الشخصية</text>
      <text x="350" y="100" fill="#888" font-size="8" text-anchor="middle">Most</text>
      <text x="350" y="112" fill="#888" font-size="8" text-anchor="middle">Effective</text>
      <text x="350" y="255" fill="#888" font-size="8" text-anchor="middle">Least</text>
      <text x="350" y="267" fill="#888" font-size="8" text-anchor="middle">Effective</text>
    </svg>`,
    source: "OSHA - US Department of Labor | 29 CFR Parts 1910, 1926, 1915",
  },
  iosh: {
    overview: {
      ar: `IOSH (معهد السلامة والصحة المهنية) هو الهيئة المهنية الرائدة عالمياً لمتخصصي السلامة والصحة المهنية، تأسست عام 1945 في المملكة المتحدة. يضم أكثر من 48,000 عضو في 130 دولة. يقدم برامج تدريبية معتمدة دولياً تشمل: Managing Safely وWorking Safely.`,
      en: `IOSH (Institution of Occupational Safety and Health) is the world's leading professional body for occupational safety and health practitioners, founded in 1945 in the UK. It has over 48,000 members in 130 countries and offers internationally recognized training programs including Managing Safely and Working Safely.`,
    },
    keyPoints: {
      ar: [
        "Managing Safely: برنامج مخصص للمديرين والمشرفين - 3 أيام تدريبية",
        "Working Safely: برنامج للعمال العاديين - يوم واحد",
        "تقييم المخاطر: خطوات منهجية لتحديد وتقييم المخاطر",
        "المستويات المهنية: AssocIOSH - TechIOSH - CMIOSH - FFIOSH",
        "معيار الحوادث: تحقيق جذور الأسباب واستخدام منهجية Bowtie",
        "التفتيش ومراجعة مكان العمل منهجية ومنتظمة",
        "إدارة المقاولين وتقييم الكفاءة",
      ],
      en: [
        "Managing Safely: Program for managers & supervisors - 3 training days",
        "Working Safely: Program for all workers - 1 day",
        "Risk Assessment: Systematic steps to identify and assess hazards",
        "Professional Levels: AssocIOSH - TechIOSH - CMIOSH - FFIOSH",
        "Incident Investigation: Root cause analysis using Bowtie methodology",
        "Workplace inspection systematic and regular approach",
        "Contractor management and competency assessment",
      ],
    },
    regulations: {
      ar: [
        { title: "تقييم المخاطر (5 خطوات)", detail: "1. تحديد المخاطر 2. تحديد المتأثرين 3. تقييم المخاطر واتخاذ الاحتياطات 4. تسجيل النتائج 5. المراجعة الدورية" },
        { title: "هرم هاينريش", detail: "لكل حادث خطير: 29 حادثة متوسطة، 300 حادثة طفيفة، آلاف التصرفات غير الآمنة. التركيز على منع السلوكيات غير الآمنة." },
        { title: "دورة PDCA", detail: "Plan (التخطيط) → Do (التنفيذ) → Check (الفحص) → Act (التصحيح) - أساس نظام إدارة السلامة والصحة المهنية." },
      ],
      en: [
        { title: "Risk Assessment (5 Steps)", detail: "1. Identify hazards 2. Decide who might be harmed 3. Evaluate risks and decide on precautions 4. Record findings 5. Review and update" },
        { title: "Heinrich's Triangle", detail: "For every major incident: 29 minor accidents, 300 near misses, thousands of unsafe acts. Focus on preventing unsafe behaviors." },
        { title: "PDCA Cycle", detail: "Plan → Do → Check → Act - The foundation of any Occupational Health & Safety Management System." },
      ],
    },
    hazards: {
      ar: ["مخاطر جسدية: ضوضاء واهتزاز وإشعاع وحرارة", "مخاطر كيميائية: تعرض للمواد السامة والمسرطنة", "مخاطر بيولوجية: بكتيريا وفطريات وفيروسات", "مخاطر ميكانيكية: أجزاء متحركة وأسطح حادة", "مخاطر هندسة بشرية: رفع يدوي وأوضاع محرجة", "مخاطر نفسية: ضغط العمل والإجهاد المهني"],
      en: ["Physical hazards: Noise, vibration, radiation, heat", "Chemical hazards: Exposure to toxic and carcinogenic substances", "Biological hazards: Bacteria, fungi, viruses", "Mechanical hazards: Moving parts, sharp edges", "Ergonomic hazards: Manual handling, awkward postures", "Psychosocial hazards: Work stress, occupational burnout"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#0d1b2a" rx="12"/>
      <text x="200" y="25" fill="#2196F3" font-size="13" text-anchor="middle" font-weight="bold">Risk Assessment Matrix</text>
      <!-- Grid -->
      <g fill="none" stroke="#333" stroke-width="1">
        <rect x="80" y="40" width="60" height="50"/>
        <rect x="140" y="40" width="60" height="50"/>
        <rect x="200" y="40" width="60" height="50"/>
        <rect x="260" y="40" width="60" height="50"/>
        <rect x="80" y="90" width="60" height="50"/>
        <rect x="140" y="90" width="60" height="50"/>
        <rect x="200" y="90" width="60" height="50"/>
        <rect x="260" y="90" width="60" height="50"/>
        <rect x="80" y="140" width="60" height="50"/>
        <rect x="140" y="140" width="60" height="50"/>
        <rect x="200" y="140" width="60" height="50"/>
        <rect x="260" y="140" width="60" height="50"/>
        <rect x="80" y="190" width="60" height="50"/>
        <rect x="140" y="190" width="60" height="50"/>
        <rect x="200" y="190" width="60" height="50"/>
        <rect x="260" y="190" width="60" height="50"/>
      </g>
      <!-- Fill colors -->
      <rect x="80" y="40" width="60" height="50" fill="#4CAF50" opacity="0.7"/>
      <rect x="140" y="40" width="60" height="50" fill="#4CAF50" opacity="0.7"/>
      <rect x="200" y="40" width="60" height="50" fill="#FFC107" opacity="0.7"/>
      <rect x="260" y="40" width="60" height="50" fill="#FFC107" opacity="0.7"/>
      <rect x="80" y="90" width="60" height="50" fill="#4CAF50" opacity="0.7"/>
      <rect x="140" y="90" width="60" height="50" fill="#FFC107" opacity="0.7"/>
      <rect x="200" y="90" width="60" height="50" fill="#FF9800" opacity="0.7"/>
      <rect x="260" y="90" width="60" height="50" fill="#F44336" opacity="0.7"/>
      <rect x="80" y="140" width="60" height="50" fill="#FFC107" opacity="0.7"/>
      <rect x="140" y="140" width="60" height="50" fill="#FF9800" opacity="0.7"/>
      <rect x="200" y="140" width="60" height="50" fill="#F44336" opacity="0.7"/>
      <rect x="260" y="140" width="60" height="50" fill="#F44336" opacity="0.7"/>
      <rect x="80" y="190" width="60" height="50" fill="#FFC107" opacity="0.7"/>
      <rect x="140" y="190" width="60" height="50" fill="#F44336" opacity="0.7"/>
      <rect x="200" y="190" width="60" height="50" fill="#F44336" opacity="0.7"/>
      <rect x="260" y="190" width="60" height="50" fill="#9C27B0" opacity="0.8"/>
      <!-- Labels -->
      <text x="30" y="70" fill="#aaa" font-size="8" text-anchor="middle">Rare</text>
      <text x="30" y="120" fill="#aaa" font-size="8" text-anchor="middle">Unlikely</text>
      <text x="30" y="170" fill="#aaa" font-size="8" text-anchor="middle">Possible</text>
      <text x="30" y="218" fill="#aaa" font-size="8" text-anchor="middle">Likely</text>
      <text x="110" y="35" fill="#aaa" font-size="7" text-anchor="middle">Minor</text>
      <text x="170" y="35" fill="#aaa" font-size="7" text-anchor="middle">Moderate</text>
      <text x="230" y="35" fill="#aaa" font-size="7" text-anchor="middle">Major</text>
      <text x="290" y="35" fill="#aaa" font-size="7" text-anchor="middle">Critical</text>
      <text x="200" y="275" fill="#4CAF50" font-size="9" text-anchor="middle">Low ■</text>
      <text x="240" y="275" fill="#FFC107" font-size="9" text-anchor="middle">Med ■</text>
      <text x="280" y="275" fill="#F44336" font-size="9" text-anchor="middle">High ■</text>
      <text x="330" y="275" fill="#9C27B0" font-size="9" text-anchor="middle">Extreme ■</text>
      <text x="30" y="15" fill="#2196F3" font-size="8">Likelihood →</text>
      <text x="200" y="15" fill="#2196F3" font-size="8">Severity →</text>
    </svg>`,
    source: "IOSH - Institution of Occupational Safety and Health | UK",
  },
  scaffolding: {
    overview: {
      ar: `السقالات هي هياكل مؤقتة تستخدم في أعمال البناء والصيانة للوصول إلى الارتفاعات. تصنف وفق OSHA 29 CFR 1926 Subpart Q ووفق BS EN 12811 الأوروبي وSCATTE البريطاني. يجب أن تتحمل السقالة 4 أضعاف الحمل المصمم عليها.`,
      en: `Scaffolding is temporary structures used in construction and maintenance to access heights. Classified under OSHA 29 CFR 1926 Subpart Q, European BS EN 12811, and British SCAFTE standards. Scaffolding must support 4 times its designed load capacity.`,
    },
    keyPoints: {
      ar: [
        "أنواع السقالات: إطارية - معيارية (كوبلوك) - قوسية - معلقة - متحركة",
        "الحمل الأقصى المسموح: لا تقل عن 4 أضعاف الحمل الفعلي",
        "مسافة ألواح التعمل: لا تزيد عن 35 سم بين اللوح والحائط",
        "حواجز الحماية: درابزين بارتفاع 0.95-1.15م ولوح قدم بارتفاع 15 سم",
        "الفحص الدوري: يومياً قبل الاستخدام وبعد أي طقس سيء",
        "شهادة الفاحص: يجب أن يكون الفاحص مؤهلاً ومعتمداً (SG4 في UK)",
        "بطاقة الترخيص: لا يسمح بالاستخدام بدون تفتيش وبطاقة خضراء",
        "الوزن الأقصى لعامل واحد مع معدات: لا يتجاوز 140 كجم",
      ],
      en: [
        "Scaffold Types: Tube & Coupler - Frame - System - Suspended - Mobile Tower",
        "Maximum Load: Must support minimum 4 times the actual working load",
        "Board Gap: No more than 35 cm between board and wall",
        "Guard Rails: Handrail 0.95-1.15m height with 15cm toe board",
        "Periodic Inspection: Daily before use and after adverse weather",
        "Inspector Certification: Must be qualified and certified (SG4 in UK)",
        "Authorization Tag: No use permitted without inspection and green tag",
        "Maximum weight per worker with equipment: not exceeding 140 kg",
      ],
    },
    regulations: {
      ar: [
        { title: "OSHA 29 CFR 1926.451", detail: "تغطي متطلبات القدرة التحملية، والمنصات، والوصول، والحواجز الوقائية. كل منصة عرضها 46 سم على الأقل." },
        { title: "BS EN 12811", detail: "المعيار الأوروبي لتصميم وحساب السقالات - يحدد فئات الحمل من 1 إلى 6 (75 كجم/م² حتى 600 كجم/م²)." },
        { title: "NASC SG4", detail: "دليل السلامة البريطاني لأعمال السقالات - يغطي تعليمات الإنشاء والتفكيك والتعديل." },
        { title: "Work at Height Regulations 2005", detail: "لوائح العمل على الارتفاع البريطانية - تلزم بتقييم المخاطر والتخطيط المسبق." },
      ],
      en: [
        { title: "OSHA 29 CFR 1926.451", detail: "Covers load capacity, platforms, access, and fall protection requirements. Every platform minimum 46 cm wide." },
        { title: "BS EN 12811", detail: "European standard for scaffold design and calculation - defines load classes 1-6 (75 kg/m² to 600 kg/m²)." },
        { title: "NASC SG4", detail: "UK scaffolding safety guide covering erection, dismantling and alteration instructions." },
        { title: "Work at Height Regulations 2005", detail: "UK regulations requiring risk assessment and advance planning for all work at height." },
      ],
    },
    hazards: {
      ar: ["السقوط من الارتفاع - أكثر مسببات الوفيات في قطاع البناء", "انهيار السقالة بسبب الإنشاء الخاطئ أو الحمل الزائد", "التعرض للكهرباء بسبب القرب من خطوط الكهرباء", "سقوط المواد والأدوات على العمال بالأسفل", "الانزلاق والتعثر على المنصات", "عدم كفاءة التربة أسفل السقالة", "الرياح والأحوال الجوية السيئة"],
      en: ["Falls from height - leading cause of deaths in construction", "Scaffold collapse due to incorrect erection or overloading", "Electrical exposure near power lines", "Falling materials and tools on workers below", "Slipping and tripping on platforms", "Inadequate ground conditions beneath scaffold", "Wind and adverse weather conditions"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#1a1200" rx="12"/>
      <text x="200" y="22" fill="#FF9800" font-size="13" text-anchor="middle" font-weight="bold">Scaffold Structure - هيكل السقالة</text>
      <!-- Ground -->
      <rect x="20" y="270" width="360" height="20" fill="#3d2b00" rx="2"/>
      <!-- Base plates -->
      <rect x="55" y="262" width="20" height="10" fill="#888"/>
      <rect x="255" y="262" width="20" height="10" fill="#888"/>
      <!-- Standards (verticals) -->
      <rect x="63" y="80" width="6" height="185" fill="#FF9800"/>
      <rect x="263" y="80" width="6" height="185" fill="#FF9800"/>
      <!-- Ledgers (horizontals) -->
      <rect x="63" y="80" width="206" height="6" fill="#FFC107"/>
      <rect x="63" y="155" width="206" height="6" fill="#FFC107"/>
      <rect x="63" y="230" width="206" height="6" fill="#FFC107"/>
      <!-- Transoms -->
      <rect x="130" y="80" width="6" height="185" fill="#FF9800" opacity="0.5"/>
      <rect x="195" y="80" width="6" height="185" fill="#FF9800" opacity="0.5"/>
      <!-- Boards -->
      <rect x="63" y="74" width="206" height="10" fill="#8B6914" opacity="0.9"/>
      <rect x="63" y="149" width="206" height="10" fill="#8B6914" opacity="0.9"/>
      <!-- Guard rail -->
      <rect x="63" y="50" width="206" height="4" fill="#E63946"/>
      <rect x="63" y="38" width="206" height="4" fill="#E63946"/>
      <!-- Toe board -->
      <rect x="63" y="58" width="8" height="22" fill="#FFC107"/>
      <rect x="261" y="58" width="8" height="22" fill="#FFC107"/>
      <!-- Diagonal bracing -->
      <line x1="63" y1="80" x2="269" y2="155" stroke="#aaa" stroke-width="2" opacity="0.6"/>
      <line x1="269" y1="80" x2="63" y2="155" stroke="#aaa" stroke-width="2" opacity="0.6"/>
      <!-- Labels -->
      <text x="340" y="55" fill="#E63946" font-size="8">Guard Rail</text>
      <text x="10" y="92" fill="#FF9800" font-size="8">Standard</text>
      <text x="155" y="72" fill="#8B6914" font-size="8">Board</text>
      <text x="295" y="165" fill="#FFC107" font-size="8">Ledger</text>
      <text x="295" y="250" fill="#FFC107" font-size="8">Ledger</text>
      <text x="60" y="278" fill="#888" font-size="8">Base Plate</text>
      <text x="255" y="278" fill="#888" font-size="8">Base Plate</text>
    </svg>`,
    source: "OSHA 29 CFR 1926 Subpart Q | BS EN 12811 | NASC SG4:22",
  },
  lifting: {
    overview: {
      ar: `الرفع والتصبين هو أحد أكثر العمليات خطورة في مواقع العمل. يتطلب تخطيطاً دقيقاً وحسابات هندسية صحيحة واستخدام معدات معتمدة. تحكمه معايير ASME B30 الأمريكية ومعايير LEEA وDNV البريطانية والأوروبية.`,
      en: `Lifting and rigging is one of the most hazardous operations on worksites. It requires precise planning, accurate engineering calculations, and certified equipment. Governed by ASME B30 US standards and LEEA and DNV British/European standards.`,
    },
    keyPoints: {
      ar: [
        "حمل العمل المسموح (WLL): الحد الأقصى للحمل في ظروف التشغيل العادية",
        "معامل الأمان: لا يقل عن 4:1 لمعظم معدات الرفع",
        "تأثير زاوية التصبين: زاوية 60° تزيد الحمل على الحبل 15%، 45° تزيده 41%",
        "خطأ الزاوية: زاوية أكثر من 120° بين أذرع التصبين يُضاعف الحمل على الحبل",
        "التفتيش اليومي: فحص الحبال والخطاطيف والشكلات قبل كل استخدام",
        "تسجيل المعدات: كل قطعة يجب أن يكون لها سجل فحص موثق",
        "الإشارات اليدوية: يجب أن يكون هناك إشاري معتمد لكل عملية رفع",
        "منطقة الخطر: لا أحد يقف تحت الحمل المعلق",
        "شهادة الرافعة: يجب فحص الرافعة سنوياً وعند أي تعديل",
      ],
      en: [
        "Working Load Limit (WLL): Maximum load in normal operating conditions",
        "Safety Factor: Minimum 4:1 for most lifting equipment",
        "Sling Angle Effect: 60° angle increases sling load by 15%, 45° increases by 41%",
        "Angle Hazard: Over 120° between sling legs doubles the load on the sling",
        "Daily Inspection: Check slings, hooks, and shackles before every use",
        "Equipment Records: Every piece must have documented inspection records",
        "Hand Signals: A certified signal person required for every lifting operation",
        "Danger Zone: No one stands under suspended load",
        "Crane Certification: Must be inspected annually and after any modification",
      ],
    },
    regulations: {
      ar: [
        { title: "ASME B30.2 - الرافعات العلوية", detail: "تغطي تصميم وتشغيل وصيانة الرافعات العلوية والجسرية. تشترط فحص يومي وشهري وسنوي." },
        { title: "ASME B30.9 - الشبكات والحبال", detail: "معيار الشبكات: حبال الفولاذ والنايلون والكيفلار. يحدد نقاط التلف والاستبدال الإلزامي." },
        { title: "LEEA - جمعية معدات الرفع", detail: "معايير الشهادة والاختبار لمعدات الرفع في المملكة المتحدة وأوروبا." },
        { title: "LOLER 1998 - UK", detail: "لوائح الرفع في المملكة المتحدة - تلزم بفحص كل معدات الرفع كل 6 أشهر من قِبل شخص مختص." },
      ],
      en: [
        { title: "ASME B30.2 - Overhead Cranes", detail: "Covers design, operation and maintenance of overhead and bridge cranes. Requires daily, monthly, and annual inspections." },
        { title: "ASME B30.9 - Slings", detail: "Sling standard: wire rope, nylon, and Kevlar slings. Defines damage points and mandatory replacement." },
        { title: "LEEA - Lifting Equipment Engineers Association", detail: "Certification and testing standards for lifting equipment in UK and Europe." },
        { title: "LOLER 1998 - UK", detail: "UK Lifting Operations and Lifting Equipment Regulations - requires inspection of all lifting equipment every 6 months by a competent person." },
      ],
    },
    hazards: {
      ar: ["سقوط الحمل على الأشخاص", "انهيار الرافعة بسبب تجاوز الحمل", "اصطدام الحمل بالعمال أو الهياكل", "انقطاع الحبال والوصلات التالفة", "عدم الاستقرار بسبب زاوية التصبين الخاطئة", "الاصطدام بخطوط الكهرباء", "الانقلاب بسبب إهمال خريطة الحمل"],
      en: ["Load falling on personnel", "Crane collapse due to overloading", "Load striking workers or structures", "Broken slings and damaged connections", "Instability due to incorrect sling angle", "Contact with electrical power lines", "Overturning due to neglecting load chart"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#1a001a" rx="12"/>
      <text x="200" y="22" fill="#9C27B0" font-size="12" text-anchor="middle" font-weight="bold">Sling Angle Effect - تأثير زاوية التصبين</text>
      <!-- Hook at top -->
      <circle cx="200" cy="50" r="12" fill="none" stroke="#9C27B0" stroke-width="3"/>
      <line x1="200" y1="38" x2="200" y2="25" stroke="#9C27B0" stroke-width="3"/>
      <!-- 90 degree slings -->
      <line x1="200" y1="62" x2="200" y2="120" stroke="#4CAF50" stroke-width="2" stroke-dasharray="3"/>
      <line x1="200" y1="62" x2="200" y2="120" stroke="#4CAF50" stroke-width="2"/>
      <!-- 60 degree slings -->
      <line x1="200" y1="62" x2="160" y2="140" stroke="#FFC107" stroke-width="2"/>
      <line x1="200" y1="62" x2="240" y2="140" stroke="#FFC107" stroke-width="2"/>
      <!-- 45 degree slings -->
      <line x1="200" y1="62" x2="130" y2="155" stroke="#FF9800" stroke-width="2"/>
      <line x1="200" y1="62" x2="270" y2="155" stroke="#FF9800" stroke-width="2"/>
      <!-- 30 degree slings -->
      <line x1="200" y1="62" x2="100" y2="175" stroke="#F44336" stroke-width="2"/>
      <line x1="200" y1="62" x2="300" y2="175" stroke="#F44336" stroke-width="2"/>
      <!-- Loads -->
      <rect x="180" y="120" width="40" height="25" fill="#4CAF50" rx="3"/>
      <text x="200" y="137" fill="white" font-size="8" text-anchor="middle">WLL=1t</text>
      <rect x="150" y="140" width="20" height="20" fill="#FFC107" rx="3"/>
      <text x="160" y="155" fill="black" font-size="7" text-anchor="middle">60°</text>
      <rect x="230" y="140" width="20" height="20" fill="#FFC107" rx="3"/>
      <text x="240" y="155" fill="black" font-size="7" text-anchor="middle">60°</text>
      <!-- Labels -->
      <text x="310" y="85" fill="#4CAF50" font-size="8">90° → WLL×1</text>
      <text x="310" y="100" fill="#FFC107" font-size="8">60° → WLL×0.87</text>
      <text x="310" y="115" fill="#FF9800" font-size="8">45° → WLL×0.71</text>
      <text x="310" y="130" fill="#F44336" font-size="8">30° → WLL×0.50</text>
      <!-- Danger Zone -->
      <rect x="30" y="190" width="340" height="40" fill="#F44336" opacity="0.1" rx="5"/>
      <text x="200" y="208" fill="#F44336" font-size="10" text-anchor="middle">⚠ زاوية أكثر من 120° = خطر انهيار</text>
      <text x="200" y="222" fill="#F44336" font-size="9" text-anchor="middle">Angle over 120° = Collapse Hazard</text>
      <!-- Bottom note -->
      <text x="200" y="260" fill="#9C27B0" font-size="8" text-anchor="middle">معامل الأمان المطلوب: 4:1 على الأقل</text>
      <text x="200" y="275" fill="#9C27B0" font-size="8" text-anchor="middle">Required Safety Factor: Minimum 4:1</text>
    </svg>`,
    source: "ASME B30.9 | LEEA | LOLER 1998 | OSHA 29 CFR 1926.1400",
  },
  electrical: {
    overview: {
      ar: `السلامة الكهربائية تشمل مجموعة من الممارسات والإجراءات لحماية العمال من مخاطر الصعق الكهربائي والقوس الكهربائي والحرائق الكهربائية. تحكمها معايير NFPA 70E وNEC وOSHA 29 CFR 1910 Subpart S.`,
      en: `Electrical safety encompasses practices and procedures to protect workers from electrocution, arc flash, and electrical fires. Governed by NFPA 70E, NEC, and OSHA 29 CFR 1910 Subpart S standards.`,
    },
    keyPoints: {
      ar: [
        "قفل/وسم الطاقة (LOTO): إجراء أساسي لعزل الطاقة قبل أي صيانة",
        "حد الاقتراب المحدود: المسافة التي لا يجوز تجاوزها بدون تدريب",
        "حد الاقتراب المقيد: يتطلب تدريباً وحماية خاصة",
        "القوس الكهربائي (Arc Flash): يصل إلى 35,000 درجة فهرنهايت",
        "جهد الخطورة المنخفض: 50 فولت أو أكثر يعتبر خطراً",
        "معدات الحماية من القوس الكهربائي: PPE مقاومة للحريق بمستويات 0-4",
        "تصاريح العمل الكهربائي: مطلوبة لكل أعمال الجهد العالي",
        "فحص المعدات الكهربائية: كل 3-5 سنوات وفق IEE Wiring Regulations",
      ],
      en: [
        "Lockout/Tagout (LOTO): Essential procedure for energy isolation before maintenance",
        "Limited Approach Boundary: Distance that cannot be crossed without training",
        "Restricted Approach Boundary: Requires special training and protection",
        "Arc Flash: Can reach 35,000 degrees Fahrenheit",
        "Low Voltage Hazard Threshold: 50 volts or more is considered hazardous",
        "Arc Flash PPE: Flame-resistant equipment rated at levels 0-4",
        "Electrical Work Permits: Required for all high voltage work",
        "Electrical Equipment Inspection: Every 3-5 years per IEE Wiring Regulations",
      ],
    },
    regulations: {
      ar: [
        { title: "NFPA 70E - معيار السلامة الكهربائية", detail: "معيار السلامة الكهربائية في أماكن العمل. يحدد متطلبات الحماية من القوس الكهربائي وحدود الاقتراب وإجراءات العمل الكهربائي." },
        { title: "OSHA 29 CFR 1910.147 - LOTO", detail: "إجراء قفل/وسم الطاقة: 6 خطوات: إشعار الآخرين، إيقاف التشغيل، عزل الطاقة، تطبيق القفل، إخلاء الطاقة المخزنة، التحقق من العزل." },
        { title: "IEE Wiring Regulations (BS 7671)", detail: "معيار التمديد الكهربائي البريطاني - يحدد متطلبات التصميم والتركيب والفحص والاختبار." },
        { title: "NFPA 70 - NEC", detail: "قانون الكهرباء الوطني الأمريكي - يحدد متطلبات التركيبات الكهربائية الآمنة." },
      ],
      en: [
        { title: "NFPA 70E - Electrical Safety Standard", detail: "Standard for Electrical Safety in the Workplace. Defines arc flash protection requirements, approach boundaries, and electrical work procedures." },
        { title: "OSHA 29 CFR 1910.147 - LOTO", detail: "Lockout/Tagout procedure: 6 steps: Notify others, Shut down, Isolate energy, Apply lock, Release stored energy, Verify isolation." },
        { title: "IEE Wiring Regulations (BS 7671)", detail: "British electrical wiring standard - defines design, installation, inspection and testing requirements." },
        { title: "NFPA 70 - NEC", detail: "National Electrical Code - defines requirements for safe electrical installations." },
      ],
    },
    hazards: {
      ar: ["الصعق الكهربائي: تيار 1 ملي أمبير يسبب إحساساً، 100 ملي أمبير قد يكون قاتلاً", "القوس الكهربائي: حرارة تصل 35,000°F وضغط يكافئ انفجار", "الحرائق والانفجارات الكهربائية", "الحروق الكهربائية السطحية والداخلية", "الشلل العضلي وتوقف القلب", "مخاطر الجهد العالي والتوصيل بالأرض"],
      en: ["Electrocution: 1 mA causes sensation, 100 mA may be fatal", "Arc Flash: Heat reaching 35,000°F and explosion-equivalent pressure", "Electrical fires and explosions", "External and internal electrical burns", "Muscle paralysis and cardiac arrest", "High voltage and grounding hazards"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#1a1600" rx="12"/>
      <text x="200" y="22" fill="#FFC107" font-size="12" text-anchor="middle" font-weight="bold">LOTO Procedure - إجراء قفل/وسم الطاقة</text>
      <!-- Steps in circular flow -->
      <circle cx="200" cy="155" r="90" fill="none" stroke="#333" stroke-width="1" stroke-dasharray="5"/>
      <!-- Step circles -->
      <circle cx="200" cy="65" r="22" fill="#E63946" stroke="#FFC107" stroke-width="2"/>
      <text x="200" y="61" fill="white" font-size="9" text-anchor="middle">1</text>
      <text x="200" y="73" fill="white" font-size="7" text-anchor="middle">إشعار</text>
      <circle cx="280" cy="100" r="22" fill="#E63946" stroke="#FFC107" stroke-width="2"/>
      <text x="280" y="96" fill="white" font-size="9" text-anchor="middle">2</text>
      <text x="280" y="108" fill="white" font-size="7" text-anchor="middle">إيقاف</text>
      <circle cx="290" cy="180" r="22" fill="#FF9800" stroke="#FFC107" stroke-width="2"/>
      <text x="290" y="176" fill="white" font-size="9" text-anchor="middle">3</text>
      <text x="290" y="188" fill="white" font-size="7" text-anchor="middle">عزل</text>
      <circle cx="240" cy="245" r="22" fill="#FF9800" stroke="#FFC107" stroke-width="2"/>
      <text x="240" y="241" fill="white" font-size="9" text-anchor="middle">4</text>
      <text x="240" y="253" fill="white" font-size="7" text-anchor="middle">قفل</text>
      <circle cx="160" cy="245" r="22" fill="#4CAF50" stroke="#FFC107" stroke-width="2"/>
      <text x="160" y="241" fill="white" font-size="9" text-anchor="middle">5</text>
      <text x="160" y="253" fill="white" font-size="7" text-anchor="middle">تفريغ</text>
      <circle cx="110" cy="180" r="22" fill="#4CAF50" stroke="#FFC107" stroke-width="2"/>
      <text x="110" y="176" fill="white" font-size="9" text-anchor="middle">6</text>
      <text x="110" y="188" fill="white" font-size="7" text-anchor="middle">تحقق</text>
      <!-- Arrows between steps -->
      <path d="M 218 78 Q 255 85 263 87" fill="none" stroke="#FFC107" stroke-width="1.5" marker-end="url(#arr)"/>
      <path d="M 293 122 Q 295 150 292 158" fill="none" stroke="#FFC107" stroke-width="1.5"/>
      <path d="M 278 200 Q 268 225 258 233" fill="none" stroke="#FFC107" stroke-width="1.5"/>
      <path d="M 218 252 Q 198 257 182 252" fill="none" stroke="#FFC107" stroke-width="1.5"/>
      <path d="M 142 233 Q 128 215 118 202" fill="none" stroke="#FFC107" stroke-width="1.5"/>
      <!-- Center icon -->
      <text x="200" y="148" font-size="28" text-anchor="middle">🔒</text>
      <text x="200" y="172" fill="#FFC107" font-size="9" text-anchor="middle">LOTO</text>
    </svg>`,
    source: "OSHA 29 CFR 1910.147 | NFPA 70E | IEE BS 7671",
  },
  environment: {
    overview: {
      ar: `إدارة البيئة في مواقع العمل تشمل التخلص الآمن من النفايات، ومنع التلوث، وتقليل الأثر البيئي. تحكمها معايير ISO 14001 وقوانين EPA الأمريكية والمعايير الأوروبية.`,
      en: `Environmental management at work sites includes safe waste disposal, pollution prevention, and reducing environmental impact. Governed by ISO 14001 standards, US EPA regulations, and European standards.`,
    },
    keyPoints: {
      ar: [
        "ISO 14001: نظام إدارة بيئية - يتطلب تحديد التأثيرات البيئية الجوهرية",
        "تدرج التخلص من النفايات: تقليل ← إعادة استخدام ← تدوير ← استرداد ← التخلص",
        "انسكابات المواد الكيميائية: خطة استجابة جاهزة وعدة احتواء في الموقع",
        "جودة الهواء: مراقبة انبعاثات غازات الصوبة الخضراء وجسيمات PM2.5",
        "إدارة مياه الصرف: منع تصريف الملوثات في مجاري المياه",
        "التنوع البيولوجي: تقييم التأثير على النظم البيئية المحيطة",
        "COSHH Assessment: تقييم المواد الخطرة على الصحة في UK",
      ],
      en: [
        "ISO 14001: Environmental Management System - requires identifying significant environmental aspects",
        "Waste Hierarchy: Reduce ← Reuse ← Recycle ← Recover ← Dispose",
        "Chemical Spills: Ready response plan and containment kit on site",
        "Air Quality: Monitor greenhouse gas emissions and PM2.5 particles",
        "Wastewater Management: Prevent discharge of pollutants into waterways",
        "Biodiversity: Assess impact on surrounding ecosystems",
        "COSHH Assessment: Control of Substances Hazardous to Health in UK",
      ],
    },
    regulations: {
      ar: [
        { title: "ISO 14001:2015", detail: "نظام الإدارة البيئية - يتطلب سياسة بيئية، وتحديد الجوانب البيئية، وأهداف قابلة للقياس، ومراجعة دورية." },
        { title: "EPA - قانون الهواء النظيف", detail: "يحدد حدود انبعاثات الملوثات الجوية ويلزم بمراقبة وإبلاغ انبعاثات المصانع." },
        { title: "Basel Convention", detail: "اتفاقية بازل للتحكم في نقل النفايات الخطرة عبر الحدود والتخلص منها." },
        { title: "REACH - اللائحة الأوروبية", detail: "تسجيل وتقييم وترخيص المواد الكيميائية في الاتحاد الأوروبي." },
      ],
      en: [
        { title: "ISO 14001:2015", detail: "Environmental Management System - requires environmental policy, identifying environmental aspects, measurable objectives, and periodic review." },
        { title: "EPA - Clean Air Act", detail: "Defines limits for air pollutant emissions and requires monitoring and reporting of factory emissions." },
        { title: "Basel Convention", detail: "Controls transboundary movements of hazardous wastes and their disposal." },
        { title: "REACH - EU Regulation", detail: "Registration, Evaluation, Authorization of Chemicals in the European Union." },
      ],
    },
    hazards: {
      ar: ["تلوث التربة بالمواد الكيميائية والهيدروكربونات", "تلوث المياه الجوفية والسطحية", "تلوث الهواء بالغازات والجسيمات", "التخلص غير السليم من النفايات الخطرة", "الانسكابات الكيميائية والتسربات", "الضوضاء والإزعاج للمجتمعات المجاورة"],
      en: ["Soil contamination by chemicals and hydrocarbons", "Groundwater and surface water contamination", "Air pollution by gases and particles", "Improper disposal of hazardous waste", "Chemical spills and leaks", "Noise and disturbance to neighboring communities"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#001a00" rx="12"/>
      <text x="200" y="22" fill="#4CAF50" font-size="12" text-anchor="middle" font-weight="bold">Waste Hierarchy - هرم النفايات</text>
      <!-- Pyramid levels -->
      <polygon points="200,45 150,100 250,100" fill="#2E7D32" opacity="0.9"/>
      <polygon points="150,100 130,150 270,150 250,100" fill="#388E3C" opacity="0.9"/>
      <polygon points="130,150 105,200 295,200 270,150" fill="#43A047" opacity="0.9"/>
      <polygon points="105,200 80,250 320,250 295,200" fill="#66BB6A" opacity="0.9"/>
      <polygon points="80,250 60,280 340,280 320,250" fill="#A5D6A7" opacity="0.9"/>
      <!-- Text in levels -->
      <text x="200" y="80" fill="white" font-size="10" text-anchor="middle" font-weight="bold">↓ تقليل / Reduce</text>
      <text x="200" y="130" fill="white" font-size="10" text-anchor="middle">إعادة استخدام / Reuse</text>
      <text x="200" y="180" fill="white" font-size="10" text-anchor="middle">إعادة تدوير / Recycle</text>
      <text x="200" y="228" fill="white" font-size="10" text-anchor="middle">استرداد الطاقة / Recover</text>
      <text x="200" y="268" fill="#1B5E20" font-size="10" text-anchor="middle">التخلص / Dispose ↑</text>
      <!-- Side labels -->
      <text x="360" y="80" fill="#4CAF50" font-size="8" text-anchor="middle">أفضل</text>
      <text x="360" y="268" fill="#FFC107" font-size="8" text-anchor="middle">الأسوأ</text>
      <line x1="350" y1="90" x2="350" y2="260" stroke="#4CAF50" stroke-width="1" marker-end="url(#d)"/>
    </svg>`,
    source: "ISO 14001:2015 | EPA Clean Air Act | Basel Convention | REACH EU",
  },
  iso: {
    overview: {
      ar: `المنظمة الدولية للمعايير (ISO) تصدر معايير دولية شاملة لأنظمة الإدارة. المعايير الأكثر صلة بالسلامة والصحة المهنية هي: ISO 45001 (السلامة) وISO 14001 (البيئة) وISO 9001 (الجودة).`,
      en: `ISO (International Organization for Standardization) publishes comprehensive international standards for management systems. Most relevant to occupational health and safety are: ISO 45001 (Safety), ISO 14001 (Environment), and ISO 9001 (Quality).`,
    },
    keyPoints: {
      ar: [
        "ISO 45001:2018: نظام إدارة الصحة والسلامة المهنية - استبدل OHSAS 18001",
        "ISO 14001:2015: نظام الإدارة البيئية",
        "ISO 9001:2015: نظام إدارة الجودة",
        "ISO 31000:2018: إدارة المخاطر - المبادئ والإرشادات",
        "ISO 45003:2021: السلامة النفسية وإدارة ضغط العمل",
        "بنية HLS العليا: تمكن من دمج أنظمة إدارة متعددة",
        "دورة PDCA: أساس جميع أنظمة إدارة ISO",
        "التدقيق الداخلي والخارجي: متطلبات إلزامية للحصول على الشهادة",
      ],
      en: [
        "ISO 45001:2018: Occupational Health & Safety Management System - replaced OHSAS 18001",
        "ISO 14001:2015: Environmental Management System",
        "ISO 9001:2015: Quality Management System",
        "ISO 31000:2018: Risk Management - Principles and Guidelines",
        "ISO 45003:2021: Psychological Safety and Work Stress Management",
        "High Level Structure (HLS): Enables integration of multiple management systems",
        "PDCA Cycle: Foundation of all ISO management systems",
        "Internal and External Audit: Mandatory requirements for certification",
      ],
    },
    regulations: {
      ar: [
        { title: "ISO 45001:2018 - الفقرة 6", detail: "تخطيط: تحديد المخاطر والفرص، تقييم المخاطر، تحديد الأهداف، التخطيط لتحقيقها." },
        { title: "ISO 45001:2018 - الفقرة 9", detail: "تقييم الأداء: المراقبة والقياس والتحليل، التدقيق الداخلي، مراجعة الإدارة." },
        { title: "IMS - نظام الإدارة المتكامل", detail: "دمج ISO 9001 + ISO 14001 + ISO 45001 في نظام إداري واحد متكامل يوفر الكفاءة." },
        { title: "عملية التدقيق", detail: "مراحل: التخطيط، فتح الاجتماع، جمع الأدلة، التحليل، إغلاق الاجتماع، تقرير التدقيق." },
      ],
      en: [
        { title: "ISO 45001:2018 - Clause 6", detail: "Planning: Identify risks and opportunities, risk assessment, set objectives, plan to achieve them." },
        { title: "ISO 45001:2018 - Clause 9", detail: "Performance Evaluation: Monitoring, measurement and analysis, internal audit, management review." },
        { title: "IMS - Integrated Management System", detail: "Combining ISO 9001 + ISO 14001 + ISO 45001 in one integrated system for efficiency." },
        { title: "Audit Process", detail: "Stages: Planning, Opening meeting, Evidence gathering, Analysis, Closing meeting, Audit report." },
      ],
    },
    hazards: {
      ar: ["عدم الامتثال للمعايير الدولية", "غياب نظام إدارة رسمي", "عدم كفاءة توثيق الإجراءات", "إهمال مراجعات الإدارة الدورية", "غياب نظام التحسين المستمر"],
      en: ["Non-compliance with international standards", "Absence of formal management system", "Inadequate documentation of procedures", "Neglect of periodic management reviews", "Absence of continuous improvement system"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#001a1a" rx="12"/>
      <text x="200" y="22" fill="#00BCD4" font-size="12" text-anchor="middle" font-weight="bold">ISO PDCA Cycle - دورة PDCA</text>
      <!-- Circle -->
      <circle cx="200" cy="160" r="100" fill="none" stroke="#00BCD4" stroke-width="2" stroke-dasharray="6"/>
      <!-- 4 Quarters -->
      <path d="M200,160 L200,60 A100,100 0 0,1 300,160 Z" fill="#00BCD4" opacity="0.2"/>
      <path d="M200,160 L300,160 A100,100 0 0,1 200,260 Z" fill="#4CAF50" opacity="0.2"/>
      <path d="M200,160 L200,260 A100,100 0 0,1 100,160 Z" fill="#FFC107" opacity="0.2"/>
      <path d="M200,160 L100,160 A100,100 0 0,1 200,60 Z" fill="#E63946" opacity="0.2"/>
      <!-- Labels -->
      <text x="255" y="110" fill="#00BCD4" font-size="14" text-anchor="middle" font-weight="bold">P</text>
      <text x="255" y="125" fill="#00BCD4" font-size="9" text-anchor="middle">Plan</text>
      <text x="255" y="138" fill="#00BCD4" font-size="8" text-anchor="middle">التخطيط</text>
      <text x="255" y="210" fill="#4CAF50" font-size="14" text-anchor="middle" font-weight="bold">D</text>
      <text x="255" y="225" fill="#4CAF50" font-size="9" text-anchor="middle">Do</text>
      <text x="255" y="238" fill="#4CAF50" font-size="8" text-anchor="middle">التنفيذ</text>
      <text x="145" y="210" fill="#FFC107" font-size="14" text-anchor="middle" font-weight="bold">C</text>
      <text x="145" y="225" fill="#FFC107" font-size="9" text-anchor="middle">Check</text>
      <text x="145" y="238" fill="#FFC107" font-size="8" text-anchor="middle">الفحص</text>
      <text x="145" y="110" fill="#E63946" font-size="14" text-anchor="middle" font-weight="bold">A</text>
      <text x="145" y="125" fill="#E63946" font-size="9" text-anchor="middle">Act</text>
      <text x="145" y="138" fill="#E63946" font-size="8" text-anchor="middle">التصحيح</text>
      <!-- Center -->
      <circle cx="200" cy="160" r="28" fill="#001a1a" stroke="#00BCD4" stroke-width="2"/>
      <text x="200" y="155" fill="#00BCD4" font-size="8" text-anchor="middle">ISO</text>
      <text x="200" y="167" fill="#00BCD4" font-size="8" text-anchor="middle">45001</text>
      <!-- Arrow -->
      <path d="M200,62 Q320,62 298,158" fill="none" stroke="#00BCD4" stroke-width="1.5" stroke-dasharray="4" marker-end="url(#arrowhead)"/>
    </svg>`,
    source: "ISO 45001:2018 | ISO 14001:2015 | ISO 9001:2015 | ISO 31000:2018",
  },
  fire: {
    overview: {
      ar: `السلامة من الحرائق تشمل الوقاية والكشف والإطفاء والإخلاء. يتطلب معرفة مثلث الحريق (وقود + أكسجين + حرارة) وكيفية انتشار الحرائق والطرق الصحيحة للإطفاء.`,
      en: `Fire safety encompasses prevention, detection, suppression, and evacuation. Requires understanding the fire triangle (fuel + oxygen + heat) and how fires spread and proper suppression methods.`,
    },
    keyPoints: {
      ar: [
        "فئات الحرائق: A (مواد صلبة) - B (سوائل) - C (غازات) - D (معادن) - F/K (زيوت طهي)",
        "مثلث الحريق: وقود + أكسجين + حرارة. إزالة أي عنصر يطفئ الحريق",
        "نظام إنذار الحريق: تلقائي ويدوي. فحص شهري وسنوي",
        "نظام Sprinklers: يفعّل عند درجة حرارة 68-74°C. يطفئ 90% من الحرائق",
        "مسالك الهروب: لا تزيد المسافة عن 45 متر من أي نقطة",
        "تدريبات الإخلاء: مرتين سنوياً على الأقل",
        "مكافح الحريق المحمول: فحص شهري بصري وسنوي شامل",
        "خطة الطوارئ: يجب أن تكون مكتوبة ومعلقة في مكان ظاهر",
      ],
      en: [
        "Fire Classes: A (solids) - B (liquids) - C (gases) - D (metals) - F/K (cooking oils)",
        "Fire Triangle: Fuel + Oxygen + Heat. Remove any element to extinguish",
        "Fire Alarm System: Automatic and manual. Monthly and annual inspections",
        "Sprinkler System: Activates at 68-74°C. Extinguishes 90% of fires",
        "Escape Routes: Maximum 45 meters from any point",
        "Evacuation Drills: At least twice per year",
        "Portable Extinguisher: Monthly visual and annual full inspection",
        "Emergency Plan: Must be written and posted in visible location",
      ],
    },
    regulations: {
      ar: [
        { title: "NFPA 10 - مكافحات الحريق", detail: "معيار تركيب واختبار وصيانة مكافحات الحريق المحمولة. يحدد عمر الخدمة والفحص الدوري." },
        { title: "NFPA 13 - نظام Sprinkler", detail: "معيار تصميم وتركيب أنظمة الرش التلقائي. يحدد كثافة الرش وغطاء الرأس." },
        { title: "OSHA 29 CFR 1910.157", detail: "متطلبات مكافحات الحريق المحمولة: التوزيع، الوصول، التدريب، الصيانة." },
        { title: "BS 5839 - UK", detail: "المعيار البريطاني لأنظمة الكشف والإنذار من الحريق في المباني." },
      ],
      en: [
        { title: "NFPA 10 - Fire Extinguishers", detail: "Standard for portable fire extinguisher installation, testing and maintenance. Defines service life and periodic inspection." },
        { title: "NFPA 13 - Sprinkler System", detail: "Standard for design and installation of automatic sprinkler systems. Defines spray density and head coverage." },
        { title: "OSHA 29 CFR 1910.157", detail: "Portable fire extinguisher requirements: distribution, access, training, maintenance." },
        { title: "BS 5839 - UK", detail: "British standard for fire detection and alarm systems in buildings." },
      ],
    },
    hazards: {
      ar: ["الدخان وغازات الاحتراق السامة", "الانهيار الهيكلي بسبب الحريق", "الحروق والإصابات المباشرة", "الكهرباء وحرائق المعدات", "الهروب المسدود بسبب دخان أو لهب", "الذعر وسوء قرارات الإخلاء"],
      en: ["Smoke and toxic combustion gases", "Structural collapse due to fire", "Direct burns and injuries", "Electricity and equipment fires", "Escape routes blocked by smoke or flame", "Panic and poor evacuation decisions"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#1a0500" rx="12"/>
      <text x="200" y="22" fill="#FF5722" font-size="12" text-anchor="middle" font-weight="bold">Fire Classes & Extinguishers</text>
      <!-- Fire Class cards -->
      <rect x="15" y="35" width="70" height="80" rx="8" fill="#E53935" opacity="0.8"/>
      <text x="50" y="58" fill="white" font-size="18" text-anchor="middle">🔥</text>
      <text x="50" y="75" fill="white" font-size="12" text-anchor="middle" font-weight="bold">Class A</text>
      <text x="50" y="88" fill="white" font-size="7" text-anchor="middle">Wood/Paper</text>
      <text x="50" y="100" fill="#FFC107" font-size="7" text-anchor="middle">Water/Foam/CO2</text>
      <rect x="95" y="35" width="70" height="80" rx="8" fill="#E91E63" opacity="0.8"/>
      <text x="130" y="58" fill="white" font-size="18" text-anchor="middle">💧</text>
      <text x="130" y="75" fill="white" font-size="12" text-anchor="middle" font-weight="bold">Class B</text>
      <text x="130" y="88" fill="white" font-size="7" text-anchor="middle">Flam. Liquids</text>
      <text x="130" y="100" fill="#FFC107" font-size="7" text-anchor="middle">CO2/Foam/Dry</text>
      <rect x="175" y="35" width="70" height="80" rx="8" fill="#9C27B0" opacity="0.8"/>
      <text x="210" y="58" fill="white" font-size="18" text-anchor="middle">💨</text>
      <text x="210" y="75" fill="white" font-size="12" text-anchor="middle" font-weight="bold">Class C</text>
      <text x="210" y="88" fill="white" font-size="7" text-anchor="middle">Gases</text>
      <text x="210" y="100" fill="#FFC107" font-size="7" text-anchor="middle">CO2/Dry Powder</text>
      <rect x="255" y="35" width="70" height="80" rx="8" fill="#FF9800" opacity="0.8"/>
      <text x="290" y="58" fill="white" font-size="18" text-anchor="middle">⚡</text>
      <text x="290" y="75" fill="white" font-size="12" text-anchor="middle" font-weight="bold">Class E</text>
      <text x="290" y="88" fill="white" font-size="7" text-anchor="middle">Electrical</text>
      <text x="290" y="100" fill="#FFC107" font-size="7" text-anchor="middle">CO2/Dry Powder</text>
      <rect x="335" y="35" width="55" height="80" rx="8" fill="#795548" opacity="0.8"/>
      <text x="362" y="58" fill="white" font-size="18" text-anchor="middle">🍳</text>
      <text x="362" y="75" fill="white" font-size="12" text-anchor="middle" font-weight="bold">Class F</text>
      <text x="362" y="88" fill="white" font-size="7" text-anchor="middle">Cooking</text>
      <text x="362" y="100" fill="#FFC107" font-size="7" text-anchor="middle">Wet Chemical</text>
      <!-- Fire Triangle -->
      <text x="200" y="145" fill="#FF5722" font-size="11" text-anchor="middle" font-weight="bold">مثلث الحريق / Fire Triangle</text>
      <polygon points="200,160 150,240 250,240" fill="none" stroke="#FF5722" stroke-width="2"/>
      <text x="200" y="185" fill="#FF5722" font-size="10" text-anchor="middle">حرارة</text>
      <text x="200" y="197" fill="#FF5722" font-size="8" text-anchor="middle">Heat</text>
      <text x="145" y="250" fill="#FFC107" font-size="10" text-anchor="middle">وقود</text>
      <text x="145" y="262" fill="#FFC107" font-size="8" text-anchor="middle">Fuel</text>
      <text x="255" y="250" fill="#4CAF50" font-size="10" text-anchor="middle">أكسجين</text>
      <text x="255" y="262" fill="#4CAF50" font-size="8" text-anchor="middle">Oxygen</text>
      <!-- PASS Method -->
      <text x="200" y="285" fill="#aaa" font-size="9" text-anchor="middle">PASS: Pull → Aim → Squeeze → Sweep</text>
    </svg>`,
    source: "NFPA 10, 13, 72 | OSHA 29 CFR 1910.157 | BS 5839 | BS EN 3",
  },
  chemicals: {
    overview: {
      ar: `سلامة المواد الكيميائية تشمل التعرف على المخاطر الكيميائية واتخاذ إجراءات السيطرة المناسبة. نظام GHS العالمي يوحّد تصنيف وتوسيم المواد الكيميائية الخطرة عبر بطاقات SDS (صحائف بيانات السلامة).`,
      en: `Chemical safety includes identifying chemical hazards and implementing appropriate control measures. The Global Harmonized System (GHS) unifies classification and labeling of hazardous chemicals through Safety Data Sheets (SDS).`,
    },
    keyPoints: {
      ar: [
        "نظام GHS: 9 فئات خطر رئيسية مع رموز ورديّة تحذيرية موحدة",
        "بطاقة SDS: 16 قسماً معيارياً وفق OSHA HazCom 2012",
        "رموز الخطر: 9 رموز (علبة قنبلة - مشتعل - متآكل - سُمي - خطر بيئي...)",
        "تخزين المواد الكيميائية: فصل المواد المتفاعلة وتوفير التهوية الكافية",
        "حدود التعرض المهني: TLV وPEL وTWA وSTEL وCeiling",
        "تقييم COSHH: في المملكة المتحدة لكل مادة خطرة",
        "التخلص الآمن: وفق قوانين البيئة المحلية ومتطلبات RCRA في USA",
        "منطقة الخلط: لا تخلط المواد الكيميائية غير متوافقة أبداً",
      ],
      en: [
        "GHS System: 9 main hazard classes with standardized pictograms",
        "SDS Card: 16 standard sections per OSHA HazCom 2012",
        "Hazard Pictograms: 9 symbols (exploding bomb, flame, corrosion, toxic skull, environmental...)",
        "Chemical Storage: Separate reactive substances and provide adequate ventilation",
        "Occupational Exposure Limits: TLV, PEL, TWA, STEL, Ceiling",
        "COSHH Assessment: In UK for every hazardous substance",
        "Safe Disposal: Per local environmental laws and RCRA in USA",
        "Mixing Zone: Never mix incompatible chemicals",
      ],
    },
    regulations: {
      ar: [
        { title: "GHS - النظام المتوافق عالمياً", detail: "تصنيف 9 فئات خطر، 9 رموز تحذيرية، كلمات تحذير (خطر/تحذير)، بيانات الخطر H، وبيانات الوقاية P." },
        { title: "OSHA HazCom 2012", detail: "يوحّد متطلبات التوسيم وصحائف بيانات السلامة وتدريب الموظفين على المواد الكيميائية." },
        { title: "COSHH 2002 - UK", detail: "لوائح السيطرة على المواد الخطرة على الصحة - تتطلب تقييماً وإجراءات سيطرة لكل مادة خطرة." },
        { title: "REACH - اللائحة الأوروبية", detail: "تسجيل وتقييم وترخيص المواد الكيميائية في الاتحاد الأوروبي - أكثر من 30,000 مادة." },
      ],
      en: [
        { title: "GHS - Globally Harmonized System", detail: "9 hazard categories, 9 pictograms, signal words (Danger/Warning), H hazard statements, and P precautionary statements." },
        { title: "OSHA HazCom 2012", detail: "Standardizes labeling requirements, safety data sheets, and employee training on chemicals." },
        { title: "COSHH 2002 - UK", detail: "Control of Substances Hazardous to Health regulations - requires assessment and control measures for every hazardous substance." },
        { title: "REACH - EU Regulation", detail: "Registration, Evaluation, Authorisation of Chemicals in the EU - over 30,000 substances." },
      ],
    },
    hazards: {
      ar: ["السمية الحادة: تأثيرات فورية من التعرض لجرعة واحدة", "السمية المزمنة: تأثيرات طويلة الأمد من التعرض المتكرر", "التآكل والحرق الكيميائي للجلد والعيون", "الاشتعال والانفجار للمواد القابلة للاشتعال", "التفاعل الكيميائي بين مواد غير متوافقة", "أضرار بيئية طويلة الأمد من الانسكابات"],
      en: ["Acute toxicity: Immediate effects from single exposure", "Chronic toxicity: Long-term effects from repeated exposure", "Corrosion and chemical burns to skin and eyes", "Flammability and explosion of flammable substances", "Chemical reaction between incompatible substances", "Long-term environmental damage from spills"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#0d0d1a" rx="12"/>
      <text x="200" y="22" fill="#607D8B" font-size="12" text-anchor="middle" font-weight="bold">GHS Pictograms - رموز GHS</text>
      <!-- 9 GHS pictograms in grid -->
      <g>
        <!-- Row 1 -->
        <rect x="15" y="35" width="50" height="55" rx="5" fill="#1a1a2e" stroke="#607D8B" stroke-width="1"/>
        <text x="40" y="65" font-size="22" text-anchor="middle">💣</text>
        <text x="40" y="82" fill="#aaa" font-size="6" text-anchor="middle">Explosive</text>
        <text x="40" y="90" fill="#aaa" font-size="6" text-anchor="middle">قابل للانفجار</text>

        <rect x="75" y="35" width="50" height="55" rx="5" fill="#1a1a2e" stroke="#607D8B" stroke-width="1"/>
        <text x="100" y="65" font-size="22" text-anchor="middle">🔥</text>
        <text x="100" y="82" fill="#aaa" font-size="6" text-anchor="middle">Flammable</text>
        <text x="100" y="90" fill="#aaa" font-size="6" text-anchor="middle">قابل للاشتعال</text>

        <rect x="135" y="35" width="50" height="55" rx="5" fill="#1a1a2e" stroke="#607D8B" stroke-width="1"/>
        <text x="160" y="65" font-size="22" text-anchor="middle">🌡️</text>
        <text x="160" y="82" fill="#aaa" font-size="6" text-anchor="middle">Oxidizing</text>
        <text x="160" y="90" fill="#aaa" font-size="6" text-anchor="middle">مؤكسد</text>

        <rect x="195" y="35" width="50" height="55" rx="5" fill="#1a1a2e" stroke="#607D8B" stroke-width="1"/>
        <text x="220" y="65" font-size="22" text-anchor="middle">🧪</text>
        <text x="220" y="82" fill="#aaa" font-size="6" text-anchor="middle">Corrosive</text>
        <text x="220" y="90" fill="#aaa" font-size="6" text-anchor="middle">متآكل</text>

        <rect x="255" y="35" width="50" height="55" rx="5" fill="#1a1a2e" stroke="#607D8B" stroke-width="1"/>
        <text x="280" y="65" font-size="22" text-anchor="middle">☠️</text>
        <text x="280" y="82" fill="#aaa" font-size="6" text-anchor="middle">Toxic</text>
        <text x="280" y="90" fill="#aaa" font-size="6" text-anchor="middle">سام</text>

        <!-- Row 2 -->
        <rect x="15" y="100" width="50" height="55" rx="5" fill="#1a1a2e" stroke="#607D8B" stroke-width="1"/>
        <text x="40" y="130" font-size="22" text-anchor="middle">⚠️</text>
        <text x="40" y="147" fill="#aaa" font-size="6" text-anchor="middle">Irritant</text>
        <text x="40" y="155" fill="#aaa" font-size="6" text-anchor="middle">مهيّج</text>

        <rect x="75" y="100" width="50" height="55" rx="5" fill="#1a1a2e" stroke="#607D8B" stroke-width="1"/>
        <text x="100" y="130" font-size="22" text-anchor="middle">🫁</text>
        <text x="100" y="147" fill="#aaa" font-size="6" text-anchor="middle">Health Hazard</text>
        <text x="100" y="155" fill="#aaa" font-size="6" text-anchor="middle">خطر صحي</text>

        <rect x="135" y="100" width="50" height="55" rx="5" fill="#1a1a2e" stroke="#607D8B" stroke-width="1"/>
        <text x="160" y="130" font-size="22" text-anchor="middle">🌿</text>
        <text x="160" y="147" fill="#aaa" font-size="6" text-anchor="middle">Environmental</text>
        <text x="160" y="155" fill="#aaa" font-size="6" text-anchor="middle">بيئي</text>

        <rect x="195" y="100" width="50" height="55" rx="5" fill="#1a1a2e" stroke="#607D8B" stroke-width="1"/>
        <text x="220" y="130" font-size="22" text-anchor="middle">🫧</text>
        <text x="220" y="147" fill="#aaa" font-size="6" text-anchor="middle">Gas Under Pres.</text>
        <text x="220" y="155" fill="#aaa" font-size="6" text-anchor="middle">غاز مضغوط</text>
      </g>
      <!-- SDS 16 sections overview -->
      <text x="200" y="180" fill="#607D8B" font-size="10" text-anchor="middle" font-weight="bold">SDS - 16 أقسام صحيفة بيانات السلامة</text>
      <text x="80" y="198" fill="#aaa" font-size="7" text-anchor="middle">1. التعريف</text>
      <text x="150" y="198" fill="#aaa" font-size="7" text-anchor="middle">2. تعريف الخطر</text>
      <text x="230" y="198" fill="#aaa" font-size="7" text-anchor="middle">3. التركيب</text>
      <text x="310" y="198" fill="#aaa" font-size="7" text-anchor="middle">4. الإسعاف</text>
      <text x="80" y="213" fill="#aaa" font-size="7" text-anchor="middle">5. الحريق</text>
      <text x="150" y="213" fill="#aaa" font-size="7" text-anchor="middle">6. الانسكاب</text>
      <text x="230" y="213" fill="#aaa" font-size="7" text-anchor="middle">7. التخزين</text>
      <text x="310" y="213" fill="#aaa" font-size="7" text-anchor="middle">8. التعرض</text>
      <text x="80" y="228" fill="#aaa" font-size="7" text-anchor="middle">9. الخصائص</text>
      <text x="150" y="228" fill="#aaa" font-size="7" text-anchor="middle">10. الثبات</text>
      <text x="230" y="228" fill="#aaa" font-size="7" text-anchor="middle">11. المعلومات التكسولوجية</text>
      <text x="80" y="243" fill="#aaa" font-size="7" text-anchor="middle">12. البيئة</text>
      <text x="150" y="243" fill="#aaa" font-size="7" text-anchor="middle">13. التخلص</text>
      <text x="230" y="243" fill="#aaa" font-size="7" text-anchor="middle">14. النقل</text>
      <text x="310" y="243" fill="#aaa" font-size="7" text-anchor="middle">15. اللوائح</text>
      <text x="200" y="265" fill="#607D8B" font-size="8" text-anchor="middle">16. معلومات أخرى</text>
    </svg>`,
    source: "GHS Rev.9 UN | OSHA HazCom 2012 | COSHH 2002 | REACH EU",
  },
  confined: {
    overview: {
      ar: `الأماكن المحصورة هي أماكن كافية الحجم لدخول شخص وأداء العمل، لكنها غير مصممة للإشغال المستمر. مصنفة إلى محصورة تتطلب تصريح (Permit-Required) ومحصورة لا تتطلب تصريح. أكثر من 5,000 وفاة سنوياً بسبب الدخول غير الآمن للأماكن المحصورة.`,
      en: `Confined spaces are spaces large enough for a person to enter and perform work, but not designed for continuous occupancy. Classified as Permit-Required and Non-Permit Confined Spaces. Over 5,000 deaths annually due to unsafe confined space entry.`,
    },
    keyPoints: {
      ar: [
        "تصريح الدخول: يجب إصداره قبل دخول أي مكان محصور يتطلب تصريحاً",
        "اختبار الغلاف الجوي: قبل وأثناء الدخول - O₂ بين 19.5%-23.5%",
        "حدود الغازات المسموح بها: LEL أقل من 10% وH₂S أقل من 10ppm وCO أقل من 35ppm",
        "نظام الحارس: شخص خارج المكان يراقب ولا يدخل في حالة الطوارئ",
        "نظام الإنقاذ: لا يُرسَل مُنقِذ غير مدرب وغير مجهز لإنقاذ ضحية",
        "التهوية الإجبارية: توريد هواء نقي وإخراج الغازات قبل الدخول",
        "تأمين الطاقة: LOTO لكل مصادر الطاقة المتصلة بالمكان",
        "خطة الإنقاذ: يجب وجود خطة قبل الدخول وفريق إنقاذ جاهز",
      ],
      en: [
        "Entry Permit: Must be issued before entering any permit-required confined space",
        "Atmospheric Testing: Before and during entry - O₂ between 19.5%-23.5%",
        "Gas Limits: LEL below 10%, H₂S below 10ppm, CO below 35ppm",
        "Attendant System: Person outside monitors and does NOT enter in emergency",
        "Rescue System: Do not send untrained, unequipped rescuer to save a victim",
        "Forced Ventilation: Supply fresh air and exhaust gases before entry",
        "Energy Isolation: LOTO for all energy sources connected to the space",
        "Rescue Plan: Must exist before entry and rescue team must be on standby",
      ],
    },
    regulations: {
      ar: [
        { title: "OSHA 29 CFR 1910.146", detail: "يحدد متطلبات الدخول للأماكن المحصورة التي تتطلب تصريحاً في الصناعة العامة." },
        { title: "OSHA 29 CFR 1926.1200 (البناء)", detail: "متطلبات الأماكن المحصورة في قطاع البناء - أكثر صرامة من لوائح الصناعة العامة." },
        { title: "BS EN 365 - UK", detail: "معيار الإنقاذ من الأماكن المحصورة - معدات الإنقاذ ونظام الحارس والتدريب." },
        { title: "NIOSH - مبدأ الحارس", detail: "60% من وفيات الأماكن المحصورة هي مُنقِذون - لا تدخل لإنقاذ أحد دون تجهيز كامل." },
      ],
      en: [
        { title: "OSHA 29 CFR 1910.146", detail: "Defines requirements for permit-required confined space entry in general industry." },
        { title: "OSHA 29 CFR 1926.1200 (Construction)", detail: "Confined space requirements in construction - stricter than general industry regulations." },
        { title: "BS EN 365 - UK", detail: "Confined space rescue standard - rescue equipment, attendant system and training." },
        { title: "NIOSH - Attendant Principle", detail: "60% of confined space fatalities are would-be rescuers - never enter to rescue without full preparation." },
      ],
    },
    hazards: {
      ar: ["نقص الأكسجين: أقل من 19.5% خطير، أقل من 16% حياة خطر", "وجود غازات سامة: H₂S وCO والسيانيد وغيرها", "الغازات القابلة للاشتعال أو الانفجار", "الانغمار في المواد السائبة (رمل أو حبوب...)", "الخنق الميكانيكي بسبب معدات متحركة", "الحرارة الشديدة والإجهاد الحراري"],
      en: ["Oxygen deficiency: Below 19.5% hazardous, below 16% life-threatening", "Toxic gases: H₂S, CO, cyanide and others", "Flammable or explosive gases", "Engulfment in bulk materials (sand, grain...)", "Mechanical entrapment by moving equipment", "Extreme heat and heat stress"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#1a0d00" rx="12"/>
      <text x="200" y="22" fill="#795548" font-size="12" text-anchor="middle" font-weight="bold">Confined Space Entry System</text>
      <!-- Tank/vessel -->
      <ellipse cx="200" cy="100" rx="80" ry="20" fill="#3d2000" stroke="#795548" stroke-width="2"/>
      <rect x="120" y="100" width="160" height="120" fill="#3d2000" stroke="#795548" stroke-width="2"/>
      <ellipse cx="200" cy="220" rx="80" ry="20" fill="#3d2000" stroke="#795548" stroke-width="2"/>
      <!-- Entry manhole -->
      <ellipse cx="200" cy="100" rx="25" ry="8" fill="#795548"/>
      <text x="200" y="105" fill="white" font-size="7" text-anchor="middle">منفذ الدخول</text>
      <!-- Person inside -->
      <circle cx="200" cy="160" r="10" fill="#FFC107"/>
      <text x="200" y="164" font-size="10" text-anchor="middle">👷</text>
      <!-- Lifeline -->
      <line x1="200" y1="108" x2="200" y2="150" stroke="#FFC107" stroke-width="2" stroke-dasharray="3"/>
      <!-- Attendant outside -->
      <circle cx="310" cy="80" r="15" fill="#4CAF50" opacity="0.3"/>
      <text x="310" y="85" font-size="16" text-anchor="middle">👤</text>
      <text x="310" y="104" fill="#4CAF50" font-size="7" text-anchor="middle">الحارس</text>
      <text x="310" y="114" fill="#4CAF50" font-size="7" text-anchor="middle">Attendant</text>
      <!-- Gas detector -->
      <rect x="130" y="150" width="40" height="25" rx="5" fill="#1a1a2e" stroke="#00BCD4" stroke-width="1"/>
      <text x="150" y="163" fill="#00BCD4" font-size="7" text-anchor="middle">Gas</text>
      <text x="150" y="172" fill="#4CAF50" font-size="6" text-anchor="middle">O₂:20.9%</text>
      <!-- Ventilation -->
      <rect x="230" y="85" width="30" height="20" rx="3" fill="#333" stroke="#aaa" stroke-width="1"/>
      <text x="245" y="99" fill="white" font-size="7" text-anchor="middle">🌀 Fan</text>
      <!-- Warning signs -->
      <rect x="15" y="200" width="100" height="85" rx="5" fill="#F44336" opacity="0.1" stroke="#F44336" stroke-width="1"/>
      <text x="65" y="218" fill="#F44336" font-size="8" text-anchor="middle" font-weight="bold">⚠ تحذير</text>
      <text x="65" y="232" fill="#aaa" font-size="6" text-anchor="middle">اختبر الهواء أولاً</text>
      <text x="65" y="244" fill="#aaa" font-size="6" text-anchor="middle">Test Air First</text>
      <text x="65" y="256" fill="#aaa" font-size="6" text-anchor="middle">لا تدخل لإنقاذ</text>
      <text x="65" y="268" fill="#aaa" font-size="6" text-anchor="middle">غير المجهزين</text>
      <text x="65" y="280" fill="#aaa" font-size="6" text-anchor="middle">No Unequipped Rescue</text>
    </svg>`,
    source: "OSHA 29 CFR 1910.146 | 1926.1200 | BS EN 365 | NIOSH",
  },
  ppe: {
    overview: {
      ar: `معدات الوقاية الشخصية (PPE) هي الخط الأخير في هرم السيطرة على المخاطر. يجب اختيارها بناءً على تقييم المخاطر، وتزويد العمال بها مجاناً، وتدريبهم على استخدامها وصيانتها. تحكمها معايير ANSI وEN وAS/NZS.`,
      en: `Personal Protective Equipment (PPE) is the last line of defense in the hazard control hierarchy. Must be selected based on risk assessment, provided to workers free of charge, and workers trained on use and maintenance. Governed by ANSI, EN, and AS/NZS standards.`,
    },
    keyPoints: {
      ar: [
        "حماية الرأس: خوذات ANSI/ISEA Z89.1 - فئات A وB وC ومستويات 1 و2",
        "حماية العين والوجه: نظارات ANSI Z87.1 - واقيات الجانب إلزامية",
        "حماية الجهاز التنفسي: NIOSH N95 - N100 - P100 - نصف وجه وكامل الوجه",
        "حماية اليد: مقاومة للقطع (EN 388) ومقاومة للمواد الكيميائية (EN 374)",
        "حماية القدم: حذاء ANSI Z41 أو ASTM F2413 - مقاوم للثقب والصدمة",
        "حماية السمع: سدادات EAR و/أو أغطية أذن لتقليل الضوضاء فوق 85 ديسيبل",
        "حماية من السقوط: حزام ANSI Z359.1 مع خط نجاة وحلقة ربط",
        "ملابس الوقاية: مقاومة للحريق (FR) لأعمال القوس الكهربائي واللهب",
      ],
      en: [
        "Head Protection: Helmets ANSI/ISEA Z89.1 - Classes A, B, C and Types 1, 2",
        "Eye and Face Protection: Glasses ANSI Z87.1 - Side shields mandatory",
        "Respiratory Protection: NIOSH N95, N100, P100 - half-face and full-face",
        "Hand Protection: Cut-resistant (EN 388) and chemical-resistant (EN 374)",
        "Foot Protection: ANSI Z41 or ASTM F2413 - puncture and impact resistant",
        "Hearing Protection: Ear plugs and/or ear muffs for noise above 85 dB",
        "Fall Protection: ANSI Z359.1 harness with lifeline and anchor point",
        "Protective Clothing: Flame-resistant (FR) for arc flash and flame work",
      ],
    },
    regulations: {
      ar: [
        { title: "OSHA 29 CFR 1910.132", detail: "متطلبات PPE العامة: تقييم المخاطر، اختيار PPE مناسب، توفيره مجاناً، تدريب العمال." },
        { title: "ANSI/ISEA Z89.1:2014", detail: "معيار خوذات الحماية من الصناعة - يحدد اختبارات الصدمة والاختراق والجهد الكهربائي." },
        { title: "EN 166-172 - معايير أوروبية", detail: "سلسلة معايير حماية العين الأوروبية - تغطي النظارات والواقيات والدروع الوجهية." },
        { title: "NIOSH 42 CFR 84", detail: "معيار أجهزة التنفس في الهواء بالضغط والمفلترة - يحدد فئات الترشيح N وR وP." },
      ],
      en: [
        { title: "OSHA 29 CFR 1910.132", detail: "General PPE requirements: hazard assessment, selecting appropriate PPE, providing it free of charge, worker training." },
        { title: "ANSI/ISEA Z89.1:2014", detail: "Industrial head protection standard - defines tests for impact, penetration, and electrical voltage." },
        { title: "EN 166-172 - European Standards", detail: "European eye protection standards series - covers glasses, goggles, and face shields." },
        { title: "NIOSH 42 CFR 84", detail: "Pressure-demand and air-purifying respirator standard - defines N, R, and P filter classes." },
      ],
    },
    hazards: {
      ar: ["PPE غير مناسب لنوع المخاطرة", "PPE تالف أو منتهي الصلاحية", "عدم ارتداء PPE أثناء العمل", "PPE غير مريح يُشجع على عدم الارتداء", "تلوث PPE بمواد كيميائية خطرة", "فشل في اختبار جهاز التنفس (Fit Test)"],
      en: ["PPE not suitable for the type of hazard", "Damaged or expired PPE", "Not wearing PPE during work", "Uncomfortable PPE discourages wearing", "PPE contaminated with hazardous chemicals", "Respirator fit test failure"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#0d0d2e" rx="12"/>
      <text x="200" y="22" fill="#3F51B5" font-size="12" text-anchor="middle" font-weight="bold">PPE Full Body Protection</text>
      <!-- Simplified human figure -->
      <!-- Head/helmet -->
      <ellipse cx="200" cy="55" rx="22" ry="18" fill="#FF9800"/>
      <rect x="178" y="37" width="44" height="10" rx="5" fill="#E65100"/>
      <text x="200" y="60" fill="white" font-size="8" text-anchor="middle">Helmet</text>
      <!-- Eyes -->
      <rect x="185" y="65" width="30" height="8" rx="4" fill="#00BCD4" opacity="0.8"/>
      <text x="200" y="72" fill="white" font-size="5" text-anchor="middle">Goggles</text>
      <!-- Respiratory -->
      <rect x="188" y="74" width="24" height="12" rx="5" fill="#9C27B0" opacity="0.8"/>
      <text x="200" y="83" fill="white" font-size="5" text-anchor="middle">Respirator</text>
      <!-- Body/vest -->
      <rect x="165" y="90" width="70" height="80" rx="5" fill="#FF9800" opacity="0.6"/>
      <text x="200" y="135" fill="white" font-size="8" text-anchor="middle">Hi-Vis</text>
      <text x="200" y="146" fill="white" font-size="8" text-anchor="middle">Vest</text>
      <!-- Harness lines -->
      <line x1="185" y1="95" x2="165" y2="140" stroke="#FFC107" stroke-width="2"/>
      <line x1="215" y1="95" x2="235" y2="140" stroke="#FFC107" stroke-width="2"/>
      <line x1="165" y1="140" x2="235" y2="140" stroke="#FFC107" stroke-width="2"/>
      <text x="200" y="160" fill="#FFC107" font-size="6" text-anchor="middle">Safety Harness</text>
      <!-- Arms/gloves -->
      <rect x="130" y="95" width="35" height="60" rx="5" fill="#4CAF50" opacity="0.6"/>
      <rect x="235" y="95" width="35" height="60" rx="5" fill="#4CAF50" opacity="0.6"/>
      <rect x="122" y="148" width="25" height="20" rx="8" fill="#2E7D32"/>
      <rect x="253" y="148" width="25" height="20" rx="8" fill="#2E7D32"/>
      <text x="134" y="162" fill="white" font-size="5" text-anchor="middle">Glove</text>
      <text x="265" y="162" fill="white" font-size="5" text-anchor="middle">Glove</text>
      <!-- Legs/trousers -->
      <rect x="173" y="170" width="25" height="65" rx="3" fill="#3F51B5" opacity="0.6"/>
      <rect x="202" y="170" width="25" height="65" rx="3" fill="#3F51B5" opacity="0.6"/>
      <!-- Boots -->
      <rect x="168" y="228" width="35" height="20" rx="5" fill="#333"/>
      <rect x="197" y="228" width="35" height="20" rx="5" fill="#333"/>
      <text x="185" y="243" fill="white" font-size="5" text-anchor="middle">Safety Boot</text>
      <text x="215" y="243" fill="white" font-size="5" text-anchor="middle">Safety Boot</text>
      <!-- Ear protection -->
      <ellipse cx="175" cy="75" rx="8" ry="12" fill="#E91E63" opacity="0.8"/>
      <ellipse cx="225" cy="75" rx="8" ry="12" fill="#E91E63" opacity="0.8"/>
      <text x="155" y="78" fill="#E91E63" font-size="5" text-anchor="end">Ear Muff</text>
      <!-- Labels on right -->
      <text x="320" y="55" fill="#FF9800" font-size="7">Hard Hat</text>
      <text x="320" y="68" fill="#00BCD4" font-size="7">Eye/Face</text>
      <text x="320" y="81" fill="#9C27B0" font-size="7">Respirator</text>
      <text x="320" y="94" fill="#E91E63" font-size="7">Hearing</text>
      <text x="320" y="135" fill="#FFC107" font-size="7">Harness</text>
      <text x="320" y="160" fill="#2E7D32" font-size="7">Gloves</text>
      <text x="320" y="220" fill="#333" font-size="7" fill="#aaa">Safety Boots</text>
    </svg>`,
    source: "OSHA 29 CFR 1910.132-139 | ANSI Z89.1 | EN 166 | NIOSH 42 CFR 84",
  },
  ergonomics: {
    overview: {
      ar: `الهندسة البشرية (Ergonomics) هي علم تصميم بيئة العمل لتتلاءم مع قدرات وحدود جسم الإنسان. الهدف تقليل إجهاد العمل المتكرر وإصابات الرفع اليدوي وأمراض العمل المزمنة. تكلف إصابات الهندسة البشرية أكثر من 20 مليار دولار سنوياً في USA.`,
      en: `Ergonomics is the science of designing work environments to suit human body capabilities and limitations. Goal is to reduce repetitive strain, manual handling injuries, and chronic occupational diseases. Ergonomic injuries cost over $20 billion annually in the USA.`,
    },
    keyPoints: {
      ar: [
        "RULA: تقييم سريع للأعضاء العليا - درجة 1-2 مقبول، 3-4 يحتاج تحقيق، 5-6 تغيير قريب، 7 تغيير فوري",
        "REBA: تقييم سريع للجسم كله - مشابه لـ RULA لكن يشمل أوضاع الجسم الكامل",
        "مبادئ الرفع الآمن: إبقاء الحمل قريباً، ظهر مستقيم، ركبتان مثنيتان، لا التواء",
        "وزن الرفع الآمن: وفق NIOSH - الوزن المرجعي 23 كجم بشروط مثالية",
        "متلازمة النفق الرسغي: من أكثر إصابات العمل المتكرر شيوعاً - تؤثر على الأعصاب",
        "تصميم محطة العمل: ارتفاع مناسب، شاشات على مستوى العين، لوحة مفاتيح مريحة",
        "استراحات العمل المتكرر: قاعدة 20-20-20 للعمل على الحاسوب",
        "الكرسي المريح: ارتفاع قابل للضبط، دعم للظهر، مسند ذراعين",
      ],
      en: [
        "RULA: Rapid Upper Limb Assessment - Score 1-2 acceptable, 3-4 investigate, 5-6 change soon, 7 change immediately",
        "REBA: Rapid Entire Body Assessment - similar to RULA but covers full body postures",
        "Safe Lifting Principles: Keep load close, straight back, bent knees, no twisting",
        "Safe Lifting Weight: Per NIOSH - reference weight 23 kg under ideal conditions",
        "Carpal Tunnel Syndrome: Most common repetitive strain injury - affects nerves",
        "Workstation Design: Appropriate height, screens at eye level, ergonomic keyboard",
        "Repetitive Work Breaks: 20-20-20 rule for computer work",
        "Ergonomic Chair: Adjustable height, back support, armrests",
      ],
    },
    regulations: {
      ar: [
        { title: "OSHA Ergonomics Guidelines", detail: "إرشادات OSHA لبرامج الهندسة البشرية - تشمل تقييم المخاطر وضوابط الهندسة والتدريب." },
        { title: "Manual Handling Operations 1992 - UK", detail: "لوائح العمليات اليدوية البريطانية - تلزم بتقييم كل عمليات الرفع اليدوي." },
        { title: "ISO 11228 - الرفع اليدوي", detail: "المعيار الدولي للرفع والحمل اليدوي - يحدد حدود الوزن والمسافة والتكرار." },
        { title: "EN 1005 - الهندسة البشرية", detail: "سلسلة معايير الهندسة البشرية الأوروبية للآلات - تغطي قدرات الجسم البشري." },
      ],
      en: [
        { title: "OSHA Ergonomics Guidelines", detail: "OSHA guidelines for ergonomics programs - include risk assessment, engineering controls, and training." },
        { title: "Manual Handling Operations 1992 - UK", detail: "UK manual handling regulations - requires assessment of all manual lifting operations." },
        { title: "ISO 11228 - Manual Lifting", detail: "International standard for manual lifting and carrying - defines weight, distance, and frequency limits." },
        { title: "EN 1005 - Ergonomics", detail: "European ergonomics standards series for machinery - covers human body capabilities." },
      ],
    },
    hazards: {
      ar: ["إصابات الرفع اليدوي: آلام الظهر وإصابات العمود الفقري", "إجهاد العمل المتكرر (RSI): تندن وتهيج عصبي", "متلازمة النفق الرسغي: تخدير وألم في اليد", "آلام الرقبة والكتفين من وضع الجلوس الخاطئ", "إجهاد العينين من الشاشات والإضاءة السيئة", "الإجهاد الحراري وضغوط الوضع الثابت"],
      en: ["Manual handling injuries: Back pain and spinal injuries", "Repetitive Strain Injury (RSI): Tendinitis and nerve irritation", "Carpal Tunnel Syndrome: Numbness and hand pain", "Neck and shoulder pain from poor sitting posture", "Eye strain from screens and poor lighting", "Heat stress and static posture pressures"],
    },
    svgDiagram: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="#001a15" rx="12"/>
      <text x="200" y="22" fill="#009688" font-size="12" text-anchor="middle" font-weight="bold">Safe Lifting Technique - الرفع الآمن</text>
      <!-- Wrong way -->
      <rect x="20" y="35" width="150" height="230" rx="8" fill="#F44336" opacity="0.05" stroke="#F44336" stroke-width="1"/>
      <text x="95" y="55" fill="#F44336" font-size="10" text-anchor="middle">❌ خاطئ / Wrong</text>
      <!-- Wrong figure - bent back -->
      <circle cx="95" cy="90" r="12" fill="#888"/>
      <!-- Bent back line -->
      <path d="M95,102 Q80,130 75,160" fill="none" stroke="#888" stroke-width="6" stroke-linecap="round"/>
      <line x1="75" y1="160" x2="65" y2="215" stroke="#888" stroke-width="5"/>
      <line x1="75" y1="160" x2="100" y2="215" stroke="#888" stroke-width="5"/>
      <line x1="65" y1="215" x2="60" y2="250" stroke="#888" stroke-width="4"/>
      <line x1="100" y1="215" x2="105" y2="250" stroke="#888" stroke-width="4"/>
      <!-- Arms hanging -->
      <line x1="85" y1="120" x2="55" y2="155" stroke="#888" stroke-width="4"/>
      <line x1="80" y1="140" x2="55" y2="155" stroke="#888" stroke-width="4"/>
      <!-- Box far from body -->
      <rect x="40" y="155" width="30" height="25" rx="3" fill="#FF9800" opacity="0.6"/>
      <!-- Red X on spine -->
      <text x="95" y="130" fill="#F44336" font-size="16" text-anchor="middle">⚠</text>
      <text x="95" y="165" fill="#F44336" font-size="7" text-anchor="middle">ظهر منحني</text>
      <text x="95" y="178" fill="#F44336" font-size="7" text-anchor="middle">الحمل بعيد</text>
      <!-- Correct way -->
      <rect x="230" y="35" width="150" height="230" rx="8" fill="#4CAF50" opacity="0.05" stroke="#4CAF50" stroke-width="1"/>
      <text x="305" y="55" fill="#4CAF50" font-size="10" text-anchor="middle">✓ صحيح / Correct</text>
      <!-- Correct figure - straight back, bent knees -->
      <circle cx="305" cy="80" r="12" fill="#888"/>
      <!-- Straight back -->
      <line x1="305" y1="92" x2="305" y2="155" stroke="#888" stroke-width="6" stroke-linecap="round"/>
      <!-- Bent knees -->
      <line x1="305" y1="155" x2="285" y2="200" stroke="#888" stroke-width="5"/>
      <line x1="305" y1="155" x2="325" y2="200" stroke="#888" stroke-width="5"/>
      <line x1="285" y1="200" x2="275" y2="240" stroke="#888" stroke-width="4"/>
      <line x1="325" y1="200" x2="335" y2="240" stroke="#888" stroke-width="4"/>
      <!-- Arms with box close to body -->
      <line x1="300" y1="120" x2="280" y2="155" stroke="#888" stroke-width="4"/>
      <line x1="310" y1="120" x2="330" y2="155" stroke="#888" stroke-width="4"/>
      <!-- Box close to body -->
      <rect x="275" y="155" width="60" height="30" rx="3" fill="#FF9800" opacity="0.8"/>
      <text x="305" y="175" fill="white" font-size="7" text-anchor="middle">📦 Load</text>
      <!-- Green checkmarks -->
      <text x="305" y="200" fill="#4CAF50" font-size="7" text-anchor="middle">ظهر مستقيم ✓</text>
      <text x="305" y="213" fill="#4CAF50" font-size="7" text-anchor="middle">ركبتان مثنيتان ✓</text>
      <text x="305" y="226" fill="#4CAF50" font-size="7" text-anchor="middle">الحمل قريب ✓</text>
      <!-- NIOSH note at bottom -->
      <text x="200" y="275" fill="#009688" font-size="8" text-anchor="middle">NIOSH: الوزن المرجعي الآمن = 23 كجم | Reference Weight = 23 kg</text>
    </svg>`,
    source: "OSHA Ergonomics | ISO 11228 | Manual Handling Regulations 1992 UK",
  },
};

// Flatten all searchable content
const buildSearchIndex = () => {
  const index = [];
  Object.entries(CHAPTER_CONTENT).forEach(([chapterId, content]) => {
    const chapter = CHAPTERS.find((c) => c.id === chapterId);
    if (!chapter) return;

    // Add overview
    index.push({
      chapterId,
      titleAr: chapter.titleAr,
      titleEn: chapter.titleEn,
      type: "overview",
      contentAr: content.overview.ar,
      contentEn: content.overview.en,
    });

    // Add keyPoints
    content.keyPoints.ar.forEach((point, i) => {
      index.push({
        chapterId,
        titleAr: chapter.titleAr,
        titleEn: chapter.titleEn,
        type: "keypoint",
        contentAr: point,
        contentEn: content.keyPoints.en[i] || "",
      });
    });

    // Add regulations
    content.regulations.ar.forEach((reg, i) => {
      index.push({
        chapterId,
        titleAr: chapter.titleAr,
        titleEn: chapter.titleEn,
        type: "regulation",
        contentAr: `${reg.title}: ${reg.detail}`,
        contentEn: content.regulations.en[i]
          ? `${content.regulations.en[i].title}: ${content.regulations.en[i].detail}`
          : "",
      });
    });

    // Add hazards
    content.hazards.ar.forEach((h, i) => {
      index.push({
        chapterId,
        titleAr: chapter.titleAr,
        titleEn: chapter.titleEn,
        type: "hazard",
        contentAr: h,
        contentEn: content.hazards.en[i] || "",
      });
    });
  });
  return index;
};

const SEARCH_INDEX = buildSearchIndex();

// ===== COMPONENTS =====

const DesignerBadge = ({ lang }) => (
  <div
    style={{
      position: "fixed",
      bottom: 12,
      left: "50%",
      transform: "translateX(-50%)",
      background: "linear-gradient(135deg, #1a1a2e, #16213e)",
      border: "1px solid #0f3460",
      borderRadius: 20,
      padding: "5px 16px",
      fontSize: 10,
      color: "#888",
      zIndex: 1000,
      whiteSpace: "nowrap",
      backdropFilter: "blur(10px)",
    }}
  >
    <span style={{ color: "#00BCD4" }}>
      {lang === "ar" ? "تصميم وإبداع" : "Designed & Innovated by"}
    </span>{" "}
    <span style={{ color: "#FFC107", fontWeight: "bold" }}>
      Ahmed Hossam Eldin Hassan
    </span>{" "}
    <span style={{ color: "#666" }}>©2024</span>
  </div>
);

// ===== MAIN APP =====
export default function HSEApp() {
  const [lang, setLang] = useState("ar");
  const [view, setView] = useState("home"); // home | chapter | search
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [selectedTab, setSelectedTab] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const searchInputRef = useRef(null);
  const t = TRANSLATIONS[lang];
  const isRtl = lang === "ar";

  const doSearch = async (q) => {
    if (!q.trim()) return;
    setView("search");
    setIsSearching(true);
    setAiAnswer("");

    // Local search
    const query = q.toLowerCase();
    const results = SEARCH_INDEX.filter((item) => {
      const arMatch = item.contentAr.toLowerCase().includes(query);
      const enMatch = item.contentEn.toLowerCase().includes(query);
      const titleMatch =
        item.titleAr.toLowerCase().includes(query) ||
        item.titleEn.toLowerCase().includes(query);
      return arMatch || enMatch || titleMatch;
    }).slice(0, 12);

    setSearchResults(results);
    setIsSearching(false);

    // AI-powered answer
    setAiLoading(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [
            {
              role: "user",
              content: `أنت خبير في السلامة والصحة المهنية وتأمين بيئة العمل. أجب على السؤال التالي بمعلومات دقيقة من المراجع العالمية المعتمدة (OSHA, IOSH, ISO, NFPA, ASME, BS, EN). 
              
السؤال: ${q}

اذكر المصادر والمعايير المحددة. الإجابة باللغة التي كتب بها السؤال. اجعل الإجابة موجزة ومركزة (3-6 نقاط).`,
            },
          ],
        }),
      });
      const data = await response.json();
      const text = data.content?.map((c) => c.text || "").join("") || "";
      setAiAnswer(text);
    } catch (e) {
      setAiAnswer("");
    }
    setAiLoading(false);
  };

  const openChapter = (chapter) => {
    setSelectedChapter(chapter);
    setSelectedTab("overview");
    setView("chapter");
  };

  const styles = {
    app: {
      fontFamily: isRtl
        ? "'Segoe UI', Tahoma, Arial, sans-serif"
        : "'Segoe UI', system-ui, sans-serif",
      direction: isRtl ? "rtl" : "ltr",
      background: "#0a0a0f",
      minHeight: "100vh",
      color: "#e0e0e0",
      paddingBottom: 50,
    },
    header: {
      background: "linear-gradient(135deg, #0d1b2a 0%, #1a0533 50%, #0d2000 100%)",
      borderBottom: "1px solid #1a2a4a",
      padding: "12px 16px",
      position: "sticky",
      top: 0,
      zIndex: 100,
      boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
    },
    headerTop: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: 10,
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: 10,
    },
    logoIcon: {
      width: 36,
      height: 36,
      background: "linear-gradient(135deg, #E63946, #FFC107)",
      borderRadius: 8,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 18,
    },
    logoText: {
      fontSize: 13,
      fontWeight: "bold",
      color: "#fff",
      lineHeight: 1.2,
    },
    logoSub: {
      fontSize: 9,
      color: "#888",
    },
    langBtn: {
      background: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.2)",
      borderRadius: 20,
      padding: "5px 12px",
      color: "#fff",
      cursor: "pointer",
      fontSize: 11,
    },
    searchBar: {
      display: "flex",
      gap: 8,
    },
    searchInput: {
      flex: 1,
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.15)",
      borderRadius: 25,
      padding: "9px 16px",
      color: "#fff",
      fontSize: 13,
      outline: "none",
    },
    searchBtn: {
      background: "linear-gradient(135deg, #E63946, #c1121f)",
      border: "none",
      borderRadius: 25,
      padding: "9px 18px",
      color: "#fff",
      cursor: "pointer",
      fontSize: 12,
      fontWeight: "bold",
      whiteSpace: "nowrap",
    },
    content: {
      maxWidth: 900,
      margin: "0 auto",
      padding: "16px 12px",
    },
    nav: {
      display: "flex",
      gap: 8,
      marginBottom: 16,
      flexWrap: "wrap",
    },
    navBtn: {
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: 20,
      padding: "6px 14px",
      color: "#aaa",
      cursor: "pointer",
      fontSize: 11,
    },
    navBtnActive: {
      background: "linear-gradient(135deg, #E63946, #c1121f)",
      border: "none",
      color: "#fff",
    },
    heroSection: {
      textAlign: "center",
      padding: "20px 0 28px",
    },
    heroTitle: {
      fontSize: 22,
      fontWeight: "800",
      background: "linear-gradient(135deg, #E63946, #FFC107, #4CAF50)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: 8,
      lineHeight: 1.3,
    },
    heroSub: {
      fontSize: 12,
      color: "#888",
      marginBottom: 4,
    },
    statsRow: {
      display: "flex",
      justifyContent: "center",
      gap: 20,
      marginTop: 16,
      flexWrap: "wrap",
    },
    statCard: {
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 12,
      padding: "10px 18px",
      textAlign: "center",
    },
    statNum: {
      fontSize: 20,
      fontWeight: "bold",
      color: "#FFC107",
    },
    statLabel: {
      fontSize: 9,
      color: "#888",
    },
    chapterGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
      gap: 12,
    },
    chapterCard: {
      borderRadius: 14,
      padding: "16px 12px",
      cursor: "pointer",
      transition: "transform 0.2s, box-shadow 0.2s",
      textAlign: "center",
      border: "1px solid rgba(255,255,255,0.05)",
    },
    chapterIcon: {
      fontSize: 30,
      marginBottom: 8,
      display: "block",
    },
    chapterTitle: {
      fontSize: 12,
      fontWeight: "bold",
      marginBottom: 4,
      color: "#fff",
    },
    chapterDesc: {
      fontSize: 9,
      opacity: 0.7,
      lineHeight: 1.4,
    },
    sectionTitle: {
      fontSize: 14,
      fontWeight: "bold",
      color: "#FFC107",
      marginBottom: 14,
      paddingBottom: 6,
      borderBottom: "1px solid rgba(255,193,7,0.2)",
    },
    tabBar: {
      display: "flex",
      gap: 6,
      marginBottom: 16,
      flexWrap: "wrap",
    },
    tab: {
      padding: "6px 14px",
      borderRadius: 20,
      border: "1px solid rgba(255,255,255,0.1)",
      background: "rgba(255,255,255,0.04)",
      color: "#aaa",
      cursor: "pointer",
      fontSize: 11,
    },
    tabActive: {
      border: "none",
      color: "#fff",
      fontWeight: "bold",
    },
    card: {
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 12,
      padding: 16,
      marginBottom: 12,
    },
    pointItem: {
      display: "flex",
      gap: 8,
      marginBottom: 8,
      alignItems: "flex-start",
    },
    dot: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "#FFC107",
      marginTop: 6,
      flexShrink: 0,
    },
    regCard: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 10,
      padding: 12,
      marginBottom: 10,
    },
    regTitle: {
      fontSize: 12,
      fontWeight: "bold",
      color: "#00BCD4",
      marginBottom: 4,
    },
    regDetail: {
      fontSize: 11,
      color: "#aaa",
      lineHeight: 1.5,
    },
    sourceBar: {
      background: "rgba(0,188,212,0.08)",
      border: "1px solid rgba(0,188,212,0.2)",
      borderRadius: 8,
      padding: "8px 12px",
      fontSize: 10,
      color: "#00BCD4",
      marginTop: 12,
    },
    searchResultCard: {
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: 10,
      padding: 14,
      marginBottom: 10,
      cursor: "pointer",
    },
    resultType: {
      fontSize: 9,
      padding: "2px 8px",
      borderRadius: 10,
      background: "rgba(255,193,7,0.15)",
      color: "#FFC107",
      display: "inline-block",
      marginBottom: 6,
    },
    aiBox: {
      background: "linear-gradient(135deg, rgba(63,81,181,0.15), rgba(156,39,176,0.1))",
      border: "1px solid rgba(63,81,181,0.3)",
      borderRadius: 12,
      padding: 16,
      marginBottom: 16,
    },
    aiTitle: {
      fontSize: 11,
      color: "#9C27B0",
      fontWeight: "bold",
      marginBottom: 8,
    },
    aiText: {
      fontSize: 12,
      color: "#ccc",
      lineHeight: 1.7,
      whiteSpace: "pre-wrap",
    },
    backBtn: {
      background: "rgba(255,255,255,0.07)",
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 20,
      padding: "7px 16px",
      color: "#ccc",
      cursor: "pointer",
      fontSize: 11,
      marginBottom: 16,
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
    },
  };

  const chapterContent = selectedChapter
    ? CHAPTER_CONTENT[selectedChapter.id]
    : null;

  const typeLabels = {
    ar: {
      overview: "نظرة عامة",
      keypoint: "نقطة رئيسية",
      regulation: "لائحة",
      hazard: "مخاطرة",
    },
    en: {
      overview: "Overview",
      keypoint: "Key Point",
      regulation: "Regulation",
      hazard: "Hazard",
    },
  };

  return (
    <div style={styles.app}>
      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <div style={styles.logo}>
            <div style={styles.logoIcon}>🛡️</div>
            <div>
              <div style={styles.logoText}>{t.appTitle}</div>
              <div style={styles.logoSub}>{t.appSubtitle}</div>
            </div>
          </div>
          <button style={styles.langBtn} onClick={() => setLang(lang === "ar" ? "en" : "ar")}>
            {t.lang}
          </button>
        </div>
        <div style={styles.searchBar}>
          <input
            ref={searchInputRef}
            style={styles.searchInput}
            placeholder={t.search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && doSearch(searchQuery)}
          />
          <button style={styles.searchBtn} onClick={() => doSearch(searchQuery)}>
            {t.searchBtn}
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        {/* NAV */}
        <div style={styles.nav}>
          <button
            style={{ ...styles.navBtn, ...(view === "home" ? styles.navBtnActive : {}) }}
            onClick={() => { setView("home"); setSelectedChapter(null); }}
          >
            🏠 {t.home}
          </button>
          <button
            style={{ ...styles.navBtn, ...(view === "chapter" ? styles.navBtnActive : {}) }}
            onClick={() => { setView("home"); setSelectedChapter(null); }}
          >
            📚 {t.chapters}
          </button>
          {view === "search" && (
            <button style={{ ...styles.navBtn, ...styles.navBtnActive }}>
              🔍 {t.searchResults}
            </button>
          )}
        </div>

        {/* HOME VIEW */}
        {view === "home" && (
          <>
            <div style={styles.heroSection}>
              <div style={styles.heroTitle}>
                {lang === "ar"
                  ? "مرجع السلامة والصحة المهنية الشامل"
                  : "Comprehensive HSE Safety Reference"}
              </div>
              <div style={styles.heroSub}>
                {lang === "ar"
                  ? "استناداً إلى أحدث معايير OSHA | IOSH | ISO | NFPA | ASME | BS"
                  : "Based on latest OSHA | IOSH | ISO | NFPA | ASME | BS Standards"}
              </div>
              <div style={{ fontSize: 10, color: "#00BCD4", marginTop: 4 }}>
                {lang === "ar" ? "تصميم وإبداع: " : "Designed by: "}
                <strong>Ahmed Hossam Eldin Hassan</strong>
              </div>
              <div style={styles.statsRow}>
                {[
                  { num: "12", label: lang === "ar" ? "باب رئيسي" : "Main Chapters" },
                  { num: "50+", label: lang === "ar" ? "معيار دولي" : "Int'l Standards" },
                  { num: "200+", label: lang === "ar" ? "نقطة معلوماتية" : "Info Points" },
                  { num: "2", label: lang === "ar" ? "لغة" : "Languages" },
                ].map((s, i) => (
                  <div key={i} style={styles.statCard}>
                    <div style={styles.statNum}>{s.num}</div>
                    <div style={styles.statLabel}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={styles.sectionTitle}>
              {lang === "ar" ? "📖 أبواب المرجع" : "📖 Reference Chapters"}
            </div>
            <div style={styles.chapterGrid}>
              {CHAPTERS.map((ch) => (
                <div
                  key={ch.id}
                  style={{
                    ...styles.chapterCard,
                    background: ch.gradient,
                  }}
                  onClick={() => openChapter(ch)}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = `0 8px 25px ${ch.color}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "";
                    e.currentTarget.style.boxShadow = "";
                  }}
                >
                  <span style={styles.chapterIcon}>{ch.icon}</span>
                  <div style={styles.chapterTitle}>
                    {lang === "ar" ? ch.titleAr : ch.titleEn}
                  </div>
                  <div style={styles.chapterDesc}>
                    {lang === "ar" ? ch.descAr : ch.descEn}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* CHAPTER VIEW */}
        {view === "chapter" && selectedChapter && chapterContent && (
          <>
            <button style={styles.backBtn} onClick={() => setView("home")}>
              {isRtl ? "→" : "←"} {t.back}
            </button>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <span style={{ fontSize: 36 }}>{selectedChapter.icon}</span>
                <div>
                  <div style={{ fontSize: 20, fontWeight: "bold", color: "#fff" }}>
                    {lang === "ar" ? selectedChapter.titleAr : selectedChapter.titleEn}
                  </div>
                  <div style={{ fontSize: 11, color: "#888" }}>
                    {lang === "ar" ? selectedChapter.descAr : selectedChapter.descEn}
                  </div>
                </div>
              </div>
            </div>

            {/* Tab bar */}
            <div style={styles.tabBar}>
              {[
                { key: "overview", label: lang === "ar" ? "نظرة عامة" : "Overview" },
                { key: "keypoints", label: lang === "ar" ? "النقاط الرئيسية" : "Key Points" },
                { key: "regulations", label: lang === "ar" ? "اللوائح" : "Regulations" },
                { key: "hazards", label: lang === "ar" ? "المخاطر" : "Hazards" },
                { key: "diagram", label: lang === "ar" ? "رسم توضيحي" : "Diagram" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  style={{
                    ...styles.tab,
                    ...(selectedTab === tab.key
                      ? { ...styles.tabActive, background: selectedChapter.gradient }
                      : {}),
                  }}
                  onClick={() => setSelectedTab(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Overview */}
            {selectedTab === "overview" && (
              <div style={styles.card}>
                <p style={{ fontSize: 13, lineHeight: 1.8, color: "#ccc", margin: 0 }}>
                  {lang === "ar"
                    ? chapterContent.overview.ar
                    : chapterContent.overview.en}
                </p>
                <div style={styles.sourceBar}>
                  📚 {t.source}: {chapterContent.source}
                </div>
              </div>
            )}

            {/* Key Points */}
            {selectedTab === "keypoints" && (
              <div style={styles.card}>
                {(lang === "ar"
                  ? chapterContent.keyPoints.ar
                  : chapterContent.keyPoints.en
                ).map((point, i) => (
                  <div key={i} style={styles.pointItem}>
                    <div
                      style={{
                        ...styles.dot,
                        background: selectedChapter.color,
                      }}
                    />
                    <span style={{ fontSize: 12, color: "#ccc", lineHeight: 1.6 }}>
                      {point}
                    </span>
                  </div>
                ))}
                <div style={styles.sourceBar}>
                  📚 {t.source}: {chapterContent.source}
                </div>
              </div>
            )}

            {/* Regulations */}
            {selectedTab === "regulations" && (
              <div>
                {(lang === "ar"
                  ? chapterContent.regulations.ar
                  : chapterContent.regulations.en
                ).map((reg, i) => (
                  <div key={i} style={styles.regCard}>
                    <div style={styles.regTitle}>{reg.title}</div>
                    <div style={styles.regDetail}>{reg.detail}</div>
                  </div>
                ))}
                <div style={{ ...styles.sourceBar, marginTop: 0 }}>
                  📚 {t.source}: {chapterContent.source}
                </div>
              </div>
            )}

            {/* Hazards */}
            {selectedTab === "hazards" && (
              <div style={styles.card}>
                {(lang === "ar"
                  ? chapterContent.hazards.ar
                  : chapterContent.hazards.en
                ).map((hazard, i) => (
                  <div key={i} style={styles.pointItem}>
                    <div
                      style={{
                        ...styles.dot,
                        background: "#E63946",
                        marginTop: 7,
                      }}
                    />
                    <span style={{ fontSize: 12, color: "#ccc", lineHeight: 1.6 }}>
                      ⚠ {hazard}
                    </span>
                  </div>
                ))}
                <div style={styles.sourceBar}>
                  📚 {t.source}: {chapterContent.source}
                </div>
              </div>
            )}

            {/* Diagram */}
            {selectedTab === "diagram" && (
              <div>
                <div style={styles.card}>
                  <div
                    dangerouslySetInnerHTML={{ __html: chapterContent.svgDiagram }}
                    style={{ width: "100%", maxWidth: 500, margin: "0 auto", display: "block" }}
                  />
                </div>
                <div style={styles.sourceBar}>
                  📚 {t.source}: {chapterContent.source}
                </div>
              </div>
            )}
          </>
        )}

        {/* SEARCH VIEW */}
        {view === "search" && (
          <>
            <div style={{ marginBottom: 16 }}>
              <button style={styles.backBtn} onClick={() => setView("home")}>
                {isRtl ? "→" : "←"} {t.back}
              </button>
              <div style={{ fontSize: 13, color: "#888" }}>
                {lang === "ar"
                  ? `نتائج البحث عن: "${searchQuery}"`
                  : `Search results for: "${searchQuery}"`}
              </div>
            </div>

            {/* AI Answer */}
            {(aiLoading || aiAnswer) && (
              <div style={styles.aiBox}>
                <div style={styles.aiTitle}>
                  🤖 {lang === "ar" ? "إجابة ذكاء اصطناعي متخصصة" : "AI Expert Answer"}
                </div>
                {aiLoading ? (
                  <div style={{ color: "#888", fontSize: 12 }}>
                    {t.loading}
                  </div>
                ) : (
                  <div style={styles.aiText}>{aiAnswer}</div>
                )}
              </div>
            )}

            {/* Local Results */}
            {isSearching ? (
              <div style={{ color: "#888", textAlign: "center", padding: 20 }}>
                {t.loading}
              </div>
            ) : searchResults.length === 0 ? (
              <div style={{ color: "#888", textAlign: "center", padding: 20 }}>
                {t.noResults}
              </div>
            ) : (
              <>
                <div style={styles.sectionTitle}>
                  {lang === "ar" ? "📋 نتائج من المراجع" : "📋 Results from References"} (
                  {searchResults.length})
                </div>
                {searchResults.map((result, i) => {
                  const chapter = CHAPTERS.find((c) => c.id === result.chapterId);
                  return (
                    <div
                      key={i}
                      style={styles.searchResultCard}
                      onClick={() => {
                        openChapter(chapter);
                        const tabMap = {
                          overview: "overview",
                          keypoint: "keypoints",
                          regulation: "regulations",
                          hazard: "hazards",
                        };
                        setSelectedTab(tabMap[result.type] || "overview");
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          marginBottom: 6,
                        }}
                      >
                        <span style={{ fontSize: 16 }}>{chapter?.icon}</span>
                        <span style={{ fontSize: 11, color: "#fff", fontWeight: "bold" }}>
                          {lang === "ar" ? result.titleAr : result.titleEn}
                        </span>
                        <span style={styles.resultType}>
                          {typeLabels[lang][result.type]}
                        </span>
                      </div>
                      <div style={{ fontSize: 11, color: "#bbb", lineHeight: 1.6 }}>
                        {lang === "ar" ? result.contentAr : result.contentEn}
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </>
        )}
      </div>

      <DesignerBadge lang={lang} />
    </div>
  );
}
