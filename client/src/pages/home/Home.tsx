import { ArrowUp, Check, Plus } from "lucide-react";
import Hero from "./Hero";
import WhatWeDo from "./WhatWeDo";
import Connect from "./Connect";
import Customize from "./Customize";


export default function Home() {
  return (
    <div className="bg-[#09090b] text-white min-h-screen font-sans selection:bg-white selection:text-black">
      {/* ------------------- 1. HERO SECTION ------------------- */}
      
      <Hero />
      {/* ------------------- 2. WHAT WE DO SECTION ------------------- */}
      <WhatWeDo />

      {/* ------------------- 3. CONNECT SECTION ------------------- */}
      <Connect />

      {/* ------------------- 4. CUSTOMIZABLE SECTION ------------------- */}
      <Customize />
    </div>
  );
}