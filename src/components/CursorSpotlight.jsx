import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CursorSpotlight = () => {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.5 });

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX - 260);
      mouseY.set(e.clientY - 260);
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      style={{ x: smoothX, y: smoothY }}
      className="fixed top-0 left-0 w-[520px] h-[520px] rounded-full pointer-events-none z-0 hidden md:block bg-[radial-gradient(circle,rgba(6,182,212,0.09)_0%,rgba(6,182,212,0.03)_40%,transparent_70%)]"
    />
  );
};

export default CursorSpotlight;
