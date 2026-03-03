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
  ShoppingBag, Layers, GitMerge, Glasses, ScanEye, Microscope, Share2
} from 'lucide-react';
import { cn } from '../../utils/cn';

// Cinematic Imagery
// Using a high-contrast image of an eye/contact lens context
const IMG_HERO = "https://images.unsplash.com/photo-1589828236378-5964972a44df?q=80&w=2000&auto=format&fit=crop"; 
const IMG_APPROACH = "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2000&auto=format&fit=crop"; // Strategy / Workshop

// --- SCENE 00: COLD OPEN ---
const Hero = () => {
  const { openAssessment } = useAssessment();
  const { navigate } = useRouter();

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#020617] text-white">
      {/* Visual Background */}
      <div className="absolute inset-0 z-0">
         {/* Gradients to ensure text readability */}
         <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/90 to-transparent z-10" />
         <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10" />
         
         {/* Hero Image - adjusted opacity and blend mode for visibility */}
         <img 
            src={IMG_HERO} 
            alt="Eyecare Context" 
            className="w-full h-full object-cover opacity-40 mix-blend-screen" 
         />
         
         {/* Blueprint Ticks */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
      </div>

      {/* Top Right Chip */}
      <div className="absolute top-24 right-6 md:right-12 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-cyan-400">NOW PLAYING • CONTINUITY UNDER GROWTH</span>
      </div>

      <div className="relative z-20 max-w-7xl w-full px-6 pt-20">
         <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
         >
            <button onClick={() => navigate('/')} className="flex items-center gap-2 text-xs font-mono text-cyan-400 hover:text-white transition-colors uppercase tracking-widest mb-6 group">
                <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Proof
            </button>
            <div className="inline-block px-3 py-1 bg-cyan-950/50 border border-cyan-500/30 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-300 mb-4">
                RECEIPT 03 — EYECARE CONTINUITY
            </div>
         </motion.div>

         <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-8 max-w-5xl"
         >
            177% growth. <br/>
            <span className="text-slate-500">Built by fixing what was missing between stages.</span>
         </motion.h1>

         <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl font-light text-slate-200 mb-2 max-w-3xl leading-relaxed"
         >
            An eye-health product brand scaled in a competitive market by turning fragmented lifecycle stages into one continuous flow.
         </motion.p>

         <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.4 }}
            className="text-sm font-mono text-cyan-400/60 uppercase tracking-widest mb-10"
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
                className="px-8 py-4 bg-white text-slate-900 font-bold uppercase tracking-widest text-xs hover:bg-cyan-50 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
                Take the Assessment
            </button>
            <a 
                href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-slate-700 text-white font-bold uppercase tracking-widest text-xs hover:border-cyan-500 hover:text-cyan-400 transition-colors backdrop-blur-sm flex items-center gap-2"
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
                   {['Health & Wellness', 'India', 'Lifecycle Unification'].map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-600">
                         {tag}
                      </span>
                   ))}
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                {[
                   { val: "177%", label: "Industry-leading Growth" },
                   { val: "2X", label: "Engagement" },
                   { val: "5X", label: "Leap in Automation Efficiency" }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col">
                      <div className="text-5xl md:text-7xl font-black tracking-tighter text-cyan-600 mb-2">{item.val}</div>
                      <div className="text-sm font-bold uppercase tracking-widest text-slate-500">{item.label}</div>
                   </div>
                ))}
             </div>

             <div className="mt-12 pt-8 border-t border-dashed border-slate-200 text-center">
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                   Measured after orchestration, automation, and signal-led tuning went live.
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
       title: "Lifecycle fragmentation", 
       desc: "Awareness, purchase, and post-purchase lived in separate systems.",
       chip: "Journey resets",
       color: "text-rose-500"
    },
    { 
       title: "Catalog scaling friction", 
       desc: "As the product catalog grew, discovery and decision-making slowed.",
       chip: "Drop-offs rise",
       color: "text-slate-400"
    },
    { 
       title: "Outdated systems + data protection pressure", 
       desc: "Systems constrained CX upgrades and increased compliance anxiety.",
       chip: "Change resisted",
       color: "text-rose-500"
    },
    { 
       title: "Partner loyalty dilemmas", 
       desc: "Partners needed consistent enablement and follow-through.",
       chip: "Momentum breaks",
       color: "text-slate-400"
    },
    { 
       title: "Acquisition and retention leakage", 
       desc: "Growth efforts existed, but follow-through wasn’t a system.",
       chip: "Repeat intent leaks",
       color: "text-rose-500"
    },
  ];

  return (
    <SceneWrapper className="bg-slate-50 text-slate-900">
       <div className="max-w-6xl w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
             <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-12 leading-none">
                Demand was there. <br/>
                <span className="text-rose-600">Continuity wasn’t.</span>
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

          {/* Visual Artifact: Fragmentation Meter */}
          <div className="relative h-[400px] bg-slate-900 rounded-3xl shadow-2xl border border-slate-700 overflow-hidden flex flex-col items-center justify-center p-8">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#be185d_0%,transparent_70%)] opacity-20" />
             
             <div className="relative z-10 w-full max-w-xs space-y-8">
                <div className="text-center">
                   <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-2">Illustrative</div>
                   <h3 className="text-white font-bold uppercase tracking-widest text-sm">Fragmentation Meter</h3>
                </div>

                {/* Meter Visual */}
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                   <motion.div 
                     className="h-full bg-gradient-to-r from-rose-500 via-amber-500 to-rose-500"
                     initial={{ width: "30%" }}
                     whileInView={{ width: "92%" }}
                     transition={{ duration: 2, ease: "easeInOut" }}
                   />
                </div>

                <div className="flex justify-between text-[9px] font-mono font-bold uppercase tracking-wider text-slate-500">
                   <span>Disconnected</span>
                   <span>Strained</span>
                   <span className="text-rose-400">Fragmenting</span>
                </div>

                <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700 backdrop-blur-sm">
                   <div className="flex items-center gap-3 mb-2">
                      <Link2Off size={16} className="text-rose-500" />
                      <span className="text-xs text-slate-300 font-bold">Lifecycle Break</span>
                   </div>
                   <div className="space-y-1">
                      <div className="h-1 bg-slate-700 rounded-full w-full" />
                      <div className="h-1 bg-slate-700 rounded-full w-1/3" />
                   </div>
                </div>
             </div>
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
             We didn’t replace their stack. <br/>
             <span className="text-cyan-500">We added the operating layer.</span>
          </h2>
       </div>

       <div className="max-w-7xl w-full px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
             { step: "01", title: "ALIGN", copy: "Connect lifecycle stages so context carries forward.", bullets: ["Unified identity + intent thread", "Consistent experience across touchpoints"], icon: Layers },
             { step: "02", title: "AUTOMATE", copy: "Turn follow-through into a system.", bullets: ["Trigger-based routing and nudges", "Less manual coordination"], icon: Zap },
             { step: "03", title: "INTELLIGENTLY ADAPT", copy: "Use signals to tune what happens next.", bullets: ["Engagement signals → interventions", "Learning loops that compound"], icon: Eye }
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
                <div className="text-4xl font-black text-cyan-600 mb-4 font-mono">{act.step}</div>
                <h3 className="text-xl font-bold uppercase mb-4 text-white">{act.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{act.copy}</p>
                <ul className="space-y-2 mb-8">
                   {act.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs font-mono text-slate-500 uppercase tracking-wide">
                         <div className="w-1 h-1 bg-cyan-500 rounded-full" /> {b}
                      </li>
                   ))}
                </ul>
                
                {/* Micro Viz */}
                <svg className="w-full h-12 stroke-cyan-500/50" fill="none" strokeWidth="2">
                   <motion.path 
                     d="M0,24 Q50,48 100,24 T200,24"
                     initial={{ pathLength: 0 }}
                     whileInView={{ pathLength: 1 }}
                     transition={{ duration: 2, delay: 0.5 + i * 0.5 }}
                   />
                </svg>
             </motion.div>
          ))}
       </div>
    </SceneWrapper>
  );
};

// --- SCENE 04: WHAT WE DID ---
const WhatWeDid = () => {
  const chapters = [
    {
       title: "In-depth Workshop & Audit",
       copy: "Mapped lifecycle breakpoints and the systems causing resets.",
       unlocked: "A clear gap map and a priority blueprint.",
       chips: ["Data Foundation", "Experience"]
    },
    {
       title: "Integration of Advanced MarTech Stack",
       copy: "Connected tooling so context moved without duplication.",
       unlocked: "Stack coherence without rip-and-replace.",
       chips: ["Integration", "Orchestration"]
    },
    {
       title: "Strategic Media Planning & Orchestration",
       copy: "Aligned demand capture with an experience that can carry intent forward.",
       unlocked: "Acquisition that doesn’t leak mid-journey.",
       chips: ["Experience", "Automation"]
    },
    {
       title: "Leveraging AI & Analytics",
       copy: "Converted signals into action—what to change, when to intervene.",
       unlocked: "Continuous tuning without dashboard fatigue.",
       chips: ["Intelligence", "Data Foundation"]
    }
  ];

  return (
    <SceneWrapper className="bg-white text-slate-900">
       <div className="max-w-6xl w-full px-6">
          <SectionTitle subtitle="Approach">
             Four moves that turned <br/> growth into flow
          </SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
             {chapters.map((chap, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="border border-slate-200 p-8 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all group"
                >
                   <div className="text-xs font-bold uppercase tracking-widest text-cyan-600 mb-4">Move 0{i+1}</div>
                   <h3 className="text-2xl font-black uppercase mb-4 leading-tight">{chap.title}</h3>
                   <p className="text-slate-600 mb-6 leading-relaxed">{chap.copy}</p>
                   
                   <div className="bg-white border border-slate-100 p-4 rounded-xl mb-6">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block mb-1">Unlocked</span>
                      <span className="font-bold text-slate-900">{chap.unlocked}</span>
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
      { name: "Data Foundation", desc: "Outcome trail across lifecycle" },
      { name: "Integration", desc: "Tools connected, context preserved" },
      { name: "Orchestration", desc: "Ownership + timing across stages" },
      { name: "Automation", desc: "Triggers that keep momentum alive" },
      { name: "Experience", desc: "Consistent journey across touchpoints" },
      { name: "Intelligence", desc: "Signals → decisions → improvements" }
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
                  className="bg-slate-900 border border-white/10 p-6 rounded-xl hover:border-cyan-500/50 hover:bg-slate-800 transition-all cursor-default group"
               >
                  <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-cyan-500 mb-4 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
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
      { label: "Before: fragmented lifecycle", icon: Link2Off, color: "text-rose-500" },
      { label: "After: one continuity thread", icon: GitMerge, color: "text-emerald-500" },
      { label: "Before: catalog complexity friction", icon: Search, color: "text-rose-500" },
      { label: "After: guided discovery", icon: ScanEye, color: "text-emerald-500" },
      { label: "Before: manual follow-through", icon: Share2, color: "text-rose-500" },
      { label: "After: automated momentum + signals", icon: RefreshCw, color: "text-emerald-500" },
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
      "177% growth followed when lifecycle stages stopped resetting.",
      "2X engagement rose when journeys stayed coherent.",
      "5X automation efficiency came from turning follow-through into a system.",
      "Partners gained momentum with clearer enablement and consistency."
   ];

   return (
      <SceneWrapper className="bg-slate-50 border-t border-slate-200">
         <div className="max-w-4xl w-full px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-12 uppercase tracking-tight">
               Growth came from fewer leaks—<br/> <span className="text-cyan-600">at every stage.</span>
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
               Want continuity under <br/> real growth?
            </h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
               Take the Assessment for a clear gap map—or book a walkthrough to see WeaddoOS live.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
               <button 
                  onClick={openAssessment}
                  className="px-8 py-4 bg-white text-slate-900 font-bold uppercase tracking-widest text-xs hover:bg-cyan-50 transition-colors shadow-xl"
               >
                  Take the Assessment
               </button>
               <a 
                  href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 border border-cyan-500 bg-cyan-900/20 text-white font-bold uppercase tracking-widest text-xs hover:bg-cyan-900/40 transition-colors backdrop-blur-sm"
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

export const EyecareGrowthCaseStudyPage = () => {
  return (
    <div className="bg-[#020617] min-h-screen font-sans selection:bg-cyan-500 selection:text-white">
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
