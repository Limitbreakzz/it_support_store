// Shared Framer Motion (motion/react) animation presets

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 380,
  damping: 26,
};

export const SPRING_GENTLE = {
  type: 'spring',
  stiffness: 240,
  damping: 22,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12,
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE_OUT_EXPO,
    },
  },
};
