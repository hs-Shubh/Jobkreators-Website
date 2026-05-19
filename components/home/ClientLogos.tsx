"use client";

import { motion } from "framer-motion";
import { CLIENTS, INDUSTRIES } from "@/lib/data";

const clientColors = [
  "#0066FF", "#6366F1", "#06B6D4", "#8B5CF6", "#F59E0B", "#10B981",
];

function LogoCard({ name, abbr, idx }: { name: string; abbr: string; idx: number }) {
  const color = clientColors[idx % clientColors.length];
  return (
    <div className="flex-shrink-0 flex items-center gap-3 px-5 py-3.5 rounded-xl border border-black/8 dark:border-white/8 bg-white dark:bg-[#141414] mx-3 hover:border-[#0066FF]/30 hover:shadow-md hover:shadow-[#0066FF]/5 transition-all duration-300 group cursor-default">
      <div
        className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: color }}
      >
        {abbr}
      </div>
      <span className="text-sm font-semibold text-[#1D1D1F] dark:text-white whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

function IndustryPill({ name }: { name: string }) {
  return (
    <div className="flex-shrink-0 px-4 py-2 mx-2 rounded-full border border-black/8 dark:border-white/8 bg-white dark:bg-[#141414] text-xs font-medium text-[#6E6E73] dark:text-[#A1A1A6] whitespace-nowrap hover:border-[#0066FF]/30 hover:text-[#0066FF] transition-all duration-200 cursor-default">
      {name}
    </div>
  );
}

export default function ClientLogos() {
  return (
    <section className="section-py bg-[#F5F5F7] dark:bg-[#0A0A0A] overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#0066FF] tracking-[0.2em] uppercase mb-3">
            Trusted by
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1D1D1F] dark:text-white">
            242+ companies placed their trust in us
          </h2>
          <p className="mt-3 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
            From fast-growing startups to industry-leading enterprises
          </p>
        </motion.div>
      </div>

      {/* Clients marquee — left to right — with gradient fade edges */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none bg-gradient-to-r from-[#F5F5F7] dark:from-[#0A0A0A] to-transparent" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none bg-gradient-to-l from-[#F5F5F7] dark:from-[#0A0A0A] to-transparent" />

        <div className="flex w-max marquee-track py-2">
          {[...CLIENTS, ...CLIENTS, ...CLIENTS].map((client, i) => (
            <LogoCard
              key={`${client.name}-${i}`}
              name={client.name}
              abbr={client.abbr}
              idx={i % CLIENTS.length}
            />
          ))}
        </div>
      </div>

      {/* Industries ticker — right to left */}
      <div className="relative overflow-hidden mt-4">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none bg-gradient-to-r from-[#F5F5F7] dark:from-[#0A0A0A] to-transparent" />
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-32 z-10 pointer-events-none bg-gradient-to-l from-[#F5F5F7] dark:from-[#0A0A0A] to-transparent" />

        <div className="flex w-max marquee-track-reverse py-2">
          {[...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES].map((industry, i) => (
            <IndustryPill key={`${industry}-${i}`} name={industry} />
          ))}
        </div>
      </div>

      {/* Trust line */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 md:mt-12"
      >
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
          {[
            { val: "3,400+", label: "Professionals Placed" },
            { val: "12+",    label: "Industries Served"   },
            { val: "6+",     label: "Years of Trust"      },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <span className="font-bold text-[#1D1D1F] dark:text-white text-base">
                {item.val}
              </span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
