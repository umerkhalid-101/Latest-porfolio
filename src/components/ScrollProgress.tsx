import { motion, useScroll } from 'motion/react';

/** How far down the page you are. Tied to the scroll itself, so it never trails behind. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 h-[3px] z-[9999] pointer-events-none bg-brand origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
