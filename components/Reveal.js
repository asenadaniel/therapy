"use client";

import { motion, useReducedMotion } from "framer-motion";

// Fades and lifts content in as it scrolls into view. Does nothing for visitors who prefer reduced motion.
export default function Reveal({ children, delay = 0, y = 24, as = "div", className }) {
  const reduce = useReducedMotion();
  const Tag = motion[as] || motion.div;
  if (reduce) return <Tag className={className}>{children}</Tag>;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </Tag>
  );
}
