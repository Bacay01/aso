"use client";

import { motion } from "motion/react";

// Classic scroll reveal: fades up once as it comes into view.
export default function Reveal({ children, delay = 0, y = 28, className = "", as = "div" }) {
  const M = motion[as];
  return (
    <M
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </M>
  );
}
