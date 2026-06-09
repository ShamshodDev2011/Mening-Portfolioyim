import { motion } from 'motion/react';
import { useTranslation } from "react-i18next";
import { 
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiNodedotjs, 
  SiSupabase, SiFirebase, SiHtml5, SiCss, SiSass, 
  SiTailwindcss, SiShadcnui, SiMui, SiPostgresql, SiMongodb,
  SiGit, SiGithub, SiGitlab, SiVercel, SiNetlify, SiCloudflare
} from 'react-icons/si';
import { Wand2, Rocket } from 'lucide-react';

export default function Skills() {
  const { t } = useTranslation();

  const skills = [
    { name: 'React.js', icon: SiReact, color: 'group-hover:text-[#61DAFB] dark:group-hover:text-[#61DAFB]' },
    { name: 'Next.js', icon: SiNextdotjs, color: 'group-hover:text-black dark:group-hover:text-white' },
    { name: 'TypeScript', icon: SiTypescript, color: 'group-hover:text-[#3178C6] dark:group-hover:text-[#3178C6]' },
    { name: 'JavaScript', icon: SiJavascript, color: 'group-hover:text-[#F7DF1E] dark:group-hover:text-[#F7DF1E]' },
    { name: 'Node.js', icon: SiNodedotjs, color: 'group-hover:text-[#339933] dark:group-hover:text-[#339933]' },
    { name: 'Supabase', icon: SiSupabase, color: 'group-hover:text-[#3ECF8E] dark:group-hover:text-[#3ECF8E]' },
    { name: 'Firebase', icon: SiFirebase, color: 'group-hover:text-[#FFCA28] dark:group-hover:text-[#FFCA28]' },
    { name: 'HTML5', icon: SiHtml5, color: 'group-hover:text-[#E34F26] dark:group-hover:text-[#E34F26]' },
    { name: 'CSS3', icon: SiCss, color: 'group-hover:text-[#1572B6] dark:group-hover:text-[#1572B6]' },
    { name: 'Sass', icon: SiSass, color: 'group-hover:text-[#CC6699] dark:group-hover:text-[#CC6699]' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'group-hover:text-[#06B6D4] dark:group-hover:text-[#06B6D4]' },
    { name: 'Shadcn UI', icon: SiShadcnui, color: 'group-hover:text-black dark:group-hover:text-white' },
    { name: 'Uiverse.io', icon: Rocket, color: 'group-hover:text-[#a855f7] dark:group-hover:text-[#a855f7]' },
    { name: 'MUI', icon: SiMui, color: 'group-hover:text-[#007FFF] dark:group-hover:text-[#007FFF]' },
    { name: 'PostgreSQL', icon: SiPostgresql, color: 'group-hover:text-[#4169E1] dark:group-hover:text-[#4169E1]' },
    { name: 'MongoDB', icon: SiMongodb, color: 'group-hover:text-[#47A248] dark:group-hover:text-[#47A248]' },
    { name: 'Magic UI', icon: Wand2, color: 'group-hover:text-[#fbbf24] dark:group-hover:text-[#fbbf24]' },
    { name: 'Git', icon: SiGit, color: 'group-hover:text-[#F05032] dark:group-hover:text-[#F05032]' },
    { name: 'GitHub', icon: SiGithub, color: 'group-hover:text-black dark:group-hover:text-white' },
    { name: 'GitLab', icon: SiGitlab, color: 'group-hover:text-[#FC6D26] dark:group-hover:text-[#FC6D26]' },
    { name: 'Vercel', icon: SiVercel, color: 'group-hover:text-black dark:group-hover:text-white' },
    { name: 'Netlify', icon: SiNetlify, color: 'group-hover:text-[#00C7B7] dark:group-hover:text-[#00C7B7]' },
    { name: 'Cloudflare', icon: SiCloudflare, color: 'group-hover:text-[#F38020] dark:group-hover:text-[#F38020]' },
  ];

  return (
    <section id="skills" className="py-24 relative z-10 border-t border-zinc-200 dark:border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 mb-4">{t("skills.subtitle")}</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white tracking-tight transition-colors">
            {t("skills.title1")} <span className="text-zinc-400 dark:text-zinc-500">{t("skills.title2")}</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group flex flex-col items-center justify-center p-6 sm:p-8 bg-zinc-50 dark:bg-[#050505] border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-500 transition-all duration-300 cursor-default shadow-sm"
              >
                <Icon className={`w-8 h-8 sm:w-10 sm:h-10 mb-4 sm:mb-6 text-zinc-400 dark:text-zinc-600 transition-colors duration-300 ${skill.color}`} />
                <span className={`text-[10px] sm:text-[11px] text-center uppercase tracking-wider text-zinc-500 dark:text-zinc-500 transition-colors duration-300 ${skill.color}`}>
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
