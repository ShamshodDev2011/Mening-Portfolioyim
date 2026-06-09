import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Award, ArrowLeft, Download, ZoomIn, ZoomOut, Check, ExternalLink } from 'lucide-react';
import { useRouter } from '../lib/router';
import { useTranslation } from 'react-i18next';
import MagneticElement from './MagneticElement';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  description: string;
  skillsLearned: string[];
  credentialId?: string;
  category: string;
}

export const certificates: Certificate[] = [
  {
    id: "frontend-development",
    title: "Frontend Development Certificate",
    issuer: "Yagona IT Academy",
    date: "06.10.2025",
    image: "https://i.ibb.co/qFsHqxHk/image.png",
    description: "Comprehensive frontend engineering certificate covering advanced responsive interfaces, deep React state machines, modern style workflows, system optimizations, and fluid component lifecycle practices.",
    skillsLearned: ["React.js", "TypeScript", "Tailwind CSS", "JavaScript ES6+", "HTML5/CSS3", "Responsive Systems"],
    credentialId: "YITA-2025-FE-0892",
    category: "Frontend"
  },
  {
    id: "advanced-javascript",
    title: "Advanced JavaScript & TypeScript Mastery",
    issuer: "Tech Academy Uzbekistan",
    date: "14.05.2025",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop",
    description: "Deep dive into synchronous/asynchronous runtime cycles, JS design patterns, lexical closures, memory management, strict type modeling, generic utilities, and enterprise scale static compilation.",
    skillsLearned: ["TypeScript Engine", "Asynchronous Patterns", "Generics", "Module Systems", "Clean Development"],
    credentialId: "TAU-ASTS-11928",
    category: "Languages"
  },
  {
    id: "ai-integration-engineer",
    title: "AI Integration & Machine Learning Web Systems",
    issuer: "Global AI Hub",
    date: "20.12.2024",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    description: "Focused on bridging human interfaces with modern LLM intelligence. Implemented server-side streaming pipelines, embeddings vector queries, custom model tuning, and structured system guidelines.",
    skillsLearned: ["Gemini API", "Vector Embeddings", "Retrieval-Augmented Generation", "Server Bridges", "Intelligence Workflows"],
    credentialId: "AIHUB-ML-908129",
    category: "AI & Innovation"
  }
];

export default function Certificates() {
  const { path, navigateTo } = useRouter();
  const { t } = useTranslation();
  const [zoomScale, setZoomScale] = useState(1);
  const [isCopied, setIsCopied] = useState(false);

  // Parse current route
  const isDetailView = path.startsWith('/certificates/');
  const activeId = isDetailView ? path.substring('/certificates/'.length) : null;
  const currentCert = activeId ? certificates.find(c => c.id === activeId) : null;

  // Handle direct image download via opening or saving link
  const handleDownload = (imgUrl: string, title: string) => {
    // Create temporary link and click it to download or view
    const link = document.createElement('a');
    link.href = imgUrl;
    link.target = '_blank';
    link.download = `${title.toLowerCase().replace(/\s+/g, '-')}-certificate.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyCredential = (id?: string) => {
    if (!id) return;
    navigator.clipboard.writeText(id);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // If detail view path mismatch, automatically navigate to main page
  if (isDetailView && !currentCert) {
    navigateTo('/certificates');
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 font-sans selection:bg-violet-500/30 selection:text-white pt-24 pb-20 relative overflow-hidden transition-colors duration-500">
      
      {/* Dynamic Background Mesh Grid and Soft Ambient Orbs */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-[40rem] h-[40rem] bg-violet-600/10 dark:bg-violet-600/10 rounded-full blur-[120px] opacity-70 dark:opacity-100" />
        <div className="absolute bottom-1/4 -right-20 w-[45rem] h-[45rem] bg-emerald-600/5 dark:bg-emerald-600/5 rounded-full blur-[140px] opacity-70 dark:opacity-100" />
        <div className="absolute top-1/2 left-1/3 w-[30rem] h-[30rem] bg-indigo-600/8 dark:bg-indigo-600/8 rounded-full blur-[100px] opacity-70 dark:opacity-100" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#111317_1px,transparent_1px),linear-gradient(to_bottom,#111317_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] opacity-70 dark:opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <AnimatePresence mode="wait">
          {!isDetailView ? (
            /* ==================== CERTIFICATES LIST GRID ==================== */
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="space-y-12"
            >
              {/* Back to Home Button */}
              <div className="flex items-center">
                <button
                  onClick={() => navigateTo('/')}
                  className="group flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors py-2"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  {t('certificates.back_to_portfolio', 'Back to Portfolio')}
                </button>
              </div>

              {/* Title Header Section */}
              <div className="text-center md:text-left space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/60 dark:bg-zinc-900/60 backdrop-blur text-xs tracking-widest uppercase text-violet-600 dark:text-violet-400 font-mono">
                  <Award className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400 animate-pulse" />
                  {t('certificates.badge', 'Verified Credentials')}
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans tracking-tight text-zinc-900 dark:text-white font-semibold">
                  {t('certificates.title', 'Certificates & Achievements')}
                </h1>
                <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-base sm:text-lg leading-relaxed font-light">
                  {t('certificates.subtitle', 'Professional certifications, achievements and learning journey.')}
                </p>
              </div>

              {/* Responsive Grid Catalog */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
                {certificates.map((cert, index) => {
                  const localTitle = t(`certificates.items.${cert.id}.title`, cert.title);
                  const localIssuer = t(`certificates.items.${cert.id}.issuer`, cert.issuer);
                  const localDescription = t(`certificates.items.${cert.id}.description`, cert.description);
                  const localCategory = t(`certificates.items.${cert.id}.category`, cert.category);

                  return (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                      className="group relative flex flex-col h-full bg-white/60 dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl overflow-hidden backdrop-blur-md hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)] transition-all duration-500 cursor-default"
                    >
                      
                      {/* Glowing Accent Border Top */}
                      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      
                      {/* Image Area with Zoom */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-805/60">
                        <img
                          src={cert.image}
                          alt={localTitle}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-95 opacity-90 group-hover:opacity-100 group-hover:brightness-100"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-200 dark:from-zinc-950 via-transparent to-transparent opacity-40 dark:opacity-60" />
                        
                        {/* Floating Category Tag */}
                        <span className="absolute top-3 right-3 text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded bg-zinc-200/90 dark:bg-zinc-900/90 border border-zinc-300 dark:border-zinc-800 backdrop-blur-sm text-zinc-700 dark:text-zinc-300">
                          {localCategory}
                        </span>
                      </div>

                      {/* Meta and Copy Details */}
                      <div className="flex-1 p-6 flex flex-col justify-between space-y-5">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-500">
                            <Calendar className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500" />
                            <span>{cert.date}</span>
                            <span className="text-zinc-300 dark:text-zinc-700">•</span>
                            <span>{localIssuer}</span>
                          </div>
                          <h3 className="text-lg font-sans font-medium text-zinc-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors duration-300 tracking-tight leading-snug">
                            {localTitle}
                          </h3>
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                            {localDescription}
                          </p>
                        </div>

                        {/* Interactive Trigger Button */}
                        <div className="pt-2">
                          <MagneticElement strength={12}>
                            <button
                              onClick={() => navigateTo(`/certificates/${cert.id}`)}
                              className="w-full py-3 px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/60 dark:bg-zinc-900/60 text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white hover:bg-violet-500/10 hover:border-violet-500/30 font-mono text-[10px] uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                            >
                              <ZoomIn className="w-3.5 h-3.5" />
                              {t('certificates.view_details', 'View Full Certificate')}
                            </button>
                          </MagneticElement>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            /* ==================== CERTIFICATE SHOWCASE / DETAIL PAGE ==================== */
            <motion.div
              key="detail"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="space-y-10"
            >
              {/* Back to Catalog Button */}
              <div className="flex items-center">
                <button
                  onClick={() => navigateTo('/certificates')}
                  className="group flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors py-2"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  {t('certificates.back_to_certificates', 'Back to Certificates')}
                </button>
              </div>

              {/* Showcase Dual-Column Screen */}
              {currentCert && (() => {
                const localTitle = t(`certificates.items.${currentCert.id}.title`, currentCert.title);
                const localIssuer = t(`certificates.items.${currentCert.id}.issuer`, currentCert.issuer);
                const localDescription = t(`certificates.items.${currentCert.id}.description`, currentCert.description);
                const localCategory = t(`certificates.items.${currentCert.id}.category`, currentCert.category);

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                    
                    {/* Left Column: Premium Zoomable Image Frame */}
                    <div className="lg:col-span-7 space-y-4">
                      <div className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800/80 bg-white dark:bg-zinc-950 backdrop-blur-md shadow-xl dark:shadow-2xl p-4 sm:p-6 group/image">
                        
                        {/* Image Action Overlay Bar */}
                        <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
                          <button
                            onClick={() => setZoomScale(prev => Math.min(prev + 0.25, 2))}
                            disabled={zoomScale >= 2}
                            className="p-2 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300 transition-all flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider"
                            title="Zoom In"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setZoomScale(prev => Math.max(prev - 0.25, 0.75))}
                            disabled={zoomScale <= 0.75}
                            className="p-2 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300 transition-all flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider"
                            title="Zoom Out"
                          >
                            <ZoomOut className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setZoomScale(1)}
                            className="p-2 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300 transition-all text-[10px] font-mono"
                            title="Reset Zoom"
                          >
                            1:1
                          </button>
                        </div>

                        {/* Display Viewport with custom Zoom Matrix */}
                        <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-zinc-100/50 dark:bg-black/40 flex items-center justify-center relative cursor-zoom-in">
                          <motion.img
                            src={currentCert.image}
                            alt={localTitle}
                            referrerPolicy="no-referrer"
                            style={{ imageRendering: "auto" }}
                            animate={{ scale: zoomScale }}
                            transition={{ type: "spring", stiffness: 200, damping: 25 }}
                            className="w-full h-full object-contain pointer-events-none"
                          />
                        </div>

                        {/* Interactive Drag Hint */}
                        <div className="text-center font-mono text-[9px] text-zinc-400 dark:text-zinc-500 tracking-wider pt-2">
                          {t('certificates.zoom_hint', 'Tip: Use control bar on top right to zoom the original seal.')}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Key Details & Actions Panel */}
                    <div className="lg:col-span-5 space-y-8">
                      
                      {/* Header Details */}
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded bg-violet-100 dark:bg-violet-950/40 border border-violet-200 dark:border-violet-800/40 text-violet-700 dark:text-violet-300">
                            {localCategory}
                          </span>
                          <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-650 dark:text-zinc-400">
                            {currentCert.date}
                          </span>
                        </div>
                        
                        <h2 className="text-3xl sm:text-4xl font-sans tracking-tight leading-tight text-zinc-900 dark:text-white font-semibold">
                          {localTitle}
                        </h2>
                        
                        <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400 font-mono">
                          <Award className="w-5 h-5 text-violet-500 dark:text-violet-400" />
                          <span className="text-zinc-900 dark:text-white font-sans">{localIssuer}</span>
                        </div>
                      </div>

                      {/* Description Glass Block */}
                      <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-zinc-900/20 backdrop-blur-sm space-y-4">
                        <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                          {t('certificates.program_details', 'Program Specification')}
                        </h4>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-light">
                          {localDescription}
                        </p>
                      </div>

                      {/* Skill Tags list */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400 dark:text-zinc-550">
                          {t('certificates.skills_earned', 'Aquired Proficiencies')}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {currentCert.skillsLearned.map((skill) => (
                            <span
                              key={skill}
                              className="text-xs px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800/80 bg-white/40 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300 font-mono flex items-center gap-1.5"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Verified ID copy block */}
                      {currentCert.credentialId && (
                        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/50 dark:bg-zinc-950/50 flex items-center justify-between gap-3">
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-500 uppercase tracking-widest block">
                              {t('certificates.credential_id', 'Credential Seal ID')}
                            </span>
                            <span className="text-xs text-zinc-700 dark:text-zinc-300 font-mono select-all">
                              {currentCert.credentialId}
                            </span>
                          </div>
                          <button
                            onClick={() => copyCredential(currentCert.credentialId)}
                            className="px-3 py-1.5 rounded bg-white hover:bg-zinc-100 dark:bg-zinc-900 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-[10px] font-mono text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> : <Award className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />}
                            {isCopied ? t('certificates.copied', 'Copied') : t('certificates.copy', 'Copy')}
                          </button>
                        </div>
                      )}

                      {/* Action Triggers Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        <MagneticElement strength={15}>
                          <button
                            onClick={() => handleDownload(currentCert.image, currentCert.title)}
                            className="w-full py-4 px-6 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 hover:bg-zinc-800 dark:hover:bg-zinc-200 font-mono text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-black/5"
                          >
                            <Download className="w-4 h-4" />
                            {t('certificates.download', 'Download File')}
                          </button>
                        </MagneticElement>

                        <MagneticElement strength={10}>
                          <button
                            onClick={() => navigateTo('/certificates')}
                            className="w-full py-4 px-6 rounded-xl border border-zinc-200 dark:border-zinc-805 bg-white/40 dark:bg-zinc-900/60 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer text-zinc-700 dark:text-zinc-300"
                          >
                            <ArrowLeft className="w-4 h-4" />
                            {t('certificates.back', 'Back to List')}
                          </button>
                        </MagneticElement>

                      </div>

                    </div>

                  </div>
                );
              })()}

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
