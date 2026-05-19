"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Briefcase, Users } from "lucide-react";

const perks = [
  "100% free for candidates",
  "Browse 500+ open roles",
  "Expert career guidance",
];

export default function CandidateCTA() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0 animated-gradient"
        style={{
          background: "linear-gradient(135deg, #0044CC, #0066FF, #4F46E5, #0066FF, #0044CC)",
          backgroundSize: "300% 300%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Floating orbs */}
      <motion.div
        className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">

          {/* ── Left: copy ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 mb-5 text-white text-xs font-semibold tracking-wide uppercase">
              <Users size={12} />
              For Job Seekers
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">
              Looking for your
              <br />
              <span className="text-white/80">dream job?</span>
            </h2>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 text-white/90 text-sm justify-center lg:justify-start">
              {perks.map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 size={14} className="shrink-0" />
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* ── Right: CTAs ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto"
          >
            <Link
              href="/submit-cv"
              className="group relative flex items-center justify-center gap-2 bg-white text-[#0066FF] font-bold px-8 py-4 rounded-full hover:bg-[#F0F4FF] transition-all duration-200 shadow-xl shadow-black/20 hover:scale-[1.03] active:scale-[0.97] overflow-hidden text-sm sm:text-base"
            >
              <motion.span
                className="absolute inset-0 bg-[#0066FF]/8 rounded-full"
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 2, opacity: 1 }}
                transition={{ duration: 0.4 }}
              />
              <Briefcase size={15} />
              Submit Your CV
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/jobs"
              className="flex items-center justify-center gap-2 bg-transparent border-2 border-white/70 text-white font-bold px-8 py-4 rounded-full hover:bg-white/15 hover:border-white transition-all duration-200 active:scale-[0.97] text-sm sm:text-base"
            >
              Browse Jobs
            </Link>
          </motion.div>
        </div>

        {/* Bottom stat row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 pt-8 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
        >
          {[
            { val: "3,400+", label: "Placements made"    },
            { val: "500+",   label: "Active roles"        },
            { val: "94%",    label: "Success rate"        },
            { val: "Free",   label: "For all candidates"  },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-2xl sm:text-3xl font-bold text-white">{item.val}</div>
              <div className="text-white/60 text-xs mt-1 uppercase tracking-wide">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
