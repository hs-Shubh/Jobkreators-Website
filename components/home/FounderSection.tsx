"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { FOUNDER } from "@/lib/data";
import { Quote, ExternalLink } from "lucide-react";
import { SITE } from "@/lib/data";

const backgroundItems = FOUNDER.background.split(" · ");

export default function FounderSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "6%"]);

  return (
    <section
      ref={ref}
      className="relative section-py bg-[#F5F5F7] dark:bg-[#0A0A0A] overflow-hidden"
    >
      {/* Animated background layer */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#0066FF]/6 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#6366F1]/6 rounded-full blur-[100px]" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* ── Photo column ── */}
          <motion.div
            style={{ y: photoY }}
            className="relative w-full mx-auto max-w-sm sm:max-w-md lg:max-w-full"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full rounded-3xl overflow-hidden bg-[#1D1D1F] shadow-2xl"
              style={{ height: "clamp(360px, 50vw, 560px)" }}
            >
              <Image
                src={FOUNDER.photo}
                alt={FOUNDER.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 90vw, 45vw"
                priority
                unoptimized
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 via-transparent to-transparent" />

              {/* Name badge on photo */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute bottom-5 left-5 right-5"
              >
                <div className="glass rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-white font-bold text-base leading-tight">{FOUNDER.name}</p>
                    <p className="text-[#A1A1A6] text-xs mt-0.5">{FOUNDER.title}, JOBKREATORS</p>
                  </div>
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full bg-[#0066FF]/20 border border-[#0066FF]/30 hover:bg-[#0066FF] transition-all duration-200 group"
                    aria-label="LinkedIn"
                  >
                    <ExternalLink size={14} className="text-[#0066FF] group-hover:text-white transition-colors" />
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* Decorative accents */}
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-5 -left-5 w-20 h-20 rounded-full border-2 border-dashed border-[#0066FF]/20 pointer-events-none hidden sm:block"
            />
            <div className="absolute -bottom-4 -right-4 w-28 h-28 bg-[#6366F1]/15 rounded-full blur-2xl pointer-events-none" />
          </motion.div>

          {/* ── Content column ── */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs sm:text-sm font-semibold text-[#0066FF] tracking-[0.2em] uppercase mb-4">
              The Founder
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1D1D1F] dark:text-white leading-[1.1] mb-7">
              Built from a belief that
              <span className="gradient-text"> every job seeker</span>
              {" "}deserves their dream role.
            </h2>

            {/* Quote block */}
            <div className="relative pl-5 mb-8 border-l-2 border-[#0066FF]">
              <Quote size={18} className="text-[#0066FF] mb-2.5 opacity-70" />
              <p className="text-[#6E6E73] dark:text-[#A1A1A6] text-sm sm:text-base leading-loose italic">
                {FOUNDER.story}
              </p>
            </div>

            {/* Background tags */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {backgroundItems.map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                  className="px-3.5 py-1.5 rounded-full bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/8 text-xs font-semibold text-[#1D1D1F] dark:text-white hover:border-[#0066FF]/30 hover:text-[#0066FF] transition-all duration-200 cursor-default"
                >
                  {item}
                </motion.span>
              ))}
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 sm:gap-8">
              {[
                { val: "6+",    label: "Years experience" },
                { val: "3,400+", label: "Lives changed"  },
                { val: "242+",  label: "Companies served" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 + i * 0.1, duration: 0.5 }}
                >
                  <div className="text-xl sm:text-2xl font-bold text-[#1D1D1F] dark:text-white">
                    {item.val}
                  </div>
                  <div className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] mt-0.5">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
