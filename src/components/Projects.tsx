import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { useTranslation } from "react-i18next";
import { Project } from '../types';

export default function Projects() {
  const { t } = useTranslation();

  const projects: Project[] = [
    {
      id: '1',
      title: 'Idrok AI',
      description: 'An advanced frontend interface for real-time object detection models. Built with React, WebGL, and connects directly to a custom TensorFlow backend.',
      tags: ['React', 'TypeScript', 'Tailwind', 'AI'],
      link: '#'
    },
    {
      id: '2',
      title: 'Agentic Workflow Builder',
      description: 'A drag-and-drop workflow creator for autonomous AI agents using Langchain. Features collaborative editing and real-time execution graphs.',
      tags: ['Next.js', 'Python', 'Tailwind'],
      link: '#'
    },
    {
      id: '3',
      title: 'Semantic Insight Engine',
      description: 'A document analysis tool that uses vector embeddings to provide semantic search and automated summarization across thousands of PDFs.',
      tags: ['Python', 'Pinecone', 'OpenAI', 'React'],
      link: '#'
    }
  ];

  return (
    <section id="projects" className="py-24 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="mb-16"
        >
          <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-500 mb-4">{t("projects.subtitle")}</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black dark:text-white tracking-tight transition-colors">
            {t("projects.title1")} <span className="text-zinc-400 dark:text-zinc-500">{t("projects.title2")}</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#050505] hover:border-zinc-400 dark:hover:border-zinc-500 transition-all duration-300 flex flex-col pt-6 pb-6 px-6 sm:pt-8 sm:pb-8 sm:px-10"
            >
              <div className="flex justify-between items-start mb-6 sm:mb-8">
                <div className="w-10 h-10 sm:w-12 sm:h-12 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 flex items-center justify-center text-zinc-500 dark:text-zinc-400 font-mono text-[10px] group-hover:text-black dark:group-hover:text-white group-hover:border-zinc-400 dark:group-hover:border-zinc-600 transition-all">
                  0{i + 1}
                </div>
                <div className="flex gap-4">
                  <a href={project.link} className="text-zinc-400 hover:text-black dark:hover:text-white transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <h4 className="text-xl font-bold text-black dark:text-white mb-4 tracking-tight transition-colors">{project.title}</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-8 flex-1 font-light transition-colors">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase font-bold tracking-[0.1em] px-2 py-1 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 text-zinc-500 dark:text-zinc-400 transition-colors">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
