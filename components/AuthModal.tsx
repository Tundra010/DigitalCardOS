"use client";

import { motion, AnimatePresence } from "framer-motion";
import AuthForm from "./AuthForm";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "login" | "signup";
}

export default function AuthModal({ isOpen, onClose, type }: AuthModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-white/50 w-full max-w-md">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-800">
              ✖
            </button>
            <AuthForm title={type === "login" ? "Login" : "Sign Up"} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
