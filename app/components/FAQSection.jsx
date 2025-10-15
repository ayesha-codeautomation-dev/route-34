"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "What types of cabinets do you offer?",
    answer:
      "We offer a wide range of cabinets, including custom, semi-custom, and stock options to fit any style and budget.",
  },
  {
    question: "Do you provide countertop installation services?",
    answer:
      "Yes, we offer professional countertop installation services for a variety of materials, including quartz, granite, and marble.",
  },
  {
    question: "Can I get a free estimate for my kitchen remodel?",
    answer:
      "Absolutely, we offer complimentary estimates for all cabinetry and countertop projects to help you plan your dream kitchen within budget.",
  },
  {
    question: "What materials are available for countertops?",
    answer:
      "We offer a variety of materials including granite, quartz, marble, and laminate to suit different tastes and functional needs.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    // Load Spline Viewer script
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.10.80/build/spline-viewer.js";
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden text-white">
      {/* === Fullscreen 3D Background === */}
      <div className="absolute inset-0 z-0">
        <spline-viewer
          url="https://prod.spline.design/fgnW7Y4AwjOxNw8B/scene.splinecode"
          className="w-full h-full object-cover"
        ></spline-viewer>

        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/95 via-[#0a0a0a]/70 to-transparent" />
      </div>

      {/* === FAQ Content === */}
      <div className="relative z-10 max-w-3xl w-full px-6 lg:px-16 py-20">
        <motion.h2
          className="text-4xl lg:text-5xl font-bold mb-10 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Frequently Asked{" "}
          <span className="text-[#C69C6D]">Questions</span>
        </motion.h2>

        <div className="space-y-5">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="border border-white/10 bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden shadow-xl hover:shadow-[#C69C6D]/20 transition-all duration-500"
            >
              <button
                className="w-full flex justify-between items-center p-5 text-left"
                onClick={() =>
                  setActiveIndex(activeIndex === i ? null : i)
                }
              >
                <span className="text-lg font-semibold tracking-wide">
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: activeIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl font-bold"
                >
                  ⌄
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {activeIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="px-5 pb-5 text-gray-200"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* === Floating Animated Glow Effects === */}
      <motion.div
        className="absolute top-10 left-20 w-32 h-32 bg-[#C69C6D]/20 rounded-full blur-3xl z-0"
        animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl z-0"
        animate={{ y: [0, -30, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
    </section>
  );
}
