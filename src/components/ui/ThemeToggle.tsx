import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact = false, className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === 'dark';

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-black/12 bg-white px-2.5 py-1.5 font-label text-[11px] font-semibold tracking-wider text-black/75 transition-colors hover:border-black/30 hover:text-black dark:border-white/15 dark:bg-[#161611] dark:text-[#FAFAF7]/85 dark:hover:border-[#F0B31C]/60 dark:hover:text-[#F0B31C] ${className}`}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun"
              initial={prefersReducedMotion ? undefined : { opacity: 0, rotate: -60, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: 60, scale: 0.7 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center text-[#F0B31C]"
            >
              <Sun className="h-4 w-4" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={prefersReducedMotion ? undefined : { opacity: 0, rotate: 60, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, rotate: -60, scale: 0.7 }}
              transition={{ duration: 0.2 }}
              className="flex items-center justify-center text-black"
            >
              <Moon className="h-4 w-4" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      {!compact && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </motion.button>
  );
}
