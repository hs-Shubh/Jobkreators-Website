"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { SITE } from "@/lib/data";

const Logo3D = dynamic(() => import("@/components/three/Logo3D"), { ssr: false });

const words = ["Smarter.", "Faster.", "In 72 Hours."];

/* ── Floating orb ── */
function Orb({
  size, color, top, left, delay,
}: { size: string; color: string; top: string; left: string; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full blur-[80px] pointer-events-none"
      style={{ width: size, height: size, background: color, top, left }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 0.18, 0.1, 0.22, 0.12], scale: [1, 1.08, 1, 1.05, 1] }}
      transition={{ delay, duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

/* ── Staggered headline ── */
function AnimatedHeadline() {
  const reduced = useReducedMotion();
  return (
    <div className="overflow-hidden">
      <motion.h1
        className="text-[2.2rem] leading-[1.08] xs:text-[2.6rem] sm:text-5xl md:text-[4.5rem] lg:text-[5.5rem] xl:text-[6rem] font-bold tracking-tight text-[#1D1D1F] dark:text-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <span className="inline-block whitespace-nowrap">
          {"Hire".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 56 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.035, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
        <br />
        {words.map((word, wi) => (
          <span
            key={wi}
            className={`inline-block whitespace-nowrap${wi < words.length - 1 ? " mr-[0.25em]" : ""}`}
          >
            {word.split("").map((char, ci) => (
              <motion.span
                key={ci}
                initial={reduced ? { opacity: 1 } : { opacity: 0, y: 56 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.45 + (wi * 10 + ci) * 0.022,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block${wi === words.length - 1 ? " gradient-text" : ""}`}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.h1>
    </div>
  );
}

/* ── Floating badge ── */
function FloatingBadge({
  className,
  delay,
  children,
}: {
  className: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className={`absolute hidden lg:flex items-center gap-2 glass rounded-2xl px-4 py-2.5 shadow-xl ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: [0, -8, 0, -4, 0] }}
      transition={{
        opacity: { delay, duration: 0.5 },
        y: { delay: delay + 0.5, duration: 6, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-white dark:bg-[#0A0A0A]">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.025] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#0066FF 1px, transparent 1px), linear-gradient(90deg, #0066FF 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Animated glowing orbs */}
      <Orb size="700px" color="#0066FF" top="-10%"    left="55%"  delay={0} />
      <Orb size="500px" color="#6366F1" top="50%"     left="-8%"  delay={1.5} />
      <Orb size="400px" color="#06B6D4" top="60%"     left="70%"  delay={3} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 md:pt-28 md:pb-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── Left: Content ── */}
          <div className="flex flex-col gap-5 sm:gap-7 relative z-10">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 w-fit px-4 py-2 rounded-full bg-[#0066FF]/10 border border-[#0066FF]/20"
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-[#0066FF]"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <Sparkles size={13} className="text-[#0066FF]" />
              <span className="text-[#0066FF] text-xs sm:text-sm font-semibold tracking-wide">
                Powered by AI · Pan-India Recruitment
              </span>
            </motion.div>

            {/* Headline */}
            <AnimatedHeadline />

            {/* Subline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.3 }}
              className="text-sm sm:text-base md:text-lg text-[#6E6E73] dark:text-[#A1A1A6] max-w-md leading-relaxed"
            >
              India&apos;s premium recruitment firm. AI-powered matching. 3,400+ placements. 94%
              fulfillment rate. Trusted by Scaler, upGrad, Great Learning and 240+ more.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="flex flex-col xs:flex-row flex-wrap gap-3"
            >
              <Link
                href="/submit-role"
                className="relative group inline-flex items-center justify-center gap-2 bg-[#0066FF] text-white font-bold px-7 py-3.5 rounded-full hover:bg-[#004FCC] transition-all duration-250 shadow-lg shadow-[#0066FF]/30 hover:shadow-xl hover:shadow-[#0066FF]/40 hover:scale-[1.03] active:scale-[0.97] overflow-hidden text-sm sm:text-base"
              >
                <motion.span
                  className="absolute inset-0 bg-white/15 rounded-full"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 2, opacity: 1 }}
                  transition={{ duration: 0.4 }}
                />
                Submit a Role
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <a
                href={`https://wa.me/${SITE.whatsapp.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-transparent border border-[#D2D2D7] dark:border-[#3D3D3D] text-[#1D1D1F] dark:text-white font-semibold px-7 py-3.5 rounded-full hover:border-[#0066FF] hover:text-[#0066FF] hover:bg-[#0066FF]/5 transition-all duration-200 active:scale-[0.97] text-sm sm:text-base"
              >
                <MessageCircle size={15} />
                WhatsApp Us
              </a>
            </motion.div>

            {/* Trust micro-line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 1.9 }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6E6E73] dark:text-[#6E6E73]"
            >
              {[
                "90-day free replacement",
                "100% free for candidates",
                "Since 2019",
              ].map((item, i) => (
                <span key={item} className="flex items-center gap-1.5">
                  {i > 0 && <span className="hidden sm:block w-px h-3 bg-[#D2D2D7] dark:bg-[#3D3D3D] -mx-1" />}
                  <span className="text-[#0066FF] font-bold">✓</span>
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ── Right: 3D Logo + Floating Badges ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[280px] xs:h-[340px] sm:h-[420px] lg:h-[600px]"
          >
            <Logo3D />

            {/* Glow under 3D */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-10 bg-[#0066FF]/25 blur-2xl rounded-full" />

            {/* Floating info badges */}
            <FloatingBadge className="top-[12%] -left-4 xl:-left-10" delay={1.8}>
              <div className="w-8 h-8 rounded-full bg-[#0066FF] flex items-center justify-center text-white text-xs font-bold">94</div>
              <div>
                <div className="text-white text-xs font-bold">Fulfillment Rate</div>
                <div className="text-[#A1A1A6] text-[10px]">Across all roles</div>
              </div>
            </FloatingBadge>

            <FloatingBadge className="bottom-[20%] -right-4 xl:-right-8" delay={2.1}>
              <div className="w-8 h-8 rounded-full bg-[#6366F1]/20 border border-[#6366F1]/40 flex items-center justify-center">
                <span className="text-[#6366F1] text-xs font-bold">⚡</span>
              </div>
              <div>
                <div className="text-white text-xs font-bold">72h Hiring</div>
                <div className="text-[#A1A1A6] text-[10px]">Average SLA</div>
              </div>
            </FloatingBadge>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          className="hidden md:flex flex-col items-center gap-2 mt-10 text-[#6E6E73]"
        >
          <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-[#0066FF] to-transparent rounded-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
