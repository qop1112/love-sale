"use client";
import { motion } from "framer-motion";
import * as React from "react";

export function FadeIn({ children, delay=0 }: { children: React.ReactNode; delay?: number }){
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay }}
    >
      {children}
    </motion.div>
  );
}
