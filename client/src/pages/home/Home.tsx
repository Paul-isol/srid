import Hero from "./Hero";
import Stats from "./Stats";
import WhatWeDo from "./WhatWeDo";
import Connect from "./Connect";
import Customize from "./Customize";

export default function Home() {
  return (
    <div className="bg-[#09090b] text-white min-h-screen font-sans selection:bg-white selection:text-black">
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. STATS BAR SECTION */}
      <Stats />

      {/* 3. WHAT WE DO SECTION */}
      <WhatWeDo />

      {/* 4. CONNECT SECTION */}
      <Connect />

      {/* 5. CUSTOMIZABLE SECTION */}
      <Customize />
    </div>
  );
}
