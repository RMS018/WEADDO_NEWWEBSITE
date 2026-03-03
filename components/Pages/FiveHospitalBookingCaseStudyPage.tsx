import React from 'react';
import { motion } from 'framer-motion';
import { SceneWrapper, SectionTitle } from '../SceneWrapper';
import { Footer } from '../Layout/Footer';
import { useAssessment } from '../Assessment/AssessmentContext';
import { useRouter } from '../Router/SimpleRouter';
import { 
  ArrowRight, ArrowLeft, Zap, Activity, TrendingUp, CheckCircle, 
  AlertTriangle, Users, Clock, Layout, Smartphone, Calendar, 
  Database, Link2Off, RefreshCw, Eye, MessageCircle, Heart, Search, 
  ShoppingBag, Layers, GitMerge, Glasses, ScanEye, Microscope, Share2,
  Stethoscope, Cross, BarChart, Hospital, ClipboardCheck
} from 'lucide-react';
import { cn } from '../../utils/cn';

// Cinematic Imagery - 5 Hospital Context
const IMG_HERO = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop"; // Hospital corridor / reception

// --- SCENE 00: COLD OPEN ---
const Hero = () => {
  const { openAssessment } = useAssessment();
  const { navigate } = useRouter();

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#020617] text-white">
      {/* Visual Background */}
      <div className="absolute inset-0 z-0">
         {/* Transparent Gradients */}
         <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/0 via-[#020617]/10 to-[#020617]/50 z-10" />
         <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10" />
         
         <img src={IMG_HERO} alt="5-Hospital Booking Context" className="w-full h-full object-cover opacity-60" />
         
         {/* Film Grain */}
         <div 
            className="absolute inset-0 opacity-[0.08] pointer-events-none mix-blend-overlay"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
         />
      </div>

      {/* Top Right Chip */}
      <div className="absolute top-24 right-6 md:right-12 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-indigo-400">NOW PLAYING • BOOKING CONTINUITY</span>
      </div>

      <div className="relative z-20 max-w-7xl w-full px-6 pt-20">
         <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
         >
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-xs font-mono text-indigo-400 hover:text-white transition-colors uppercase tracking-widest mb-6 group">
                <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Proof
            </button>
            <div className="inline-block px-3 py-1 bg-indigo-950/50 border border-indigo-500/30 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-300 mb-4 backdrop-blur-sm">
                RECEIPT — BOOKING CONTINUITY ACROSS 5 HOSPITALS
            </div>
         </motion.div>

         <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-8 max-w-5xl drop-shadow-2xl"
         >
            5X growth enabled. <br/>
            <span className="text-slate-300">Built by fixing what was missing between booking and follow-through.</span>
         </motion.h1>

         <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl font-light text-slate-100 mb-2 max-w-3xl leading-relaxed drop-shadow-lg"
         >
            A multi-specialty hospital group in Kerala unified booking across five locations—so patients moved from discovery → appointment → follow-up without friction.
         </motion.p>

         <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.4 }}
            className="text-sm font-mono text-indigo-400/80 uppercase tracking-widest mb-10 drop-shadow-md"
         >
            Built for what’s next. Made for what’s missing.
         </motion.p>

         <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 items-start"
         >
            <button 
                onClick={openAssessment}
                className="px-8 py-4 bg-white text-slate-900 font-bold uppercase tracking-widest text-xs hover:bg-indigo-50 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
                Take the Assessment
            </button>
            <a 
                href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-slate-300 text-white font-bold uppercase tracking-widest text-xs hover:border-indigo-500 hover:text-indigo-400 transition-colors backdrop-blur-md flex items-center gap-2"
            >
                <Calendar size={14} /> Book a Walkthrough
            </a>
         </motion.div>
      </div>
    </section>
  );
};

// --- SCENE 01: THE RECEIPT ---
const Receipt = () => {
  return (
    <SceneWrapper className="bg-[#0B1120] text-white py-32">
       <div className="relative z-10 flex flex-col items-center justify-center w-full">
          <motion.div 
             initial={{ scale: 0.9, opacity: 0 }}
             whileInView={{ scale: 1, opacity: 1 }}
             transition={{ duration: 0.8 }}
             className="relative bg-white text-slate-900 p-8 md:p-12 rounded-3xl shadow-2xl max-w-4xl w-full mx-6 overflow-hidden"
          >
             {/* Receipt Top Edge Decoration */}
             <div className="absolute top-0 left-0 right-0 h-4 bg-[repeating-linear-gradient(-45deg,transparent,transparent_5px,#f1f5f9_5px,#f1f5f9_10px)] opacity-50" />
             
             <div className="flex justify-between items-start mb-12">
                <div className="text-xs font-mono uppercase tracking-widest text-slate-400">RESULTS RECEIPT</div>
                <div className="flex gap-2">
                   {['Kerala', '5 hospitals', 'Unified booking experience'].map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-600">
                         {tag}
                      </span>
                   ))}
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                {[
                   { val: "5X", label: "Growth enabled" },
                   { val: "3X", label: "Engagement uplift" },
                   { val: "35%+", label: "Operational efficiency improvement" }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col">
                      <div className="text-5xl md:text-6xl font-black tracking-tighter text-indigo-600 mb-2">{item.val}</div>
                      <div className="text-sm font-bold uppercase tracking-widest text-slate-500">{item.label}</div>
                   </div>
                ))}
             </div>

             <div className="mt-12 pt-8 border-t border-dashed border-slate-200 text-center">
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                   Measured after journey unification + automated follow-through went live.
                </p>
             </div>
          </motion.div>
       </div>
    </SceneWrapper>
  );
};

// --- SCENE 02: BEFORE ---
const BeforeState = () => {
  const points = [
    { 
       title: "Different journeys across locations", 
       desc: "Patients saw different flows depending on which hospital they chose.",
       chip: "Trust drops",
       color: "text-rose-500"
    },
    { 
       title: "Manual coordination after booking", 
       desc: "Teams had to chase confirmations and updates by hand.",
       chip: "Ops load ↑",
       color: "text-rose-500"
    },
    { 
       title: "Workflow delays", 
       desc: "Appointment + discharge workflows slowed by 20–25% due to process gaps.",
       chip: "Delay 20–25%",
       color: "text-rose-500"
    },
    { 
       title: "No visibility into drop-offs", 
       desc: "Teams couldn’t see where patients stalled—or why.",
       chip: "Blind spots",
       color: "text-rose-500"
    },
    { 
       title: "Leakage before appointments", 
       desc: "Confirmations and follow-ups weren’t reliable—appointments slipped.",
       chip: "Leakage risk",
       color: "text-rose-500"
    }
  ];

  return (
    <SceneWrapper className="bg-slate-50 text-slate-900">
       <div className="max-w-6xl w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
             <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-12 leading-none">
                Scale exposed the gaps <br/>
                <span className="text-rose-600">between steps.</span>
             </h2>
             
             <div className="space-y-8">
                {points.map((p, i) => (
                   <motion.div 
                     key={i}
                     initial={{ opacity: 0, x: -20 }}
                     whileInView={{ opacity: 1, x: 0 }}
                     transition={{ delay: i * 0.1 }}
                     className="relative pl-8 border-l-2 border-slate-200"
                   >
                      <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-slate-300" />
                      <h3 className="font-bold text-lg leading-tight mb-1">{p.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-2">{p.desc}</p>
                      {p.chip && (
                         <span className={cn("inline-block px-2 py-0.5 bg-rose-50 border border-rose-100 rounded text-[10px] font-bold uppercase tracking-wider", p.color)}>
                            {p.chip}
                         </span>
                      )}
                   </motion.div>
                ))}
             </div>
          </div>

          {/* Visual Artifact: Handoff Receipt */}
          <div className="relative h-[300px] bg-slate-900 rounded-3xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col items-center justify-center p-8">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#be185d_0%,transparent_70%)] opacity-20" />
             
             <motion.div 
                initial={{ rotate: 5, y: 50, opacity: 0 }}
                whileInView={{ rotate: 0, y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-sm bg-white rounded-lg p-6 shadow-xl relative z-10"
             >
                <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
                   <div className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">HANDOFF RECEIPT</div>
                   <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="space-y-4 font-mono text-[10px] uppercase tracking-wide text-slate-600">
                   <div className="flex justify-between items-center">
                      <span className="text-slate-400">Context Captured</span>
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded font-bold"
                      >
                         YES
                      </motion.div>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-slate-400">Owner</span>
                      <span className="font-bold text-slate-900">Front Desk → Care Coordinator</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-slate-400">SLA</span>
                      <span className="font-bold text-slate-900">15 min confirmation</span>
                   </div>
                </div>
             </motion.div>
          </div>
       </div>
    </SceneWrapper>
  );
};

// --- SCENE 03: THE SHIFT ---
const TheShift = () => {
  return (
    <SceneWrapper className="bg-[#0B1120] text-white border-y border-white/5">
       <div className="text-center mb-16 max-w-3xl px-6">
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-4">
             We didn’t add more tools. <br/>
             <span className="text-indigo-500">We added the continuity layer.</span>
          </h2>
       </div>

       <div className="max-w-7xl w-full px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
             { step: "01", title: "ALIGN", copy: "One consistent booking journey across five hospitals.", bullets: ["Standardized discovery → booking", "Unified context across locations"], icon: Layers },
             { step: "02", title: "AUTOMATE", copy: "Confirmations, reminders, and follow-ups run on time.", bullets: ["Less manual chasing", "Fewer silent drop-offs"], icon: Zap },
             { step: "03", title: "INTELLIGENTLY ADAPT", copy: "Visibility into where patients stall—and what to fix next.", bullets: ["Find friction fast", "Tune follow-through continuously"], icon: Eye }
          ].map((act, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.2 }}
               className="bg-slate-900 border border-white/10 p-8 rounded-2xl relative overflow-hidden group"
             >
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                   <act.icon size={100} />
                </div>
                <div className="text-4xl font-black text-indigo-600 mb-4 font-mono">{act.step}</div>
                <h3 className="text-xl font-bold uppercase mb-4 text-white">{act.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{act.copy}</p>
                <ul className="space-y-2 mb-8">
                   {act.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-wide">
                         <div className="w-1 h-1 bg-indigo-500 rounded-full" /> {b}
                      </li>
                   ))}
                </ul>
                
                {/* Micro Viz */}
                <svg className="w-full h-12 stroke-indigo-500/50" fill="none" strokeWidth="2">
                   <motion.path 
                     d="M0,24 Q50,48 100,24 T200,24"
                     initial={{ pathLength: 0 }}
                     whileInView={{ pathLength: 1 }}
                     transition={{ duration: 2, delay: 0.5 + i * 0.5 }}
                   />
                   <motion.circle r="3" fill="#6366f1">
                      <animateMotion dur="2s" repeatCount="indefinite" path="M0,24 Q50,48 100,24 T200,24" />
                   </motion.circle>
                </svg>
             </motion.div>
          ))}
       </div>
    </SceneWrapper>
  );
};

// --- SCENE 04: WHAT WE CHANGED ---
const WhatWeDid = () => {
  const chapters = [
    {
       title: "One booking experience across locations",
       copy: "Standardized the path so every hospital felt familiar.",
       why: "Consistency reduces friction and hesitation.",
       chips: ["Experience", "Integration"]
    },
    {
       title: "Automated follow-through",
       copy: "Reminders + follow-ups became a system, not memory.",
       why: "Reduces leakage before appointments.",
       chips: ["Automation", "Orchestration"]
    },
    {
       title: "Operational clarity + visibility",
       copy: "Clear ownership and better tracking of where journeys stall.",
       why: "Teams fix the real bottlenecks faster.",
       chips: ["Data Foundation", "Intelligence"]
    }
  ];

  return (
    <SceneWrapper className="bg-white text-slate-900">
       <div className="max-w-6xl w-full px-6">
          <SectionTitle subtitle="Approach">
             What WeaddoOS changed <br/> in the system
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
             {chapters.map((chap, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="border border-slate-200 p-8 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all group"
                >
                   <div className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-4">0{i+1}</div>
                   <h3 className="text-xl font-black uppercase mb-4 leading-tight">{chap.title}</h3>
                   <p className="text-slate-600 mb-6 leading-relaxed text-sm">{chap.copy}</p>
                   
                   <div className="bg-white border border-slate-100 p-4 rounded-xl mb-6">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">Why It Mattered</span>
                      <span className="font-bold text-slate-900 text-sm">{chap.why}</span>
                   </div>

                   <div className="flex flex-wrap gap-2">
                      {chap.chips.map(chip => (
                         <span key={chip} className="px-3 py-1 bg-slate-200/50 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-500">
                            {chip}
                         </span>
                      ))}
                   </div>
                </motion.div>
             ))}
          </div>
       </div>
    </SceneWrapper>
  );
};

// --- SCENE 05: THE BLUEPRINT ---
const Blueprint = () => {
   const layers = [
      { name: "Data Foundation", desc: "Journey events and outcomes across five locations." },
      { name: "Integration", desc: "Connect booking touchpoints and internal systems." },
      { name: "Orchestration", desc: "Ownership + SLAs for each step." },
      { name: "Automation", desc: "Triggers for confirmations, reminders, follow-ups." },
      { name: "Experience", desc: "One consistent booking journey." },
      { name: "Intelligence", desc: "Signals into decisions—what breaks, what to improve." }
   ];

   return (
      <SceneWrapper className="bg-[#0B1120] text-white border-t border-white/5">
         <SectionTitle subtitle="Architecture">The Blueprint</SectionTitle>
         <div className="max-w-4xl w-full px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {layers.map((layer, i) => (
               <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-slate-900 border border-white/10 p-6 rounded-xl hover:border-indigo-500/50 hover:bg-slate-800 transition-all cursor-default group"
               >
                  <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-indigo-500 mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                     <Layers size={16} />
                  </div>
                  <h4 className="font-bold text-sm uppercase tracking-wide mb-2">{layer.name}</h4>
                  <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors">{layer.desc}</p>
               </motion.div>
            ))}
         </div>
      </SceneWrapper>
   );
};

// --- SCENE 06: VISUAL EVIDENCE ---
const VisualEvidence = () => {
   const frames = [
      { label: "Before: inconsistent location flows", icon: Link2Off, color: "text-rose-500" },
      { label: "After: one unified booking spine", icon: GitMerge, color: "text-emerald-500" },
      { label: "Before: manual confirmations", icon: Users, color: "text-rose-500" },
      { label: "After: automated readiness and reminders", icon: CheckCircle, color: "text-emerald-500" },
      { label: "Before: hidden drop-off points", icon: AlertTriangle, color: "text-rose-500" },
      { label: "After: visibility + ownership", icon: Eye, color: "text-emerald-500" },
   ];

   return (
      <SceneWrapper className="bg-[#F0F5FA] overflow-hidden">
         <div className="max-w-6xl w-full px-6">
            <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tight mb-12 text-center">Visual evidence of transformation</h2>
            
            <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory">
               {frames.map((frame, i) => (
                  <div key={i} className="snap-center shrink-0 w-[280px] h-[360px] bg-white rounded-2xl shadow-lg border border-slate-200 flex flex-col p-6">
                     <div className="flex-1 bg-slate-50 rounded-xl mb-4 flex items-center justify-center border border-slate-100 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:16px_16px]" />
                        <frame.icon size={48} className={cn("opacity-50 group-hover:scale-110 transition-transform duration-500", frame.color)} />
                        <div className="absolute bottom-4 left-4 px-2 py-1 bg-white/80 rounded text-[9px] font-mono uppercase tracking-widest text-slate-400">Illustrative</div>
                     </div>
                     <div className="font-bold text-sm uppercase tracking-wide text-slate-800">{frame.label}</div>
                  </div>
               ))}
            </div>
         </div>
      </SceneWrapper>
   );
};

// --- SCENE 07: WHAT THIS UNLOCKED ---
const WhatUnlocked = () => {
   const outcomes = [
      "5X growth enabled when booking stopped resetting across locations.",
      "3X engagement uplift when communication became consistent and timely.",
      "35%+ efficiency improvement when manual coordination dropped.",
      "Fewer missed appointments when follow-through became reliable."
   ];

   return (
      <SceneWrapper className="bg-slate-50 border-t border-slate-200">
         <div className="max-w-4xl w-full px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-12 uppercase tracking-tight">
               Same demand. <br/> <span className="text-indigo-600">Different outcome.</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {outcomes.map((out, i) => (
                  <motion.div 
                     key={i}
                     initial={{ opacity: 0, scale: 0.95 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     transition={{ delay: i * 0.1 }}
                     className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center justify-center"
                  >
                     <p className="font-medium text-slate-700">{out}</p>
                  </motion.div>
               ))}
            </div>
         </div>
      </SceneWrapper>
   );
};

// --- SCENE 08: NEXT STEP ---
const NextStep = () => {
   const { openAssessment } = useAssessment();
   const { navigate } = useRouter();

   return (
      <section className="py-32 bg-[#0B1120] text-white text-center border-t border-white/10">
         <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
               Want continuity in your <br/> booking journey?
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
               Take the Assessment for a gap map—or book a walkthrough to see WeaddoOS live.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <button 
                  onClick={openAssessment}
                  className="px-8 py-4 bg-white text-slate-900 font-bold uppercase tracking-widest text-xs hover:bg-indigo-50 transition-colors shadow-xl"
               >
                  Take the Assessment
               </button>
               <a 
                  href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border border-indigo-500 bg-indigo-900/20 text-white font-bold uppercase tracking-widest text-xs hover:bg-indigo-900/40 transition-colors backdrop-blur-sm"
               >
                  Book a Walkthrough
               </a>
            </div>
            <button 
               onClick={() => navigate('/#receipts')} 
               className="mt-12 text-xs font-mono uppercase tracking-widest text-slate-500 hover:text-white transition-colors"
            >
               Back to Receipts
            </button>
         </div>
      </section>
   );
};

export const FiveHospitalBookingCaseStudyPage = () => {
  return (
    <div className="bg-[#020617] min-h-screen font-sans selection:bg-indigo-500 selection:text-white">
       <Hero />
       <Receipt />
       <BeforeState />
       <TheShift />
       <WhatWeDid />
       <Blueprint />
       <VisualEvidence />
       <WhatUnlocked />
       <NextStep />
       <Footer />
    </div>
  );
};
