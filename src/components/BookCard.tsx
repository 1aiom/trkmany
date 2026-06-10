import { motion } from 'framer-motion';
import { Subject } from '../data/subjects';
import { Link } from 'wouter';
import { useApp } from '@/contexts/AppContext';
import { Lock, CheckCircle2, Clock } from 'lucide-react';

interface BookCardProps {
  subject: Subject;
}

export function BookCard({ subject }: BookCardProps) {
  const { t, lang } = useApp();
  const displayName = lang === 'ar' && subject.nameAr ? subject.nameAr : subject.name;
  const isLocked = subject.locked;
  const isDone = subject.tag === 'done';
  const isComingSoon = subject.tag === 'coming-soon';

  const subtypeLabel = subject.subtype
    ? lang === 'ar'
      ? subject.subtype === 'practical' ? 'عملي' : 'نظري'
      : subject.subtype === 'practical' ? 'Practical' : 'Theory'
    : null;

  const CardInner = (
    <motion.div
      className={`w-full h-full relative transform-style-3d book-shadow ${isLocked ? 'cursor-not-allowed' : 'cursor-pointer'}`}
      whileHover={isLocked ? { scale: 1.02 } : { scale: 1.05, rotateY: -12, rotateX: 4 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
    >
      {/* Book Cover */}
      <div
        className="absolute inset-0 rounded-r-2xl rounded-l-sm shadow-2xl flex flex-col p-5 border-l-4 border-[rgba(255,255,255,0.25)] backface-hidden"
        style={{ background: subject.gradient, opacity: isLocked ? 0.62 : 1 }}
      >
        {/* Status badges row — top right */}
        <div className="flex items-start justify-between mb-4">
          <span className="text-3xl leading-none">{subject.icon}</span>
          <div className="flex flex-col items-end gap-1">
            {subtypeLabel && (
              <span className="text-[10px] font-bold uppercase tracking-widest bg-white/15 text-white/90 px-2 py-0.5 rounded-full border border-white/20">
                {subtypeLabel}
              </span>
            )}
            {isDone && (
              <span className="flex items-center gap-1 text-[10px] font-bold bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                <CheckCircle2 size={9} /> {lang === 'ar' ? 'تم' : 'Done'}
              </span>
            )}
            {isComingSoon && (
              <span className="flex items-center gap-1 text-[10px] font-bold bg-white/10 text-white/50 border border-white/15 px-2 py-0.5 rounded-full">
                <Clock size={9} /> {lang === 'ar' ? 'قريباً' : 'Soon'}
              </span>
            )}
          </div>
        </div>

        {/* Name + subtype */}
        <div className="mb-auto">
          <h3 className="text-base font-bold text-white leading-snug">{displayName}</h3>
          {subtypeLabel && (
            <span className="text-xs text-white/55 font-medium mt-1 block">{subtypeLabel}</span>
          )}
        </div>

        {/* Button — always at bottom */}
        <div className="mt-4">
          {isLocked && isDone ? (
            <div className="flex items-center justify-center gap-1.5 bg-emerald-500/15 border border-emerald-500/30 text-emerald-300/80 rounded-lg py-2.5 px-3 text-xs font-bold">
              <CheckCircle2 size={11} />
              {lang === 'ar' ? 'تم بنجاح' : 'Done'}
            </div>
          ) : isLocked ? (
            <div className="flex items-center justify-center gap-1.5 bg-white/5 border border-white/10 text-white/40 rounded-lg py-2.5 px-3 text-xs font-medium">
              <Lock size={11} />
              {lang === 'ar' ? 'قريباً' : 'Coming Soon'}
            </div>
          ) : (
            <div className="bg-white/12 hover:bg-white/22 backdrop-blur-sm border border-white/20 text-white rounded-lg py-2.5 px-3 text-center text-xs font-bold transition-colors">
              {t('start_exam')}
            </div>
          )}
        </div>
      </div>

      {/* Book Spine */}
      <div
        className="absolute left-0 top-0 w-6 h-full rounded-l-md origin-left backface-hidden"
        style={{
          background: subject.gradient,
          transform: 'rotateY(-90deg) translateX(-3px)',
          filter: 'brightness(0.65)',
          opacity: isLocked ? 0.62 : 1,
        }}
      />

      {/* Book Pages edge */}
      <div
        className="absolute right-0 top-1 bottom-1 w-3 bg-[#f0f0f0] origin-right backface-hidden"
        style={{
          transform: 'rotateY(90deg)',
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)',
        }}
      />
    </motion.div>
  );

  return (
    <div className="perspective-1000 w-full h-60 mx-auto" data-testid={`card-subject-${subject.id}`}>
      {isLocked ? (
        CardInner
      ) : (
        <Link href={`/exam/${subject.id}`} className="block w-full h-full" data-testid={`link-exam-${subject.id}`}>
          {CardInner}
        </Link>
      )}
    </div>
  );
}
