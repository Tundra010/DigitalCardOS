"use client";

import { AnimatePresence } from "framer-motion";

export default function PageTransitionProvider({ children }) {
  return <AnimatePresence mode="wait">{children}</AnimatePresence>;
}
