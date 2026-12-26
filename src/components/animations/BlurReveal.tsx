import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface BlurRevealProps {
  children: ReactNode;
  duration?: number;
  delay?: number;
  initialBlur?: number;
  once?: boolean;
  amount?: number;
  className?: string;
}

const BlurReveal = ({
  children,
  delay = 0,
  duration = 0.8,
  initialBlur = 12,
  once = true,
  amount = 0.2,
  className,
}: BlurRevealProps) => {
  const shouldReducedMotion = useReducedMotion();
  const disableAnimation = shouldReducedMotion !== false;

  return (
    <>
      <motion.div
        initial={
          disableAnimation
            ? { opacity: 1, filter: 'blur(0px)' }
            : { opacity: 0, filter: `blur(${initialBlur}px)` }
        }
        whileInView={{ opacity: 1, filter: 'blur(0px)' }}
        viewport={{ once, amount }}
        transition={{
          duration: disableAnimation ? 0 : duration,
          delay: disableAnimation ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    </>
  );
};

export default BlurReveal;
