import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BarChart3, LineChart, PieChart, CheckCircle2, ArrowUpRight } from "lucide-react";

export default function WhatWeDo() {
  const [activeTab, setActiveTab] = useState<"analytics" | "conversion" | "automation">("analytics");

  return (
    <section id="developers" className="py-28 md:py-36 px-6 sm:px-12 max-w-7xl mx-auto border-t border-neutral-900">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Headline & Description */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-4 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 text-xs font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span>Autonomous Intelligence</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white uppercase leading-[1.1]">
            What We Do
          </h2>

          <p className="text-neutral-400 text-base leading-relaxed max-w-sm">
            Our autonomous AI agents continuously monitor, analyze, and optimize every metric that drives your growth—from lead conversion to subscriber retention.
          </p>

          {/* Interactive Metric Switcher */}
          <div className="space-y-2 pt-2">
            {[
              { id: "analytics", label: "Real-time Metrics Tracking", icon: BarChart3 },
              { id: "conversion", label: "Self-Optimizing Conversion Funnels", icon: LineChart },
              { id: "automation", label: "Automated Customer Actions", icon: PieChart },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center justify-between p-3 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                    isSelected
                      ? "bg-white text-black border-white shadow-lg"
                      : "bg-neutral-900/40 text-neutral-400 border-neutral-800/80 hover:bg-neutral-900 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  <CheckCircle2 className={`w-4 h-4 ${isSelected ? "opacity-100" : "opacity-0"}`} />
                </button>
              );
            })}
          </div>

          <div className="pt-4">
            <Button className="bg-white text-black hover:bg-neutral-200 font-semibold px-7 py-5 rounded-md text-sm transition-transform active:scale-95 shadow-md cursor-pointer flex items-center gap-2">
              <span>Explore Analytics</span>
              <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Right Column: Dashboard Analytics Mockup Window */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:col-span-8"
        >
          <div className="bg-[#0b0b0e] border border-neutral-800 rounded-xl shadow-2xl overflow-hidden backdrop-blur-xl">
            {/* Window Header Bar */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800/90 bg-neutral-950/80">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <span className="ml-4 text-xs font-mono text-neutral-400">balindar.ai/analytics-engine</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-mono bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> LIVE STREAM
              </div>
            </div>

            {/* Dashboard Content */}
            <div className="p-6 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Row 1: Bar Chart + Wave Area */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    {/* Bar Chart Widget */}
                    <div className="md:col-span-6 bg-neutral-900/60 border border-neutral-800/80 p-5 rounded-lg space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-neutral-300">Conversion Velocity</span>
                        <span className="text-[11px] font-mono text-emerald-400 font-bold">+28.4%</span>
                      </div>
                      <div className="h-32 flex items-end justify-between gap-2 pt-2">
                        {[40, 70, 45, 90, 55, 100, 75, 65, 95, 80].map((height, i) => (
                          <div key={i} className="flex-1 bg-neutral-800/90 rounded-sm overflow-hidden h-full flex items-end">
                            <motion.div
                              initial={{ height: "0%" }}
                              animate={{ height: `${height}%` }}
                              transition={{ duration: 0.6, delay: i * 0.05 }}
                              className="w-full bg-gradient-to-t from-neutral-500 via-neutral-300 to-white"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Wave Chart Widget */}
                    <div className="md:col-span-6 bg-neutral-900/60 border border-neutral-800/80 p-5 rounded-lg flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-neutral-300">User Activity Stream</span>
                        <span className="text-[11px] font-mono text-neutral-400">2,410 req/s</span>
                      </div>
                      <div className="w-full h-32 relative">
                        <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0,75 Q40,15 90,55 T190,25 T300,65 L300,100 L0,100 Z"
                            fill="url(#waveGrad)"
                          />
                          <path
                            d="M0,75 Q40,15 90,55 T190,25 T300,65"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="2.5"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Progress Line & Gauges */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    {/* Multi-series Line Chart */}
                    <div className="md:col-span-8 bg-neutral-900/60 border border-neutral-800/80 p-5 rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-neutral-300">Retention & Churn Comparison</span>
                        <div className="flex items-center gap-3 text-[10px]">
                          <span className="flex items-center gap-1 text-white"><span className="w-2 h-2 rounded-full bg-white" /> Cohort A</span>
                          <span className="flex items-center gap-1 text-neutral-500"><span className="w-2 h-2 rounded-full bg-neutral-600" /> Cohort B</span>
                        </div>
                      </div>
                      <div className="h-28 w-full relative">
                        <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                          <polyline
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="2"
                            points="0,70 40,30 80,55 120,15 160,45 200,25 240,75 280,35 320,55 360,20 400,45"
                          />
                          <polyline
                            fill="none"
                            stroke="#525252"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            points="0,85 40,60 80,75 120,40 160,65 200,50 240,90 280,60 320,80 360,40 400,70"
                          />
                        </svg>
                      </div>
                    </div>

                    {/* Radial Gauges */}
                    <div className="md:col-span-4 bg-neutral-900/60 border border-neutral-800/80 p-5 rounded-lg flex flex-col justify-between">
                      <span className="text-xs font-semibold text-neutral-300">Goal Completion</span>
                      <div className="flex items-center justify-around py-2">
                        {[88, 64, 94].map((val, idx) => (
                          <div key={idx} className="relative w-12 h-12 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                              <path
                                className="text-neutral-800"
                                strokeWidth="3.5"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                              <motion.path
                                className="text-white"
                                strokeDasharray={`${val}, 100`}
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="none"
                                initial={{ strokeDasharray: "0, 100" }}
                                animate={{ strokeDasharray: `${val}, 100` }}
                                transition={{ duration: 1, delay: idx * 0.2 }}
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                            </svg>
                            <span className="absolute text-[10px] font-mono font-bold text-white">{val}%</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}