"use client";

import { domAnimation, LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import type { HTMLMotionProps } from "motion/react";
import type { ElementType, ReactNode } from "react";

const motionElements = {
  a: m.a,
  article: m.article,
  button: m.button,
  details: m.details,
  div: m.div,
  footer: m.footer,
  h1: m.h1,
  h2: m.h2,
  header: m.header,
  p: m.p,
  section: m.section,
  span: m.span,
} as const;

type MotionTag = keyof typeof motionElements;
type MotionElementProps<T extends MotionTag> = Omit<
  HTMLMotionProps<T>,
  "animate" | "initial" | "transition" | "variants" | "viewport" | "whileInView"
> & {
  as?: T;
  delay?: number;
  distance?: number;
};

const viewport = {
  once: true,
  amount: 0.12,
  margin: "0px 0px -36px 0px",
};

function renderMotionElement<T extends MotionTag>(
  as: T,
  props: HTMLMotionProps<T>,
) {
  const Element = motionElements[as] as ElementType;
  return <Element {...props} />;
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export function Reveal<T extends MotionTag = "div">({
  as = "div" as T,
  delay = 0,
  distance = 18,
  scale = 1,
  ...props
}: MotionElementProps<T> & { scale?: number }) {
  return renderMotionElement(as, {
    ...props,
    initial: { opacity: 0, y: distance, scale },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport,
    transition: { duration: 0.65, delay, ease: "easeOut" },
  } as HTMLMotionProps<T>);
}

export function SlideIn<T extends MotionTag = "div">({
  as = "div" as T,
  delay = 0,
  distance = 24,
  direction = "left",
  ...props
}: MotionElementProps<T> & { direction?: "left" | "right" }) {
  const initialX = direction === "left" ? -distance : distance;

  return renderMotionElement(as, {
    ...props,
    initial: { opacity: 0, x: initialX },
    whileInView: { opacity: 1, x: 0 },
    viewport,
    transition: { duration: 0.7, delay, ease: "easeOut" },
  } as HTMLMotionProps<T>);
}

export function FadeIn<T extends MotionTag = "div">({
  as = "div" as T,
  delay = 0,
  ...props
}: MotionElementProps<T>) {
  return renderMotionElement(as, {
    ...props,
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport,
    transition: { duration: 0.65, delay, ease: "easeOut" },
  } as HTMLMotionProps<T>);
}

const staggerContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.04,
    },
  },
};

const staggerItemVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

export function StaggerContainer({
  children,
  ...props
}: Omit<
  HTMLMotionProps<"div">,
  "animate" | "initial" | "transition" | "variants" | "viewport" | "whileInView"
>) {
  return (
    <m.div
      {...props}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={staggerContainerVariants}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem<T extends MotionTag = "div">({
  as = "div" as T,
  ...props
}: Omit<
  HTMLMotionProps<T>,
  "animate" | "initial" | "transition" | "variants" | "viewport" | "whileInView"
> & { as?: T }) {
  return renderMotionElement(as, {
    ...props,
    variants: staggerItemVariants,
  } as HTMLMotionProps<T>);
}

export function FloatingElement<T extends MotionTag = "div">({
  as = "div" as T,
  children,
  ...props
}: MotionElementProps<T>) {
  return renderMotionElement(as, {
    ...props,
    children,
    animate: { y: [0, -5, 0] },
    transition: { duration: 9, ease: "easeInOut", repeat: Infinity },
  } as HTMLMotionProps<T>);
}
