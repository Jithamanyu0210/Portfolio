import { motion, useReducedMotion } from 'motion/react';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
}

/**
 * Editorial section header matching the iQOO Guide playbook:
 * uppercase Chakra Petch numbered label with #F0B31C/#C8920A accent,
 * Anton condensed uppercase display heading with slanted highlight word,
 * and neutral hairline bottom divider.
 */
export function SectionHeader({
  index,
  label,
  title,
  description,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const cleanTitle = title.replace(/\.$/, '');
  const words = cleanTitle.split(' ');
  const splitAt = Math.max(1, words.length - 1);
  const leadText = words.slice(0, splitAt).join(' ');
  const punchWord = words.slice(splitAt).join(' ');

  return (
    <div className="mb-8 border-b border-black/10 pb-6 dark:border-white/10 md:mb-10">
      <div className="mb-2.5 flex items-center gap-2.5 font-label text-[10px] font-bold tracking-[0.26em] uppercase">
        <span className="h-2 w-2 rounded-full bg-[#F0B31C]" aria-hidden="true" />
        <span className="text-[#C8920A] dark:text-[#F0B31C]">SECTION {index}</span>
        <motion.span
          initial={prefersReducedMotion ? undefined : { scaleX: 0 }}
          whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="h-px w-8 origin-left bg-[#F0B31C]"
          aria-hidden="true"
        />
        <span className="text-black/55 dark:text-[#FAFAF7]/60">{label}</span>
      </div>

      <motion.h2
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-3xl leading-[1.06] tracking-[0.015em] text-black uppercase dark:text-[#FAFAF7] sm:text-4xl lg:text-[2.75rem]"
      >
        {leadText}{' '}
        <span className="editorial-highlight">{punchWord}.</span>
      </motion.h2>

      {description && (
        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3.5 max-w-2xl text-sm leading-relaxed text-black/65 dark:text-[#FAFAF7]/70 sm:text-base"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
