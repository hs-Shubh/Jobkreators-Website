"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { STATS } from "@/lib/data";

function CountUp({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const step = 14;
    const increment = target / (duration / step);
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        setDone(true);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className={done ? "" : "tabular-nums"}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

const statColors = [
  "#0066FF", "#6366F1", "#06B6D4", "#8B5CF6", "#F59E0B", "#10B981",
];

export default function StatsBar() {
  return (
    <section className="section-py bg-[#F5F5F7] dark:bg-[#0A0A0A] border-y border-black/8 dark:border-white/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-10 md:mb-14"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#0066FF] tracking-[0.2em] uppercase mb-3">
            By the numbers
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1D1D1F] dark:text-white">
            Results that speak for themselves
          </h2>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-black/8 dark:bg-white/8 rounded-2xl overflow-hidden shadow-xl shadow-black/5">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="relative flex flex-col items-center justify-center gap-1.5 py-8 px-3 sm:px-5 bg-white dark:bg-[#141414] text-center group cursor-default overflow-hidden"
            >
              {/* Hover accent line at top */}
              <motion.div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-full"
                style={{ background: statColors[i] }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.08, duration: 0.6 }}
              />

              <span
                className="text-[1.85rem] sm:text-4xl font-bold tabular-nums transition-colors duration-300"
                style={{ color: statColors[i] }}
              >
                <CountUp
                  target={stat.value}
                  suffix={"suffix" in stat ? stat.suffix : ""}
                  prefix={"prefix" in stat ? stat.prefix : ""}
                />
              </span>
              <span className="text-[10px] sm:text-xs font-semibold text-[#6E6E73] dark:text-[#A1A1A6] uppercase tracking-widest leading-tight">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
