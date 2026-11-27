import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  hoverLift?: number;
}

export function SpotlightCard({
  children,
  className = '',
  hoverLift = -4,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  const spotlightGradient =
    theme === 'dark'
      ? `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(240, 179, 28, 0.14), rgba(200, 146, 10, 0.06) 45%, transparent 72%)`
      : `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(240, 179, 28, 0.11), rgba(254, 246, 221, 0.25) 45%, transparent 72%)`;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? undefined : { y: hoverLift }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative overflow-hidden rounded-2xl border border-black/10 bg-white/95 transition-all hover:border-[#F0B31C]/70 hover:shadow-xl dark:border-white/10 dark:bg-[#161611]/92 dark:hover:border-[#F0B31C]/55 ${className}`}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: spotlightGradient,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
