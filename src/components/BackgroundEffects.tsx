import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'motion/react';

export default function BackgroundEffects() {
  const [isDesktop, setIsDesktop] = useState(true);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Smooth out the mouse movement slightly for the spotlight
  const springConfig = { damping: 40, stiffness: 150, mass: 1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    if (isDesktop) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('resize', checkDesktop);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isDesktop, mouseX, mouseY]);

  // A very soft radial gradient tracking the mouse
  const spotlightBackground = useMotionTemplate`radial-gradient(800px circle at ${smoothX}px ${smoothY}px, rgba(178, 103, 230, 0.07), transparent 40%)`;

  return (
    <>
      {/* Background Noise / Grain */}
      <div 
        className="pointer-events-none fixed inset-0 z-[9998] h-full w-full opacity-[0.05]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          mixBlendMode: 'overlay' /* Helps blend with the dark background */
        }}
      />

      {/* Mouse Spotlight Effect */}
      {isDesktop && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-0 h-full w-full"
          style={{
            background: spotlightBackground
          }}
        />
      )}
    </>
  );
}
