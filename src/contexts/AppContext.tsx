import { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';
type Theme = 'dark' | 'light';

interface AppContextValue {
  lang: Language;
  theme: Theme;
  setLang: (l: Language) => void;
  setTheme: (t: Theme) => void;
  toggleLang: () => void;
  toggleTheme: () => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    hero_title_1: 'Choose Your',
    hero_title_highlight: 'Subject',
    hero_title_2: 'and Start the Exam',
    hero_subtitle: 'Practice MCQ questions and improve your knowledge through a premium testing experience designed for mastery.',
    start_exam: 'Start Exam →',
    footer: 'Designed by Ahmed Turkmani',
    subtitle_label: 'Educational Platform',
    profile_bio: 'Educational platform creator, building premium learning experiences.',
    exit: 'Exit',
    question_label: 'Question',
    of: 'of',
    next_question: 'Next Question',
    finish_exam: 'Finish Exam',
    try_again: 'Try Again',
    back_to_subjects: 'Back to Subjects',
    exam_results: 'Exam Results',
    you_scored: 'You scored',
    out_of: 'out of',
    explanation: 'Explanation',
    no_questions: 'Questions coming soon — check back later.',
    subject_not_found: 'Subject not found',
    return_home: 'Return Home',
    questions_count: 'questions',
  },
  ar: {
    hero_title_1: 'اختر',
    hero_title_highlight: 'مادتك',
    hero_title_2: 'وابدأ الامتحان',
    hero_subtitle: 'تدرّب على أسئلة الاختيار من متعدد وطوّر معرفتك من خلال تجربة اختبار متميزة مصممة للإتقان.',
    start_exam: 'ابدأ الامتحان ←',
    footer: 'تصميم أحمد تركماني',
    subtitle_label: 'منصة تعليمية',
    profile_bio: 'منشئ منصة تعليمية، يبني تجارب تعلّم متميزة.',
    exit: 'خروج',
    question_label: 'السؤال',
    of: 'من',
    next_question: 'السؤال التالي',
    finish_exam: 'إنهاء الامتحان',
    try_again: 'حاول مجدداً',
    back_to_subjects: 'العودة للمواد',
    exam_results: 'نتائج الامتحان',
    you_scored: 'حصلت على',
    out_of: 'من أصل',
    explanation: 'الشرح',
    no_questions: 'الأسئلة قيد الإعداد — تابعنا قريباً.',
    subject_not_found: 'المادة غير موجودة',
    return_home: 'العودة للرئيسية',
    questions_count: 'أسئلة',
  }
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('ar');
  const [theme, setThemeState] = useState<Theme>('dark');

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem('mcq_lang', l);
  };
  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem('mcq_theme', t);
  };
  const toggleLang = () => setLang(lang === 'en' ? 'ar' : 'en');
  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);
  }, [lang]);

  const t = (key: string) => translations[lang][key] ?? key;
  const isRTL = lang === 'ar';

  return (
    <AppContext.Provider value={{ lang, theme, setLang, setTheme, toggleLang, toggleTheme, t, isRTL }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
