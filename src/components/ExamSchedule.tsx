import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { X, CalendarDays } from 'lucide-react';

const exams = [
  { day: 'الأحد',    date: '2026-06-07', subject: 'البرمجة الشينية' },
  { day: 'الثلاثاء', date: '2026-06-09', subject: 'الحاسوب' },
  { day: 'الخميس',  date: '2026-06-11', subject: 'اللغة العربية' },
  { day: 'الاثنين', date: '2026-06-15', subject: 'مقدمة إلى الاحصاء والاحتمالية' },
  { day: 'الخميس',  date: '2026-06-18', subject: 'الإلكترونيك الرقمي' },
  { day: 'الأحد',   date: '2026-06-21', subject: 'أساسيات هندسة الأمن السيبراني' },
];

function getStatus(dateStr: string): 'past' | 'next' | 'upcoming' {
  const todayStr = new Date().toISOString().slice(0, 10);
  if (dateStr <= todayStr) return 'past';
  const firstUpcoming = exams.find(e => e.date > todayStr);
  if (firstUpcoming?.date === dateStr) return 'next';
  return 'upcoming';
}

function getNextExam() {
  const todayStr = new Date().toISOString().slice(0, 10);
  return exams.find(e => e.date > todayStr) ?? null;
}

function useCountdown(targetDate: string) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = new Date(targetDate + 'T08:00:00').getTime() - Date.now();
      if (diff <= 0) { setTimeLeft({ days: 0, h: 0, m: 0, s: 0 }); return; }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        h:    Math.floor((diff % 86400000) / 3600000),
        m:    Math.floor((diff % 3600000) / 60000),
        s:    Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);
  return timeLeft;
}

function Box({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-14 h-14 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center">
        <span className="text-2xl font-bold font-display text-primary tabular-nums">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export function ExamScheduleModal() {
  const [open, setOpen] = useState(false);
  const next = getNextExam();
  const cd = useCountdown(next?.date ?? '2099-01-01');

  return (
    <>
      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full
          bg-primary/90 hover:bg-primary text-white shadow-lg shadow-primary/30 cursor-pointer
          text-sm font-bold backdrop-blur-sm border border-primary/40"
      >
        <CalendarDays size={18} />
        <span>جدول الامتحانات</span>
      </motion.button>

      {/* Modal */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              key="panel"
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 40 }}
              transition={{ type: 'spring', damping: 22, stiffness: 280 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                className="w-full max-w-md bg-[#0f1120] border border-white/10 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto"
                onClick={e => e.stopPropagation()}
              >
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                  <h2 className="font-bold text-lg text-foreground">جدول الامتحانات</h2>
                  <button
                    onClick={() => setOpen(false)}
                    className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted-foreground hover:text-foreground transition cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Countdown */}
                {next && (
                  <div className="px-5 py-5 border-b border-white/10 text-center">
                    <p className="text-xs text-muted-foreground mb-1">الامتحان القادم</p>
                    <p className="text-xl font-bold text-foreground mb-0.5">{next.subject}</p>
                    <p className="text-xs text-muted-foreground mb-4">{next.day} — {next.date}</p>
                    <div className="flex justify-center gap-3" dir="ltr">
                      <Box value={cd.days} label="يوم" />
                      <Box value={cd.h}    label="ساعة" />
                      <Box value={cd.m}    label="دقيقة" />
                      <Box value={cd.s}    label="ثانية" />
                    </div>
                  </div>
                )}

                {/* Table */}
                <div className="overflow-y-auto max-h-72">
                  <div className="grid grid-cols-3 bg-white/5 text-xs font-bold text-muted-foreground py-2.5 px-4 text-center sticky top-0">
                    <span>اليوم</span>
                    <span>التاريخ</span>
                    <span>المادة</span>
                  </div>
                  {exams.map((exam, i) => {
                    const status = getStatus(exam.date);
                    return (
                      <div
                        key={i}
                        className={`grid grid-cols-3 items-center py-3 px-4 text-center border-t border-white/5
                          ${status === 'past' ? 'opacity-40' : ''}
                          ${status === 'next' ? 'bg-primary/10' : ''}
                        `}
                      >
                        <span className="text-sm text-muted-foreground">{exam.day}</span>
                        <span className="text-sm tabular-nums text-muted-foreground">{exam.date.slice(5).replace('-', '/')}</span>
                        <div className="text-right">
                          <p className={`text-sm font-bold leading-tight ${status === 'past' ? 'text-muted-foreground' : 'text-foreground'}`}>
                            {exam.subject}
                          </p>
                          {status === 'past' && <span className="text-xs text-green-500/70">✓ انتهى</span>}
                          {status === 'next'  && <span className="text-xs text-primary/80">← القادم</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
