import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SceneWrapper, SectionTitle } from '../SceneWrapper';
import { 
  User, CalendarCheck, FileText, CheckCircle, Zap, Box, BrainCircuit, Cable, Database, Layers,
  MessageCircle, Truck, ShoppingBag, CreditCard, Activity, ArrowRight, ShieldCheck,
  Server, Smartphone, Globe, Cloud, Link as LinkIcon, GitMerge, Cpu, AlertTriangle, XCircle,
  Search, Check, FileStack, Hexagon, Lock, Radio, BarChart3, Monitor, Workflow, Plug, DatabaseZap, Layout
} from 'lucide-react';
import { cn } from '../../utils/cn';

// --- SCENE 4: Big Promise ---

const BridgeMakerGuide = () => {
  return (
    <motion.div 
      className="absolute top-[15%] left-0 z-0 w-24 h-48 pointer-events-none opacity-20 blur-sm"
      animate={{ x: ["-20%", "120%"] }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
    >
       {/* Abstract Walking Silhouette */}
       <div className="relative w-full h-full">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-10 bg-indigo-900 rounded-full" /> {/* Head */}
         <div className="absolute top-12 left-1/2 -translate-x-1/2 w-12 h-24 bg-indigo-900 rounded-lg" /> {/* Body */}
         {/* Legs - simplistic swing */}
         <motion.div 
           className="absolute top-32 left-1/2 w-4 h-16 bg-indigo-900 rounded-full origin-top"
           animate={{ rotate: [-20, 20, -20] }}
           transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
         />
         <motion.div 
           className="absolute top-32 left-1/2 w-4 h-16 bg-indigo-900 rounded-full origin-top"
           animate={{ rotate: [20, -20, 20] }}
           transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
         />
       </div>
    </motion.div>
  );
};

interface TouchpointNodeProps {
  step: any;
  index: number;
  activeIndex: number;
}

const TouchpointNode: React.FC<TouchpointNodeProps> = ({ step, index, activeIndex }) => {
  const isActive = index === activeIndex;
  const isPast = index < activeIndex;

  return (
    <div className="relative flex flex-col items-center gap-4 z-10">
      <motion.div 
        className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center border-2 shadow-lg transition-all duration-500 bg-white",
          isActive ? "border-indigo-500 scale-110 shadow-indigo-500/30" : 
          isPast ? "border-lime-500 bg-lime-50" : "border-slate-200"
        )}
      >
        <step.Icon 
          className={cn(
            "w-6 h-6 transition-colors duration-500",
            isActive ? "text-indigo-600" : 
            isPast ? "text-lime-600" : "text-slate-300"
          )} 
        />
        
        {/* Pulse effect when active */}
        {isActive && (
          <div className="absolute inset-0 rounded-2xl border-2 border-indigo-500 animate-ping opacity-30" />
        )}
      </motion.div>
      
      <span className={cn(
        "text-xs font-bold uppercase tracking-wider transition-colors duration-300",
        isActive ? "text-indigo-600" : isPast ? "text-lime-600" : "text-slate-400"
      )}>
        {step.label}
      </span>
    </div>
  );
};

export const BigPromise = () => {
  const steps = [
    { label: "Discovery", Icon: User },
    { label: "Commit", Icon: CalendarCheck },
    { label: "Activate", Icon: FileText },
    { label: "Retain", Icon: MessageCircle }, 
    { label: "Outcome", Icon: ShieldCheck },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const duration = 8000; // 8 seconds per loop
    const stepDuration = duration / steps.length;
    
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % (steps.length + 1));
    }, stepDuration);

    return () => clearInterval(interval);
  }, [steps.length]);

  // Reset index logic for loop smoothness
  useEffect(() => {
    if (activeIndex > steps.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, steps.length]);

  return (
    <SceneWrapper className="bg-[#F0F5FA] overflow-hidden">
      <SectionTitle>
        Turn Ambition Into<br/>Completed Outcomes
      </SectionTitle>
      
      {/* Container for the cinematic view */}
      <div className="relative w-full max-w-6xl h-[400px] flex items-center justify-center bg-white/50 backdrop-blur-sm rounded-3xl border border-white shadow-xl overflow-hidden">
        
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(79,70,229,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

        {/* Bridge Maker Guide Walking Parallel */}
        <BridgeMakerGuide />

        {/* Connection Rail */}
        <div className="absolute top-1/2 left-10 right-10 h-2 bg-slate-100 rounded-full overflow-hidden">
           <motion.div 
             className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-lime-500"
             animate={{ width: ["0%", "100%"] }}
             transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
           />
        </div>

        {/* Nodes */}
        <div className="relative z-10 flex justify-between w-full px-4 md:px-24">
            {steps.map((step, i) => (
                <TouchpointNode 
                  key={i} 
                  step={step} 
                  index={i} 
                  activeIndex={activeIndex === steps.length ? 0 : activeIndex} // Handle reset visual
                />
            ))}
        </div>
        
        {/* Moving Actor (The "Subject") */}
        <motion.div 
          className="absolute top-1/2 left-0 z-20 w-12 h-12 bg-indigo-600 rounded-full shadow-[0_0_30px_rgba(79,70,229,0.5)] flex items-center justify-center border-4 border-white"
          animate={{ 
            left: ["5%", "95%"],
            scale: [1, 1.2, 1] 
          }}
          transition={{ 
            left: { duration: 8, repeat: Infinity, ease: "linear" },
            scale: { duration: 0.5, repeat: Infinity }
          }}
        >
          <User className="w-5 h-5 text-white" />
        </motion.div>
        
      </div>

       <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-slate-500 font-medium tracking-wide uppercase text-sm"
      >
        Orchestrate every step. No drop-offs.
      </motion.p>
    </SceneWrapper>
  );
};

// --- SCENE 5: How It Works (3 Acts) ---

const CountUp = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = count;
    const end = value;
    if (start === end) return;
    
    const duration = 1000;
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = (t: number) => 1 - Math.pow(1 - t, 3); // Cubic out
      
      const current = Math.floor(start + (end - start) * ease(progress));
      setCount(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value]);
  
  return <>{count}</>;
};

const FlowEnginePanel = ({ act }: { act: number }) => {
  const prefersReducedMotion = useReducedMotion();
  
  // HUD Data
  const statusLabels = ["ALIGNING", "AUTOMATING", "ADAPTING"];
  const scoreValues = [62, 78, 91];

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#0B1120]">
       {/* 1. Global Background Elements */}
       <div className="absolute inset-0 bg-[linear-gradient(rgba(79,70,229,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0B1120_90%)]" />
       
       {/* Film Grain */}
       <div 
         className="absolute inset-0 opacity-[0.06] mix-blend-overlay pointer-events-none" 
         style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
       />

       {/* 2. HUD Overlay */}
       <div className="absolute top-6 left-6 flex items-center gap-3 z-30">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
          <div className="px-2 py-1 bg-slate-800/80 border border-slate-700 rounded text-[10px] font-mono text-emerald-400 tracking-widest uppercase backdrop-blur-md">
             FLOW STATUS: {statusLabels[act]}
          </div>
       </div>

       <div className="absolute top-6 right-6 z-30 flex flex-col items-end">
          <span className="text-[9px] font-mono text-slate-500 tracking-widest uppercase mb-1">Efficiency Score</span>
          <div className="text-3xl font-black text-white tabular-nums leading-none flex items-center gap-1">
             <CountUp value={scoreValues[act]} />
             <span className="text-sm text-indigo-500">%</span>
          </div>
       </div>

       {/* 3. SCENE CONTENT */}
       <AnimatePresence mode="wait">
          
          {/* ACT 1: ALIGN */}
          {act === 0 && (
             <motion.div 
               key="act1"
               className="absolute inset-0 flex items-center justify-center"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.5 }}
             >
                {/* The Main Journey Thread */}
                <div className="absolute left-0 right-0 h-[2px] bg-slate-800/50">
                   <motion.div 
                     className="absolute inset-0 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)]"
                     initial={{ scaleX: 0, opacity: 0 }}
                     animate={{ scaleX: 1, opacity: 1 }}
                     transition={{ duration: 1.2, ease: "circOut" }}
                   />
                </div>

                {/* Energy Pulse on Thread */}
                {!prefersReducedMotion && (
                   <motion.div 
                     className="absolute left-0 w-24 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent blur-[1px] z-10"
                     animate={{ left: ["-10%", "110%"] }}
                     transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
                   />
                )}

                {/* Nodes Snapping In */}
                {[
                  { Icon: Database, label: "Source", x: -150, delay: 0.2 },
                  { Icon: Smartphone, label: "Intent", x: 0, delay: 0.4 },
                  { Icon: Globe, label: "Priority", x: 150, delay: 0.6 }
                ].map((item, i) => (
                   <motion.div
                     key={i}
                     className="absolute flex flex-col items-center"
                     style={{ x: item.x }}
                     initial={{ y: (i % 2 === 0 ? -80 : 80), opacity: 0 }}
                     animate={{ y: 0, opacity: 1 }}
                     transition={{ duration: 0.8, delay: item.delay, type: "spring", bounce: 0.3 }}
                   >
                      <div className="w-10 h-10 rounded-lg bg-slate-900 border border-indigo-400/50 flex items-center justify-center text-white relative z-20 shadow-lg">
                         <item.Icon className="w-5 h-5" />
                      </div>
                      
                      {/* Connection Line fading in */}
                      <motion.div 
                        className="absolute w-[1px] bg-indigo-500/30 -z-10"
                        style={{ top: i % 2 === 0 ? 20 : -40, height: 40 }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 0 }} // Effectively hiding the vertical line once snapped, or we can animate it out. 
                        // Actually, let's just make them particles that merge.
                      />

                      {/* Context Tag Pop-up */}
                      <motion.div 
                        className="absolute -top-8 px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/30 rounded text-[9px] font-mono text-indigo-300 uppercase tracking-wide backdrop-blur-sm"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: item.delay + 0.5 }}
                      >
                         {item.label}
                      </motion.div>
                   </motion.div>
                ))}
             </motion.div>
          )}

          {/* ACT 2: AUTOMATE */}
          {act === 1 && (
             <motion.div 
               key="act2"
               className="absolute inset-0 flex items-center justify-center"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.5 }}
             >
                {/* 3 Rails */}
                <div className="w-full max-w-2xl flex flex-col gap-12">
                   {[0, 1, 2].map((lane) => (
                      <div key={lane} className="relative h-[1px] bg-slate-800 w-full flex items-center">
                         {/* Active Rail Glow */}
                         <div className="absolute inset-0 bg-indigo-900/30" />
                         
                         {/* Trigger Nodes (Left) */}
                         <motion.div 
                           className="absolute -left-4 w-8 h-8 rounded-full bg-slate-800 border border-indigo-500/30 flex items-center justify-center text-indigo-400 z-10"
                           initial={{ scale: 0 }}
                           animate={{ scale: 1 }}
                           transition={{ delay: lane * 0.1 }}
                         >
                            {lane === 0 ? <FileText size={14} /> : lane === 1 ? <Smartphone size={14} /> : <CreditCard size={14} />}
                         </motion.div>

                         {/* Action Nodes (Right) */}
                         <motion.div 
                           className="absolute -right-4 px-3 py-1 rounded-full bg-slate-800 border border-emerald-500/30 text-emerald-400 text-[10px] font-bold uppercase tracking-wider z-10"
                           initial={{ x: 20, opacity: 0 }}
                           animate={{ x: 0, opacity: 1 }}
                           transition={{ delay: 0.5 + lane * 0.1 }}
                        >
                           {lane === 0 ? "Route" : lane === 1 ? "Remind" : "Confirm"}
                         </motion.div>

                         {/* Traveling Particle */}
                         {!prefersReducedMotion && (
                           <motion.div 
                              className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white] z-20"
                              initial={{ left: "0%", opacity: 0 }}
                              animate={{ 
                                 left: ["0%", "100%"], 
                                 opacity: [0, 1, 1, 0] 
                              }}
                              transition={{ 
                                 duration: 1.8, 
                                 repeat: Infinity, 
                                 delay: lane * 0.6, // Staggered
                                 ease: "easeInOut" 
                              }}
                           />
                         )}
                      </div>
                   ))}
                </div>
             </motion.div>
          )}

          {/* ACT 3: INTELLIGENTLY ADAPT */}
          {act === 2 && (
             <motion.div 
               key="act3"
               className="absolute inset-0 flex items-center justify-center"
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.5 }}
             >
                <div className="relative w-full max-w-xl h-48 flex items-center">
                   
                   {/* Main Path */}
                   <svg className="absolute inset-0 w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id="gradPath" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.1" />
                        </linearGradient>
                      </defs>
                      {/* Branch A (Dimmed) */}
                      <path d="M0,96 L150,96 C200,96 250,50 300,50 L500,50" fill="none" stroke="#475569" strokeWidth="2" strokeDasharray="4 4" className="opacity-30" />
                      
                      {/* Branch B (Optimized) */}
                      <motion.path 
                        d="M0,96 L150,96 C200,96 250,142 300,142 L500,142" 
                        fill="none" 
                        stroke="#6366f1" 
                        strokeWidth="3"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.5 }}
                      />
                      
                      {/* Feedback Loop */}
                      <motion.path 
                         d="M450,142 C450,180 100,180 100,96" 
                         fill="none" stroke="#34d399" strokeWidth="1" strokeDasharray="2 2" 
                         className="opacity-40"
                         initial={{ pathLength: 0, opacity: 0 }}
                         animate={{ pathLength: 1, opacity: 0.4 }}
                         transition={{ delay: 1.5, duration: 1 }}
                      />
                   </svg>
                   
                   {/* Branch Label */}
                   <div className="absolute left-[320px] top-[150px] flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                      <span className="text-[10px] font-mono text-indigo-300 uppercase tracking-widest">Optimized Route</span>
                   </div>

                   {/* Signal Field (Rising Dots) */}
                   <div className="absolute left-[150px] top-0 bottom-0 w-32 overflow-hidden pointer-events-none">
                      {[...Array(6)].map((_, i) => (
                         <motion.div 
                           key={i}
                           className="absolute bottom-0 w-1 h-1 bg-emerald-400 rounded-full"
                           style={{ left: Math.random() * 100 + "%" }}
                           animate={{ y: -200, opacity: [0, 1, 0] }}
                           transition={{ 
                              duration: 2 + Math.random(), 
                              repeat: Infinity, 
                              delay: Math.random() * 2,
                              ease: "linear"
                           }}
                         />
                      ))}
                   </div>

                   {/* Micro Label Loop */}
                   <div className="absolute bottom-4 left-1/3 text-[9px] font-mono text-emerald-600 uppercase tracking-widest">Learned Pattern</div>

                </div>
             </motion.div>
          )}

       </AnimatePresence>

       {/* 4. Film Splice Flash */}
       <motion.div 
          key={`flash-${act}`}
          className="absolute inset-0 bg-white z-50 pointer-events-none mix-blend-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.4, 0] }}
          transition={{ duration: 0.3 }}
       />
    </div>
  );
};

export const HowItWorks = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [activeAct, setActiveAct] = useState(0);
  
  // Map scroll progress to acts (0-0.33, 0.33-0.66, 0.66-1)
  useTransform(scrollYProgress, (value) => {
    if (value < 0.33) return 0;
    if (value < 0.66) return 1;
    return 2;
  }).on("change", (latest) => setActiveAct(latest));

  const acts = [
    { title: "ALIGN", subtitle: "Systems align instantly.", desc: "Data snaps into one shared thread—no silos, no drift." },
    { title: "AUTOMATE", subtitle: "Workflows run themselves.", desc: "Triggers, routing, nudges—executed quietly at the right moment." },
    { title: "INTELLIGENTLY ADAPT", subtitle: "Signals improve the journey.", desc: "The system learns what works and tunes the next step automatically." },
  ];

  return (
    <div ref={containerRef} className="relative h-[300vh] bg-[#0B1120] text-white">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col items-center justify-center">
        
        <SectionTitle subtitle="How It Works">
           <span className="text-white drop-shadow-lg">Three Acts of Flow</span>
        </SectionTitle>

        <div className="relative w-full max-w-6xl px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-center z-10">
           
           {/* Text / Context Column */}
           <div className="col-span-1 md:col-span-4 space-y-12">
              {acts.map((act, i) => (
                <motion.div 
                  key={i}
                  animate={{ 
                    opacity: activeAct === i ? 1 : 0.3,
                    x: activeAct === i ? 0 : -20,
                    scale: activeAct === i ? 1 : 0.95
                  }}
                  className="transition-all duration-500 cursor-pointer relative pl-6"
                  onClick={() => {
                      // Note: In a real app we'd scroll to the section
                  }}
                >
                   {/* Active Indicator Line */}
                   {activeAct === i && (
                      <motion.div 
                        layoutId="activeIndicator"
                        className="absolute left-0 top-2 bottom-2 w-[2px] bg-indigo-500"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                   )}

                   <div className="text-6xl font-black text-white/10 mb-2 font-mono">0{i+1}</div>
                   
                   <motion.h3 
                     className={cn("text-3xl font-bold uppercase mb-2", activeAct === i ? "text-white" : "text-slate-500")}
                     animate={activeAct === i ? { y: [10, 0], filter: ["blur(4px)", "blur(0px)"] } : {}}
                     transition={{ duration: 0.3 }}
                   >
                     {act.title}
                   </motion.h3>
                   
                   <p className="text-indigo-400 font-bold tracking-wide text-sm mb-1">{act.subtitle}</p>
                   
                   <AnimatePresence>
                     {activeAct === i && (
                       <motion.p 
                         initial={{ height: 0, opacity: 0 }}
                         animate={{ height: "auto", opacity: 1 }}
                         exit={{ height: 0, opacity: 0 }}
                         className="text-slate-400 text-sm leading-relaxed overflow-hidden"
                       >
                         {act.desc}
                       </motion.p>
                     )}
                   </AnimatePresence>
                </motion.div>
              ))}
           </div>

           {/* Visual Stage Column - FLOW ENGINE PANEL */}
           <div className="col-span-1 md:col-span-8 h-[400px] bg-slate-900/50 rounded-3xl border border-white/10 backdrop-blur-sm relative overflow-hidden shadow-2xl group">
              <FlowEnginePanel act={activeAct} />
           </div>
        </div>
      </div>
    </div>
  );
};

// --- SCENE 6: Pressure Test ---

const BridgeMakerStressTester = ({ load }: { load: number }) => {
  return (
    <motion.div 
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] z-0 pointer-events-none opacity-10"
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 4, repeat: Infinity }}
    >
       {/* Background Silhouette */}
       <div className="absolute inset-0 flex items-center justify-center">
         <div className="w-64 h-96 bg-slate-300 rounded-t-full blur-xl" />
         {/* Arms Casting Load */}
         <motion.div 
            className="absolute w-[80%] h-2 bg-indigo-600 blur-2xl rounded-full"
            animate={{ opacity: load > 50 ? 0.8 : 0.2, scaleX: load > 50 ? 1.2 : 1 }}
         />
       </div>
    </motion.div>
  );
};

// Micro Label Component for Leader Lines
const MicroLabel = ({ text, x, y, align = 'left', color = 'text-slate-500', lineColor = 'bg-slate-700' }: { text: string, x: string, y: string, align?: 'left'|'right', color?: string, lineColor?: string }) => (
  <motion.div 
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ delay: 1 }}
    className="absolute z-20 pointer-events-none"
    style={{ left: x, top: y }}
  >
     <div className={cn("relative flex items-center", align === 'right' ? 'flex-row-reverse' : '')}>
        <div className={cn("w-8 h-[1px]", lineColor)} />
        <span className={cn("text-[10px] font-medium font-sans px-2 uppercase tracking-tight whitespace-nowrap", color)}>
          {text}
        </span>
     </div>
  </motion.div>
);

export const PressureTest = () => {
  // Use discrete load levels for "Ramp" storytelling: 50 -> 75 -> 98
  const [loadLevel, setLoadLevel] = useState<50 | 75 | 98>(50);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadLevel(prev => {
        if (prev === 50) return 75;
        if (prev === 75) return 98;
        return 50;
      });
    }, 4000); // 4 second cycles
    return () => clearInterval(interval);
  }, []);

  const isMedium = loadLevel >= 75;
  const isCritical = loadLevel >= 98;
  const prefersReducedMotion = useReducedMotion();

  return (
    <SceneWrapper className="bg-[#F0F5FA] text-slate-900 overflow-hidden relative min-h-[120vh]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_0%,#F0F5FA_100%)]" />
      
      {/* 1. Header with Stress Test Label */}
      <div className="relative z-10 text-center mb-8">
         <div className="inline-block border border-indigo-200 bg-indigo-50 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-4 backdrop-blur-sm">
            Stress Test: Same Load. Different Outcome.
         </div>
         <SectionTitle>
           <span className="text-slate-900 drop-shadow-sm">Stability Under Real Load</span>
         </SectionTitle>
      </div>

      <BridgeMakerStressTester load={loadLevel} />

      {/* 2. Load Ramp Control (Visual) */}
      <div className="absolute top-32 right-6 md:right-20 flex flex-col items-end z-20">
         <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">System Load</div>
         <div className="flex items-end gap-3 mb-2">
            <span className={cn("text-5xl font-black font-mono tabular-nums leading-none transition-colors duration-300", 
               isCritical ? "text-rose-600" : isMedium ? "text-amber-500" : "text-indigo-600"
            )}>
              {loadLevel}%
            </span>
         </div>
         
         {/* The Ramp Graph */}
         <div className="w-32 h-12 relative border-b border-l border-slate-300">
            {/* Steps Visual */}
            <div className="absolute bottom-0 left-0 w-1/3 h-[20%] bg-indigo-100 border-t border-r border-indigo-200" />
            <div className="absolute bottom-0 left-1/3 w-1/3 h-[50%] bg-indigo-100 border-t border-r border-indigo-200" />
            <div className="absolute bottom-0 left-2/3 w-1/3 h-[90%] bg-indigo-100 border-t border-r border-indigo-200" />
            
            {/* Active Indicator */}
            <motion.div 
               className={cn("absolute w-2 h-2 rounded-full border-2 border-white shadow-sm",
                  isCritical ? "bg-rose-600" : isMedium ? "bg-amber-500" : "bg-indigo-600"
               )}
               animate={{ 
                  left: isCritical ? "83%" : isMedium ? "50%" : "16%",
                  bottom: isCritical ? "90%" : isMedium ? "50%" : "20%"
               }}
            />
            
            {/* Line connecting */}
            <svg className="absolute inset-0 overflow-visible pointer-events-none opacity-50">
               <polyline points="0,48 35,38 70,24 106,5" fill="none" stroke="currentColor" strokeWidth="1" className={isCritical ? "text-rose-600" : "text-indigo-600"} />
            </svg>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 w-full max-w-7xl gap-6 px-6 relative z-10 mt-12">
        
        {/* LEFT PANEL: Standard Way */}
        <div className="relative border border-slate-200 bg-white rounded-2xl p-8 h-[500px] overflow-hidden group shadow-xl">
           <div className="absolute inset-0 bg-rose-50/50 group-hover:bg-rose-50 transition-colors" />
           
           {/* Header */}
           <div className="flex justify-between items-start mb-8 relative z-10 border-b border-slate-100 pb-4">
              <div>
                 <h3 className="text-rose-600 font-bold uppercase tracking-widest text-sm mb-1">Standard Way</h3>
                 <p className="text-xs text-slate-500 font-medium">Scale adds load. Manual handoffs break.</p>
              </div>
              
              {/* Status Meter */}
              <div className="flex flex-col items-end gap-1">
                 <div className="flex gap-1">
                    <div className={cn("w-1.5 h-4 rounded-sm transition-colors", "bg-rose-500")} />
                    <div className={cn("w-1.5 h-4 rounded-sm transition-colors", isMedium ? "bg-rose-500" : "bg-slate-200")} />
                    <div className={cn("w-1.5 h-4 rounded-sm transition-colors", isCritical ? "bg-rose-500 animate-pulse" : "bg-slate-200")} />
                 </div>
                 <span className={cn("text-[9px] font-bold uppercase tracking-wider", isCritical ? "text-rose-600" : "text-slate-400")}>
                    {isCritical ? "Fragmenting" : isMedium ? "Strain" : "Stable"}
                 </span>
              </div>
           </div>

           {/* Visualization Area */}
           <div className="relative h-full w-full flex items-center justify-center -mt-10">
              {/* Load Pulses (Red Waves) */}
              <AnimatePresence>
                 {isMedium && (
                   <motion.div 
                     initial={{ opacity: 0, scaleY: 0 }}
                     animate={{ opacity: 0.2, scaleY: 1 }}
                     exit={{ opacity: 0 }}
                     className="absolute top-0 w-full h-full bg-gradient-to-b from-rose-500/10 to-transparent pointer-events-none"
                   />
                 )}
              </AnimatePresence>

              {/* Chaos Labels */}
              <MicroLabel text="Manual Handoff" x="15%" y="30%" color="text-rose-600" lineColor="bg-rose-500/30" />
              <MicroLabel text="Dropped Signal" x="70%" y="60%" color="text-rose-600" align="right" lineColor="bg-rose-500/30" />
              <MicroLabel text="Queue Overflow" x="20%" y="70%" color="text-rose-600" lineColor="bg-rose-500/30" />

              {/* Main Path - Breaks under load */}
              <motion.div 
                 className="absolute w-[80%] h-1 bg-rose-500/30"
                 animate={{ opacity: isMedium ? 0.3 : 0.8 }}
              />
              
              {/* Nodes - Scattering */}
              {[...Array(8)].map((_, i) => (
                <motion.div
                   key={i}
                   className={cn(
                     "absolute w-12 h-12 rounded-lg border flex items-center justify-center backdrop-blur-sm z-10",
                     isCritical ? "bg-white border-rose-500 text-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.4)]" : "bg-white border-slate-300 text-slate-400"
                   )}
                   style={{ left: `${(i / 7) * 80 + 10}%` }}
                   animate={{ 
                     y: isMedium ? (Math.random() - 0.5) * (loadLevel) : 0, // Shake vertically
                     x: isMedium ? (Math.random() - 0.5) * (loadLevel/2) : 0, // Drift horizontally
                     rotate: isCritical ? (Math.random() - 0.5) * 45 : 0 // Tilt
                   }}
                   transition={{ duration: 0.5 }}
                >
                   {isCritical && i % 2 === 0 ? <AlertTriangle className="w-5 h-5 animate-pulse" /> : isCritical ? <XCircle className="w-5 h-5" /> : <Box className="w-5 h-5" />}
                </motion.div>
              ))}

              {/* Falling Signals (Dropped) */}
              <AnimatePresence>
              {isMedium && [...Array(5)].map((_, i) => (
                 <motion.div 
                    key={`drop-${i}`}
                    initial={{ opacity: 0, y: -50, x: (i-2)*40 }}
                    animate={{ opacity: [0, 1, 0], y: 150 }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                    className="absolute w-2 h-2 bg-rose-500 rounded-full"
                 />
              ))}
              </AnimatePresence>
           </div>
        </div>

        {/* RIGHT PANEL: Weaddo Way */}
        <div className="relative border border-lime-200 bg-white rounded-2xl p-8 h-[500px] overflow-hidden group shadow-xl">
           <div className="absolute inset-0 bg-lime-50/50 group-hover:bg-lime-50 transition-colors" />
           
           {/* Header */}
           <div className="flex justify-between items-start mb-8 relative z-10 border-b border-slate-100 pb-4">
              <div>
                 <h3 className="text-lime-600 font-bold uppercase tracking-widest text-sm mb-1">The Weaddo Way</h3>
                 <p className="text-xs text-slate-500 font-medium">Automation + intelligence keep the system aligned.</p>
              </div>

               {/* Status Meter */}
               <div className="flex flex-col items-end gap-1">
                 <div className="flex gap-1">
                    <div className={cn("w-1.5 h-4 rounded-sm transition-colors", "bg-lime-500")} />
                    <div className={cn("w-1.5 h-4 rounded-sm transition-colors", isMedium ? "bg-lime-500" : "bg-slate-200")} />
                    <div className={cn("w-1.5 h-4 rounded-sm transition-colors", isCritical ? "bg-lime-500 shadow-[0_0_5px_#84cc16]" : "bg-slate-200")} />
                 </div>
                 <span className={cn("text-[9px] font-bold uppercase tracking-wider", isCritical ? "text-lime-600" : "text-slate-400")}>
                    {isCritical ? "Optimizing" : isMedium ? "Optimal" : "Stable"}
                 </span>
              </div>
           </div>

           {/* Visualization Area */}
           <div className="relative h-full w-full flex items-center justify-center -mt-10">
              
              {/* Load Pulses (Neutral/Absorbed) */}
              <AnimatePresence>
                 {isMedium && (
                   <motion.div 
                     initial={{ opacity: 0, scaleY: 0 }}
                     animate={{ opacity: 0.1, scaleY: 1 }}
                     exit={{ opacity: 0 }}
                     className="absolute top-0 w-full h-full bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none"
                   />
                 )}
              </AnimatePresence>

              {/* Stability Labels */}
              <MicroLabel text="Automated Routing" x="10%" y="35%" color="text-lime-600" lineColor="bg-lime-500/30" />
              <MicroLabel text="Intelligent Priority" x="40%" y="25%" color="text-lime-600" lineColor="bg-lime-500/30" />
              <MicroLabel text="Self-Healing Flow" x="70%" y="65%" color="text-lime-600" align="right" lineColor="bg-lime-500/30" />

              {/* Main Path - Strengthens */}
              <motion.div 
                 className="absolute w-[80%] bg-lime-500/30 shadow-[0_0_20px_rgba(132,204,22,0.2)]"
                 animate={{ height: isMedium ? 4 : 2, opacity: 1 }}
              />
              
              {/* Nodes - Organizing & Mechanisms */}
              {[...Array(8)].map((_, i) => (
                <div key={i} className="absolute w-12 h-12 flex items-center justify-center" style={{ left: `${(i / 7) * 80 + 10}%` }}>
                   
                   {/* Mechanisms appearing above */}
                   <AnimatePresence>
                      {isMedium && i === 2 && (
                         <motion.div 
                           initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: -30 }} exit={{ opacity: 0 }}
                           className="absolute text-amber-500"
                         >
                            <Zap className="w-4 h-4 fill-amber-500 animate-pulse" />
                         </motion.div>
                      )}
                      {isCritical && i === 5 && (
                         <motion.div 
                           initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: -30 }} exit={{ opacity: 0 }}
                           className="absolute text-indigo-600"
                         >
                            <BrainCircuit className="w-4 h-4 text-indigo-600" />
                         </motion.div>
                      )}
                   </AnimatePresence>

                   <motion.div
                      className="w-12 h-12 rounded-lg border border-lime-500 bg-white backdrop-blur-sm flex items-center justify-center text-lime-600 shadow-lg z-10 relative"
                      animate={{ 
                         scale: isMedium ? 1.05 : 1, // Slight pulse
                         y: isCritical ? [0, 2, 0] : 0 // Micro-adjust
                      }} 
                      transition={{ duration: 0.2 }}
                   >
                      <CheckCircle className="w-6 h-6" />
                   </motion.div>
                </div>
              ))}

              {/* Signals Flowing Smoothly */}
              <AnimatePresence>
              {isMedium && [...Array(3)].map((_, i) => (
                 <motion.div 
                    key={`flow-${i}`}
                    initial={{ left: "0%", opacity: 0 }}
                    animate={{ left: "100%", opacity: 1 }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
                    className="absolute w-2 h-2 bg-indigo-600 rounded-full shadow-sm z-20"
                 />
              ))}
              </AnimatePresence>
           </div>
        </div>

      </div>

      {/* 5. Legend */}
      <div className="relative z-10 mt-8 flex items-center justify-center gap-8 text-[10px] uppercase font-mono tracking-widest text-slate-500">
         <div className="flex items-center gap-2"><div className="w-2 h-2 bg-indigo-600 rounded-full" /> Signal</div>
         <div className="flex items-center gap-2"><div className="w-2 h-2 border border-slate-400 rounded-sm" /> Step</div>
         <div className="flex items-center gap-2"><Zap className="w-3 h-3 text-amber-500" /> Automation/Intel Correction</div>
      </div>
    </SceneWrapper>
  );
};

// --- SCENE 7: System Blueprint (Replaces Constellation) ---

type LayerData = {
  id: string;
  label: string;
  icon: any;
  color: string; // Tailwind text color class for icons/glows
  borderColor: string; // Tailwind border color class
  bgGradient: string; // Background gradient class
  desc: string[];
  bullets: string[];
};

const LAYERS: LayerData[] = [
  {
    id: "exp",
    label: "Experience Layer",
    icon: Layout,
    color: "text-violet-400",
    borderColor: "border-violet-500",
    bgGradient: "from-violet-500/20",
    desc: ["Build consistent journeys across web, mobile, and assisted channels.", "Every step remembers the last—so users don’t repeat themselves."],
    bullets: ["Fewer drop-offs", "Faster decisions", "Higher trust"]
  },
  {
    id: "orch",
    label: "Orchestration Layer",
    icon: Workflow,
    color: "text-teal-400",
    borderColor: "border-teal-500",
    bgGradient: "from-teal-500/20",
    desc: ["Coordinates handoffs across teams and tools in real time.", "Keeps ownership clear—so work never stalls mid-journey."],
    bullets: ["Clean handoffs", "Predictable flow", "Less manual chasing"]
  },
  {
    id: "auto",
    label: "Automation Layer",
    icon: Zap,
    color: "text-emerald-400",
    borderColor: "border-emerald-500",
    bgGradient: "from-emerald-500/20",
    desc: ["Triggers actions at the right moment: routing, nudges, updates.", "Runs the routine work quietly—so teams focus on exceptions."],
    bullets: ["Lower workload", "Higher follow-through", "Better response time"]
  },
  {
    id: "intel",
    label: "Intelligence Layer",
    icon: Radio,
    color: "text-blue-400",
    borderColor: "border-blue-500",
    bgGradient: "from-blue-500/20",
    desc: ["Turns signals into decisions: what’s working, what’s breaking, what’s next.", "Learns patterns and tunes journeys without noisy dashboards."],
    bullets: ["Smarter prioritization", "Earlier risk detection", "Continuous improvement"]
  },
  {
    id: "integ",
    label: "Integration Layer",
    icon: Plug,
    color: "text-orange-400",
    borderColor: "border-orange-500",
    bgGradient: "from-orange-500/20",
    desc: ["Connects your existing stack—no rip-and-replace.", "Moves context between systems so nothing gets lost."],
    bullets: ["Unified context", "Less duplication", "Fewer broken links"]
  },
  {
    id: "data",
    label: "Data Foundation",
    icon: DatabaseZap,
    color: "text-pink-400",
    borderColor: "border-pink-500",
    bgGradient: "from-pink-500/20",
    desc: ["Creates a reliable data base: events, profiles, outcomes.", "Governed by design—clean inputs make smart outputs possible."],
    bullets: ["Single source of truth", "Audit-ready", "Better measurement"]
  }
];

export const Constellation = () => {
  const [activeLayerId, setActiveLayerId] = useState<string | null>(null);
  const [hoveredLayerId, setHoveredLayerId] = useState<string | null>(null);
  
  const currentLayer = LAYERS.find(l => l.id === (activeLayerId || hoveredLayerId));
  const isInteracting = !!currentLayer;

  const toggleLayer = (id: string) => {
    setActiveLayerId(prev => prev === id ? null : id);
  };

  // Helper to determine active intelligence chips based on layer
  const isAutoActive = currentLayer && ['orch', 'auto'].includes(currentLayer.id);
  const isIntelActive = currentLayer && ['intel', 'data'].includes(currentLayer.id);

  return (
    <SceneWrapper className="bg-[#0B1120] text-white min-h-[110vh] overflow-hidden relative" id="unified-intelligence-blueprint">
       {/* Background Blueprint Grid (Faint) */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none" />
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0B1120_80%)] pointer-events-none" />

       <SectionTitle subtitle="Blueprint">
         <span className="text-white drop-shadow-md">Unified Intelligence</span>
       </SectionTitle>

       <div className="relative w-full max-w-6xl aspect-[4/3] md:aspect-[21/9] mx-auto mt-10 flex items-center justify-center">
          
          {/* --- CORE ENGINE --- */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex flex-col items-center pointer-events-none">
             <motion.div 
               animate={{ 
                  boxShadow: isInteracting 
                    ? `0 0 40px ${currentLayer?.color.replace('text-', 'rgba(').replace('400', '500, 0.4)')}` // Simple hack for dynamic glow color
                    : "0 0 20px rgba(99,102,241,0.2)"
               }}
               className="relative w-36 h-36 rounded-full bg-slate-900 border-2 border-slate-700 flex flex-col items-center justify-center z-20 backdrop-blur-xl shadow-2xl transition-shadow duration-500"
             >
                <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-1">WeaddoOS</div>
                <div className="font-black text-xl tracking-tight text-white mb-1">CORE ENGINE</div>
                <div className="w-16 h-[1px] bg-slate-700 my-1" />
                <div className="text-[8px] text-slate-400 text-center px-4 leading-tight">Coordinates context, timing, and decisions.</div>
                
                {/* Status Chips */}
                <div className="absolute -bottom-4 flex gap-2">
                   <div className={cn("px-2 py-0.5 rounded-full text-[8px] font-bold uppercase border transition-colors duration-300", 
                      isAutoActive ? "bg-emerald-950 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.4)]" : "bg-slate-950 border-slate-800 text-slate-600"
                   )}>
                      Automation
                   </div>
                   <div className={cn("px-2 py-0.5 rounded-full text-[8px] font-bold uppercase border transition-colors duration-300", 
                      isIntelActive ? "bg-blue-950 border-blue-500 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.4)]" : "bg-slate-950 border-slate-800 text-slate-600"
                   )}>
                      Intelligence
                   </div>
                </div>

                {/* Pulse Ring */}
                {isInteracting && (
                   <motion.div 
                     initial={{ scale: 1, opacity: 0.5 }}
                     animate={{ scale: 1.5, opacity: 0 }}
                     transition={{ duration: 2, repeat: Infinity }}
                     className={cn("absolute inset-0 rounded-full border opacity-20", currentLayer?.borderColor)}
                   />
                )}
             </motion.div>
          </div>

          {/* --- ORBIT VISUALS --- */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             {/* Main Orbit Ring */}
             <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-slate-800/60" />
             
             {/* Dynamic Trace */}
             <motion.div 
               className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full"
               animate={{ rotate: 360 }}
               transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
             >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-[1px]" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
             </motion.div>

             {/* Technical Ticks */}
             {[0, 60, 120, 180, 240, 300].map(deg => (
                <div 
                  key={deg} 
                  className="absolute w-[320px] md:w-[520px] h-[1px] bg-transparent flex justify-between px-2"
                  style={{ transform: `rotate(${deg}deg)` }}
                >
                   <div className="w-2 h-[1px] bg-slate-700" />
                   <div className="w-2 h-[1px] bg-slate-700" />
                </div>
             ))}
          </div>

          {/* --- BEAM SYSTEM (SVG) --- */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
             <defs>
               <filter id="glow-beam">
                 <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                 <feMerge>
                   <feMergeNode in="coloredBlur"/>
                   <feMergeNode in="SourceGraphic"/>
                 </feMerge>
               </filter>
             </defs>
             {isInteracting && (
                <g>
                  {/* Beam Line */}
                  <motion.line 
                    x1="50%" y1="50%" 
                    x2={currentLayer ? `calc(50% + ${Math.cos((LAYERS.indexOf(currentLayer) * 60 - 90) * Math.PI / 180) * (window.innerWidth < 768 ? 150 : 250)}px)` : "50%"}
                    y2={currentLayer ? `calc(50% + ${Math.sin((LAYERS.indexOf(currentLayer) * 60 - 90) * Math.PI / 180) * (window.innerWidth < 768 ? 150 : 250)}px)` : "50%"}
                    stroke="url(#beam-gradient)" 
                    strokeWidth="2"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className={currentLayer?.color.replace('text-', 'stroke-')}
                    filter="url(#glow-beam)"
                  />
                  {/* Pulses on Beam */}
                  {[0, 1, 2].map(i => (
                     <motion.circle 
                       key={i} 
                       r="3" 
                       fill="white"
                       className="opacity-80"
                     >
                       <animateMotion 
                          dur="1.5s" 
                          begin={`${i * 0.5}s`}
                          repeatCount="indefinite"
                          path={`M 50% 50% L ${
                            50 + (Math.cos((LAYERS.indexOf(currentLayer!) * 60 - 90) * Math.PI / 180) * (window.innerWidth < 768 ? 37.5 : 25)) // approx % conversion, simpler to use fixed px in JS but let's try CSS-ish calc logic or stick to JS calc for SVG paths
                          }% ${
                             50 + (Math.sin((LAYERS.indexOf(currentLayer!) * 60 - 90) * Math.PI / 180) * (window.innerWidth < 768 ? 37.5 : 25))
                          }%`}
                          // NOTE: SVG paths in animateMotion are tricky with calc(). 
                          // Fallback to simpler implementation below for robustness.
                       />
                     </motion.circle>
                  ))}
                </g>
             )}
          </svg>
          
          {/* --- INTERACTIVE NODES --- */}
          {LAYERS.map((layer, i) => {
             const angleDeg = i * 60 - 90; // Start at -90 (Top)
             const rad = angleDeg * (Math.PI / 180);
             const isHovered = hoveredLayerId === layer.id;
             const isActive = activeLayerId === layer.id;
             const isRelevant = isHovered || isActive;

             // Desktop/Mobile Radius
             const radius = 250; 
             const mobileRadius = 150;

             return (
                <div key={layer.id}>
                   <motion.button
                     className={cn(
                       "absolute rounded-lg flex items-center justify-center gap-3 border z-20 backdrop-blur-md transition-all duration-300 group",
                       "w-36 h-12 md:w-48 md:h-14", // Rectangular
                       isRelevant 
                         ? cn("bg-slate-900 border-opacity-100 scale-105 shadow-[0_0_30px_rgba(0,0,0,0.5)]", layer.borderColor) 
                         : "bg-slate-900/40 border-slate-700 hover:border-slate-500 hover:bg-slate-800"
                     )}
                     // Use transform to center
                     style={{ x: "-50%", y: "-50%" }}
                     initial={false}
                     animate={{
                        top: `calc(50% + ${Math.sin(rad) * (typeof window !== 'undefined' && window.innerWidth < 768 ? 150 : 250)}px)`,
                        left: `calc(50% + ${Math.cos(rad) * (typeof window !== 'undefined' && window.innerWidth < 768 ? 150 : 250)}px)`
                     }}
                     onMouseEnter={() => setHoveredLayerId(layer.id)}
                     onMouseLeave={() => setHoveredLayerId(null)}
                     onClick={() => toggleLayer(layer.id)}
                   >
                      <layer.icon className={cn("w-5 h-5 md:w-6 md:h-6 transition-colors shrink-0", isRelevant ? layer.color : "text-slate-400")} />
                      <span className={cn("text-[10px] md:text-xs font-bold uppercase tracking-wider leading-none transition-colors", isRelevant ? "text-white" : "text-slate-500")}>
                        {layer.label.split(' ')[0]}
                      </span>
                   </motion.button>

                   {/* --- EXPANDED CARD --- */}
                   <AnimatePresence>
                      {isRelevant && (
                         <motion.div
                           initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                           animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                           exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                           transition={{ duration: 0.25, ease: "circOut" }}
                           className={cn(
                             "absolute z-40 w-[280px] md:w-[320px] bg-slate-900/95 border backdrop-blur-xl p-5 rounded-xl shadow-2xl flex flex-col gap-4 pointer-events-none md:pointer-events-auto",
                             layer.borderColor
                           )}
                           // Positioning logic: Push towards center from node
                           style={{
                              top: `calc(50% + ${Math.sin(rad) * (typeof window !== 'undefined' && window.innerWidth < 768 ? 150 : 250) * 0.4}px - 140px)`,
                              left: `calc(50% + ${Math.cos(rad) * (typeof window !== 'undefined' && window.innerWidth < 768 ? 150 : 250) * 0.4}px - 160px)`,
                           }}
                         >
                            {/* Mobile Close */}
                            <button onClick={(e) => { e.stopPropagation(); setActiveLayerId(null); }} className="absolute top-3 right-3 md:hidden text-slate-500 p-1 pointer-events-auto">
                               <XCircle size={20} />
                            </button>

                            {/* Header */}
                            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                               <div className={cn("p-2 rounded-lg bg-slate-950 border", layer.borderColor)}>
                                  <layer.icon className={cn("w-5 h-5", layer.color)} />
                               </div>
                               <div>
                                  <h3 className={cn("text-sm font-black uppercase", layer.color)}>{layer.label}</h3>
                               </div>
                            </div>

                            {/* Body */}
                            <div className="space-y-4">
                               <div className="space-y-2">
                                  {layer.desc.map((d, idx) => (
                                     <p key={idx} className="text-xs text-slate-300 leading-relaxed">{d}</p>
                                  ))}
                               </div>
                               
                               <div>
                                  <div className="text-[9px] font-mono uppercase text-slate-500 mb-2 tracking-widest">What It Changes</div>
                                  <div className="flex flex-wrap gap-2">
                                     {layer.bullets.map(b => (
                                        <span key={b} className={cn("text-[9px] font-bold px-2 py-1 rounded bg-slate-950 border text-slate-300", layer.borderColor.replace('border-', 'border-opacity-30 '))}>
                                           {b}
                                        </span>
                                     ))}
                                  </div>
                               </div>
                            </div>

                            {/* Mini Map */}
                            <div className="pt-3 border-t border-white/10">
                               <div className="text-[8px] font-mono text-slate-600 mb-1 uppercase">Flow Sequence</div>
                               <div className="flex justify-between items-center px-1">
                                  {/* Just a visual representation of flow order: Data -> Integ -> Orch -> Auto -> Intel -> Exp (Arbitrary flow for visual) */}
                                  {['data', 'integ', 'orch', 'auto', 'exp', 'intel'].map((flowId, idx) => {
                                     const isActiveFlow = flowId === layer.id;
                                     return (
                                        <React.Fragment key={flowId}>
                                           <div className={cn(
                                              "w-2 h-2 rounded-full transition-all duration-300",
                                              isActiveFlow ? cn("scale-150", LAYERS.find(l => l.id === flowId)?.color.replace('text-', 'bg-')) : "bg-slate-800"
                                           )} />
                                           {idx < 5 && <div className="h-[1px] flex-1 bg-slate-800 mx-1" />}
                                        </React.Fragment>
                                     )
                                  })}
                               </div>
                            </div>
                         </motion.div>
                      )}
                   </AnimatePresence>
                </div>
             );
          })}
          
       </div>

       {/* Legend */}
       <div className="absolute bottom-6 left-6 z-20">
          <div className="flex flex-col gap-1 text-[10px] font-mono text-slate-500">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-slate-700 animate-pulse" />
                Tap nodes to explore layers
             </div>
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500" />
                Core Engine coordinates across layers
             </div>
          </div>
       </div>
    </SceneWrapper>
  );
};
