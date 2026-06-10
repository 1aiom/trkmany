import { ParticleField } from '@/components/ParticleField';
import { BookCard } from '@/components/BookCard';
import { ExamScheduleModal } from '@/components/ExamSchedule';
import { subjects } from '@/data/subjects';
import { motion } from 'framer-motion';
import { useApp } from '@/contexts/AppContext';
import { Instagram, Send, Mail } from 'lucide-react';

export default function Home() {
  const { t, theme } = useApp();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col relative selection:bg-primary/30">
      {theme === 'dark' && <ParticleField />}

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 md:py-20 relative z-10 flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          {/* Brand */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="font-display font-bold tracking-[0.18em] text-4xl md:text-5xl mb-3 select-none"
            style={{
              background: 'linear-gradient(90deg, #a855f7 0%, #6366f1 45%, #22d3ee 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 22px rgba(139,92,246,0.6))',
            }}
          >
            TRKMANY
          </motion.h1>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center gap-6 mb-10"
          >
            <motion.a href="https://instagram.com/_fnuu" target="_blank" rel="noreferrer" whileHover={{ scale: 1.25, y: -2 }} className="text-muted-foreground hover:text-primary transition-colors">
              <Instagram size={22} />
            </motion.a>
            <motion.a href="https://t.me/O55555p" target="_blank" rel="noreferrer" whileHover={{ scale: 1.25, y: -2 }} className="text-muted-foreground hover:text-primary transition-colors">
              <Send size={22} />
            </motion.a>
            <motion.a href="mailto:Khlila775@gmail.com" whileHover={{ scale: 1.25, y: -2 }} className="text-muted-foreground hover:text-primary transition-colors">
              <Mail size={22} />
            </motion.a>
          </motion.div>

          {/* Hero title */}
          <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight leading-tight">
            {t('hero_title_1')}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent dark:neon-glow">
              {t('hero_title_highlight')}
            </span>
            <br />
            {t('hero_title_2')}
          </h2>
        </motion.div>

        <ExamScheduleModal />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-10 gap-x-4 px-2"
        >
          {subjects.map((subject, index) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
            >
              <BookCard subject={subject} />
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
