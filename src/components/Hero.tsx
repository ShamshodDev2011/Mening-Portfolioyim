import { ArrowRight, Terminal } from 'lucide-react';
import { useTranslation } from "react-i18next";
import CodeWindow from './CodeWindow';
import RotatingStatusBadge from './RotatingStatusBadge';
import MagneticElement from './MagneticElement';
import NamePronunciation from './NamePronunciation';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-24 pb-20 overflow-hidden text-left bg-transparent">
      <div className="absolute top-0 right-0 p-12 text-[80px] md:text-[180px] font-black text-black/5 dark:text-white/5 leading-none pointer-events-none select-none md:block hidden transition-colors duration-300">
        SH
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 min-h-[80vh]">
        <div className="flex-1 w-full pt-10 lg:pt-0">
          <RotatingStatusBadge />
          
          <h1 
            className="text-[42px] sm:text-[64px] md:text-[90px] lg:text-[110px] xl:text-[124px] font-bold leading-[0.9] tracking-[-0.04em] mb-6 sm:mb-8 text-black dark:text-white uppercase animate-slide-up-fade animation-delay-200 transition-colors duration-300 flex flex-col items-start"
          >
            <span>{t("hero.title1")}</span>
            <span className="inline-flex items-center">
              {t("hero.title2")}
              <NamePronunciation />
            </span>
          </h1>

          <div 
            className="flex items-center gap-8 group mb-10 animate-slide-up-fade animation-delay-400"
          >
            <div className="hidden md:block h-[1px] w-12 bg-zinc-300 dark:bg-zinc-700 group-hover:w-24 transition-all duration-500"></div>
            <div className="flex flex-col">
              <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-300 font-light tracking-tight transition-colors duration-300">
                {t("hero.role")} <span className="text-black dark:text-white font-medium">{t("hero.role_ai")}</span>
              </p>
              <p className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-zinc-500 mt-2 transition-colors duration-300">
                {t("hero.subtitle")}
              </p>
            </div>
          </div>

            <div 
              className="flex flex-col sm:flex-row items-center gap-4 animate-slide-up-fade animation-delay-600"
            >
              <MagneticElement strength={20}>
                <a 
                  href="#projects"
                  className="block text-[11px] uppercase tracking-[0.2em] px-8 py-4 bg-black dark:bg-white text-white dark:text-[#050505] font-bold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors w-full sm:w-auto text-center"
                >
                  {t("hero.view_work")}
                </a>
              </MagneticElement>
              <MagneticElement strength={20}>
                <a 
                  href="#contact"
                  className="block text-[11px] uppercase tracking-[0.2em] px-8 py-4 bg-transparent text-black dark:text-white font-bold border border-zinc-200 dark:border-zinc-800 hover:border-black dark:hover:border-white transition-colors w-full sm:w-auto text-center"
                >
                  {t("hero.talk")}
                </a>
              </MagneticElement>
            </div>
        </div>
        
        <div className="flex-1 w-full max-w-xl mx-auto lg:mx-0 relative z-10 animate-slide-up-fade animation-delay-600 pt-10 lg:pt-0">
          <CodeWindow />
        </div>
      </div>
    </section>
  );
}
