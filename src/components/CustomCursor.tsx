import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  // Use motion values for smooth tracking
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Velocity values for rotation
  const velocityX = useMotionValue(0);

  // Spring configuration for smooth tracking
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Rotate based on horizontal movement
  const rotation = useTransform(velocityX, [-50, 50], [-15, 15]);

  useEffect(() => {
    // Check if device is desktop
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    let lastX = 0;
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      // Calculate velocity for rotation
      const vx = e.clientX - lastX;
      velocityX.set(vx);
      lastX = e.clientX;

      // Reset velocity after a tiny delay if mouse stops
      setTimeout(() => {
        if (lastX === e.clientX) {
          velocityX.set(0);
        }
      }, 50);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    // Detect hovers on interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.closest('a') || 
        target.closest('button') || 
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('.cursor-pointer') ||
        window.getComputedStyle(target).cursor === 'pointer'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    if (isDesktop) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mousedown', handleMouseDown);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('mouseover', handleMouseOver);
    }

    return () => {
      window.removeEventListener('resize', checkDesktop);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isDesktop, mouseX, mouseY, velocityX]);

  if (!isDesktop) return null;

  // Variants for state animations
  const variants = {
    default: {
      scale: 1,
    },
    hover: {
      scale: 1.4,
    },
    click: {
      scale: 0.8,
      scaleY: 0.7, // Squish effect
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      style={{
        x: smoothX,
        y: smoothY,
        // Align tip of the arrow carefully (instead of centering completely, we offset a bit so the top-left is actual click pos)
        translateX: "-2px",
        translateY: "-2px", 
      }}
    >
      <motion.div
        variants={variants}
        initial="default"
        animate={isClicking ? "click" : isHovering ? "hover" : "default"}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
        style={{ 
          rotate: rotation,
          transformOrigin: "4px 4px" // Keep the rotation centered near the tip of the arrow
        }}
        className="relative"
      >
        {/* Soft purple/pink glow */}
        <div className="absolute inset-0 bg-fuchsia-400/40 blur-xl rounded-full scale-150 transition-transform duration-300" />
        
        {/* Pointer Arrow */}
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="black" 
          stroke="white" 
          strokeWidth="1.5"
          className="relative z-10 drop-shadow-md"
        >
          {/* A classic solid arrow pointer shape */}
          <path d="M4 2l16 11.5-6.5 1.5 3.5 7-3.5 1.5-3.5-7L4 22V2z" />
        </svg>
      </motion.div>
    </motion.div>
  );
}
