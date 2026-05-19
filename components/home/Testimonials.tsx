"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";

const cardColors = ["#0066FF", "#6366F1", "#06B6D4"];

function TestimonialCard({
  t,
  idx,
  active,
}: {
  t: typeof TESTIMONIALS[number];
  idx: number;
  active: boolean;
}) {
  const color = cardColors[idx % cardColors.length];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.22 } }}
      className={`relative flex flex-col gap-4 p-6 sm:p-8 rounded-2xl border transition-all duration-300 cursor-default overflow-hidden ${
        active
          ? "border-[#0066FF]/40 bg-[#F5F5F7] dark:bg-[#141414] shadow-xl shadow-[#0066FF]/10"
          : "border-black/8 dark:border-white/8 bg-[#F8F8F9] dark:bg-[#141414]"
      }`}
    >
      {/* Accent line */}
      <div
        className="absolute top-0 left-6 right-6 h-0.5 rounded-full"
        style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
      />

      {/* Quote icon */}
      <Quote size={22} style={{ color }} className="opacity-60" />

      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, j) => (
          <Star key={j} size={13} fill={color} color={color} />
        ))}
      </div>

      {/* Quote text */}
      <p className="text-[#1D1D1F] dark:text-white text-sm sm:text-base leading-relaxed flex-1 italic">
        &ldquo;{t.quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-black/8 dark:border-white/8">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-md"
          style={{ background: `linear-gradient(135deg, ${color}, ${color}bb)` }}
        >
          {t.avatar}
        </div>
        <div>
          <div className="text-sm font-bold text-[#1D1D1F] dark:text-white">{t.name}</div>
          <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">{t.company}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = useCallback(
    () => setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length),
    []
  );
  const next = useCallback(
    () => setActive((a) => (a + 1) % TESTIMONIALS.length),
    []
  );

  /* Auto-rotate every 4.5 s */
  useEffect(() => {
    const id = setInterval(next, 4500);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section className="section-py bg-white dark:bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 md:mb-14"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#0066FF] tracking-[0.2em] uppercase mb-3">
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1D1D1F] dark:text-white">
            What our clients say
          </h2>
          <p className="mt-3 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
            Trusted by hundreds of hiring managers and job seekers across India
          </p>
        </motion.div>

        {/* ── Desktop: all 3 cards ── */}
        <div className="hidden md:grid grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} t={t} idx={i} active={i === active} />
          ))}
        </div>

        {/* ── Mobile: animated carousel ── */}
        <div className="md:hidden">
          <div className="relative overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <TestimonialCard t={TESTIMONIALS[active]} idx={active} active />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              aria-label="Previous"
              className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center hover:bg-[#0066FF] hover:text-white hover:border-[#0066FF] transition-all duration-200 active:scale-90"
            >
              <ChevronLeft size={17} />
            </button>

            {/* Dot indicators */}
            <div className="flex gap-2 items-center">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`rounded-full transition-all duration-300 ${
                    i === active
                      ? "bg-[#0066FF] w-6 h-2"
                      : "bg-[#D2D2D7] dark:bg-[#3D3D3D] w-2 h-2"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Next"
              className="w-10 h-10 rounded-full border border-black/10 dark:border-white/10 flex items-center justify-center hover:bg-[#0066FF] hover:text-white hover:border-[#0066FF] transition-all duration-200 active:scale-90"
            >
              <ChevronRight size={17} />
            </button>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-0.5 bg-black/8 dark:bg-white/8 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#0066FF] rounded-full"
              key={active}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 4.5, ease: "linear" }}
            />
          </div>
        </div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 md:mt-14 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-center"
        >
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, j) => (
              <Star key={j} size={18} fill="#F59E0B" color="#F59E0B" />
            ))}
          </div>
          <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
            <span className="font-bold text-[#1D1D1F] dark:text-white">4.9/5</span> average
            rating from 200+ verified reviews
          </p>
        </motion.div>
      </div>
    </section>
  );
}
