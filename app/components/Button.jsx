"use client";
import { motion } from "framer-motion";

export default function Button({ label, outlined = false }) {
  return (
    <motion.button
      whileHover={{
        scale: 1.08,
        boxShadow: "0 0 20px rgba(147, 197, 253, 0.5)",
        y: -3,
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 250, damping: 15 }}
      className={`relative px-8 py-3 rounded-full font-semibold text-base md:text-lg transition-all duration-300 backdrop-blur-sm shadow-[0_8px_30px_rgba(0,0,0,0.1)] 
      ${
        outlined
          ? "border border-white/30 text-white hover:bg-white/10"
          : "bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-white hover:from-blue-500 hover:to-purple-500"
      }`}
    >
      {/* === 3D Glow Layer === */}
      <motion.span
        className="absolute inset-0 rounded-full bg-gradient-to-r from-white/20 to-transparent opacity-0 blur-md"
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      />

      {/* === Floating animation for subtle liveliness === */}
      <motion.span
        animate={{ y: [0, -3, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: Math.random(),
        }}
      >
        {label}
      </motion.span>
    </motion.button>
  );
}
