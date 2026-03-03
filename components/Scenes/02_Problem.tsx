import React, { useMemo, useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useTime, AnimatePresence, MotionValue, useSpring, useMotionValue } from 'framer-motion';
import { SceneWrapper, SectionTitle } from '../SceneWrapper';
import { BarChart2, Calendar, MessageCircle, FileText, ArrowRight, AlertCircle, XCircle, Zap, Activity, CheckCircle2, Hourglass, RefreshCw, Droplets, Lock, ChevronRight, Minimize2, Maximize2, MousePointer2, AlertTriangle, Layers, Link2Off, Database, Copy, AlertOctagon } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useAssessment } from '../Assessment/AssessmentContext';

// --- FRAGMENT COMPONENTS (Scene 1) ---

const GlassCard = ({ children, className, isWarm = false }: { children?: React.ReactNode, className?: string, isWarm?: boolean }) => (
  <div className={cn(
    "backdrop-blur-md shadow-lg transition-all duration-500",
    isWarm 
      ? "bg-amber-500/10 border border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.3)]"
      : "bg-indigo-50/80 border border-indigo-200/50 shadow-[0_8px_32px_rgba(30,27,75,0.05)]",
    "relative overflow-hidden group",
    className
  )}>
    {/* Specular highlight */}
    <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
    {children}
  </div>
);

const DashboardTile = ({ isWarm }: { isWarm?: boolean }) => (
  <GlassCard isWarm={isWarm} className="w-32 h-32 rounded-lg p-3 flex flex-col justify-between">
    <div className="flex justify-between items-start">
      <div className={cn("w-6 h-6 rounded flex items-center justify-center", isWarm ? "bg-amber-100 text-amber-600" : "bg-indigo-100 text-indigo-600")}>
        <BarChart2 className="w-3 h-3" />
      </div>
      <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", isWarm ? "bg-amber-500" : "bg-indigo-500")} />
    </div>
    <div className="space-y-1.5">
      <div className="w-8 h-2 bg-slate-900/10 rounded-sm" />
      <div className="flex items-end gap-1 h-10 w-full pb-1 border-b border-black/5">
         <div className="w-1/4 h-3/4 bg-slate-400/30 rounded-t-sm" />
         <div className={cn("w-1/4 h-full rounded-t-sm", isWarm ? "bg-amber-500" : "bg-indigo-500")} />
         <div className="w-1/4 h-1/2 bg-slate-400/30 rounded-t-sm" />
         <div className="w-1/4 h-2/3 bg-slate-400/50 rounded-t-sm" />
      </div>
    </div>
  </GlassCard>
);

const CalendarBlock = ({ isWarm }: { isWarm?: boolean }) => (
  <GlassCard isWarm={isWarm} className="w-24 h-24 rounded-lg p-2 flex flex-col items-center gap-1.5">
    <div className={cn("w-full h-1 rounded-sm", isWarm ? "bg-amber-400" : "bg-rose-400/80")} />
    <div className="flex-1 flex items-center justify-center">
       <span className="text-2xl font-black text-slate-900/20 font-mono tracking-tighter">18</span>
    </div>
    <div className="w-full flex gap-0.5">
      <div className={cn("w-1 h-1 rounded-full", isWarm ? "bg-amber-500" : "bg-indigo-500")} />
      <div className="w-full h-1 bg-slate-200 rounded-full" />
    </div>
  </GlassCard>
);

const ChatBubble = ({ flip = false, isWarm }: { flip?: boolean, isWarm?: boolean }) => (
  <GlassCard isWarm={isWarm} className={cn("w-36 p-2.5 rounded-xl flex flex-col gap-2", flip ? 'rounded-br-sm' : 'rounded-tl-sm')}>
    <div className="flex items-center gap-2">
      <div className={cn("w-5 h-5 rounded-full", isWarm ? "bg-amber-200" : "bg-indigo-200")} />
      <div className="w-10 h-1.5 bg-slate-900/10 rounded-full" />
    </div>
    <div className="space-y-1">
       <div className="w-full h-1 bg-slate-900/5 rounded-full" />
       <div className="w-4/5 h-1 bg-slate-900/5 rounded-full" />
    </div>
  </GlassCard>
);

const SpreadsheetCard = ({ isWarm }: { isWarm?: boolean }) => (
  <GlassCard isWarm={isWarm} className="w-40 rounded-md flex flex-col border-opacity-50">
    <div className="h-5 border-b border-black/5 flex items-center px-2 gap-1.5 bg-black/5">
       <div className="w-2 h-2 rounded-full border border-black/20" />
       <div className="w-12 h-1 bg-black/10 rounded-full" />
    </div>
    {[...Array(3)].map((_,i) => (
      <div key={i} className="h-6 border-b border-black/5 flex items-center px-2 gap-2 last:border-0">
          <div className="w-full h-1 bg-slate-400/20 rounded-full" />
          <div className={cn("w-4 h-1 rounded-full ml-auto shrink-0", isWarm ? "bg-amber-200" : "bg-indigo-200")} />
      </div>
    ))}
  </GlassCard>
);

const CollisionSpark = () => (
  <motion.div 
    initial={{ scale: 0, opacity: 1 }}
    animate={{ scale: 2, opacity: 0 }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className="absolute w-20 h-20 bg-amber-500/20 rounded-full border border-amber-400 z-50 pointer-events-none"
  />
);

const MicroChip = ({ text, x, y, trigger, color }: { text: string, x: number, y: number, trigger: MotionValue<number>, color: string }) => (
  <motion.div 
    style={{ 
        x, 
        y, 
        opacity: trigger, 
        scale: trigger,
        display: useTransform(trigger, (v) => v > 0.01 ? "block" : "none") 
    }}
    className={cn("absolute px-3 py-1 rounded-full text-xs font-bold border shadow-sm backdrop-blur-md whitespace-nowrap z-40 flex items-center gap-2", color)}
  >
     <AlertTriangle className="w-3 h-3" /> {text}
  </motion.div>
);

// --- SCENE 1: Chaos (The Tool Storm) ---

export const Chaos = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  // SEQUENCE MAPPING
  // 0.0 - 0.4: Vortex Swirl & Dolly In
  // 0.4 - 0.6: Cursor Struggle
  // 0.6 - 0.7: Collision & Freeze
  // 0.7 - 0.9: Highlight Break
  // 0.9 - 1.0: Transition Out

  // Camera Movements
  const perspective = useTransform(scrollYProgress, [0, 0.6], ["1000px", "500px"]);
  const zMove = useTransform(scrollYProgress, [0, 0.6], [0, 300]); // Dolly in
  
  // Vortex Physics
  const vortexRotate = useTransform(scrollYProgress, [0, 0.8], [0, 180]);
  const vortexTightness = useTransform(scrollYProgress, [0, 0.6], [1, 0.4]); // Items pull closer

  // Collision Logic
  const collisionProgress = useTransform(scrollYProgress, [0.55, 0.65], [0, 1]); // 0 to 1 during impact
  const timeFreeze = useTransform(scrollYProgress, [0.65, 0.7], [1, 0]); // 1 (moving) -> 0 (frozen)
  
  // Cursor Logic
  const cursorX = useTransform(scrollYProgress, [0.3, 0.5, 0.6], ["100%", "50%", "30%"]);
  const cursorY = useTransform(scrollYProgress, [0.3, 0.5, 0.6], ["100%", "50%", "40%"]);
  const cursorShake = useTransform(scrollYProgress, [0.5, 0.6], [0, 10]); // Shake intensity

  // Broken Link Reveal
  const breakOpacity = useTransform(scrollYProgress, [0.65, 0.68], [0, 1]);
  const breakScale = useTransform(scrollYProgress, [0.65, 0.8], [0.5, 1.5]);
  const chaosDim = useTransform(scrollYProgress, [0.65, 0.8], [1, 0.2]); // Dim everything else

  // Microcopy Triggers
  const showDupes = useTransform(scrollYProgress, [0.4, 0.5], [0, 1]);
  const showDelays = useTransform(scrollYProgress, [0.5, 0.6], [0, 1]);
  const showDrops = useTransform(scrollYProgress, [0.6, 0.7], [0, 1]);

  // Generate debris
  const fragments = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => {
      const angle = (i / 25) * Math.PI * 2;
      const radius = 30 + Math.random() * 50; // Base spread
      return {
        id: i,
        type: ['dashboard', 'calendar', 'chat', 'chat_flip', 'spreadsheet'][i % 5],
        angle,
        radius,
        z: (Math.random() - 0.5) * 500, // Depth
        scale: 0.6 + Math.random() * 0.4,
      };
    });
  }, []);

  const renderFragment = (type: string, isWarm: boolean) => {
    switch(type) {
      case 'dashboard': return <DashboardTile isWarm={isWarm} />;
      case 'calendar': return <CalendarBlock isWarm={isWarm} />;
      case 'chat': return <ChatBubble isWarm={isWarm} />;
      case 'chat_flip': return <ChatBubble flip isWarm={isWarm} />;
      case 'spreadsheet': return <SpreadsheetCard isWarm={isWarm} />;
      default: return <GlassCard className="w-20 h-20" />;
    }
  };

  return (
    <SceneWrapper className="bg-[#FDFBF7] overflow-hidden min-h-[250vh]" ref={containerRef}>
      
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#fff_0%,#FDFBF7_100%)] z-0" />
        
        {/* CENTERED TITLE (Static & Foreground) */}
        <div className="absolute inset-0 z-[60] pointer-events-none flex flex-col items-center justify-center">
             <motion.div
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1 }}
               className="text-center"
             >
                 <motion.p 
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ duration: 0.8, delay: 0.2 }}
                   className="text-indigo-600 font-bold tracking-[0.3em] uppercase mb-4 text-sm md:text-lg"
                 >
                   The Current State
                 </motion.p>
                 <h2 className="text-7xl md:text-9xl font-black text-slate-900 tracking-tighter uppercase leading-[0.85] drop-shadow-xl bg-white/40 backdrop-blur-[2px] rounded-3xl p-4">
                   The Tool<br/>Storm
                 </h2>
             </motion.div>
        </div>

        {/* VORTEX CONTAINER */}
        <motion.div 
          style={{ perspective, opacity: useTransform(scrollYProgress, [0.9, 1], [1, 0]) }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* Central Gravity Well Visual */}
          <motion.div 
            style={{ 
              scale: useTransform(scrollYProgress, [0, 0.6], [0.5, 1.2]),
              opacity: useTransform(scrollYProgress, [0, 0.4], [0, 0.1])
            }}
            className="absolute w-[500px] h-[500px] rounded-full border border-indigo-900/10 animate-[spin_10s_linear_infinite]"
          />

          {/* 1. THE DEBRIS FIELD */}
          {fragments.map((frag, i) => (
             <motion.div
               key={frag.id}
               style={{
                 position: 'absolute',
                 // The spiral math: r * cos(theta + rotation) * contraction
                 x: useTransform(vortexRotate, r => Math.cos(frag.angle + r * 0.01) * (frag.radius * 10) * vortexTightness.get()),
                 y: useTransform(vortexRotate, r => Math.sin(frag.angle + r * 0.01) * (frag.radius * 6) * vortexTightness.get()),
                 z: useTransform(zMove, z => frag.z + z),
                 scale: frag.scale,
                 opacity: chaosDim
               }}
               className="will-change-transform"
             >
                <div className={cn("transition-all duration-300", i % 3 === 0 ? "blur-[1px]" : "blur-0")}>
                   {renderFragment(frag.type, false)}
                </div>
             </motion.div>
          ))}

          {/* 2. THE COLLISION CLUSTER (Hero Elements) */}
          {/* Tile A (Left) */}
          <motion.div 
            style={{ 
               x: useTransform(collisionProgress, [0, 1], [-200, -30]), 
               y: 0, 
               rotate: useTransform(collisionProgress, [0, 1], [-15, -5]),
               scale: 1.2,
               opacity: chaosDim
            }}
            className="absolute z-20"
          >
             <DashboardTile />
          </motion.div>
          
          {/* Tile B (Right - gets hit) */}
          <motion.div 
            style={{ 
               x: useTransform(collisionProgress, [0, 1], [200, 30]), 
               y: useTransform(collisionProgress, [0, 1], [50, 10]), 
               rotate: useTransform(collisionProgress, [0, 1], [15, 5]),
               scale: 1.2,
               opacity: chaosDim
            }}
            className="absolute z-20"
          >
             <ChatBubble flip />
          </motion.div>

          {/* 3. THE OPERATOR CURSOR (Struggling) */}
          <motion.div
             style={{
                x: cursorX,
                y: cursorY,
                rotate: -20,
                opacity: chaosDim
             }}
             className="absolute z-50 pointer-events-none drop-shadow-2xl"
          >
             <motion.div
                animate={{ 
                  x: [0, -5, 5, 0], 
                  y: [0, 5, -5, 0] 
                }}
                transition={{ duration: 0.1, repeat: Infinity, repeatType: "mirror" }} // Shake
                className="relative"
             >
                <MousePointer2 className="w-16 h-16 text-slate-800 fill-slate-800" strokeWidth={1} />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-slate-800 text-white text-[10px] font-bold uppercase px-2 py-1 rounded">
                   Manual Override
                </div>
             </motion.div>
          </motion.div>

          {/* 4. THE BREAKPOINT (Freeze Frame) */}
          <motion.div 
             style={{ 
               scale: breakScale, 
               opacity: breakOpacity,
             }}
             className="absolute z-50 flex flex-col items-center justify-center"
          >
             {/* The Snap Visual */}
             <div className="relative">
                <div className="absolute inset-0 bg-amber-500/20 blur-xl rounded-full animate-pulse" />
                <div className="relative bg-white p-4 rounded-2xl shadow-[0_0_50px_rgba(245,158,11,0.6)] border-2 border-amber-500 flex items-center gap-4">
                   <div className="flex flex-col items-center opacity-50 grayscale">
                      <div className="w-8 h-8 bg-slate-200 rounded-md mb-1" />
                      <div className="w-12 h-2 bg-slate-200 rounded-full" />
                   </div>
                   
                   {/* Broken Link Icon */}
                   <div className="relative">
                      <Link2Off className="w-10 h-10 text-amber-500" />
                      <motion.div 
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="absolute inset-0 border-2 border-amber-500 rounded-full"
                      />
                   </div>

                   <div className="flex flex-col items-center opacity-50 grayscale">
                      <div className="w-8 h-8 bg-slate-200 rounded-md mb-1" />
                      <div className="w-12 h-2 bg-slate-200 rounded-full" />
                   </div>
                </div>
             </div>

             {/* Shockwave Rings */}
             <motion.div 
               className="absolute inset-0 border border-amber-500/50 rounded-full"
               animate={{ scale: [1, 3], opacity: [1, 0] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
             />
          </motion.div>
          
          {/* 5. MICROCOPY CHIPS (Flash during chaos) */}
          <div className="absolute inset-0 pointer-events-none">
             <MicroChip text="Duplicates" x={-300} y={-200} trigger={showDupes} color="bg-rose-100 text-rose-600 border-rose-200" />
             <MicroChip text="Delays" x={300} y={100} trigger={showDelays} color="bg-amber-100 text-amber-600 border-amber-200" />
             <MicroChip text="Drop-offs" x={0} y={250} trigger={showDrops} color="bg-slate-800 text-white border-slate-600" />
          </div>

        </motion.div>

        {/* Transition Fog at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#F8FAFC] to-transparent z-10" />
      </div>
    </SceneWrapper>
  );
};

// --- SCENE 2: Broken Workflow (Simulation) ---

export const BrokenWorkflow = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lanes = ['Marketing', 'Sales', 'Operations', 'IT', 'HR'];
  const { openAssessment } = useAssessment();
  
  // Simulation State
  const [beat, setBeat] = useState(0); // 0-10 scale representing progress/stages
  const [demandCount, setDemandCount] = useState(1284);
  const [isPaused, setIsPaused] = useState(false);
  const [overrideBeat, setOverrideBeat] = useState<number | null>(null);

  // Cycle the animation
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setBeat(prev => {
        if (prev >= 11) {
          // Reset cycle: increment demand count for realism
          setDemandCount(d => d + 1);
          return 0;
        }
        return prev + 1;
      });
    }, 1200); // 1.2s per beat * 12 beats = ~14.4s loop

    return () => clearInterval(timer);
  }, [isPaused]);

  // Handle manual interaction
  const handleInteraction = (targetBeat: number) => {
    setOverrideBeat(targetBeat);
    setBeat(targetBeat);
    setIsPaused(true);
    // Auto-resume after 3s
    setTimeout(() => {
      setIsPaused(false);
      setOverrideBeat(null);
    }, 3000);
  };

  // Determine positions based on beat (5 lanes -> 0, 20, 40, 60, 80% left offsets)
  const currentLaneIndex = useMemo(() => {
     if (beat <= 1) return 0; // Marketing
     if (beat <= 3) return 1; // Sales
     if (beat <= 5) return 2; // Ops
     if (beat <= 7) return 3; // IT
     if (beat <= 9) return 4; // HR
     return 4;
  }, [beat]);

  // Calculate packet visuals
  const isContextLoss = beat === 2; // Transition M->S
  const isDuplicate = beat === 4; // Transition S->O
  const isWaiting = beat === 6; // Transition O->I
  const isRework = beat === 8; // Transition I->H (Return)
  const isDropOff = beat >= 10; // End

  return (
    <SceneWrapper className="bg-slate-50 min-h-[140vh]" ref={containerRef}>
      <div className="max-w-7xl w-full px-4 flex flex-col items-center relative z-10">
         
         {/* Header Group */}
         <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-slate-900 mb-2 leading-none">
               THE GAP ISN'T AMBITION. <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600 drop-shadow-sm p-1 inline-block">IT'S THE SYSTEM.</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 font-medium max-w-3xl mx-auto mb-4 mt-6">
               When work moves between teams, it leaks time, context, and outcomes.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest text-indigo-500 animate-pulse mt-4">
               <div className="w-2 h-2 bg-indigo-500 rounded-full" />
               Watch what happens when a request crosses teams
            </div>
         </div>

         {/* Simulation Container */}
         <div className="w-full relative aspect-[16/10] md:aspect-[21/9] max-h-[600px] bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
            {/* Top Bar: Title & Metrics */}
            <div className="h-14 border-b border-slate-100 flex items-center justify-center px-6 bg-slate-50/50 z-20">
               <span className="font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-400">SIMULATION: HANDOFF TRANSFER</span>
            </div>

            {/* Lanes Grid */}
            <div className="flex-1 grid grid-cols-5 relative overflow-hidden">
               {/* Lane Backgrounds */}
               {lanes.map((lane, i) => (
                  <div key={lane} className="border-r border-slate-100 last:border-0 relative p-4 flex flex-col items-center bg-[linear-gradient(to_bottom,transparent_0%,rgba(241,245,249,0.5)_100%)]">
                      <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-400 mb-4 text-center">{lane}</div>
                      {/* Static Queue Cards */}
                      <div className="space-y-2 w-full opacity-30 grayscale max-w-[120px]">
                         <div className="h-16 bg-white rounded-lg border border-slate-200 shadow-sm" />
                         <div className="h-16 bg-white rounded-lg border border-slate-200 shadow-sm" />
                         <div className="h-16 bg-white rounded-lg border border-slate-200 shadow-sm" />
                      </div>
                      
                      {/* Lane-Specific Visuals */}
                      {i === 3 && ( // IT Gate
                         <div className="absolute top-1/2 left-0 w-1 h-20 bg-slate-200 rounded-full" />
                      )}
                  </div>
               ))}

               {/* ANIMATION LAYER OVERLAY */}
               <div className="absolute inset-0 pointer-events-none">
                  {/* The Moving Work Packet */}
                  <motion.div 
                    className="absolute top-1/3 w-[18%] md:w-[15%] aspect-[3/4] max-w-[140px]"
                    animate={{ 
                       left: `${currentLaneIndex * 20 + 2.5}%`, // Center in lane (20% width)
                       y: isWaiting ? [0, -5, 0] : isRework ? [0, 20, 0] : 0,
                       x: isRework ? [0, -50, 0] : 0, // Shake back
                       opacity: isDropOff ? 0 : 1,
                       scale: isDropOff ? 0.9 : 1
                    }}
                    transition={{ 
                      left: { type: "spring", stiffness: 50, damping: 15 },
                      default: { duration: 0.2 }
                    }}
                  >
                     <div className={cn(
                        "w-full h-full bg-white rounded-xl border-2 shadow-xl flex flex-col p-3 relative z-10 transition-colors duration-500",
                        isRework ? "border-amber-400 shadow-amber-500/20" : 
                        isWaiting ? "border-indigo-400 shadow-indigo-500/20" : "border-indigo-600 shadow-indigo-500/30"
                     )}>
                        {/* Card Content */}
                        <div className="w-8 h-8 rounded-full bg-indigo-50 mb-2 flex items-center justify-center">
                           <FileText className="w-4 h-4 text-indigo-600" />
                        </div>
                        <div className="space-y-1">
                           <div className="w-full h-2 bg-slate-100 rounded-full" />
                           <div className="w-2/3 h-2 bg-slate-100 rounded-full" />
                        </div>

                        {/* Context Chips (Disappearing) */}
                        <div className="mt-auto flex gap-1">
                           <AnimatePresence>
                              {beat < 2 && <motion.div key="chip1" exit={{ y: 20, opacity: 0 }} className="w-2 h-2 rounded-full bg-indigo-400" />}
                              {beat < 4 && <motion.div key="chip2" exit={{ y: 20, opacity: 0 }} className="w-2 h-2 rounded-full bg-purple-400" />}
                              {beat < 6 && <motion.div key="chip3" exit={{ y: 20, opacity: 0 }} className="w-2 h-2 rounded-full bg-emerald-400" />}
                           </AnimatePresence>
                        </div>
                        
                        {/* Status Label Overlay */}
                        <AnimatePresence>
                           {isContextLoss && (
                              <motion.div key="status-context" initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="absolute -top-8 left-0 right-0 bg-rose-500 text-white text-[9px] font-bold px-2 py-1 rounded text-center">
                                 CONTEXT LOSS
                              </motion.div>
                           )}
                           {isDuplicate && (
                              <motion.div key="status-duplicate" initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="absolute -top-8 left-0 right-0 bg-slate-800 text-white text-[9px] font-bold px-2 py-1 rounded text-center">
                                 DUPLICATE
                              </motion.div>
                           )}
                           {isWaiting && (
                              <motion.div key="status-waiting" initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="absolute -top-8 left-0 right-0 bg-indigo-500 text-white text-[9px] font-bold px-2 py-1 rounded text-center flex items-center justify-center gap-1">
                                 <Hourglass className="w-3 h-3 animate-spin" /> WAITING
                              </motion.div>
                           )}
                           {isRework && (
                              <motion.div key="status-rework" initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} exit={{opacity:0}} className="absolute -top-8 left-0 right-0 bg-amber-500 text-white text-[9px] font-bold px-2 py-1 rounded text-center">
                                 REWORK
                              </motion.div>
                           )}
                        </AnimatePresence>
                     </div>
                  </motion.div>
               </div>
            </div>
         </div>

         {/* Legend / Controls */}
         <div className="mt-12 w-full max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
               <h3 className="text-lg font-black uppercase text-slate-900 tracking-tight">What Transfer Breaks</h3>
               <div className="h-px flex-1 bg-slate-200" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <LegendChip label="Delay" description="Waiting on access" icon={Hourglass} onClick={() => handleInteraction(6)} isActive={beat === 6} />
               <LegendChip label="Rework" description="Returning for context" icon={RefreshCw} onClick={() => handleInteraction(8)} isActive={beat === 8} />
               <LegendChip label="Drop-off" description="Lost in transition" icon={Link2Off} onClick={() => handleInteraction(10)} isActive={beat >= 10} />
            </div>
         </div>
         
         {/* Final CTA */}
         <div className="mt-16 text-center">
            <button 
               onClick={openAssessment}
               className="px-8 py-4 bg-indigo-600 text-white font-bold uppercase tracking-widest rounded-full hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-1"
            >
               See where your transfer breaks
            </button>
            <p 
               onClick={openAssessment}
               className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400 cursor-pointer hover:text-indigo-500 transition-colors"
            >
               Run the quick assessment
            </p>
         </div>

      </div>
    </SceneWrapper>
  );
};

const LegendChip = ({ label, description, icon: Icon, onClick, isActive }: { label: string, description: string, icon: any, onClick: () => void, isActive: boolean }) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 text-left group",
      isActive ? "bg-white border-indigo-500 shadow-lg scale-105" : "bg-white/50 border-slate-200 hover:border-indigo-300 hover:bg-white"
    )}
  >
     <div className={cn(
       "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
       isActive ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600"
     )}>
        <Icon className="w-5 h-5" />
     </div>
     <div>
        <div className={cn("font-black uppercase tracking-tight text-lg", isActive ? "text-slate-900" : "text-slate-500 group-hover:text-slate-800")}>{label}</div>
        <div className="text-xs font-medium text-slate-400">{description}</div>
     </div>
  </button>
);


// --- SCENE 3: The Bridge (Introduction) ---

export const TheBridge = () => {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isInView, setIsInView] = useState(false);

  // Mouse tracking for subtle canvas influence
  const mouseX = useRef(0);
  const mouseY = useRef(0);
  
  // Observe Intersection for Performance
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsInView(entry.isIntersecting);
    }, { threshold: 0.1 });
    
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Canvas Animation Logic
  useEffect(() => {
    if (!isInView || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Setup High DPR
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    // Nodes Setup
    const nodes: {x: number, y: number, vx: number, vy: number, r: number, phase: number}[] = [];
    const nodeCount = 12;
    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * rect.width,
            y: Math.random() * rect.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            r: 2 + Math.random() * 2,
            phase: Math.random() * Math.PI * 2
        });
    }

    // Sparks (Moving particles on lines)
    const sparks: {a: number, b: number, progress: number, speed: number}[] = [];
    for (let i = 0; i < 6; i++) {
        sparks.push({
            a: Math.floor(Math.random() * nodeCount),
            b: Math.floor(Math.random() * nodeCount),
            progress: Math.random(),
            speed: 0.005 + Math.random() * 0.005
        });
    }

    let animationFrameId: number;
    let time = 0;

    const render = () => {
        if (prefersReducedMotion) return; // Stop loop if reduced motion

        ctx.clearRect(0, 0, rect.width, rect.height);
        time += 0.01;

        // Update Nodes
        nodes.forEach((node, i) => {
             // Wall bounce
             if (node.x < 0 || node.x > rect.width) node.vx *= -1;
             if (node.y < 0 || node.y > rect.height) node.vy *= -1;
             
             // Mouse Attraction (Subtle)
             const dx = mouseX.current - node.x;
             const dy = mouseY.current - node.y;
             const dist = Math.sqrt(dx*dx + dy*dy);
             if (dist < 300) {
                 node.vx += dx * 0.0001;
                 node.vy += dy * 0.0001;
             }

             // Drag/Friction to prevent orbit
             node.vx *= 0.99;
             node.vy *= 0.99;

             // Movement
             node.x += node.vx;
             node.y += node.vy;

             // Draw Node
             ctx.beginPath();
             ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
             ctx.fillStyle = `rgba(165, 180, 252, ${0.4 + Math.sin(time + node.phase) * 0.2})`; // indigo-200ish
             ctx.fill();
        });

        // Draw Connections
        ctx.strokeStyle = "rgba(99, 102, 241, 0.15)"; // Indigo
        ctx.lineWidth = 1;
        nodes.forEach((nodeA, i) => {
            nodes.forEach((nodeB, j) => {
                if (i <= j) return;
                const dx = nodeA.x - nodeB.x;
                const dy = nodeA.y - nodeB.y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                if (dist < 200) {
                    ctx.beginPath();
                    ctx.moveTo(nodeA.x, nodeA.y);
                    ctx.lineTo(nodeB.x, nodeB.y);
                    ctx.stroke();
                }
            });
        });

        // Update & Draw Sparks
        sparks.forEach(spark => {
            spark.progress += spark.speed;
            if (spark.progress >= 1) {
                spark.progress = 0;
                spark.a = Math.floor(Math.random() * nodeCount);
                spark.b = Math.floor(Math.random() * nodeCount);
            }
            
            // Only draw if nodes are close enough to have a line
            const nodeA = nodes[spark.a];
            const nodeB = nodes[spark.b];
            const dx = nodeA.x - nodeB.x;
            const dy = nodeA.y - nodeB.y;
            const dist = Math.sqrt(dx*dx + dy*dy);

            if (dist < 200) {
                const x = nodeA.x + (nodeB.x - nodeA.x) * spark.progress;
                const y = nodeA.y + (nodeB.y - nodeA.y) * spark.progress;
                
                ctx.beginPath();
                ctx.arc(x, y, 1.5, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
                ctx.fill();
                
                // Glow
                ctx.beginPath();
                ctx.arc(x, y, 6, 0, Math.PI * 2);
                ctx.fillStyle = "rgba(139, 92, 246, 0.2)";
                ctx.fill();
            }
        });

        animationFrameId = requestAnimationFrame(render);
    };

    // If reduced motion, just render once static
    if (!prefersReducedMotion) {
        render();
    } else {
        // Static render
        nodes.forEach(n => {
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(165, 180, 252, 0.5)";
            ctx.fill();
        });
    }

    return () => cancelAnimationFrame(animationFrameId);
  }, [isInView]);

  const handleMouseMove = (e: React.MouseEvent) => {
      if (!canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      mouseX.current = e.clientX - rect.left;
      mouseY.current = e.clientY - rect.top;
  };

  return (
    <section 
      ref={containerRef}
      id="unified-execution" 
      className="relative min-h-[90vh] w-full overflow-hidden flex flex-col items-center justify-center py-32 bg-[#0B1120] text-white"
      onMouseMove={handleMouseMove}
    >
        {/* --- 1. CINEMATIC BACKDROP --- */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            {/* Base Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120] via-[#0f172a] to-[#0B1120]" />
            
            {/* Canvas Simulation (The Execution Stream) */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60 mix-blend-screen" />

            {/* Atmosphere Blooms */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-rose-500/5 rounded-full blur-[100px]" />
            
            {/* Film Grain */}
            <div 
               className="absolute inset-0 opacity-[0.06] mix-blend-overlay z-10" 
               style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
            />
            
            {/* Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#0B1120_100%)] z-20" />

            {/* Light Sweep (Diagonal) */}
            <div className="absolute inset-0 z-10 opacity-30">
               <motion.div 
                 className="absolute top-0 left-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12"
                 animate={{ x: ["-100%", "50%"] }}
                 transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               />
            </div>

            {/* Architectural Vertical Guide Lines */}
            <div className="absolute inset-0 flex justify-between px-[10%] opacity-10 pointer-events-none">
                <motion.div animate={{ opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 4, repeat: Infinity }} className="w-px h-full bg-indigo-500" />
                <motion.div animate={{ opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} className="w-px h-full bg-indigo-500" />
            </div>
        </div>
        
        {/* --- 2. EDITORIAL OVERLAY --- */}
        <div className="absolute top-8 left-8 z-30 flex items-center gap-2 mix-blend-screen opacity-60">
            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-400">Now Playing • Unified Execution</span>
        </div>

        {/* --- 3. MAIN CONTENT --- */}
        <div className="relative z-40 max-w-4xl w-full px-6 flex flex-col items-center text-center">
            
            {/* Icon Power Core */}
            <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8 }}
               className="mb-12 relative group"
            >
               <div className="w-24 h-24 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center relative z-10 overflow-hidden shadow-[0_0_40px_rgba(99,102,241,0.15)]">
                  {/* Halo Ring */}
                  <motion.div 
                     animate={{ rotate: 360 }}
                     transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                     className="absolute inset-0 rounded-full border border-indigo-500/30 scale-125 border-dashed"
                  />
                  <Zap className="w-10 h-10 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" strokeWidth={1.5} />
                  
                  {/* Hover Ripple */}
                  <div className="absolute inset-0 bg-indigo-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               </div>
               {/* Pulse Sync */}
               <motion.div 
                  className="absolute inset-0 bg-indigo-500/30 rounded-2xl blur-xl -z-10"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
               />
            </motion.div>

            {/* Typography */}
            <motion.div className="mb-6 overflow-hidden">
                 <motion.div
                   initial={{ y: 20, opacity: 0 }}
                   whileInView={{ y: 0, opacity: 1 }}
                   transition={{ duration: 0.6, ease: "easeOut" }}
                 >
                    <span className="text-[10px] md:text-xs font-bold uppercase text-indigo-200/80 tracking-[0.3em] drop-shadow-sm">
                      The Missing Link
                    </span>
                 </motion.div>
            </motion.div>
            
            <div className="relative mb-10">
               <motion.h2 
                 initial={{ clipPath: "inset(0 100% 0 0)" }}
                 whileInView={{ clipPath: "inset(0 0% 0 0)" }}
                 transition={{ duration: 1, ease: "circOut", delay: 0.2 }}
                 className="text-6xl md:text-8xl tracking-tight leading-[0.9] text-white"
               >
                 <span className="font-light opacity-70">Unified</span><br className="md:hidden" />
                 <span className="font-bold drop-shadow-2xl"> Execution</span>
               </motion.h2>
               
               {/* Underline Notch */}
               <motion.div 
                 initial={{ scaleX: 0 }}
                 whileInView={{ scaleX: 1 }}
                 transition={{ duration: 0.8, delay: 0.8, ease: "circOut" }}
                 className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-[2px] bg-gradient-to-r from-transparent via-indigo-400 to-transparent origin-left"
               />
            </div>

            <motion.p 
               initial={{ opacity: 0, y: 10 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ duration: 1, delay: 0.5 }}
               className="text-xl md:text-2xl text-indigo-100/70 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-md"
            >
               WeaddoOS isn’t just another tool. It’s the <span className="text-white font-medium border-b border-indigo-500/30 pb-0.5">operating system</span> that unifies your stack with automation and intelligence; so no data, and no customer, gets left behind.
            </motion.p>

            {/* --- 4. MECHANISM MOMENT (Visual Diagram) --- */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-12 flex items-center justify-center gap-2 opacity-60"
            >
                {/* Step 1 */}
                <div className="flex flex-col items-center gap-1">
                   <div className="w-16 h-[2px] border-t border-dashed border-slate-500" />
                   <span className="text-[9px] uppercase tracking-wider text-slate-500">Fragmented</span>
                </div>
                
                <ChevronRight className="w-3 h-3 text-slate-600" />
                
                {/* Step 2 */}
                <div className="flex flex-col items-center gap-1">
                   <div className="w-16 h-[2px] bg-white/50" />
                   <span className="text-[9px] uppercase tracking-wider text-white/50">Bridged</span>
                </div>

                <ChevronRight className="w-3 h-3 text-slate-600" />

                {/* Step 3 */}
                <div className="flex flex-col items-center gap-1">
                   <div className="w-16 h-[2px] bg-indigo-400 shadow-[0_0_10px_#818cf8]" />
                   <span className="text-[9px] uppercase tracking-wider text-indigo-400 font-bold">Flowing</span>
                </div>
            </motion.div>

        </div>
    </section>
  );
};