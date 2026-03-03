import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { SceneWrapper, SectionTitle } from '../SceneWrapper';
import { 
  Map, Activity, BarChart3, TrendingUp, CheckCircle, ArrowRight, Play, Quote, Zap, Search, Lock, Scaling, Globe,
  Heart, ShoppingBag, Package, Building2, Users, Smartphone, Repeat, AlertCircle, FileStack, CreditCard,
  X, Star, MoveRight, Sparkles, Calendar, GraduationCap, BookOpen, School, Monitor, Briefcase, Check
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useAssessment } from '../Assessment/AssessmentContext';
import { useRouter } from '../Router/SimpleRouter';

// --- ARTIFACT VISUALS (Code-based SVG/DOM compositions) ---

const ArtifactCard = ({ children, title, id, isActive }: { children?: React.ReactNode, title: string, id: string, isActive: boolean }) => (
  <motion.div 
    className={cn(
      "relative w-[217px] md:w-[289px] h-[361px] rounded-3xl border backdrop-blur-md flex flex-col overflow-hidden transition-all duration-500",
      isActive 
        ? "bg-slate-900/60 border-indigo-500/50 shadow-[0_0_50px_rgba(79,70,229,0.2)] scale-100 z-10" 
        : "bg-slate-900/30 border-white/10 scale-90 opacity-40 z-0 grayscale"
    )}
  >
    {/* Glass Header */}
    <div className="h-14 border-b border-white/10 flex items-center justify-between px-5 bg-white/5">
       <span className="font-mono text-[10px] text-slate-400 uppercase tracking-widest">ART_{id}</span>
       <div className="flex gap-1.5">
         <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
         <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
       </div>
    </div>
    
    {/* Content Container */}
    <div className="flex-1 relative p-4 flex items-center justify-center">
       {children}
    </div>

    {/* Footer Label */}
    <div className="h-16 bg-gradient-to-t from-black/80 to-transparent absolute bottom-0 inset-x-0 flex items-end p-5">
       <h3 className={cn("text-xl font-black uppercase tracking-tight transition-colors", isActive ? "text-white" : "text-slate-500")}>
         {title}
       </h3>
    </div>
  </motion.div>
);

const Art_Map = () => (
  <div className="relative w-full h-full flex items-center justify-center">
     <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
        <path d="M50,150 C100,50 200,250 350,150" fill="none" stroke="rgba(99,102,241,0.5)" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="50" cy="150" r="8" fill="#6366f1" />
        <circle cx="200" cy="190" r="8" fill="#6366f1" />
        <circle cx="350" cy="150" r="8" fill="#6366f1" />
     </svg>
     <div className="absolute top-8 right-8 w-20 h-28 bg-white/5 rounded-lg border border-white/10 p-2 space-y-2 backdrop-blur-sm">
        <div className="w-full h-1.5 bg-indigo-500/50 rounded-full" />
        <div className="w-2/3 h-1.5 bg-white/20 rounded-full" />
     </div>
  </div>
);

const Art_Diagnose = () => (
  <div className="w-full max-w-[240px] space-y-2">
     {[1,2,3,4].map((i) => (
       <div key={i} className={cn("h-10 rounded-lg border flex items-center px-3 gap-3", i===2 ? "bg-rose-500/20 border-rose-500/50" : "bg-white/5 border-white/10")}>
          <div className={cn("w-1.5 h-1.5 rounded-full", i===2 ? "bg-rose-500 animate-pulse" : "bg-slate-500")} />
          <div className="h-1.5 bg-white/20 rounded-full flex-1" />
          {i===2 && <div className="text-[9px] font-mono text-rose-400">ERR</div>}
       </div>
     ))}
  </div>
);

const Art_Stabilize = () => (
  <div className="relative w-full h-full flex items-center justify-center">
     <div className="absolute inset-x-0 h-1 bg-lime-500/30" />
     <div className="flex gap-4 z-10">
        {[1,2,3].map(i => (
          <div key={i} className="w-12 h-20 bg-slate-900 border border-lime-500/50 rounded-md flex flex-col items-center justify-center gap-2 shadow-[0_0_20px_rgba(132,204,22,0.2)]">
             <div className="w-6 h-6 rounded-full border border-lime-500/50 flex items-center justify-center">
               <div className="w-1.5 h-1.5 bg-lime-400 rounded-full" />
             </div>
             <div className="w-8 h-1 bg-lime-500/30 rounded-full" />
          </div>
        ))}
     </div>
  </div>
);

const Art_Measure = () => (
  <div className="w-full px-4">
     <div className="flex items-end gap-1.5 h-32 border-b border-white/20 pb-4">
        {[30, 50, 45, 70, 60, 90, 85].map((h, i) => (
           <motion.div 
             key={i}
             className="flex-1 bg-indigo-500/50 rounded-t-sm relative group"
             style={{ height: `${h}%` }}
             initial={{ scaleY: 0 }}
             whileInView={{ scaleY: 1 }}
             viewport={{ once: false }}
             transition={{ delay: i * 0.1 }}
           >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[9px] text-white opacity-0 group-hover:opacity-100 transition-opacity font-mono">{h}%</div>
           </motion.div>
        ))}
     </div>
     <div className="mt-4 flex justify-between">
        <div className="text-2xl font-black text-white">98.5<span className="text-indigo-400 text-xs">%</span></div>
        <div className="text-[10px] font-mono text-slate-400 text-right uppercase tracking-widest">Efficiency<br/>Baseline</div>
     </div>
  </div>
);

const Art_Expand = () => (
   <div className="relative w-full h-full flex items-center justify-center">
      <div className="absolute inset-0 border border-white/5 rounded-full scale-150 opacity-20" />
      <div className="absolute inset-0 border border-white/5 rounded-full scale-125 opacity-30" />
      
      {/* Central Hub */}
      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)] z-20">
         <Globe className="text-slate-900 w-6 h-6" />
      </div>

      {/* Satellites */}
      {[0, 72, 144, 216, 288].map((deg, i) => (
         <motion.div 
           key={i}
           className="absolute w-10 h-10 bg-slate-800 border border-white/20 rounded-full flex items-center justify-center z-10"
           style={{ rotate: deg }}
           initial={{ x: 0 }}
           whileInView={{ x: 80 }} // Push out
           transition={{ duration: 1, delay: 0.5 }}
         >
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
         </motion.div>
      ))}
   </div>
);


// SCENE 8: Method
export const Method = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  // Updated range to ensure the last card (Card 5) is fully visible
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  
  // Transform scroll progress to integers for active state
  const [activeIndex, setActiveIndex] = useState(0);
  useTransform(scrollYProgress, [0, 0.25, 0.5, 0.75, 1], [0, 1, 2, 3, 4]).on("change", (latest) => setActiveIndex(Math.round(latest)));

  const steps = [
    { id: "01", title: "Map", subtitle: "Journey Architecture", Comp: Art_Map },
    { id: "02", title: "Diagnose", subtitle: "Friction Hunter", Comp: Art_Diagnose },
    { id: "03", title: "Stabilize", subtitle: "Bridge Construction", Comp: Art_Stabilize },
    { id: "04", title: "Measure", subtitle: "Impact Baseline", Comp: Art_Measure },
    { id: "05", title: "Expand", subtitle: "Scale Engines", Comp: Art_Expand },
  ];

  return (
    <div ref={targetRef} className="h-[300vh] bg-[#020617] relative">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        
        <div className="absolute top-12 left-0 right-0 z-20 flex justify-center">
           <SectionTitle>
             <span className="text-white drop-shadow-md">Clarity First.<br/>Then Momentum.</span>
           </SectionTitle>
        </div>

        {/* Cinematic Timeline Background */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-800 z-0" />
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent z-0 opacity-50" />
        
        {/* Playhead Indicator */}
        <div className="absolute top-[10%] bottom-[10%] left-1/2 w-[1px] bg-indigo-500/50 z-0 border-l border-dashed border-indigo-400/30" />

        {/* Cards Container */}
        <div className="w-full overflow-visible">
           <motion.div style={{ x }} className="flex gap-[58px] md:gap-[116px] px-[50vw] items-center">
              {steps.map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-8 relative group">
                   
                   {/* Connection Node on Timeline */}
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-black border-2 border-indigo-500 rounded-full z-10 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
                   
                   {/* Card */}
                   <ArtifactCard 
                     title={step.title} 
                     id={step.id} 
                     isActive={activeIndex === i}
                   >
                     <step.Comp />
                   </ArtifactCard>

                   {/* Subtitle (Below) */}
                   <div className={cn(
                     "absolute -bottom-20 text-center transition-opacity duration-300 w-64",
                     activeIndex === i ? "opacity-100" : "opacity-0"
                   )}>
                      <p className="text-indigo-400 font-mono text-xs uppercase tracking-widest mb-1">{step.id} // PHASE</p>
                      <p className="text-slate-400 text-sm">{step.subtitle}</p>
                   </div>
                </div>
              ))}
           </motion.div>
        </div>

        {/* Timeline Scrubber UI (Bottom) */}
        <div className="absolute bottom-10 left-10 right-10 h-16 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-slate-500 uppercase tracking-widest">
           <div>SEQ: METHOD_PROTOCOL_v4</div>
           
           {/* Progress Bar */}
           <div className="flex-1 mx-8 h-1 bg-slate-800 rounded-full overflow-hidden relative group cursor-wait">
              <motion.div 
                className="h-full bg-indigo-500 relative"
                style={{ width: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
              >
                 <div className="absolute right-0 top-1/2 -translate-x-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
              </motion.div>
           </div>

           <div>TC: {activeIndex + 1}/05</div>
        </div>

      </div>
    </div>
  );
};

// SCENE 9: Industry Portals

const IndustryVisualizer = ({ industry, isActive }: { industry: any, isActive: boolean }) => {
  // Loop State: 0 = Chaos, 1 = Stabilizing, 2 = Flow
  const [state, setState] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
       setState(s => (s + 1) % 3);
    }, 2500); // 2.5s per phase
    return () => clearInterval(interval);
  }, [isActive]);

  const isChaos = state === 0;
  const isStabilizing = state === 1;
  const isFlow = state === 2;

  // Icons based on phase
  const icons = [industry.icons[0], industry.icons[1], industry.icons[2], industry.icons[0]];
  // Use specific labels or fallbacks
  const labels = industry.iconLabels || ["Input", "Process", "Output", "Scale"];

  return (
    <div className="absolute inset-0 overflow-hidden flex items-center justify-center">
       {/* Background Grid */}
       <div className={cn("absolute inset-0 opacity-20 transition-colors duration-1000", 
          isChaos ? "bg-[radial-gradient(circle,rgba(244,63,94,0.1)_0%,transparent_70%)]" : 
          industry.bg
       )} />

       {/* Connection Path */}
       <div className="relative w-full max-w-lg h-32 flex items-center justify-between px-10">
          <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
             {/* Chaos Lines */}
             {isChaos && (
               <motion.path 
                 d="M50,64 L150,30 L250,90 L350,50"
                 fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5 5"
                 initial={{ pathLength: 0, opacity: 0 }}
                 animate={{ pathLength: 1, opacity: 1, d: ["M50,64 L150,30 L250,90 L350,50", "M50,64 L150,80 L250,40 L350,50"] }}
                 transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
               />
             )}
             
             {/* Flow Lines */}
             {!isChaos && (
               <motion.path 
                 d="M50,64 L350,64"
                 fill="none" 
                 stroke={isStabilizing ? "#ffffff" : industry.hex} 
                 strokeWidth={isFlow ? 4 : 2}
                 initial={{ pathLength: 0 }}
                 animate={{ pathLength: 1 }}
                 transition={{ duration: 1 }}
               />
             )}
          </svg>

          {/* Icons */}
          {icons.map((Icon, i) => (
             <motion.div 
               key={i}
               className={cn(
                 "relative z-10 w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-all duration-500 bg-slate-900 group/icon cursor-help",
                 isChaos ? "border-rose-500 text-rose-500" : 
                 isStabilizing ? "border-white text-white" : 
                 cn("border-current text-white", industry.border, industry.text)
               )}
               animate={{ 
                  y: isChaos ? (i % 2 === 0 ? -20 : 20) : 0,
                  rotate: isChaos ? (Math.random() - 0.5) * 20 : 0,
                  scale: isFlow ? 1.1 : 1
               }}
             >
                <Icon className="w-6 h-6" />
                
                {/* Error Pulse (Chaos) */}
                {isChaos && (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="absolute -top-2 -right-2 text-rose-500 bg-slate-900 rounded-full"
                  >
                     <AlertCircle size={16} />
                  </motion.div>
                )}

                {/* Hover Details */}
                <div className={cn(
                    "absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover/icon:opacity-100 transition-all duration-300 pointer-events-none z-30 flex flex-col items-center",
                    isChaos ? "invisible" : "visible"
                )}>
                    <div className={cn("px-2 py-1 bg-slate-950/90 backdrop-blur border text-[9px] font-bold uppercase tracking-widest rounded shadow-xl whitespace-nowrap mb-1", industry.border, industry.text)}>
                       {labels[i]}
                    </div>
                    <div className={cn("w-px h-2 opacity-50", industry.bg.replace('/20', ''))} style={{ backgroundColor: 'currentColor' }} />
                </div>

             </motion.div>
          ))}
       </div>

       {/* Scanner Effect (Stabilizing) */}
       {isStabilizing && (
         <motion.div 
            className="absolute top-0 bottom-0 w-2 bg-white/50 blur-md z-20"
            initial={{ left: "0%" }}
            animate={{ left: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
         />
       )}

       {/* Flow Particles (Flow) */}
       {isFlow && (
          <motion.div 
             className={cn("absolute w-20 h-32 rounded-full blur-xl opacity-20 pointer-events-none", industry.bg)}
             animate={{ x: [-200, 200], opacity: [0, 0.5, 0] }}
             transition={{ duration: 2, repeat: Infinity }}
          />
       )}
    </div>
  );
};

export const Industries = () => {
  const [active, setActive] = useState(0);
  const { navigate } = useRouter();

  const handleKnowMore = (e: React.MouseEvent, ind: any) => {
    e.stopPropagation();
    e.preventDefault();
    if (ind.id === 'healthcare') {
      navigate('/industries/healthcare');
    } else if (ind.id === 'd2c') {
      navigate('/industries/d2c');
    } else if (ind.id === 'b2b') {
      navigate('/industries/b2b');
    } else if (ind.id === 'omni') {
      navigate('/industries/omnichannel');
    } else if (ind.id === 'edu') {
      navigate('/industries/education');
    } else {
      // Placeholder for other industries
      console.log('Navigate to:', ind.link);
    }
  };
  
  const industries = [
    { 
      id: "healthcare", 
      label: "Healthcare", 
      tagline: "Unify The Patient Journey",
      desc: "Connect clinical data with patient experience. Eliminate silos between scheduling, care, and follow-up.",
      stat: "30% Faster Intake",
      link: "/industries/healthcare",
      bg: "bg-cyan-500/20", 
      border: "border-cyan-400", 
      text: "text-cyan-400", 
      hex: "#22d3ee",
      icons: [Activity, Heart, FileStack],
      iconLabels: ["Patient Signal", "Care Context", "Records Sync", "Recovery Track"]
    },
    { 
      id: "d2c", 
      label: "D2C", 
      tagline: "Hyper-Personal Scale",
      desc: "Turn anonymous traffic into loyal customers. Automate behavior-based triggers that drive repeat purchases.",
      stat: "2x Retention Rate",
      link: "/industries/d2c",
      bg: "bg-pink-500/20", 
      border: "border-pink-400", 
      text: "text-pink-400", 
      hex: "#f472b6",
      icons: [ShoppingBag, Package, CreditCard],
      iconLabels: ["Browse Intent", "Checkout Flow", "Payment Gate", "Loyalty Loop"]
    },
    { 
      id: "b2b", 
      label: "B2B", 
      tagline: "Stop Pipeline Leakage",
      desc: "Align marketing signals with sales action. Ensure no high-value lead is left behind in the handoff.",
      stat: "Zero Lead Drift",
      link: "/industries/b2b",
      bg: "bg-indigo-500/20", 
      border: "border-indigo-400", 
      text: "text-indigo-400", 
      hex: "#818cf8",
      icons: [Building2, Users, Briefcase],
      iconLabels: ["Lead Capture", "Sales Nurture", "Deal Closing", "Expansion"]
    },
    { 
      id: "omni", 
      label: "Omnichannel", 
      tagline: "One Consistent Voice",
      desc: "Synchronize messaging across web, app, and store. Deliver a seamless context to users everywhere.",
      stat: "Zero Context Loss",
      link: "/industries/omnichannel",
      bg: "bg-amber-500/20", 
      border: "border-amber-400", 
      text: "text-amber-400", 
      hex: "#fbbf24",
      icons: [Globe, Smartphone, Repeat],
      iconLabels: ["Web Entry", "Mobile Handoff", "Physical Store", "Unified View"]
    },
    { 
      id: "edu", 
      label: "Education", 
      tagline: "Student Success Cycle",
      desc: "Guide students from inquiry to enrollment. Use intelligent nudges to boost application completion.",
      stat: "+24% Enrollment",
      link: "/industries/education",
      bg: "bg-orange-500/20", 
      border: "border-orange-400", 
      text: "text-orange-400", 
      hex: "#fb923c",
      icons: [GraduationCap, BookOpen, School],
      iconLabels: ["Inquiry", "Application", "Admission", "Success"]
    },
  ];

  return (
    <SceneWrapper className="bg-[#0B1120] text-white transition-colors duration-500 min-h-[120vh]">
       <SectionTitle>
         <span className="text-white drop-shadow-md">Choose Your World</span>
       </SectionTitle>

       <div className="w-full max-w-7xl px-4 h-[600px] flex gap-2 md:gap-4 items-stretch justify-center relative z-10">
          {industries.map((ind, i) => {
            const isActive = active === i;
            const MainIcon = ind.icons[0];
            return (
              <motion.div
                key={i}
                onClick={() => setActive(i)}
                className={cn(
                  "relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] border border-white/10 group",
                  isActive ? "flex-[5]" : "flex-[1] hover:flex-[1.5] hover:border-white/30"
                )}
              >
                 {/* Inactive Overlay Label */}
                 {!isActive && (
                    <div className="absolute inset-0 bg-slate-900/95 flex flex-col items-center justify-center gap-8 z-10">
                       <div className={cn("relative p-3 rounded-2xl border border-white/10 text-slate-500 group-hover:text-white transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]", ind.border)}>
                          <MainIcon className="w-6 h-6" />
                          
                          {/* Hover Tooltip */}
                          <div className={cn(
                             "absolute left-1/2 -translate-x-1/2 -top-16 opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out pointer-events-none flex flex-col items-center"
                          )}>
                             <div className={cn(
                               "px-3 py-2 bg-slate-900/90 backdrop-blur-md border text-white text-[8px] font-bold uppercase tracking-widest rounded shadow-2xl whitespace-nowrap flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500",
                               ind.border
                             )}>
                                <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", ind.text.replace('text-', 'bg-'))} />
                                Explore
                             </div>
                             <div className={cn("w-px h-4 bg-gradient-to-b from-white/20 to-transparent")} />
                          </div>

                       </div>
                       <div className="[writing-mode:vertical-rl] rotate-180 whitespace-nowrap text-xl font-black text-slate-600 uppercase tracking-[0.2em] group-hover:text-white transition-colors duration-500">
                          {ind.label}
                       </div>
                    </div>
                 )}

                 {/* Active Content */}
                 <div className={cn("absolute inset-0 flex flex-col", isActive ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")}>
                    {/* Header */}
                    <div className="p-6 md:p-8 z-20 flex flex-col items-start bg-gradient-to-b from-black/90 via-black/50 to-transparent">
                       <div className="flex items-center gap-3 mb-2">
                          <div className={cn("px-3 py-1 rounded-full border bg-slate-900/80 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest shadow-lg", ind.border, ind.text)}>
                             {ind.tagline}
                          </div>
                       </div>
                       <h3 className="text-4xl md:text-6xl font-black uppercase text-white leading-none drop-shadow-xl">{ind.label}</h3>
                    </div>

                    {/* Visualization Stage */}
                    <div className="flex-1 relative overflow-hidden">
                       <IndustryVisualizer industry={ind} isActive={isActive} />
                    </div>
                    
                    {/* Footer / Details Panel */}
                    <div className="bg-slate-950/90 backdrop-blur-xl border-t border-white/10 p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between z-20">
                       <div className="flex-1">
                          <p className="text-slate-300 text-sm md:text-base font-medium leading-relaxed mb-2 max-w-xl">
                            {ind.desc}
                          </p>
                          <div className="flex items-center gap-2">
                             <div className={cn("w-2 h-2 rounded-full animate-pulse", ind.bg.replace('/20', ''))} />
                             <span className={cn("text-xs font-bold uppercase tracking-widest", ind.text)}>Impact: {ind.stat}</span>
                          </div>
                       </div>

                       {/* Know More CTA */}
                       <a
                          href={ind.link}
                          onClick={(e) => handleKnowMore(e, ind)}
                          className={cn(
                            "shrink-0 px-6 py-3 rounded-full border bg-white text-slate-900 text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all duration-300 hover:gap-4 hover:scale-105 shadow-lg",
                            ind.border
                          )}
                       >
                          Know More <ArrowRight className="w-4 h-4" />
                       </a>
                    </div>
                 </div>
              </motion.div>
            );
          })}
       </div>
    </SceneWrapper>
  );
};

// --- SCENE 10: PROOF TUNNEL ---

type ProofItem = {
  id: number;
  type: 'kpi' | 'quote' | 'logo' | 'video';
  content: string;
  sub?: string;
  accent?: string;
};

const proofData: ProofItem[] = [
  { id: 1, type: 'kpi', content: '7X', sub: 'Engagement', accent: 'text-pink-600' },
  { id: 2, type: 'quote', content: "We didn't just fix the process, we reinvented it.", sub: 'CTO, Logistics Giant' },
  { id: 3, type: 'logo', content: 'Women & Child-Care Network', sub: '5X Acquisition' },
  { id: 4, type: 'video', content: 'Case Study: Omni-Channel', sub: '0:20' },
  { id: 5, type: 'kpi', content: '3x', sub: 'Revenue Velocity', accent: 'text-emerald-500' },
  { id: 6, type: 'logo', content: 'Multispecialty Hospital', sub: 'Healthcare' },
  { id: 7, type: 'quote', content: "Finally, a system that actually talks to itself.", sub: 'VP Product' },
  { id: 8, type: 'video', content: 'Transformation Reel', sub: '0:45' },
  { id: 9, type: 'kpi', content: '-60%', sub: 'Admin Overhead', accent: 'text-rose-500' },
  { id: 10, type: 'quote', content: "The ROI was visible in the first 30 days.", sub: 'CFO, Retail Chain' },
  { id: 11, type: 'logo', content: 'ShopFlow', sub: 'D2C' },
  { id: 12, type: 'kpi', content: '4X', sub: 'Growth', accent: 'text-indigo-500' },
];

const ProofTile: React.FC<{ item: ProofItem, onClick: () => void }> = ({ item, onClick }) => {
  const baseClasses = "w-[280px] h-[320px] rounded-2xl flex flex-col justify-between p-6 cursor-pointer hover:scale-105 transition-transform duration-300 shadow-lg border relative overflow-hidden group";
  
  if (item.type === 'kpi') {
    return (
      <div onClick={onClick} className={cn(baseClasses, "bg-white border-slate-200")}>
        <div className="flex justify-between items-start">
           <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
             <TrendingUp className={cn("w-4 h-4", item.accent)} />
           </div>
           <Star className="w-4 h-4 text-slate-300" />
        </div>
        <div>
           <div className={cn("text-6xl font-black tracking-tighter mb-2", item.accent)}>{item.content}</div>
           <div className="text-slate-500 font-bold uppercase text-xs tracking-wider">{item.sub}</div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-100">
           <div className={cn("h-full w-2/3", item.accent?.replace('text-', 'bg-'))} />
        </div>
      </div>
    );
  }

  if (item.type === 'quote') {
    return (
      <div onClick={onClick} className={cn(baseClasses, "bg-slate-900 border-slate-700 text-white")}>
         <Quote className="w-8 h-8 text-indigo-500 opacity-50 mb-4" />
         <p className="text-xl font-medium leading-tight mb-4">"{item.content}"</p>
         <div className="mt-auto flex items-center gap-3 border-t border-slate-700 pt-4">
            <div className="w-8 h-8 rounded-full bg-slate-700" />
            <div className="text-xs font-mono text-slate-400">{item.sub}</div>
         </div>
      </div>
    );
  }

  if (item.type === 'logo') {
    return (
      <div onClick={onClick} className={cn(baseClasses, "bg-slate-50 border-slate-200 flex items-center justify-center")}>
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,white_0%,transparent_70%)]" />
         <div className="relative z-10 text-center">
            <div className="w-16 h-16 rounded-xl bg-indigo-600 text-white flex items-center justify-center mx-auto mb-4 shadow-xl transform group-hover:rotate-12 transition-transform">
               <Building2 className="w-8 h-8" />
            </div>
            <div className="text-xl font-bold text-slate-900 line-clamp-2">{item.content}</div>
            <div className="text-xs text-slate-500 uppercase tracking-widest mt-1">{item.sub}</div>
         </div>
      </div>
    );
  }

  // Video
  return (
    <div onClick={onClick} className={cn(baseClasses, "bg-slate-900 border-slate-800 relative group")}>
       <div className="absolute inset-0 bg-indigo-900/40 mix-blend-overlay" />
       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale group-hover:grayscale-0 transition-all duration-500" />
       <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/50 flex items-center justify-center group-hover:scale-110 transition-transform">
             <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
          </div>
       </div>
       <div className="relative z-10 mt-auto">
          <div className="text-xs font-bold text-indigo-300 uppercase tracking-wider mb-1">Watch Reel</div>
          <div className="text-lg font-bold text-white leading-none">{item.content}</div>
          <div className="text-xs text-slate-400 font-mono mt-2">{item.sub}</div>
       </div>
    </div>
  );
};

const CaseReelModal = ({ item, onClose }: { item: ProofItem, onClose: () => void }) => {
  const { navigate } = useRouter();

  const handleCta = () => {
    if (item.id === 3) {
      navigate('/case-studies/women-child-care-5x-acquisition');
      onClose();
    } else if (item.id === 1) {
      navigate('/case-studies/beauty-brand-cx-7x-engagement');
      onClose();
    } else if (item.id === 12) {
      navigate('/case-studies/multi-city-oncology-4x-growth');
      onClose();
    } else if (item.id === 6) {
      navigate('/case-studies/5-hospital-booking-journey-5x-growth');
      onClose();
    } else {
      console.log('Navigate to default case study or close');
      // onClose(); // Optional: close if no specific route
    }
  };

  let title = item.content;
  if (item.id === 3) {
    title = "Women & Child-Care Network: 5X Patient Acquisition — Proof Under Real Load";
  } else if (item.id === 1) {
    title = "7X Engagement: Visual evidence of CX transformation";
  } else if (item.id === 12) {
    title = "4X Growth: Visual evidence of oncology acquisition efficiency";
  } else if (item.id === 6) {
    title = "5X Growth Enabled: Booking Continuity Across 5 Hospitals";
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 backdrop-blur-xl p-4 md:p-10"
    >
       <div className="absolute top-4 right-4 md:top-10 md:right-10 cursor-pointer" onClick={onClose}>
          <div className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
            <X className="w-6 h-6 text-white" />
          </div>
       </div>
       
       <motion.div 
         initial={{ scale: 0.9, y: 20 }}
         animate={{ scale: 1, y: 0 }}
         className="w-full max-w-5xl bg-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl flex flex-col"
       >
          {/* Fake Video Player */}
          <div className="aspect-video bg-black relative flex items-center justify-center group">
             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-50" />
             <div className="w-24 h-24 rounded-full bg-indigo-600 flex items-center justify-center text-white cursor-pointer hover:scale-110 transition-transform shadow-[0_0_50px_rgba(79,70,229,0.5)] z-10">
                <Play className="w-10 h-10 ml-2" fill="currentColor" />
             </div>
             
             {/* Player UI */}
             <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/80 to-transparent flex items-end px-8 pb-6">
                <div className="w-full space-y-2">
                   <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                      <div className="w-1/3 h-full bg-indigo-500" />
                   </div>
                   <div className="flex justify-between text-xs font-mono text-slate-400">
                      <span>00:14 / {item.type === 'video' ? item.sub : '00:30'}</span>
                      <span>HD</span>
                   </div>
                </div>
             </div>
          </div>

          {/* Footer Info */}
          <div className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900">
             <div>
                <h3 className="text-2xl font-bold text-white mb-1 leading-tight">{title}</h3>
                <p className="text-slate-400">Visual evidence of transformation.</p>
             </div>
             <button 
               onClick={handleCta}
               className="px-6 py-3 bg-white text-slate-900 font-bold uppercase text-xs tracking-wide rounded hover:bg-indigo-50 transition-colors flex items-center gap-2"
             >
                Full Case Study <ArrowRight className="w-4 h-4" />
             </button>
          </div>
       </motion.div>
    </motion.div>
  );
};

export const Proof = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"]);
  const [selectedItem, setSelectedItem] = useState<ProofItem | null>(null);

  // Split data into two rows
  const row1 = proofData.slice(0, 6);
  const row2 = proofData.slice(6, 12);

  return (
    <div ref={containerRef} className="bg-[#F0F5FA] relative min-h-[150vh] flex flex-col justify-center overflow-hidden py-20">
       <div className="absolute top-20 w-full z-20">
          <SectionTitle>Receipts, Not Rhetoric</SectionTitle>
       </div>

       {/* Vignette Overlay */}
       <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#F0F5FA_90%)] z-10 pointer-events-none" />

       {/* Row 1 - Moving Left */}
       <div className="relative z-0 mb-8 -rotate-1 origin-center">
         <motion.div style={{ x: x1 }} className="flex gap-6 w-max px-20">
            {[...row1, ...row1, ...row1].map((item, i) => (
               <ProofTile key={`r1-${i}`} item={item} onClick={() => setSelectedItem(item)} />
            ))}
         </motion.div>
       </div>

       {/* Row 2 - Moving Right */}
       <div className="relative z-0 rotate-1 origin-center">
         <motion.div style={{ x: x2 }} className="flex gap-6 w-max px-20">
            {[...row2, ...row2, ...row2].map((item, i) => (
               <ProofTile key={`r2-${i}`} item={item} onClick={() => setSelectedItem(item)} />
            ))}
         </motion.div>
       </div>
       
       {/* Microcopy */}
       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 text-slate-400 font-mono text-xs uppercase tracking-widest z-20">
          <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
          Verified Results • 2024 Audit
       </div>

       {/* Modal Overlay */}
       <AnimatePresence>
          {selectedItem && (
             <CaseReelModal item={selectedItem} onClose={() => setSelectedItem(null)} />
          )}
       </AnimatePresence>
    </div>
  );
};

// SCENE 11: Recap Montage (One Breath)
export const RecapMontage = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0); // 0:Idle, 1:Storm, 2:Break, 3:Bridge, 4:Flow, 5:Calm
  const { scrollYProgress } = useScroll({ 
     target: containerRef,
     offset: ["center center", "end end"] 
  });
  
  // Trigger montage when centered
  useTransform(scrollYProgress, [0, 1], [0, 1]).on("change", (v) => {
    if (v > 0.2 && step === 0) {
      triggerMontage();
    }
  });

  const triggerMontage = async () => {
     const delay = (ms: number) => new Promise(res => setTimeout(res, ms));
     setStep(1); await delay(600); // Storm
     setStep(2); await delay(600); // Break
     setStep(3); await delay(600); // Bridge
     setStep(4); await delay(600); // Flow
     setStep(5); // Calm (Final)
  };

  return (
    <div ref={containerRef} className="h-screen bg-black relative flex items-center justify-center overflow-hidden">
       {/* Background Flash */}
       <div className={cn("absolute inset-0 transition-colors duration-300", 
         step === 1 ? "bg-slate-900" :
         step === 2 ? "bg-rose-950" :
         step === 3 ? "bg-indigo-950" :
         step === 4 ? "bg-emerald-950" : "bg-black"
       )} />

       <div className="relative z-10 text-center">
          <AnimatePresence mode="wait">
             {step === 1 && (
               <motion.div key="storm" initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="text-slate-500">
                  <Activity className="w-32 h-32 mx-auto mb-4 animate-pulse" />
                  <h2 className="text-4xl font-black uppercase">Chaos</h2>
               </motion.div>
             )}
             {step === 2 && (
               <motion.div key="break" initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }} className="text-rose-500">
                  <AlertCircle className="w-32 h-32 mx-auto mb-4" />
                  <h2 className="text-4xl font-black uppercase">Fracture</h2>
               </motion.div>
             )}
             {step === 3 && (
               <motion.div key="bridge" initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -100, opacity: 0 }} className="text-indigo-500">
                  <Zap className="w-32 h-32 mx-auto mb-4" />
                  <h2 className="text-4xl font-black uppercase">Connect</h2>
               </motion.div>
             )}
             {step === 4 && (
               <motion.div key="flow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-emerald-500">
                  <MoveRight className="w-32 h-32 mx-auto mb-4" />
                  <h2 className="text-4xl font-black uppercase">Flow</h2>
               </motion.div>
             )}
             {step === 5 && (
               <motion.div key="calm" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-white">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full border-2 border-white/20 flex items-center justify-center">
                     <div className="w-20 h-20 bg-white rounded-full shadow-[0_0_50px_white]" />
                  </div>
                  <h2 className="text-5xl font-black uppercase mb-2">Calm Execution</h2>
                  <p className="font-mono text-sm uppercase tracking-widest text-slate-500">This is what it looks like.</p>
               </motion.div>
             )}
          </AnimatePresence>
       </div>
    </div>
  );
};

// SCENE 12: Finale (Choice)
const BridgeMakerInvite = () => {
   return (
      <motion.div 
         initial={{ opacity: 0 }}
         whileInView={{ opacity: 1 }}
         transition={{ duration: 1.5 }}
         className="absolute bottom-0 left-[10%] w-[400px] h-[600px] pointer-events-none z-0 hidden lg:block"
      >
         <div className="absolute bottom-0 left-20 w-32 h-64 bg-slate-200 blur-sm rounded-t-[40px]" />
         <div className="absolute bottom-60 left-28 w-16 h-20 bg-slate-200 blur-sm rounded-2xl" />
         
         {/* Guiding Arm */}
         <motion.div 
            className="absolute bottom-32 left-40 w-48 h-8 bg-slate-300 rounded-full blur-[2px] origin-left"
            initial={{ rotate: 10 }}
            whileInView={{ rotate: -10 }}
            transition={{ duration: 2, ease: "easeOut" }}
         />
      </motion.div>
   );
};

export const Finale = () => {
  const { openAssessment } = useAssessment();

  return (
    <SceneWrapper className="bg-[#F8FAFC] border-t border-slate-200 relative overflow-hidden">
      <SectionTitle>Choose Your Next Step</SectionTitle>
      
      <BridgeMakerInvite />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-6 h-auto md:h-[60vh] items-stretch relative z-10">
         
         {/* Door 1: Primary (Assessment) */}
         <motion.div 
            whileHover={{ scale: 1.02, y: -10 }}
            onClick={openAssessment}
            className="group relative bg-[#0B1120] text-white p-10 flex flex-col justify-end overflow-hidden cursor-pointer shadow-2xl rounded-3xl"
         >
            {/* Sunrise Gold Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-amber-500/20 via-transparent to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 border-2 border-amber-500/0 group-hover:border-amber-500/50 rounded-3xl transition-colors duration-500" />
            
            <div className="relative z-10">
               <div className="w-16 h-16 rounded-2xl bg-amber-500 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(245,158,11,0.4)] group-hover:scale-110 transition-transform">
                  <Sparkles className="w-8 h-8 text-white" />
               </div>
               <h3 className="text-4xl font-black uppercase mb-4 leading-none group-hover:text-amber-400 transition-colors">Take The<br/>Assessment</h3>
               <p className="text-slate-400 mb-8 font-medium">Get a custom roadmap in 3 minutes.</p>
               <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-amber-500">
                  Start Now <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
               </div>
            </div>
         </motion.div>

         {/* Door 2: Secondary (Meeting) */}
         <motion.a 
            href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, y: -10 }}
            className="group relative bg-white border border-indigo-100 text-indigo-950 p-10 flex flex-col justify-end cursor-pointer shadow-xl rounded-3xl overflow-hidden block"
         >
            <div className="absolute inset-0 bg-indigo-50/0 group-hover:bg-indigo-50/50 transition-colors duration-300" />
            <div className="relative z-10">
               <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center mb-8 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                  <Calendar className="w-8 h-8" />
               </div>
               <h3 className="text-4xl font-black uppercase mb-4 leading-none text-indigo-900">Schedule<br/>Meeting</h3>
               <p className="text-slate-500 mb-8 font-medium">Talk to an execution expert.</p>
               <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-indigo-600">
                  Book Time <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
               </div>
            </div>
         </motion.a>

         {/* Door 3: Tertiary (Reel) */}
         <motion.a 
            href="https://youtu.be/FU-1z_vmraA?si=i8RkRyT89reDTJ9n"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, y: -10 }}
            className="group relative bg-slate-100 p-10 flex flex-col justify-end cursor-pointer rounded-3xl overflow-hidden block"
         >
            <div className="absolute inset-0 bg-slate-200/0 group-hover:bg-slate-200/50 transition-colors duration-300" />
            <div className="relative z-10">
               <div className="w-16 h-16 rounded-2xl bg-slate-300 flex items-center justify-center mb-8 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                  <Play className="w-8 h-8 ml-1" />
               </div>
               <h3 className="text-4xl font-black uppercase mb-4 leading-none text-slate-800">Watch<br/>The Reel</h3>
               <p className="text-slate-500 mb-8 font-medium">See the full 90-second story.</p>
               <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-slate-900">
                  Play Video <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
               </div>
            </div>
         </motion.a>
      </div>
    </SceneWrapper>
  );
};