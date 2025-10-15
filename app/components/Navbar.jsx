"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);

  // Detect scroll to adjust navbar style
  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolling
          ? "bg-white/60 backdrop-blur-2xl border-b border-gray-200 shadow-[0_8px_32px_rgba(0,0,0,0.15)]"
          : "bg-gradient-to-b from-black/30 via-black/20 to-transparent backdrop-blur-2xl border-b border-white/10"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative">
        {/* === Logo === */}
        <motion.div
          whileHover={{ scale: 1.07, rotate: 2 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="flex items-center space-x-3 cursor-pointer"
        >
          <img
            src="/logo.png"
            alt="Route 34 Logo"
            className="h-14 w-auto drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          />
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className={`font-semibold text-lg tracking-wider transition-colors duration-500 ${
              scrolling
                ? "text-gray-900 drop-shadow-[0_0_6px_rgba(0,0,0,0.1)]"
                : "text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]"
            }`}
          >
            ROUTE 34
          </motion.h1>
        </motion.div>

        {/* === Desktop Menu === */}
        <ul
          className={`hidden md:flex space-x-8 font-medium text-sm tracking-wide transition-colors duration-500 ${
            scrolling ? "text-gray-900" : "text-white"
          }`}
        >
          {["Home", "About", "Services", "Gallery", "Contact"].map((item) => (
            <motion.li
              key={item}
              whileHover={{
                scale: 1.1,
                textShadow:
                  scrolling === false
                    ? "0 0 8px rgba(147,197,253,0.9)"
                    : "0 0 6px rgba(0,0,0,0.3)",
                y: -2,
              }}
              transition={{ type: "spring", stiffness: 250 }}
            >
              <a
                href={`#${item.toLowerCase()}`}
                className="relative transition-all hover:text-blue-400"
              >
                {item}
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-blue-400 to-purple-400"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </a>
            </motion.li>
          ))}
        </ul>

        {/* === Mobile Menu Button === */}
        <motion.button
          whileHover={{
            scale: 1.1,
            boxShadow: "0 0 12px rgba(147,197,253,0.3)",
          }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className={`md:hidden p-3 border rounded-full backdrop-blur-lg transition ${
            scrolling
              ? "border-gray-500 text-gray-900 bg-white/50 hover:bg-white/70"
              : "border-white/30 text-white bg-white/10 hover:bg-white/20"
          }`}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </motion.button>
      </div>

      {/* === Mobile Dropdown Menu === */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className={`md:hidden absolute top-20 right-6 left-6 backdrop-blur-2xl border rounded-3xl p-6 shadow-[0_0_30px_rgba(255,255,255,0.1)] ${
              scrolling
                ? "bg-white/80 border-gray-300"
                : "bg-white/10 border-white/20"
            }`}
          >
            <ul
              className={`flex flex-col gap-5 text-base font-medium ${
                scrolling ? "text-gray-900" : "text-white"
              }`}
            >
              {["Home", "About", "Services", "Gallery", "Contact"].map((item) => (
                <motion.li
                  key={item}
                  whileHover={{
                    x: 8,
                    color: scrolling ? "#2563eb" : "#93C5FD",
                    textShadow: scrolling
                      ? "0 0 6px rgba(0,0,0,0.2)"
                      : "0 0 8px rgba(147,197,253,0.7)",
                  }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <a href={`#${item.toLowerCase()}`} className="transition">
                    {item}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
