"use client";

import { motion } from "framer-motion";
import { Users, Zap, Code2, Briefcase, GraduationCap, ArrowRight } from "lucide-react";
import Link from "next/link";
import { SERVICES } from "@/lib/data";

const iconMap = { Users, Zap, Code2, Briefcase, GraduationCap } as const;

export default function ServicesGrid() {
  return (
    <section className="section-py bg-white dark:bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-16"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#0066FF] tracking-[0.2em] uppercase mb-3">
            What we do
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 sm:gap-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1D1D1F] dark:text-white leading-[1.1] max-w-xl">
              Every hire you need,
              <br />
              <span className="gradient-text">one firm to trust.</span>
            </h2>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-[#0066FF] font-semibold text-sm hover:gap-3 transition-all duration-200 shrink-0"
            >
              View all services{" "}
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </motion.div>

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -10, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } }}
                className="relative group p-6 sm:p-8 rounded-2xl border border-black/8 dark:border-white/8 bg-[#F8F8F9] dark:bg-[#141414] cursor-pointer overflow-hidden"
              >
                {/* Animated corner accent */}
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: `radial-gradient(circle, ${service.color}18 0%, transparent 70%)`,
                    transform: "translate(30%, -30%)",
                  }}
                />

                {/* Bottom glow on hover */}
                <div
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 rounded-full"
                  style={{ background: `linear-gradient(90deg, ${service.color}, transparent)` }}
                />

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.12, rotate: 6 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center mb-5 sm:mb-6"
                  style={{ backgroundColor: `${service.color}18` }}
                >
                  <Icon size={20} style={{ color: service.color }} />
                </motion.div>

                <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F] dark:text-white mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                  {service.description}
                </p>

                <motion.div
                  className="flex items-center gap-1.5 mt-5 text-xs font-bold"
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  style={{ color: service.color }}
                >
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Learn more
                  </span>
                  <ArrowRight
                    size={11}
                    className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200"
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
