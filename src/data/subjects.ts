export interface Question {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface Subject {
  id: string;
  name: string;
  nameAr?: string;
  description: string;
  descriptionAr?: string;
  icon: string;
  gradient: string;
  questions: Question[];
  locked?: boolean;
  tag?: 'done' | 'coming-soon';
  subtype?: 'practical' | 'theory';
}

export const subjects: Subject[] = [
  // ══════════════════════════════════
  // 1. OPEN — مفتوح
  // ══════════════════════════════════
  {
    id: "arabic",
    name: "Arabic Language",
    nameAr: "اللغة العربية",
    description: "Grammar, literature, and language arts",
    descriptionAr: "النحو والأدب والفنون اللغوية",
    icon: "📖",
    gradient: "linear-gradient(135deg, #2d1b69 0%, #11998e 100%)",
    locked: false,
    questions: [
      { id: 1, question: "ما هو جمع كلمة 'كتاب'؟", options: ["كتابات", "كُتُب", "كاتب", "مكتبة"], correctIndex: 1 },
      { id: 2, question: "ما هو المصدر من الفعل 'كَتَبَ'؟", options: ["كاتب", "مكتوب", "كِتابة", "كُتَّاب"], correctIndex: 2 },
    ]
  },

  // ══════════════════════════════════
  // 2. COMING SOON — قريباً
  // ══════════════════════════════════
  {
    id: "statistics",
    name: "Statistics & Probability",
    nameAr: "الإحصاء والاحتمالية",
    description: "Data analysis and probability",
    descriptionAr: "تحليل البيانات والاحتمالات",
    icon: "📊",
    gradient: "linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)",
    locked: true,
    tag: "coming-soon",
    questions: []
  },
  {
    id: "cybersecurity-theory",
    name: "Cybersecurity",
    nameAr: "أساسيات الأمن السيبراني",
    description: "Theory and concepts",
    descriptionAr: "المفاهيم والنظريات",
    icon: "🔐",
    gradient: "linear-gradient(135deg, #0d0d0d 0%, #1a0a2e 60%, #2d0a4e 100%)",
    locked: true,
    tag: "coming-soon",
    subtype: "theory",
    questions: []
  },
  {
    id: "electronics-theory",
    name: "Digital Electronics",
    nameAr: "الإلكترونيك الرقمي",
    description: "Theory and digital logic",
    descriptionAr: "النظرية والمنطق الرقمي",
    icon: "🔌",
    gradient: "linear-gradient(135deg, #051937 0%, #004d7a 50%, #008793 100%)",
    locked: true,
    tag: "coming-soon",
    subtype: "theory",
    questions: []
  },

  // ══════════════════════════════════
  // 3. DONE — تم بنجاح (مقفول)
  // ══════════════════════════════════
  {
    id: "cybersecurity-practical",
    name: "Cybersecurity",
    nameAr: "أساسيات الأمن السيبراني",
    description: "Practical labs and hands-on security",
    descriptionAr: "المختبرات العملية والتطبيقية",
    icon: "🛡️",
    gradient: "linear-gradient(135deg, #1a0533 0%, #3b0764 50%, #6b21a8 100%)",
    locked: true,
    tag: "done",
    subtype: "practical",
    questions: []
  },
  {
    id: "electronics-practical",
    name: "Digital Electronics",
    nameAr: "الإلكترونيك الرقمي",
    description: "Practical circuits and labs",
    descriptionAr: "الدوائر العملية والمختبرات",
    icon: "⚡",
    gradient: "linear-gradient(135deg, #0f3460 0%, #16213e 50%, #1a1a2e 100%)",
    locked: true,
    tag: "done",
    subtype: "practical",
    questions: []
  },
  {
    id: "computer-practical",
    name: "Computer",
    nameAr: "الحاسوب",
    description: "Practical skills and lab work",
    descriptionAr: "المهارات العملية والمختبرات",
    icon: "🖥️",
    gradient: "linear-gradient(135deg, #000428 0%, #004e92 100%)",
    locked: true,
    tag: "done",
    subtype: "practical",
    questions: []
  },
  {
    id: "computer-theory",
    name: "Computer",
    nameAr: "الحاسوب",
    description: "Theory and architecture",
    descriptionAr: "النظرية والبنية المعمارية",
    icon: "💾",
    gradient: "linear-gradient(135deg, #0a0a0a 0%, #1a237e 50%, #283593 100%)",
    locked: true,
    tag: "done",
    subtype: "theory",
    questions: []
  },
  {
    id: "programming-practical",
    name: "Programming",
    nameAr: "البرمجة",
    description: "Coding labs and exercises",
    descriptionAr: "مختبرات البرمجة والتمارين",
    icon: "💻",
    gradient: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
    locked: true,
    tag: "done",
    subtype: "practical",
    questions: []
  },
  {
    id: "programming-theory",
    name: "Programming",
    nameAr: "البرمجة",
    description: "Algorithms and concepts",
    descriptionAr: "الخوارزميات والمفاهيم النظرية",
    icon: "📝",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)",
    locked: true,
    tag: "done",
    subtype: "theory",
    questions: []
  },
];
