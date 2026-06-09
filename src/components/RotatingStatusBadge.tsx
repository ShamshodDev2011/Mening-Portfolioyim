import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from "react-i18next";

export default function RotatingStatusBadge() {
  const { t } = useTranslation();
  const [index, setIndex] = useState(0);

  // We read the statuses from translation
  const loadStatuses = () => {
    try {
      const trans = t("badges", { returnObjects: true });
      if (Array.isArray(trans)) {
        return trans;
      }
    } catch (e) {
      // fallback
    }
    return [
      "Building Idrok.uz",
      "Frontend Developer",
      "AI Founder",
      "Startup Builder",
    ];
  };

  const statuses = loadStatuses();

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % statuses.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [statuses.length]);

  return (
    <div className="inline-flex items-center gap-3 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-black/5 dark:bg-white/[0.03] backdrop-blur-xl border border-black/10 dark:border-white/[0.08] shadow-[0_4px_24px_-8px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_24px_-8px_rgba(0,0,0,0.5)] mb-8 overflow-hidden animate-slide-up-fade transition-colors duration-300">
      {/* Online indicator */}
      <div className="relative flex items-center justify-center w-2.5 h-2.5 ml-1">
        <span className="absolute w-full h-full rounded-full bg-emerald-500 animate-ping opacity-60"></span>
        <span className="relative w-2 h-2 rounded-full bg-emerald-400"></span>
      </div>

      {/* Rotating Text Container */}
      <div className="relative h-5 sm:h-6 w-[220px] sm:w-[240px] flex items-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={index}
            initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)", textShadow: "0px 0px 10px rgba(0,0,0,0.1) dark:rgba(255,255,255,0.4)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(4px)" }}
            transition={{ type: "spring", stiffness: 300, damping: 25, duration: 0.5 }}
            className="absolute left-0 text-xs sm:text-[13px] font-medium text-zinc-800 dark:text-zinc-200 tracking-wide whitespace-nowrap transition-colors"
          >
            {statuses[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
