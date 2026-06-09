import { FaLinkedin, FaGithub, FaTelegram, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800/50 bg-white dark:bg-[#050505] relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-zinc-500 dark:text-zinc-600">
          © {new Date().getFullYear()} Shamshod Umarov
        </p>

        <div className="flex gap-6 items-center">
          <a href="https://github.com/ShamshodDev2011" target="_blank" rel="noopener noreferrer" className="text-zinc-400 dark:text-zinc-600 hover:text-zinc-950 dark:hover:text-white hover:scale-110 hover:-translate-y-1 transition-all duration-300">
            <FaGithub size={18} />
          </a>
          <a href="https://www.linkedin.com/in/shamshod-umarov-9139113ba/?skipRedirect=true" target="_blank" rel="noopener noreferrer" className="text-zinc-400 dark:text-zinc-600 hover:text-[#0a66c2] dark:hover:text-[#318bf5] hover:scale-110 hover:-translate-y-1 transition-all duration-300">
            <FaLinkedin size={18} />
          </a>
          <a href="https://t.me/shamshood" target="_blank" rel="noopener noreferrer" className="text-zinc-400 dark:text-zinc-600 hover:text-[#24A1DE] dark:hover:text-[#42b7f5] hover:scale-110 hover:-translate-y-1 transition-all duration-300">
            <FaTelegram size={18} />
          </a>
          <a href="https://www.instagram.com/13ushu/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 dark:text-zinc-600 hover:text-[#E1306C] dark:hover:text-[#ff3b81] hover:scale-110 hover:-translate-y-1 transition-all duration-300">
            <FaInstagram size={18} />
          </a>
        </div>

        <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-bold">
          <a href="#" className="text-zinc-400 dark:text-zinc-600 hover:text-black dark:hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="text-zinc-400 dark:text-zinc-600 hover:text-black dark:hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
