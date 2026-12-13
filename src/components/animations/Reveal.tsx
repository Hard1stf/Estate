import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

type RevealDirection = 'up' | 'down' | 'right' | 'left';

interface RevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
  className?: string;
}

const directionOffset = {
  up: { x: 0, y: 50 },
  down: { x: 0, y: -50 },
  right: { x: -50, y: 0 },
  left: { x: 50, y: 0 },
};

const Reveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  once = true,
  amount = 0.2,
  className,
}: RevealProps) => {
  /*
   Check whether the user has enabled the "Reduce Motion" preference in their operating system.
   Returns:
     true  -> User prefers reduced motion.
     false -> User allows animations.
     null  -> Preference has not been determined yet.

   This hook helps us make animations accessible to users who may 
   experience discomfort from excessive motion.
  */
  const shouldReducedMotion = useReducedMotion();

  // Disable entrance animations if the user prefers reduced motion
  // or if their motion preference hasn't been determined yet.
  const disableAnimation = shouldReducedMotion !== false;

  // Set the element's initial state based on the user's motion preference
  const initialState = disableAnimation
    ? { opacity: 1, x: 0, y: 0 } // Immediately visible, no movement
    : { opacity: 0, ...directionOffset[direction] }; // Hidden at the specified offset

  return (
    <>
      <motion.div
        initial={initialState}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once, amount }}
        transition={{
          duration: shouldReducedMotion ? 0 : duration,
          delay: shouldReducedMotion ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    </>
  );
};

export default Reveal;
