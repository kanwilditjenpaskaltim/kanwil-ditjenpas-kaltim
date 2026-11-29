"use client";

import type { CSSProperties, ReactNode, Ref } from "react";
import { motion, type Variants } from "motion/react";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;
export const MOTION_VIEWPORT = { once: true, amount: 0.15 } as const;

type RevealDirection = "up" | "down" | "left" | "right" | "none";

interface MotionRevealProps {
  children: ReactNode;
  direction?: RevealDirection;
  distance?: number;
  delay?: number;
  duration?: number;
  scale?: number;
  className?: string;
  style?: CSSProperties;
}

function getOffset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "up":
      return { x: 0, y: distance };
    case "down":
      return { x: 0, y: -distance };
    case "left":
      return { x: distance, y: 0 };
    case "right":
      return { x: -distance, y: 0 };
    case "none":
    default:
      return { x: 0, y: 0 };
  }
}

/**
 * Wrapper animasi reveal saat elemen masuk viewport pada portal publik.
 */
export function MotionReveal({
  children,
  direction = "up",
  distance = 22,
  delay = 0,
  duration = 0.55,
  scale = 1,
  className,
  style,
}: MotionRevealProps) {
  const offset = getOffset(direction, distance);

  return (
    <motion.div
      initial={{ opacity: 0, x: offset.x, y: offset.y, scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={MOTION_VIEWPORT}
      transition={{ duration, delay, ease: MOTION_EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: (stagger = 0.09) => ({
    transition: {
      staggerChildren: stagger,
    },
  }),
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: MOTION_EASE,
    },
  },
};

interface MotionStaggerProps {
  children: ReactNode;
  stagger?: number;
  className?: string;
  style?: CSSProperties;
  ref?: Ref<HTMLDivElement>;
}

/**
 * Container grid/list yang memunculkan item-item di dalamnya secara berurutan.
 */
export function MotionStagger({
  children,
  stagger = 0.09,
  className,
  style,
  ref,
}: MotionStaggerProps) {
  return (
    <motion.div
      ref={ref}
      variants={staggerContainerVariants}
      custom={stagger}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

interface MotionStaggerItemProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

/**
 * Item anak di dalam `MotionStagger`.
 */
export function MotionStaggerItem({
  children,
  className,
  style,
}: MotionStaggerItemProps) {
  return (
    <motion.div
      variants={staggerItemVariants}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}
