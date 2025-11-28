"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "frost";
  className?: string;
  href?: string;
}

export default function Button({ label, onClick, variant = "frost", className, href }: ButtonProps) {
  const base = "px-6 py-3 rounded-xl font-medium backdrop-blur-xl transition-all duration-200";
  const variants: Record<ButtonProps["variant"], string> = {
    frost: "bg-white/65 border border-white/30 shadow-lg text-[#0A1A2F] hover:border-blue-400 hover:shadow-blue-200/50",
    primary:
      "relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-[0_0_25px_rgba(80,140,255,0.45)] hover:scale-[1.04] active:scale-[0.98] border border-blue-500 transition-all duration-300 before:content-[''] before:absolute before:inset-0 before:rounded-xl before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:opacity-0 hover:before:opacity-100 before:animate-[sweep_2.5s_linear_infinite]",
    secondary: "bg-white/50 text-[#0A1A2F] border border-gray-300 hover:bg-white/80 hover:border-blue-300",
  };

  const classes = [base, variants[variant], className].filter(Boolean).join(" ");

  const button = (
    <motion.button whileHover={{ scale: 1.04, boxShadow: "0 0 35px rgba(90, 150, 255, 0.45)" }} whileTap={{ scale: 0.98 }} onClick={onClick} className={classes}>
      {label}
    </motion.button>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {button}
      </Link>
    );
  }

  return button;
}
