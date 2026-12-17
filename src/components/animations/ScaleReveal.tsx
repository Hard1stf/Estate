import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface ScaleRevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  initialScale?: number;
  once?: boolean;
  amount?: number;
  className?: string;
}

const ScaleReveal = ({
  children,
  duration = 0.7,
  delay = 0,
  initialScale = 0.85,
  once = true,
  amount = 0.2,
  className,
}: ScaleRevealProps) => {
  const shouldReducedMotion = useReducedMotion();

  const disableAnimation = shouldReducedMotion !== false;

  return (
    <>
      <motion.div
        initial={
          disableAnimation
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: initialScale }
        }
        whileInView={{ opacity: 1, scale: 1 }}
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

export default ScaleReveal;
