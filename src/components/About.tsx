import { motion } from 'motion/react';
import { Code2, BrainCircuit, Globe } from 'lucide-react';
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();

  const features = [
    {
      icon: <Code2 className="w-6 h-6 text-blue-500 dark:text-blue-400" />,
      title: t("about.features.clean_code.title"),
      description: t("about.features.clean_code.desc")
    },
    {
      icon: <BrainCircuit className="w-6 h-6 text-violet-500 dark:text-violet-400" />,
      title: t("about.features.ai_integration.title"),
      description: t("about.features.ai_integration.desc")
    },
    {
      icon: <Globe className="w-6 h-6 text-cyan-500 dark:text-cyan-400" />,
      title: t("about.features.pixel_perfect.title"),
      description: t("about.features.pixel_perfect.desc")
    }
  ];

  return (
    <section id="about" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 mb-4">{t("about.subtitle")}</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white mb-6 tracking-tight transition-colors">
            {t("about.title1")} <span className="text-zinc-400 dark:text-zinc-500">{t("about.title2")}</span>
          </h3>
          <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed font-light transition-colors">
            {t("about.desc1")}
            <br />
            <br />
            {t("about.desc2")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-6 md:p-8 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors bg-zinc-50 dark:bg-zinc-900/10 flex flex-col"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 flex items-center justify-center text-zinc-500 dark:text-zinc-400 mb-4 md:mb-6 font-mono text-xs font-bold shrink-0 transition-colors">
                0{i + 1}
              </div>
              <h4 className="text-lg font-bold text-black dark:text-white mb-3 tracking-tight transition-colors">{feature.title}</h4>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-sm font-light transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
