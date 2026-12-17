import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

// Supported animation directions
type StaggerDirection = 'up' | 'down' | 'left' | 'right';

// Parent component props
interface StaggerProps {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  once?: boolean;
  amount?: number;
  className?: string;
}

// Child component props
interface StaggerItemProps {
  children: ReactNode;
  direction?: StaggerDirection;
  duration?: number;
  className?: string;
}

// Direction configuration
const directionOffset = {
  up: { x: 0, y: 30 },
  down: { x: 0, y: -30 },
  right: { x: 30, y: 0 },
  left: { x: -30, y: 0 },
};

// Parent Animation variants
// containerVariants controls the timing for all StaggerItem children.
// "hidden" has no transition settings. When the parent changes to "visible",
// Framer Motion (via `custom`) passes the stagger options to this function.
// `staggerChildren` waits this many seconds between starting each child animation,
// while `delayChildren` waits before starting the first child's animation.
const containerVariants = {
  hidden: {},
  visible: (options: { staggerDelay: number; delayChildren: number }) => ({
    transition: {
      staggerChildren: options.staggerDelay,
      delayChildren: options.delayChildren,
    },
  }),
};

// Individual child animation variants
const itemVariants = {
  hidden: (direction: StaggerDirection) => ({
    opacity: 0,
    ...directionOffset[direction],
  }),

  visible: {
    opacity: 1,
    x: 0,
    y: 0,
  },
};

// Parent component
export const Stagger = ({
  children,
  staggerDelay = 0.12,
  delayChildren = 0,
  once = true,
  amount = 0.2,
  className,
}: StaggerProps) => {
  const shouldReducedMotion = useReducedMotion();

  const disableAnimation = shouldReducedMotion !== false;

  return (
    <>
      <motion.div
        variants={containerVariants}
        custom={{
          staggerDelay: disableAnimation ? 0 : staggerDelay,
          delayChildren: disableAnimation ? 0 : delayChildren,
        }}
        initial={disableAnimation ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={{ once, amount }}
        className={className}
      >
        {children}
      </motion.div>
    </>
  );
};

// Child component
export const StaggerItem = ({
  children,
  direction = 'up',
  duration = 0.6,
  className,
}: StaggerItemProps) => {
  const shouldReducedMotion = useReducedMotion();
  const disableAnimation = shouldReducedMotion !== false;
  return (
    <>
      <motion.div
        variants={itemVariants}
        custom={direction}
        transition={{
          duration: disableAnimation ? 0 : duration,
          ease: [0.42, 0, 0.58, 1],
        }}
        className={className}
      >
        {children}
      </motion.div>
    </>
  );
};

/*
 * Variant implementation and animation flow:
 *
 * `containerVariants` belongs to the parent `<motion.div>` rendered by
 * `Stagger`. It controls the sequence of all matching `StaggerItem` children.
 *   - `hidden` is the initial parent state and has no transition settings.
 *   - `visible` is a function variant. When the parent enters the viewport,
 *     Motion calls it with the `custom` object supplied by `Stagger`.
 *   - It returns a transition containing `staggerChildren` and
 *     `delayChildren`. `staggerChildren` waits between item starts, while
 *     `delayChildren` waits before the first item starts.
 *
 * `itemVariants` belongs to each child `<motion.div>` rendered by
 * `StaggerItem`. It defines the child's hidden and visible states.
 *   - `hidden` is a function variant that receives `direction` through
 *     `custom`. It combines opacity: 0 with the matching offsets from
 *     `directionOffset`, such as y: 30 for `up`.
 *   - `visible` restores opacity: 1 and sets x: 0 and y: 0, causing the child
 *     to animate from the configured direction into its final position.
 *
 * Execution flow:
 *   1. `Stagger` starts as `hidden`, or as `visible` when reduced motion is enabled.
 *   2. `whileInView="visible"` changes the parent state when its viewport
 *      threshold is reached. `once` and `amount` are forwarded to `viewport`.
 *   3. Motion propagates the parent state to descendant items that use matching
 *      item variants and executes the container's stagger transition.
 *   4. `StaggerItem` passes its direction to `itemVariants.hidden` and applies
 *      `duration` (or 0 in reduced-motion mode) to each item transition.
 *   5. The first item waits for `delayChildren`, then later items begin in
 *      staggered sequence according to `staggerChildren`; with reduced motion,
 *      both stagger timing values are 0 so items appear immediately.
 */
 