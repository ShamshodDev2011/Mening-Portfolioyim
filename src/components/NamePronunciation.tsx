import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2 } from 'lucide-react';

export default function NamePronunciation() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Chrome and other browsers load voices asynchronously, this triggers preload
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handlePlay = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    
    // 1. Try to find Uzbek voice
    let selectedVoice = voices.find(v => v.lang.toLowerCase().startsWith('uz'));
    let textToSpeak = "Shamshod Umarov";

    if (!selectedVoice) {
      // 2. Try Russian voice (excellent at pronouncing Central Asian names smoothly)
      selectedVoice = voices.find(v => v.lang.toLowerCase().startsWith('ru'));
      if (selectedVoice) {
        textToSpeak = "Шамшод Умаров";
      }
    }

    if (!selectedVoice) {
      // 3. Try Turkish voice (perfect vocal harmony for such names)
      selectedVoice = voices.find(v => v.lang.toLowerCase().startsWith('tr'));
      if (selectedVoice) {
        textToSpeak = "Şamşod Umarov";
      }
    }

    if (!selectedVoice) {
      // 4. Fallback to premium English voice, using precise phonetic spelling
      // "Shahm-shod" makes sure 'a' is not a short 'ae' / "shem" sound
      // "Oo-mah-rov" prevents swallowing of the middle 'a' ("umrov")
      selectedVoice = voices.find(v => {
        const name = v.name.toLowerCase();
        return (
          (name.includes('male') || name.includes('david') || name.includes('guy') || name.includes('en-us') || name.includes('natural')) &&
          !name.includes('female') && !name.includes('zira') && !name.includes('hazel')
        );
      }) || voices.find(v => v.lang.startsWith('en')) || voices[0];
      
      textToSpeak = "Shahm-shod Oo-mah-rov";
    }

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = 0.85;   // Deep, slow, premium pronunciation flow
    utterance.pitch = 0.92;  // Confident, professional bass level
    utterance.volume = 1.0;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="relative inline-flex items-center ml-4 md:ml-6 select-none">
      {/* Speaker Button with Glow and Pulse */}
      <button
        onClick={handlePlay}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        aria-label="Play name pronunciation"
        className="relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-zinc-200/40 dark:border-zinc-800/80 bg-white/5 backdrop-blur-sm shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500/50 group"
      >
        {/* Glow effect backdrops */}
        <div 
          className={`absolute inset-0 rounded-full bg-purple-500/20 blur-md transition-all duration-500 opacity-0 group-hover:opacity-100 ${
            isPlaying ? 'opacity-100 scale-125 blur-lg' : ''
          }`} 
        />
        
        {/* Animated outer sound pulses */}
        {isPlaying && (
          <>
            <motion.div
              animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut" }}
              className="absolute inset-0 rounded-full border border-purple-500/40"
            />
            <motion.div
              animate={{ scale: [1, 2.2], opacity: [0.4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeOut", delay: 0.5 }}
              className="absolute inset-0 rounded-full border border-purple-500/20"
            />
          </>
        )}

        {/* Content Container (Speaker icon vs Animating sound waves) */}
        <div className="relative z-10 text-black dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
          {isPlaying ? (
            // Animated Sound Waves
            <div className="flex items-end gap-0.5 h-4 w-4 justify-center">
              {[...Array(4)].map((_, i) => (
                <motion.span
                  key={i}
                  animate={{
                    height: [
                      i % 2 === 0 ? "4px" : "8px", 
                      i % 2 === 0 ? "16px" : "12px", 
                      i % 2 === 0 ? "4px" : "8px"
                    ]
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.6 + i * 0.1,
                    ease: "easeInOut"
                  }}
                  className="w-[3px] bg-purple-600 dark:bg-purple-400 rounded-full"
                />
              ))}
            </div>
          ) : (
            // Static High Quality Speaker Icon
            <motion.div
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.9 }}
              className="flex items-center justify-center animate-pulse"
            >
              <Volume2 className="w-5 h-5 transition-transform duration-300 text-zinc-800 dark:text-zinc-200" />
            </motion.div>
          )}
        </div>
      </button>

      {/* Modern Fade Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute left-1/2 -translate-x-1/2 -top-12 z-50 whitespace-nowrap px-3 py-1.5 text-[11px] font-medium uppercase tracking-wider text-white bg-zinc-950 dark:bg-zinc-900 border border-zinc-800/80 rounded-lg shadow-xl pointer-events-none"
          >
            Listen to pronunciation
            {/* Tooltip arrow */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-zinc-950 dark:border-t-zinc-900" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
