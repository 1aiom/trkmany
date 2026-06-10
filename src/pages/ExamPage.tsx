import { useState } from 'react';
import { useRoute, Link } from 'wouter';
import { subjects } from '@/data/subjects';
import { ParticleField } from '@/components/ParticleField';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/contexts/AppContext';

export default function ExamPage() {
  const [, params] = useRoute('/exam/:subjectId');
  const subjectId = params?.subjectId;
  const { t, lang, theme, isRTL } = useApp();

  const subject = subjects.find(s => s.id === subjectId);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const displayName = lang === 'ar' && subject?.nameAr ? subject.nameAr : subject?.name ?? '';

  const BackIcon = isRTL ? ArrowRight : ArrowLeft;

  if (!subject) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col gap-6 relative bg-background">
        {theme === 'dark' && <ParticleField />}
        <h1 className="text-3xl font-display font-bold z-10 text-foreground">{t('subject_not_found')}</h1>
        <Link href="/">
          <Button variant="outline" className="z-10">{t('return_home')}</Button>
        </Link>
      </div>
    );
  }

  const questions = subject.questions;
  const hasQuestions = questions.length > 0;
  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === currentQuestion.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (!hasQuestions) {
    return (
      <div className="min-h-screen flex items-center justify-center flex-col relative bg-background">
        {theme === 'dark' && <ParticleField />}
        <div className="z-10 max-w-lg w-full p-10 bg-card rounded-2xl border border-border shadow-xl text-center mx-4">
          <div className="text-6xl mb-6">{subject.icon}</div>
          <h1 className="text-3xl font-display font-bold mb-4 text-foreground">{displayName}</h1>
          <p className="text-muted-foreground mb-8 text-lg">{t('no_questions')}</p>
          <Link href="/">
            <Button className="w-full">
              <BackIcon className="me-2 h-4 w-4" /> {t('back_to_subjects')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen flex items-center justify-center flex-col relative bg-background p-4">
        {theme === 'dark' && <ParticleField />}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="z-10 max-w-xl w-full p-10 bg-card rounded-3xl border border-border shadow-2xl text-center"
        >
          <h2 className="text-2xl font-display text-muted-foreground mb-2">{t('exam_results')}</h2>
          <h1 className="text-4xl font-display font-bold mb-8 text-foreground">{displayName}</h1>

          <div className="relative w-48 h-48 mx-auto mb-8 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="8" className="text-muted/30" />
              <circle
                cx="50" cy="50" r="45" fill="none"
                stroke={percentage >= 70 ? '#10b981' : percentage >= 40 ? '#f59e0b' : '#ef4444'}
                strokeWidth="8"
                strokeDasharray="283"
                strokeDashoffset={283 - (283 * percentage) / 100}
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-bold text-foreground dark:neon-glow">{percentage}%</span>
            </div>
          </div>

          <p className="text-xl mb-8 text-foreground">
            {t('you_scored')}{' '}
            <span className="font-bold text-primary">{score}</span>{' '}
            {t('out_of')}{' '}
            <span className="font-bold text-primary">{questions.length}</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={handleRestart} variant="outline">
              <RotateCcw className="me-2 h-4 w-4" /> {t('try_again')}
            </Button>
            <Link href="/">
              <Button>
                <BackIcon className="me-2 h-4 w-4" /> {t('back_to_subjects')}
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative bg-background">
      {theme === 'dark' && <ParticleField />}

      {/* Header */}
      <header className="p-5 flex justify-between items-center z-10 border-b border-border bg-card/80 backdrop-blur-md sticky top-0">
        <Link href="/">
          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground" data-testid="button-exit">
            <BackIcon className="me-2 h-4 w-4" /> {t('exit')}
          </Button>
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-2xl">{subject.icon}</span>
          <h2 className="font-display font-bold text-foreground tracking-wide hidden sm:block">{displayName}</h2>
        </div>
        <div className="text-sm font-medium px-4 py-1.5 rounded-full bg-primary/15 text-primary border border-primary/25">
          {t('question_label')} {currentQuestionIndex + 1} {t('of')} {questions.length}
        </div>
      </header>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-muted z-10">
        <motion.div
          className="h-full bg-primary"
          animate={{ width: `${((currentQuestionIndex + (isAnswered ? 1 : 0)) / questions.length) * 100}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestionIndex}
            initial={{ opacity: 0, x: isRTL ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRTL ? 20 : -20 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-3xl"
          >
            <div className="bg-card p-8 md:p-12 rounded-3xl border border-border shadow-2xl">
              <h3
                className="text-2xl md:text-3xl font-display font-medium text-foreground mb-10 leading-relaxed text-center"
                dir="auto"
              >
                {currentQuestion.question}
              </h3>

              <div className="space-y-4">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = currentQuestion.correctIndex === index;

                  let optionClass =
                    'bg-background hover:bg-muted border-border text-foreground';
                  if (isAnswered) {
                    if (isCorrect)
                      optionClass =
                        'bg-emerald-500/15 border-emerald-500/50 text-emerald-700 dark:text-emerald-300';
                    else if (isSelected && !isCorrect)
                      optionClass =
                        'bg-rose-500/15 border-rose-500/50 text-rose-700 dark:text-rose-300';
                    else optionClass = 'bg-background border-border opacity-40 text-foreground';
                  } else if (isSelected) {
                    optionClass = 'bg-primary/15 border-primary/50 text-primary';
                  }

                  return (
                    <motion.button
                      key={index}
                      whileHover={!isAnswered ? { scale: 1.01 } : {}}
                      whileTap={!isAnswered ? { scale: 0.99 } : {}}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={isAnswered}
                      dir="auto"
                      className={`w-full p-5 rounded-2xl border text-start text-lg transition-all duration-300 flex items-center justify-between cursor-pointer disabled:cursor-default ${optionClass}`}
                      data-testid={`button-option-${index}`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full border border-current flex items-center justify-center text-sm opacity-70 font-bold">
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span>{option}</span>
                      </div>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="text-emerald-500 h-6 w-6 flex-shrink-0" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="text-rose-500 h-6 w-6 flex-shrink-0" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {isAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-10 pt-8 border-t border-border"
                  >
                    <div className="flex justify-end">
                      <Button
                        size="lg"
                        onClick={handleNextQuestion}
                        className="px-8 rounded-full font-bold"
                        data-testid="button-next"
                      >
                        {currentQuestionIndex < questions.length - 1
                          ? t('next_question')
                          : t('finish_exam')}
                        {!isRTL && <ArrowRight className="ms-2 h-4 w-4" />}
                        {isRTL && <ArrowLeft className="ms-2 h-4 w-4" />}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
