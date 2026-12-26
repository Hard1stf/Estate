import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef, type ReactNode } from 'react';

interface ParallaxProps {
  children: ReactNode;
  distance?: number;
  className?: string;
  contentClassName?: string;
}

const Parallax = ({
  children,
  distance = 50,
  className,
  contentClassName,
}: ParallaxProps) => {
  // Reference the outer container.
  const containerRef = useRef<HTMLDivElement>(null);

  // Respect the user's reduced-motion preference.
  const shouldReducedMotion = useReducedMotion();
  const disableAnimation = shouldReducedMotion !== false;

  // track the container's progress though the viewport.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Map scroll progress to vertical movement.
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return (
    <>
    <div ref={containerRef} className={className}>
      <motion.div 
      style={{y: disableAnimation? 0 : y}}
      className={contentClassName}
      >
        {children}
      </motion.div>
    </div>
    </>
  );
};

export default Parallax;
