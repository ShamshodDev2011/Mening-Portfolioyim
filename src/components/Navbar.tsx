import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from "react-i18next";
import { useRouter } from '../lib/router';
import MagneticElement from './MagneticElement';
import ThemeLanguageSwitcher from './ThemeLanguageSwitcher';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();
  const { path: currentPath, navigateTo } = useRouter();
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (currentPath !== '/') {
      setActiveSection('certificates');
      return;
    }

    // Instantly set to 'home' when navigating to home to avoid stale contact highlight
    setActiveSection('home');

    const handleScroll = () => {
      // If near the top, highlight 'home'
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      // Check if user is at the very bottom of the page
      const isAtBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 100);
      if (isAtBottom) {
        setActiveSection('contact');
        return;
      }

      const scrollPosition = window.scrollY + 180; // Optimized offset for navbar spacing
      const sections = ['about', 'skills', 'projects', 'contact'];
      let current = 'home';

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = section;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    // Delay initial scrollspy execution by 100ms to allow smooth scroll routing to complete
    const timerId = setTimeout(() => {
      handleScroll();
    }, 100);

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timerId);
    };
  }, [currentPath]);

  const links = [
    { name: 'home', hash: '#' },
    { name: 'about', hash: '#about' },
    { name: 'skills', hash: '#skills' },
    { name: 'projects', hash: '#projects' },
    { name: 'certificates', path: '/certificates' },
    { name: 'contact', hash: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, link: { name: string; hash?: string; path?: string }) => {
    e.preventDefault();
    if (link.path) {
      navigateTo(link.path);
      setIsOpen(false);
    } else if (link.hash) {
      if (currentPath !== '/') {
        navigateTo('/');
        // After small delay so React renders home, scroll to element
        setTimeout(() => {
          if (link.hash === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setActiveSection('home');
          } else {
            const el = document.getElementById(link.hash.substring(1));
            if (el) {
              const offset = 100; // Account for fixed header
              const elementPosition = el.getBoundingClientRect().top + window.scrollY;
              const offsetPosition = elementPosition - offset;
              window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
              });
              setActiveSection(link.name);
            }
          }
        }, 120);
        setIsOpen(false);
      } else {
        if (link.hash === '#') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          setActiveSection('home');
        } else {
          const el = document.getElementById(link.hash.substring(1));
          if (el) {
            const offset = 100;
            const elementPosition = el.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - offset;
            window.scrollTo({
              top: offsetPosition,
              behavior: 'smooth'
            });
            setActiveSection(link.name);
          }
        }
        setIsOpen(false);
      }
    }
  };

  const isActive = (link: { name: string; hash?: string; path?: string }) => {
    if (currentPath.startsWith('/certificates')) {
      return !!link.path && currentPath.startsWith(link.path);
    }
    // If we're on the home page (currentPath === '/')
    if (link.path) {
      return false; // Certificates is on a different path, so it's not active on home
    }
    // If link has no path (it's a home page hash link like home, about, skills, projects, contact)
    return link.name === activeSection;
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigateTo('/')}
          >
            <MagneticElement strength={20}>
              <div className="w-8 h-8 flex items-center justify-center p-[2px] rounded-full border border-black dark:border-white transition-colors duration-300">
                <div className="w-full h-full bg-black dark:bg-white rounded-full transition-colors duration-300"></div>
              </div>
            </MagneticElement>
            <span className="text-xs uppercase tracking-[0.4em] font-bold text-black dark:text-white cursor-default transition-colors duration-300">Shamshod</span>
          </motion.div>
          <div className="hidden lg:flex items-center space-x-6 lg:space-x-10">
            <div className="flex items-baseline space-x-6 lg:space-x-8">
              {links.map((link, i) => {
                const active = isActive(link);
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <MagneticElement strength={30}>
                      <a
                        href={link.path || link.hash}
                        onClick={(e) => handleLinkClick(e, link)}
                        className={`inline-block p-2 text-[11px] uppercase tracking-[0.2em] transition-colors relative ${
                          active 
                            ? 'text-black dark:text-white font-bold' 
                            : 'text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white'
                        }`}
                      >
                        {t(`nav.${link.name}`)}
                        {active && (
                          <motion.span 
                            layoutId="activeIndicator"
                            className="absolute bottom-0 left-2 right-2 h-[2px] bg-black dark:bg-white rounded-full"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                      </a>
                    </MagneticElement>
                  </motion.div>
                );
              })}
            </div>
            <ThemeLanguageSwitcher />
          </div>
          <div className="lg:hidden flex items-center">
            <MagneticElement strength={20}>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-zinc-600 dark:text-zinc-400 p-2 hover:text-black dark:hover:text-white transition-colors relative z-50"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </MagneticElement>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="lg:hidden bg-white/95 dark:bg-[#050505]/95 backdrop-blur-lg border-b border-zinc-200 dark:border-zinc-800/50 transition-colors duration-300"
        >
          <div className="px-4 pt-2 pb-24 space-y-2">
            {links.map((link) => {
              const active = isActive(link);
              return (
                <a
                  key={link.name}
                  href={link.path || link.hash}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`transition-colors block px-3 py-3 text-[11px] uppercase tracking-[0.2em] rounded-lg ${
                    active 
                      ? 'bg-zinc-100 dark:bg-zinc-900 text-black dark:text-white font-bold border-l-2 border-black dark:border-white pl-4' 
                      : 'text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  {t(`nav.${link.name}`)}
                </a>
              );
            })}
            
            {/* Settings block (divider and switches) */}
            <div className="pt-4 mt-4 border-t border-zinc-200 dark:border-zinc-800/50 flex items-center justify-between px-3">
              <span className="text-[10px] uppercase tracking-[0.15em] text-zinc-400 dark:text-zinc-500 font-bold">Preferences</span>
              <ThemeLanguageSwitcher />
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
