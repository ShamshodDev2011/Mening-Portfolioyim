import { Play, Folder } from 'lucide-react';
import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import MagneticElement from './MagneticElement';

export default function CodeWindow() {
  const handleScroll = (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.5,
      }
    }
  };

  const lineVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };

  return (
    <div className="w-full rounded-xl bg-[#111111] border border-zinc-800/50 shadow-2xl overflow-hidden font-mono text-sm shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]">
      {/* Window Controls */}
      <div className="flex items-center px-4 py-3 bg-[#1a1a1a] border-b border-zinc-800/50">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <div className="flex-1 text-center text-xs text-zinc-500 font-medium">
          portfolio.tsx
        </div>
      </div>

      {/* Code Editor */}
      <div className="p-6 md:p-8 overflow-x-auto text-[13px] md:text-sm leading-8">
        <div className="flex">
          {/* Line Numbers */}
          <div className="flex flex-col text-zinc-600 select-none pr-4 text-right mr-4 border-r border-zinc-800/50">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i + 1}>{i + 1}</span>
            ))}
          </div>

          {/* Code */}
          <motion.div 
            className="flex flex-col"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={lineVariants} className="text-zinc-500">
              <span className="text-zinc-500">// Welcome to my workspace</span>
            </motion.div>
            
            <motion.div variants={lineVariants}>
              <span className="text-[#b267e6]">import</span>{' '}
              <span className="text-white">{'{'}</span>{' '}
              <span className="text-[#e5b567]">Developer</span>{' '}
              <span className="text-white">{'}'}</span>{' '}
              <span className="text-[#b267e6]">from</span>{' '}
              <span className="text-[#98c379]">'./universe'</span>
              <span className="text-white">;</span>
            </motion.div>
            
            <motion.div variants={lineVariants} className="h-8"></motion.div>
            
            <motion.div variants={lineVariants}>
              <span className="text-[#b267e6]">const</span>{' '}
              <span className="text-[#e8cd71]">Portfolio</span>{' '}
              <span className="text-white">= {'()'} <span className="text-[#b267e6]">{'=>'}</span> {'{'}</span>
            </motion.div>
            
            <motion.div variants={lineVariants} className="pl-4">
              <span className="text-[#b267e6]">return</span>{' '}
              <span className="text-white">{'('}</span>
            </motion.div>
            
            <motion.div variants={lineVariants} className="pl-8">
              <span className="text-white">{'<'}<span className="text-white font-medium">Developer</span></span>
            </motion.div>
            
            <motion.div variants={lineVariants} className="pl-12">
              <span className="text-[#f97583]">name</span>
              <span className="text-white">=</span>
              <span className="text-[#98c379]">"Shamshod Umarov"</span>
            </motion.div>
            
            <motion.div variants={lineVariants} className="pl-12">
              <span className="text-[#f97583]">role</span>
              <span className="text-white">=</span>
              <span className="text-[#98c379]">"Frontend Developer & AI Engineer"</span>
            </motion.div>
            
            <motion.div variants={lineVariants} className="pl-12">
              <span className="text-[#f97583]">passion</span>
              <span className="text-white">=</span>
              <span className="text-[#98c379]">"Engineering Beyond Boundaries"</span>
            </motion.div>
            
            <motion.div variants={lineVariants} className="pl-8">
              <span className="text-white">{'/>'}</span>
            </motion.div>
            
            <motion.div variants={lineVariants} className="pl-4">
              <span className="text-white">{');'}</span>
            </motion.div>
            
            <motion.div variants={lineVariants}>
              <span className="text-white">{'};'}</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-zinc-800/50">
          <MagneticElement strength={20}>
            <button 
              onClick={(e) => handleScroll(e, 'about')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded text-[#e5b567] border border-[#e5b567]/30 hover:bg-[#e5b567]/10 transition-colors text-xs uppercase tracking-wider font-semibold cursor-pointer"
            >
              <Play size={14} /> Run Profile
            </button>
          </MagneticElement>
          <MagneticElement strength={20}>
            <button 
              onClick={(e) => handleScroll(e, 'projects')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded text-zinc-300 border border-zinc-700 hover:bg-zinc-800 transition-colors text-xs uppercase tracking-wider font-semibold cursor-pointer"
            >
              <Folder size={14} /> View Projects
            </button>
          </MagneticElement>
        </div>
      </div>
    </div>
  );
}
