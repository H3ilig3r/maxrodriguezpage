import { Variants } from "framer-motion";

export const transitionVariantsPage: Variants = {
  initial: {
    x: "100%",
    width: "100%",
  },
  animate: {
    x: "0%",
    width: "0%",
  },
  exit: {
    x: ["0%", "100%"],
    width: ["0%", "100%"],
  },
};

export const motionTransitionsAbout: Variants = {
  initial: {
    opacity: 0,
    y: 200, 
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 2.3,
      type: "tween" as const,
      ease: [0.25, 0.6, 0.3, 0.8],
    },
  },
  exit: {
    opacity: 0,
    y: 200,
    transition: {
      duration: 2.3,
      type: "tween" as const,
      ease: [0.25, 0.6, 0.3, 0.8],
    },
  },
};

export const fadeIn = (position: 'right' | 'bottom'): Variants => {
  return {
    visible: {
      x: 0,
      y: 0,
      opacity: 1,
      transition: {
        type: "tween" as const,
        duration: 1.4,
        delay: 0.5,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
    hidden: {
      x: position === 'right' ? 80 : 0,
      y: position === 'bottom' ? -80 : 0,
      opacity: 0,
      transition: {
        type: "tween" as const,
        duration: 0.5,
        delay: 0.5,
        ease: [0.25, 0.25, 0.25, 0.25],
      },
    },
  };
};