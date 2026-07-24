import { Button } from "@/components/ui/button";

export default function WhatWeDo() {
  return (
    <section id="developers" className="py-24 px-6 sm:px-12 max-w-7xl mx-auto border-t border-neutral-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-4 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white uppercase">
              What We Do
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-sm">
              Our agents learn your metrics. Every action they take is built to optimise your metric.
            </p>
            <div>
              <Button className="bg-white text-black hover:bg-neutral-200 font-medium px-6 py-5 rounded-sm text-sm transition-transform active:scale-95 shadow-md cursor-pointer">
                Start Now
              </Button>
            </div>
          </div>

          {/* Right Dashboard Analytics Mockup Window */}
          <div className="lg:col-span-8">
            <div className="bg-[#0c0c0e] border border-neutral-800/90 rounded-sm shadow-2xl overflow-hidden">
              {/* Window Header */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-neutral-800/80 bg-neutral-950/60">
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-700 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-700 inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-neutral-700 inline-block" />
              </div>

              {/* Dashboard Content Grid */}
              <div className="p-6 space-y-5">
                {/* Row 1: Bar Chart + Wave Chart */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Bar Chart Widget */}
                  <div className="md:col-span-6 bg-neutral-900/40 border border-neutral-800/60 p-4 rounded-sm space-y-4">
                    <div className="h-28 flex items-end justify-between gap-2 pt-4">
                      {[35, 65, 40, 85, 50, 95, 70, 60, 90, 75].map((height, i) => (
                        <div key={i} className="flex-1 bg-neutral-800 rounded-xs overflow-hidden h-full flex items-end">
                          <div
                            className="w-full bg-gradient-to-t from-neutral-400 to-white transition-all duration-500"
                            style={{ height: `${height}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Wave Area Chart Widget */}
                  <div className="md:col-span-6 bg-neutral-900/40 border border-neutral-800/60 p-4 rounded-sm flex items-center justify-center">
                    <div className="w-full h-28 relative">
                      <svg className="w-full h-full" viewBox="0 0 300 100" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="waveGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,80 Q50,20 100,50 T200,30 T300,70 L300,100 L0,100 Z"
                          fill="url(#waveGradient)"
                        />
                        <path
                          d="M0,80 Q50,20 100,50 T200,30 T300,70"
                          fill="none"
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Row 2: Line Graph + Radial Gauges */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Line Graph */}
                  <div className="md:col-span-8 bg-neutral-900/40 border border-neutral-800/60 p-4 rounded-sm">
                    <div className="h-28 w-full relative">
                      <svg className="w-full h-full" viewBox="0 0 400 100" preserveAspectRatio="none">
                        <polyline
                          fill="none"
                          stroke="#a3a3a3"
                          strokeWidth="1.5"
                          points="0,70 40,40 80,60 120,20 160,50 200,30 240,80 280,45 320,65 360,25 400,55"
                        />
                        <polyline
                          fill="none"
                          stroke="#525252"
                          strokeWidth="1"
                          strokeDasharray="4"
                          points="0,85 40,65 80,75 120,40 160,65 200,50 240,90 280,60 320,80 360,40 400,70"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Radial Progress Rings */}
                  <div className="md:col-span-4 bg-neutral-900/40 border border-neutral-800/60 p-4 rounded-sm flex items-center justify-center gap-3">
                    {[75, 50, 90].map((val, idx) => (
                      <div key={idx} className="relative w-12 h-12 flex items-center justify-center">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                          <path
                            className="text-neutral-800"
                            strokeWidth="3"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                          <path
                            className="text-white"
                            strokeDasharray={`${val}, 100`}
                            strokeWidth="3"
                            strokeLinecap="round"
                            stroke="currentColor"
                            fill="none"
                            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                          />
                        </svg>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Row 3: Horizontal Progress Bars + Donut Charts + 3D Ribbon */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                  {/* Progress Bars */}
                  <div className="md:col-span-4 bg-neutral-900/40 border border-neutral-800/60 p-4 rounded-sm space-y-3">
                    {[70, 45, 85, 30].map((w, i) => (
                      <div key={i} className="h-2 w-full bg-neutral-800 rounded-full overflow-hidden">
                        <div className="h-full bg-neutral-300 rounded-full" style={{ width: `${w}%` }} />
                      </div>
                    ))}
                  </div>

                  {/* Donut Charts */}
                  <div className="md:col-span-4 bg-neutral-900/40 border border-neutral-800/60 p-4 rounded-sm flex items-center justify-center gap-4">
                    <div className="w-14 h-14 rounded-full border-4 border-neutral-700 border-t-white border-r-white rotate-45" />
                    <div className="w-14 h-14 rounded-full border-4 border-neutral-800 border-t-neutral-400 border-r-neutral-300 -rotate-45" />
                  </div>

                  {/* 3D Geometric Ribbon Icon */}
                  <div className="md:col-span-4 bg-neutral-900/40 border border-neutral-800/60 p-4 rounded-sm flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-tr from-neutral-800 via-neutral-400 to-white transform rotate-12 shadow-lg clip-path-polygon" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}