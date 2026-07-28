import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { ArrowRight, Sparkles, Activity, ShieldCheck, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-20 pb-20 md:pt-28 md:pb-28 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden rounded-3xl"
    >
      {/* SaaS Background Image with Gradient Overlay & Ambient Glow */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-3xl">
        {/* Background AI Mesh Image */}
        <img
          src="/images/hero-bg.png"
          alt="SaaS AI Background Network"
          className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity scale-105 filter blur-[1px]"
        />

        {/* Radial Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/80 via-[#09090b]/60 to-[#09090b]" />

        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />

        {/* Radial Ambient Spotlights */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-[160px]" />
        <div className="absolute top-10 right-10 w-96 h-96 bg-violet-600/15 rounded-full blur-[140px]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="lg:col-span-7 space-y-8"
        >
          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-700/70 text-neutral-200 text-xs font-medium tracking-wide shadow-xl backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>Next-Gen Metric Autonomous AI</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          </motion.div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.06] uppercase font-sans">
            Agents That <br />
            <span className="bg-gradient-to-r from-white via-cyan-200 to-violet-400 bg-clip-text text-transparent drop-shadow-sm">
              Know Your
            </span>{" "}
            <br />
            Metrics
          </h1>

          {/* Subtext */}
          <p className="text-neutral-300 text-base sm:text-lg max-w-lg leading-relaxed font-normal">
            Drive revenue, qualified leads, and customer retention. Our AI agents continuously analyze and optimize towards your key business targets in real-time.
          </p>

          {/* Action Buttons & Trust Indicators */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button
              onClick={() =>
                toast.add({
                  type: "success",
                  title: "Welcome aboard!",
                  description: "Getting started with Balindar Metrics...",
                })
              }
              className="bg-white text-black hover:bg-neutral-200 font-semibold px-8 py-6 rounded-md text-base transition-all transform active:scale-95 shadow-[0_0_30px_rgba(255,255,255,0.25)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] cursor-pointer flex items-center gap-2"
            >
              <span>Get started free</span>
              <ArrowRight className="w-4 h-4" />
            </Button>

            <a
              href="#developers"
              className="px-6 py-3.5 rounded-md border border-neutral-700/80 text-neutral-200 hover:text-white hover:bg-neutral-900/80 font-medium text-sm transition-all cursor-pointer backdrop-blur-md"
            >
              Explore Features
            </a>
          </div>

          {/* Feature Micro-Badges */}
          <div className="pt-6 border-t border-neutral-800/80 flex flex-wrap items-center gap-6 text-xs text-neutral-300 font-medium">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>SOC-2 Certified</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Zero-latency Webhooks</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-400" />
              <span>Instant Setup</span>
            </div>
          </div>
        </motion.div>

        {/* Right Visual Column: Floating 3D Geometric Orb & Live Cards */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5 relative flex items-center justify-center min-h-[420px] lg:min-h-[500px]"
        >
          <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
            {/* Outer Spinning Rings */}
            <div className="absolute inset-0 rounded-full border border-neutral-700/60 animate-[spin_50s_linear_infinite]" />
            <div className="absolute inset-8 rounded-full border border-dashed border-cyan-500/30 animate-[spin_30s_linear_infinite_reverse]" />
            <div className="absolute inset-16 rounded-full border border-neutral-800/60" />

            {/* Central Glowing Orb */}
            <motion.div
              animate={{
                y: [-6, 6, -6],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-40 h-40 rounded-full bg-gradient-to-tr from-white via-cyan-100 to-violet-500 shadow-[0_0_120px_rgba(56,189,248,0.5)] flex items-center justify-center z-20 group cursor-pointer"
            >
              <div className="w-full h-full rounded-full bg-white/20 backdrop-blur-xs border border-white/70 flex items-center justify-center p-4">
                <div className="w-16 h-16 rounded-full bg-black/90 flex items-center justify-center shadow-inner">
                  <Activity className="w-8 h-8 text-cyan-300 animate-pulse" />
                </div>
              </div>
            </motion.div>

            {/* 3D Arc Overlay Segments */}
            <div className="absolute w-72 h-72 rounded-full border-8 border-neutral-800 border-t-cyan-400 border-r-violet-500 rotate-45 backdrop-blur-md shadow-2xl opacity-90 pointer-events-none" />
            <div className="absolute w-88 h-88 rounded-full border-12 border-neutral-900 border-b-neutral-400 border-l-cyan-700 -rotate-12 opacity-75 pointer-events-none" />

            {/* Floating Live Metric Card 1 (Top Left) */}
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-4 left-0 bg-neutral-900/95 border border-neutral-700/80 rounded-xl p-3 shadow-2xl backdrop-blur-xl flex items-center gap-3 z-30 pointer-events-none"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs">
                +142%
              </div>
              <div className="text-left">
                <p className="text-[11px] font-medium text-neutral-400">Conversion Rate</p>
                <p className="text-xs font-bold text-white">4.8x Higher ROI</p>
              </div>
            </motion.div>

            {/* Floating Live Metric Card 2 (Bottom Right) */}
            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-6 right-0 bg-neutral-900/95 border border-neutral-700/80 rounded-xl p-3 shadow-2xl backdrop-blur-xl flex items-center gap-3 z-30 pointer-events-none"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
              <div className="text-left">
                <p className="text-[11px] font-medium text-neutral-400">Active AI Agents</p>
                <p className="text-xs font-bold text-white">Optimizing Live</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
