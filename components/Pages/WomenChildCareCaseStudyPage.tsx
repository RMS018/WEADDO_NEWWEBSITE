import React from 'react';
import { motion } from 'framer-motion';
import { SceneWrapper } from '../SceneWrapper';
import { Footer } from '../Layout/Footer';
import { useAssessment } from '../Assessment/AssessmentContext';
import { useRouter } from '../Router/SimpleRouter';
import { 
  ArrowRight, ArrowLeft, Zap, Activity, TrendingUp, CheckCircle, 
  AlertTriangle, Users, Clock, Layout, Smartphone, Calendar, 
  Database, Link2Off, RefreshCw, Eye, MessageCircle 
} from 'lucide-react';
import { cn } from '../../utils/cn';

const IMG_HERO = "https://images.unsplash.com/photo-1516574187841-693083f69802?q=80&w=2000&auto=format&fit=crop";
const IMG_CHAPTER_A = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2000&auto=format&fit=crop";
const IMG_CHAPTER_B = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop"; 
const IMG_CHAPTER_C = "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2000&auto=format&fit=crop";

// --- SCENE 00: COLD OPEN ---
const Hero = () => {
  const { openAssessment } = useAssessment();
  const { navigate } = useRouter();

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#020617] text-white">
      {/* Visual Background */}
      <div className="absolute inset-0 z-0">
         <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/80 to-transparent z-10" />
         <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10" />
         <img src={IMG_HERO} alt="Healthcare Context" className="w-full h-full object-cover opacity-40 mix-blend-overlay grayscale" />
         
         {/* Blueprint Ticks */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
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
            <div className="inline-block px-3 py-1 bg-indigo-950/50 border border-indigo-500/30 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-300 mb-4">
                RECEIPT 01 — HEALTHCARE CONTINUITY
            </div>
         </motion.div>

         <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-8 max-w-5xl"
         >
            5X patient acquisition. <br/>
            <span className="text-slate-500">Built by fixing what was missing between steps.</span>
         </motion.h1>

         <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl font-light text-slate-200 mb-2 max-w-3xl leading-relaxed"
         >
            A women & child-care hospital network scaled multi-city acquisition by turning fragmented journeys into one continuous flow.
         </motion.p>

         <motion.p 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.4 }}
            className="text-sm font-mono text-indigo-400/60 uppercase tracking-widest mb-10"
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
                className="px-8 py-4 border border-slate-700 text-white font-bold uppercase tracking-widest text-xs hover:border-indigo-500 hover:text-indigo-400 transition-colors backdrop-blur-sm flex items-center gap-2"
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
                   {['22 Hospitals', 'Multi-city', 'Unified Journeys'].map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-600">
                         {tag}
                      </span>
                   ))}
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
                {[
                   { val: "5X", label: "Patient Acquisition Growth" },
                   { val: "3X", label: "Engagement Uplift" },
                   { val: "+45%", label: "Efficiency Improvement" }
                ].map((item, i) => (
                   <div key={i} className="flex flex-col">
                      <div className="text-6xl md:text-7xl font-black tracking-tighter text-indigo-600 mb-2">{item.val}</div>
                      <div className="text-sm font-bold uppercase tracking-widest text-slate-500">{item.label}</div>
                   </div>
                ))}
             </div>

             <div className="mt-12 pt-8 border-t border-dashed border-slate-200 text-center">
                <p className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                   Measured after journey unification and follow-through improvements.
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
       title: "Multi-vertical fragmentation across 3 domains", 
       desc: "Patients hit different sites and different flows—confidence dropped.",
       chip: "~25% decision-stage drop-offs",
       color: "text-rose-500"
    },
    { 
       title: "No structured follow-through after booking", 
       desc: "Booked didn’t mean ready. Reminders weren’t a system.",
       chip: null,
       color: "text-slate-400"
    },
    { 
       title: "Priority services had high bounce", 
       desc: "The website informed, but didn’t guide decisions.",
       chip: "30–35% higher bounce",
       color: "text-rose-500"
    },
    { 
       title: "Post-booking handovers leaked", 
       desc: "Confirmed consultations still slipped through cracks.",
       chip: "Up to 20% leakage",
       color: "text-rose-500"
    },
    { 
       title: "Low agility + visibility", 
       desc: "Slow updates and fragmented tracking slowed optimization.",
       chip: null,
       color: "text-slate-400"
    },
  ];

  return (
    <SceneWrapper className="bg-slate-50 text-slate-900">
       <div className="max-w-6xl w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
             <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-12 leading-none">
                The demand was real. <br/>
                <span className="text-rose-600">The journey wasn’t.</span>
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

          {/* Visual Artifact */}
          <div className="relative h-[400px] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col">
             <div className="bg-slate-50 border-b border-slate-100 p-4 flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">System Load: 98%</span>
                <Activity size={14} className="text-rose-500" />
             </div>
             <div className="flex-1 flex">
                <div className="flex-1 border-r border-slate-100 p-6 flex flex-col items-center justify-center gap-4 bg-rose-50/20">
                   <div className="text-xs font-bold uppercase tracking-widest text-rose-500 mb-4">Standard Way</div>
                   {[...Array(3)].map((_, i) => (
                      <motion.div 
                        key={i}
                        className="w-full h-2 bg-rose-200 rounded-full overflow-hidden"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
                      />
                   ))}
                   <div className="mt-4 text-[10px] text-rose-400 text-center font-mono">SIGNAL LOST</div>
                </div>
                <div className="flex-1 p-6 flex flex-col items-center justify-center gap-4 bg-emerald-50/20">
                   <div className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-4">Weaddo Way</div>
                   {[...Array(3)].map((_, i) => (
                      <motion.div 
                        key={i}
                        className="w-full h-2 bg-emerald-200 rounded-full"
                      >
                         <motion.div 
                           className="h-full bg-emerald-500 rounded-full"
                           animate={{ width: ["0%", "100%"] }}
                           transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
                         />
                      </motion.div>
                   ))}
                   <div className="mt-4 text-[10px] text-emerald-600 text-center font-mono">FLOW STABLE</div>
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
             We didn’t add tools. <br/>
             <span className="text-indigo-500">We added the continuity layer.</span>
          </h2>
       </div>

       <div className="max-w-7xl w-full px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
             { step: "01", title: "ALIGN", desc: "Unify journeys across cities, specialties, and touchpoints—so context carries.", icon: Layout },
             { step: "02", title: "AUTOMATE", desc: "Make follow-through a system: reminders, readiness, routing—always on time.", icon: Zap },
             { step: "03", title: "INTELLIGENTLY ADAPT", desc: "Turn signals into interventions: reduce drop-offs before they happen.", icon: Eye }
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
                <p className="text-slate-400 text-sm leading-relaxed mb-8">{act.desc}</p>
                
                {/* Micro Viz */}
                <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                   <motion.div 
                     className="h-full bg-indigo-500"
                     initial={{ width: 0 }}
                     whileInView={{ width: "100%" }}
                     transition={{ duration: 1.5, delay: 0.5 + i * 0.2 }}
                   />
                </div>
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
       title: "Unified website + app journeys",
       copy: "Aligned journeys so the experience stayed consistent across locations—one path from discovery → booking → visit.",
       img: IMG_CHAPTER_A,
       tags: ["Experience", "Integration", "Data Foundation"]
    },
    {
       title: "A dedicated mobile app experience",
       copy: "Reduced fragmentation and increased engagement by giving patients a unified mobile continuity layer.",
       img: IMG_CHAPTER_B,
       tags: ["Experience", "Automation"]
    },
    {
       title: "Smoother appointment follow-through + visibility",
       copy: "Improved readiness with clearer communication—and gave teams visibility across regions to act faster.",
       img: IMG_CHAPTER_C,
       tags: ["Orchestration", "Intelligence", "Automation"]
    }
  ];

  return (
    <SceneWrapper className="bg-white text-slate-900">
       <div className="max-w-6xl w-full px-6 space-y-20">
          {chapters.map((chap, i) => (
             <div key={i} className={cn("flex flex-col gap-12 items-center", i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row")}>
                <motion.div 
                  className="flex-1 space-y-6"
                  initial={{ opacity: 0, x: i % 2 === 1 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                   <div className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">Chapter 0{i+1}</div>
                   <h3 className="text-3xl font-black uppercase leading-tight">{chap.title}</h3>
                   <p className="text-lg text-slate-600 leading-relaxed">{chap.copy}</p>
                   <div className="flex flex-wrap gap-2 pt-4">
                      {chap.tags.map(tag => (
                         <span key={tag} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-500 border border-slate-200">
                            {tag}
                         </span>
                      ))}
                   </div>
                </motion.div>
                
                <motion.div 
                  className="flex-1 w-full"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                   <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border border-slate-200 group">
                      <div className="absolute inset-0 bg-indigo-900/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                      <img src={chap.img} alt={chap.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                   </div>
                </motion.div>
             </div>
          ))}
       </div>
    </SceneWrapper>
  );
};

export const WomenChildCareCaseStudyPage = () => {
  return (
    <div className="bg-[#020617] min-h-screen font-sans selection:bg-indigo-500 selection:text-white">
       <Hero />
       <Receipt />
       <BeforeState />
       <TheShift />
       <WhatWeDid />
       <Footer />
    </div>
  );
};
