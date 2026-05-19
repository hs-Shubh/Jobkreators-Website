"use client";

import { motion } from "framer-motion";
import { AI_CLAIMS } from "@/lib/data";
import { Cpu, Network, Shield, Zap, CheckCircle } from "lucide-react";

const nodes = [
  { id: 1, x: 50, y: 18, label: "AI Engine",  icon: Cpu,     color: "#0066FF" },
  { id: 2, x: 14, y: 55, label: "Screening",  icon: Shield,  color: "#6366F1" },
  { id: 3, x: 50, y: 82, label: "Matching",   icon: Zap,     color: "#06B6D4" },
  { id: 4, x: 86, y: 55, label: "Network",    icon: Network, color: "#8B5CF6" },
];

const connections = [
  { from: 1, to: 2 },
  { from: 1, to: 3 },
  { from: 1, to: 4 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
];

/* Animated data packet travelling along a line */
function DataPacket({ fromNode, toNode, delay }: { fromNode: typeof nodes[0]; toNode: typeof nodes[0]; delay: number }) {
  return (
    <motion.circle
      r="1.4"
      fill="#0066FF"
      initial={{ offsetDistance: "0%", opacity: 0 }}
      animate={{ offsetDistance: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{ duration: 2, delay, repeat: Infinity, ease: "linear", repeatDelay: 1.5 }}
      style={{
        offsetPath: `path("M ${fromNode.x} ${fromNode.y} L ${toNode.x} ${toNode.y}")`,
      } as React.CSSProperties}
    />
  );
}

export default function AIDashboard() {
  return (
    <section className="section-py bg-[#0A0A0A] relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0066FF]/6 via-transparent to-[#6366F1]/6 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0066FF]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* ── Left: Copy ── */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs sm:text-sm font-semibold text-[#0066FF] tracking-[0.2em] uppercase mb-4">
              Our differentiator
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-5">
              Powered by{" "}
              <span className="gradient-text">AI intelligence,</span>
              <br />
              driven by human expertise.
            </h2>
            <p className="text-[#A1A1A6] text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
              Our proprietary engine evaluates thousands of profiles per role — then our expert
              consultants curate the final shortlist. Speed without sacrificing quality.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {AI_CLAIMS.map((claim, i) => (
                <motion.div
                  key={claim}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl bg-white/5 border border-white/8 hover:border-[#0066FF]/30 hover:bg-[#0066FF]/5 transition-all duration-300 group"
                >
                  <CheckCircle size={15} className="text-[#0066FF] shrink-0" />
                  <span className="text-sm font-medium text-white">{claim}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Dashboard ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.93 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Glow behind card */}
            <div className="absolute inset-0 bg-[#0066FF]/10 blur-2xl rounded-2xl scale-95" />

            <div className="relative rounded-2xl border border-white/10 bg-[#141414] p-5 sm:p-8 overflow-hidden">
              {/* macOS-style titlebar */}
              <div className="flex items-center gap-2 mb-5 sm:mb-6">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C940]" />
                <div className="ml-3 h-5 flex-1 rounded-md bg-white/5 flex items-center px-3">
                  <span className="text-[#6E6E73] text-[11px] truncate">
                    JOBKREATORS · AI Matching Engine v2.0
                  </span>
                </div>
              </div>

              {/* Network visualization */}
              <div className="relative h-52 sm:h-64">
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  {/* Static dashed lines */}
                  {connections.map((conn) => {
                    const from = nodes.find((n) => n.id === conn.from)!;
                    const to = nodes.find((n) => n.id === conn.to)!;
                    return (
                      <motion.line
                        key={`line-${conn.from}-${conn.to}`}
                        x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                        stroke="#0066FF"
                        strokeWidth="0.5"
                        strokeOpacity={0.25}
                        strokeDasharray="3 2"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.4 + conn.from * 0.1 }}
                      />
                    );
                  })}
                  {/* Animated data packets */}
                  {connections.map((conn, i) => {
                    const from = nodes.find((n) => n.id === conn.from)!;
                    const to = nodes.find((n) => n.id === conn.to)!;
                    return (
                      <DataPacket key={`packet-${i}`} fromNode={from} toNode={to} delay={i * 0.7} />
                    );
                  })}
                </svg>

                {/* Node icons */}
                {nodes.map((node, i) => {
                  const Icon = node.icon;
                  return (
                    <motion.div
                      key={node.id}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.14, type: "spring", stiffness: 320 }}
                      className="absolute flex flex-col items-center gap-1"
                      style={{
                        left: `${node.x}%`,
                        top: `${node.y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.18, 1], opacity: [0.75, 1, 0.75] }}
                        transition={{ repeat: Infinity, duration: 2.2 + i * 0.4, ease: "easeInOut" }}
                        className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border shadow-lg"
                        style={{
                          backgroundColor: `${node.color}22`,
                          borderColor: `${node.color}44`,
                          boxShadow: `0 0 16px ${node.color}22`,
                        }}
                      >
                        <Icon size={14} color={node.color} />
                      </motion.div>
                      <span className="text-[8px] sm:text-[9px] font-medium text-[#A1A1A6] whitespace-nowrap">
                        {node.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Live status bar */}
              <div className="flex items-center gap-2 mt-4 mb-4 px-3 py-2 rounded-lg bg-white/4 border border-white/6">
                <motion.div
                  className="w-2 h-2 rounded-full bg-[#28C940]"
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
                <span className="text-[10px] sm:text-xs text-[#A1A1A6] font-medium">
                  AI Engine Active · Processing 2,347 profiles right now
                </span>
              </div>

              {/* Bottom stats */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-4 border-t border-white/8">
                {[
                  { label: "Profiles Scanned", value: "500K+" },
                  { label: "Match Accuracy",   value: "94%"   },
                  { label: "Avg. Shortlist",   value: "24h"   },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-base sm:text-xl font-bold text-white">{stat.value}</div>
                    <div className="text-[8px] sm:text-[9px] text-[#6E6E73] uppercase tracking-wide leading-tight mt-0.5">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
