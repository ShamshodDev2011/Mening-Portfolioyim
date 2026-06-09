import { motion } from 'motion/react';
import { Send } from 'lucide-react';
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="py-24 relative z-10 border-t border-zinc-200 dark:border-zinc-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-left mb-16"
        >
          <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 mb-4">{t("contact.subtitle")}</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white tracking-tight transition-colors">
            {t("contact.title1")} <span className="text-zinc-400 dark:text-zinc-500">{t("contact.title2")}</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4">{t("contact.name")}</label>
                  <input 
                    type="text" 
                    className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 px-0 py-2 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors text-sm font-light placeholder-zinc-400 dark:placeholder-zinc-600"
                    placeholder={t("contact.name_placeholder")}
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4">{t("contact.email")}</label>
                  <input 
                    type="email" 
                    className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 px-0 py-2 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors text-sm font-light placeholder-zinc-400 dark:placeholder-zinc-600"
                    placeholder={t("contact.email_placeholder")}
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4">{t("contact.subject")}</label>
                <input 
                  type="text" 
                  className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 px-0 py-2 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors text-sm font-light placeholder-zinc-400 dark:placeholder-zinc-600"
                  placeholder={t("contact.subject_placeholder")}
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 mb-4">{t("contact.message")}</label>
                <textarea 
                  rows={4}
                  className="w-full bg-transparent border-b border-zinc-200 dark:border-zinc-800 px-0 py-2 text-black dark:text-white focus:outline-none focus:border-black dark:focus:border-white transition-colors text-sm font-light resize-none flex placeholder-zinc-400 dark:placeholder-zinc-600"
                  placeholder={t("contact.message_placeholder")}
                />
              </div>
              <button className="w-full bg-black dark:bg-white text-white dark:text-[#050505] hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors py-4 text-[11px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3">
                {t("contact.send")}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center space-y-10 lg:pl-12"
          >
            <div>
              <h4 className="text-xl font-bold text-black dark:text-white mb-4 sm:mb-6 transition-colors">{t("contact.info_title")}</h4>
              <p className="text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-8 transition-colors">
                {t("contact.info_desc")}
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group cursor-pointer">
                <div className="w-12 h-12 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 flex items-center justify-center text-zinc-400 font-mono text-[10px] group-hover:border-black dark:group-hover:border-white group-hover:text-black dark:group-hover:text-white transition-colors">
                  01
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">{t("contact.email_label")}</h3>
                  <p className="text-sm text-black dark:text-white font-light transition-colors">hello@shamshodumarov.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6 group cursor-pointer">
                <div className="w-12 h-12 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 flex items-center justify-center text-zinc-400 font-mono text-[10px] group-hover:border-black dark:group-hover:border-white group-hover:text-black dark:group-hover:text-white transition-colors">
                  02
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-2">{t("contact.location_label")}</h3>
                  <p className="text-sm text-black dark:text-white font-light transition-colors">{t("contact.location_value")}</p>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-900/10 p-1.5 shadow-md dark:shadow-2xl hover:border-zinc-400 dark:hover:border-zinc-700 transition-colors duration-500"
            >
              <div className="w-full h-full rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-950/80 relative">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50116.33258446547!2d67.85778429120938!3d38.27321534688208!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38b5110fcbfa23c3%3A0xfa283eac4e154a56!2z0JTQtdC90LDRgywg0KHRg9GA0YXQsNC90LTQsNGA0YzRjywg0KPQt9Cx0LXQutC40YHRgtCw0L0!5e0!3m2!1sru!2s!4v1781029634644!5m2!1sru!2s" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                  className="w-full h-full rounded-lg brightness-[0.95] dark:brightness-[0.75] contrast-[1.05] grayscale-[0.1] dark:grayscale-[0.55] hover:grayscale-0 hover:brightness-100 dark:hover:brightness-100 transition-all duration-500"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
