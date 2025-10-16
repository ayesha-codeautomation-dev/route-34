"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

export default function VideoSection() {
  const videoRef = useRef(null);

  // Motion values for smooth tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Use springs for buttery-smooth movement
  const springX = useSpring(x, { stiffness: 50, damping: 15 });
  const springY = useSpring(y, { stiffness: 50, damping: 15 });

  // Map to subtle rotation
  const rotateX = useTransform(springY, [-100, 100], [10, -10]);
  const rotateY = useTransform(springX, [-100, 100], [-10, 10]);

  // Mouse move handler
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const offsetX = e.clientX - innerWidth / 2;
      const offsetY = e.clientY - innerHeight / 2;
      x.set(offsetX / 20);
      y.set(offsetY / 20);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [x, y]);

  // Set video playback rate (optional)
  useEffect(() => {
    if (videoRef.current) videoRef.current.playbackRate = 1;
  }, []);

  return (
    <section className="relative bg-[#F5FCFC] py-32 flex flex-col items-center justify-center overflow-hidden">
      {/* === Subtle glowing ambient blobs === */}
      <motion.div
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-teal-200/40 rounded-full blur-[160px]"
        animate={{ y: [0, 60, 0], opacity: [0.6, 0.8, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-sky-300/40 rounded-full blur-[200px]"
        animate={{ y: [0, -60, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* === 3D Floating Video Frame === */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative w-[90%] md:w-3/4 rounded-[2rem] overflow-hidden 
                   border border-white/40 bg-white/60 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.15)] 
                   will-change-transform"
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent z-10 pointer-events-none" />

        {/* === Video === */}
        <video
          ref={videoRef}
          src="/showcase-video.mp4"
          className="w-full h-full object-cover will-change-transform"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        />

        {/* === Text Overlay === */}
        <motion.div
          className="hidden md:absolute bottom-12 left-12 z-20 text-white"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold drop-shadow-[0_0_12px_rgba(0,0,0,0.5)]"
            animate={{
              scale: [1, 1.02, 1],
              opacity: [1, 0.96, 1],
            }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          >
            Discover Oswego’s Finest Cabinetry
          </motion.h2>
          <p className="mt-3 text-lg text-gray-100/90 max-w-md leading-relaxed">
            Immerse yourself in timeless craftsmanship and premium finishes
            designed to elevate every home interior.
          </p>
        </motion.div>
      </motion.div>

      {/* === Floating Particles === */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        {[...Array(20)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-[3px] h-[3px] bg-teal-400/40 rounded-full blur-[3px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.4, 1],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
    </section>
  );
}
