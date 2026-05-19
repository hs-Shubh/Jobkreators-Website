"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS } from "@/lib/data";
import { Search, Brain, MessageSquare, Trophy } from "lucide-react";

const stepIcons = [Search, Brain, MessageSquare, Trophy];
const stepColors = ["#0066FF", "#6366F1", "#06B6D4", "#10B981"];

export default function ProcessSteps() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.25"],
  });

  return (
    <section
      ref={containerRef}
      className="section-py bg-[#F5F5F7] dark:bg-[#0A0A0A] relative overflow-hidden"
    >
      {/* Subtle background orbs */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#0066FF]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-[#6366F1]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-12 md:mb-20"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#0066FF] tracking-[0.2em] uppercase mb-3">
            How it works
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1D1D1F] dark:text-white">
            From requirement to hire.
            <br />
            <span className="gradient-text">In 4 steps.</span>
          </h2>
        </motion.div>

        {/* ── Mobile layout: vertical cards ── */}
        <div className="block lg:hidden space-y-4">
          {PROCESS.map((step, i) => {
            const Icon = stepIcons[i];
            const color = stepColors[i];
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex gap-4 p-5 rounded-2xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/8 shadow-sm"
              >
                {/* Step number + icon */}
                <div className="shrink-0 flex flex-col items-center gap-2">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow-md"
                    style={{ backgroundColor: `${color}15`, border: `1.5px solid ${color}30` }}
                  >
                    <Icon size={20} style={{ color }} />
                  </div>
                  {i < PROCESS.length - 1 && (
                    <div className="w-px flex-1 min-h-[24px]" style={{ background: `${color}30` }} />
                  )}
                </div>

                {/* Content */}
                <div className="pt-1">
                  <span
                    className="text-[10px] font-bold tracking-[0.2em] uppercase"
                    style={{ color }}
                  >
                    Step {step.step}
                  </span>
                  <h3 className="text-base font-bold text-[#1D1D1F] dark:text-white mt-1 mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── Desktop layout: alternating timeline ── */}
        <div className="hidden lg:block relative">
          {/* Static timeline track */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-black/10 dark:bg-white/10 -translate-x-1/2" />

          {/* Animated progress fill */}
          <motion.div
            className="absolute left-1/2 top-0 w-px -translate-x-1/2 origin-top bg-[#0066FF]"
            style={{ height: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
          />

          <div className="flex flex-col gap-16">
            {PROCESS.map((step, i) => {
              const Icon = stepIcons[i];
              const color = stepColors[i];
              const isRight = i % 2 === 0;

              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: isRight ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex items-center gap-0 ${isRight ? "flex-row" : "flex-row-reverse"}`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isRight ? "pr-12 text-right" : "pl-12 text-left"}`}>
                    <motion.div
                      whileHover={{ y: -6, transition: { duration: 0.2 } }}
                      className="inline-block p-6 rounded-2xl bg-white dark:bg-[#141414] border border-black/8 dark:border-white/8 shadow-sm hover:shadow-xl hover:shadow-black/8 transition-shadow duration-300 text-left max-w-sm"
                      style={{ marginLeft: isRight ? "auto" : undefined }}
                    >
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: `${color}15` }}
                      >
                        <Icon size={18} style={{ color }} />
                      </div>
                      <span
                        className="text-[10px] font-bold tracking-[0.2em] uppercase"
                        style={{ color }}
                      >
                        Step {step.step}
                      </span>
                      <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-white mt-1.5 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                  {/* Circle node */}
                  <div className="relative z-10 shrink-0">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25, type: "spring", stiffness: 380, damping: 18 }}
                      className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg ring-4 ring-[#F5F5F7] dark:ring-[#0A0A0A]"
                      style={{
                        background: `linear-gradient(135deg, ${color}, ${color}cc)`,
                        boxShadow: `0 0 20px ${color}40`,
                      }}
                    >
                      <span className="text-white font-bold text-sm">{step.step}</span>
                    </motion.div>
                  </div>

                  {/* Spacer */}
                  <div className="flex-1" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
