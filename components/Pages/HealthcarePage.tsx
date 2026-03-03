import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, ArrowLeft, Zap, Calendar, Activity, 
  ShieldCheck, Database, Layout, MessageCircle, Workflow, Radio,
  AlertTriangle, Clock, Link2Off, RefreshCw, Eye, Layers, Lock, Server,
  FileText, Users, CheckCircle, Search, AlertCircle
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useAssessment } from '../Assessment/AssessmentContext';
import { useRouter } from '../Router/SimpleRouter';
import { Footer } from '../Layout/Footer';

// --- ASSETS ---
// Cinematic, moody healthcare imagery
const IMG_HERO = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=2000&auto=format&fit=crop"; // Doctor/Patient Context
const IMG_GAP = "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000&auto=format&fit=crop"; // Busy Hospital Corridor

// --- ARTIFACTS ---

const HandoffReceipt = () => {
    const [isCaptured, setIsCaptured] = useState(false);

    return (
        <motion.div 
            className="w-72 bg-white rounded-xl shadow-2xl overflow-hidden font-mono text-[10px] transform rotate-2 border border-slate-200"
            onViewportEnter={() => setIsCaptured(true)}
            viewport={{ margin: "-100px" }}
        >
            <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
                <span className="uppercase tracking-widest font-bold">Handoff Receipt</span>
                <div className={cn("w-2 h-2 rounded-full transition-colors duration-500", isCaptured ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-rose-500 animate-pulse")} />
            </div>
            <div className="p-5 space-y-4">
                <div className="flex justify-between border-b border-dashed border-slate-200 pb-2">
                    <span className="text-slate-400 uppercase tracking-wider">Owner</span>
                    <span className="font-bold text-slate-800">Care Coordinator</span>
                </div>
                <div className="flex justify-between border-b border-dashed border-slate-200 pb-2">
                    <span className="text-slate-400 uppercase tracking-wider">SLA Target</span>
                    <span className="font-bold text-slate-800">15 min</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                    <span className="text-slate-400 uppercase tracking-wider">Context Captured</span>
                    <div className={cn(
                        "px-2 py-1 rounded font-bold uppercase transition-colors duration-700", 
                        isCaptured ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                    )}>
                        {isCaptured ? "YES" : "NO"}
                    </div>
                </div>
            </div>
            <div className="bg-slate-50 p-3 text-center text-slate-400 text-[9px] tracking-[0.2em] uppercase border-t border-slate-100">
                System Timestamp: {new Date().toLocaleTimeString()}
            </div>
        </motion.div>
    );
};

const LeakMap = () => {
    return (
        <div className="relative w-full h-full min-h-[200px] flex items-center justify-center">
            {/* Path */}
            <svg className="absolute inset-0 w-full h-full overflow-visible">
                <motion.path 
                    d="M 50 100 C 150 100 200 50 300 50 C 400 50 450 150 550 150"
                    fill="none"
                    stroke="#334155"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 2 }}
                />
            </svg>
            
            {/* Leak Points */}
            {[0.2, 0.5, 0.8].map((pos, i) => (
                <motion.div
                    key={i}
                    className="absolute w-4 h-4 bg-slate-900 border-2 border-rose-500 rounded-full flex items-center justify-center z-10"
                    style={{ 
                        left: `${pos * 100}%`,
                        top: i === 1 ? '30%' : '70%' // Rough approximation of path positions
                    }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: i * 0.3 }}
                >
                    <motion.div 
                        className="w-full h-full bg-rose-500 rounded-full opacity-50"
                        animate={{ scale: [1, 2], opacity: [0.5, 0] }}
                        transition={{ duration: 1, repeat: Infinity }}
                    />
                </motion.div>
            ))}
            
            <div className="absolute bottom-4 left-4 text-[9px] font-mono text-rose-500 uppercase tracking-widest flex items-center gap-2">
                <AlertCircle size={10} /> Active Leaks Detected
            </div>
        </div>
    );
};

// --- SECTIONS ---

const HC_Hero = () => {
    const { openAssessment } = useAssessment();
    const { navigate } = useRouter();

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#020617] text-white">
            {/* Background Image with Cinematic Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/90 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10" />
                <img src={IMG_HERO} alt="Healthcare Context" className="w-full h-full object-cover opacity-50 mix-blend-overlay" />
                
                {/* Blueprint Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
                
                {/* Soft Pulse Behind Text */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />
            </div>

            {/* HUD Element */}
            <div className="absolute top-24 right-6 md:right-12 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-400">Now Playing • Continuity Layer</span>
            </div>

            {/* Main Content */}
            <div className="relative z-20 max-w-7xl w-full px-6 pt-20">
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <button onClick={() => navigate('/')} className="flex items-center gap-2 text-xs font-mono text-indigo-400 hover:text-white transition-colors uppercase tracking-widest mb-6 group">
                        <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Portals
                    </button>
                    <div className="inline-block px-3 py-1 bg-indigo-950/50 border border-indigo-500/30 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-300 mb-4">
                        Industry Portal — Healthcare
                    </div>
                </motion.div>

                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.8 }}
                    className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-8 max-w-5xl"
                >
                    Built for what’s next <br className="hidden md:block"/> in <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">healthcare.</span><br/>
                    <span className="text-slate-500">Made for what’s missing in patient journeys.</span>
                </motion.h1>

                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    transition={{ delay: 0.3 }}
                    className="max-w-2xl border-l-2 border-indigo-500/30 pl-6 mb-10"
                >
                    <h2 className="text-xl md:text-2xl font-light text-slate-200 mb-2">
                        Healthcare doesn’t need more tools. It needs one layer that connects them.
                    </h2>
                    <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                        When care spans departments and channels, continuity becomes the product.
                        WeaddoOS sits above your current stack to connect journeys, workflows, and data—so care feels continuous and operations run clean.
                    </p>
                </motion.div>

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

                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="mt-12 flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-indigo-500/60"
                >
                    <Zap size={12} /> WeaddoOS Aligns → Automates → Intelligently Adapts
                </motion.div>
            </div>
        </section>
    );
};

const HC_TheGap = () => {
    const cards = [
        {
            title: "Disconnected Information",
            text: "Patient context lives in HIS/EMR/CRM/labs/apps—so teams see different truths.",
            cause: "Repeat questions. Repeat work. Delayed decisions.",
            icon: Database
        },
        {
            title: "Personalization Lag",
            text: "When signals aren’t connected, follow-ups miss timing and intent.",
            cause: "No-shows. Drop-offs. Low trust.",
            icon: Clock
        },
        {
            title: "Manual Handoffs",
            text: "Appointments, billing, and follow-ups depend on manual coordination.",
            cause: "Turnaround stretches. Ownership blurs.",
            icon: Users
        },
        {
            title: "Hard Change",
            text: "Every integration takes longer as systems age—and improvement slows down.",
            cause: "Teams avoid change. Journeys stay broken.",
            icon: Lock
        },
        {
            title: "Rising Expectations",
            text: "Patients expect app-like simplicity—yet silos make experiences fragile.",
            cause: "Inconsistent experiences across locations and channels.",
            icon: Activity
        }
    ];

    return (
        <section className="relative py-32 bg-slate-50 overflow-hidden text-slate-900">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row gap-16 mb-20">
                    <div className="flex-1">
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-6"
                        >
                            The cost of fragmentation isn’t inefficiency. <br/>
                            <span className="text-rose-600">It’s broken continuity.</span>
                        </motion.h2>
                        <p className="text-xl text-slate-600 max-w-xl leading-relaxed">
                            Digitized isn’t connected enough—and patients feel the gaps.
                            Most journeys break between systems, teams, and handoffs.
                        </p>
                    </div>
                    {/* Visual: Handoff Receipt Artifact */}
                    <div className="flex-1 flex items-center justify-center relative min-h-[300px]">
                        <div className="absolute inset-0 bg-slate-200/50 rounded-3xl overflow-hidden">
                             <img src={IMG_GAP} alt="Fragmentation" className="w-full h-full object-cover opacity-40 grayscale mix-blend-multiply" />
                        </div>
                        <div className="relative z-10">
                            <HandoffReceipt />
                        </div>
                    </div>
                </div>

                {/* Gap Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {cards.map((card, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg shadow-slate-200/50 flex flex-col justify-between hover:border-rose-200 hover:shadow-rose-100 transition-all group"
                        >
                            <div>
                                <div className="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500 mb-4 group-hover:scale-110 transition-transform">
                                    <card.icon size={20} />
                                </div>
                                <h3 className="font-bold text-slate-900 leading-tight mb-3">{card.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed mb-4">{card.text}</p>
                            </div>
                            <div className="pt-4 border-t border-slate-100">
                                <span className="text-[9px] font-bold uppercase tracking-widest text-rose-500 block mb-1">Causes</span>
                                <span className="text-xs font-medium text-slate-700">{card.cause}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const HC_UnifyingLayer = () => {
    const pillars = [
        { title: "Patient Experience", desc: "One consistent experience from booking to follow-up across digital and assisted touchpoints.", icon: Layout },
        { title: "Automation", desc: "Reminders, follow-ups, and workflows run on time—reducing manual effort and missed steps.", icon: Zap },
        { title: "Intelligence", desc: "Journey visibility that turns signals into action—before drop-offs happen.", icon: Eye },
        { title: "Integrations", desc: "Existing systems work as one—context flows without duplicate entry.", icon: Link2Off }, // Using Link2Off as 'Bridge' metaphor visual
        { title: "Content & Knowledge", desc: "One source of truth for patient education, assets, and communication across teams.", icon: FileText },
        { title: "Data Foundation", desc: "Unified profiles and outcome trails—so insights are grounded and measurable.", icon: Database }
    ];

    return (
        <section className="py-32 bg-[#0B1120] text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#1e293b_0%,#0B1120_60%)]" />
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <span className="text-indigo-400 font-mono text-xs font-bold uppercase tracking-widest mb-4 block">What WeaddoOS Is</span>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
                        The unifying layer above your healthcare stack.
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        WeaddoOS connects experience, automation, and intelligence into one execution layer. 
                        So every patient step inherits context—and every team operates on the same reality.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pillars.map((pillar, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-slate-900/50 border border-white/10 p-8 rounded-2xl hover:bg-slate-800/80 hover:border-indigo-500/50 transition-all group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center text-indigo-400 mb-6 group-hover:bg-indigo-900/20 group-hover:text-white transition-colors shadow-lg">
                                <pillar.icon strokeWidth={1.5} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-300 transition-colors">{pillar.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{pillar.desc}</p>
                        </motion.div>
                    ))}
                </div>
                
                <div className="mt-16 text-center text-xs font-mono text-slate-600 uppercase tracking-widest">
                    Built for what's next. Made for what's missing: continuity.
                </div>
            </div>
        </section>
    );
};

const HC_Bottlenecks = () => {
    const tiles = [
        { title: "Broken Patient Handoffs", desc: "Information drops between teams—causing delays, rework, and frustration.", icon: Link2Off },
        { title: "No-shows & Reschedules", desc: "Missed reminders and unclear next steps quietly erode capacity.", icon: Calendar },
        { title: "Website Doesn't Convert", desc: "Enquiries come in, but follow-through breaks before booking.", icon: Layout },
        { title: "Systems Don't Sync", desc: "Silos force manual updates and duplicate work daily.", icon: RefreshCw },
        { title: "Generic Follow-ups", desc: "Same message to everyone—missed timing, missed intent.", icon: MessageCircle },
        { title: "OPD–IPD Transitions", desc: "Transitions rely on paperwork and people—slowing care.", icon: Activity },
        { title: "No Journey Visibility", desc: "Teams can't see where patients drop or why journeys stall.", icon: Eye },
        { title: "Too Many Vendors", desc: "Tool sprawl creates overlap, confusion, and coordination overhead.", icon: Layers }
    ];

    return (
        <section className="py-32 bg-[#F0F5FA] relative">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
                <div className="lg:col-span-4">
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-6">
                        Start where leakage is highest. <br/>
                        <span className="text-indigo-600">Scale where impact compounds.</span>
                    </h2>
                    <p className="text-slate-600 mb-8 leading-relaxed">
                        Everyday bottlenecks teams face—solved by connecting journeys, automation, and intelligence into one layer.
                    </p>
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xl h-64 relative overflow-hidden">
                        <div className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-widest text-slate-400">Leakage Map</div>
                        <LeakMap />
                    </div>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tiles.map((tile, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-indigo-300 transition-colors flex gap-4 group">
                            <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-colors shrink-0">
                                <tile.icon size={18} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide mb-1">{tile.title}</h3>
                                <p className="text-xs text-slate-500 leading-relaxed">{tile.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const HC_Modules = () => {
    const modules = [
        { title: "Patient Portal", desc: "Registration, check-ins, reports access, follow-ups, feedback—one experience." },
        { title: "Appointment Engine", desc: "Multi-location scheduling, slot sync, reminders, reschedules—booking journeys that don’t break." },
        { title: "Engagement Automation", desc: "WhatsApp/SMS/Email/App nudges for prep, reminders, follow-ups, care continuity." },
        { title: "Workflow Automation", desc: "Tasks, SLAs, escalations, closures—so operational issues stop repeating." },
        { title: "Unified Patient Profile", desc: "Identity resolution across systems—one connected view across departments." },
        { title: "Decision Intelligence", desc: "Journey visibility, segmentation, insights—so teams act on reality, not assumptions." }
    ];

    return (
        <section className="py-32 bg-slate-900 text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 text-center mb-20">
                <h2 className="text-3xl md:text-4xl font-black mb-4">What’s inside WeaddoOS for healthcare</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    You don’t need another set of disconnected tools. You need a system that connects what you already have.
                </p>
            </div>
            
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {modules.map((mod, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex gap-4 items-start p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                    >
                        <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-white font-bold text-xs shrink-0">
                            0{i+1}
                        </div>
                        <div className="text-left">
                            <h3 className="font-bold text-lg mb-2">{mod.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{mod.desc}</p>
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className="mt-16 text-center text-xs font-mono uppercase tracking-widest text-indigo-500/50">
                Unify the journey first. Then scale the intelligence.
            </div>
        </section>
    );
};

const HC_Adoption = () => {
    const steps = [
        { title: "System Readiness Review", text: "Map systems, journeys, identity, and where experience breaks.", chip: "Readiness score + gap map" },
        { title: "Journey Blueprint", text: "Select the first 2–3 journeys to unify (appointments, reports, follow-ups).", chip: "OS architecture + rollout plan" },
        { title: "Integrate & Activate", text: "Connect systems, launch portal + automation, unify touchpoints.", chip: "Live journeys + outcomes" },
        { title: "Optimize & Scale", text: "Add intelligence, segmentation, and workflow automation across departments.", chip: "Continuous improvement loops" }
    ];

    return (
        <section className="py-32 bg-white text-slate-900 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-20">
                    <h2 className="text-4xl font-black tracking-tight mb-4">How adoption works</h2>
                    <p className="text-slate-500 text-xl">Adopt without disruption. Prove value early. Expand with confidence.</p>
                </div>

                <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Progress Rail (Background) */}
                    <div className="absolute top-8 left-0 right-0 h-0.5 bg-slate-100 hidden md:block" />
                    <motion.div 
                        className="absolute top-8 left-0 h-0.5 bg-indigo-500 hidden md:block origin-left" 
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        transition={{ duration: 2, ease: "circOut" }}
                    />

                    {steps.map((step, i) => (
                        <div key={i} className="relative z-10 group">
                            <div className="w-16 h-16 bg-white border-4 border-slate-50 rounded-full flex items-center justify-center text-xl font-black text-slate-300 mb-6 group-hover:border-indigo-100 group-hover:text-indigo-600 transition-colors shadow-sm">
                                {i+1}
                            </div>
                            <h3 className="text-lg font-bold uppercase tracking-tight mb-3 group-hover:text-indigo-700 transition-colors">{step.title}</h3>
                            <p className="text-sm text-slate-500 leading-relaxed mb-4">{step.text}</p>
                            <span className="inline-block px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider rounded border border-slate-200">
                                {step.chip}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const HC_Stack = () => {
    return (
        <section className="py-32 bg-[#0B1120] border-t border-white/5 text-white">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-20">
                <div className="flex-1">
                    <h2 className="text-3xl font-black mb-6">Works with your existing stack</h2>
                    <p className="text-slate-400 mb-8 leading-relaxed">
                        Connect CRM, HIS/EMR/EHR, LIMS, billing, and communication gateways—without ripping anything out.
                    </p>
                    <div className="flex flex-wrap gap-3">
                        {['HIS/EMR/EHR', 'CRM', 'LIMS/Diagnostics', 'Billing/ERP', 'Communication Gateways', 'Data & Analytics'].map(tag => (
                            <span key={tag} className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-medium text-slate-300">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="flex-1 bg-slate-900 rounded-2xl p-8 border border-white/5">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400 mb-6 flex items-center gap-2">
                        <Lock size={14} /> Designed for Trust
                    </h3>
                    <ul className="space-y-4">
                        {[
                            "Role-based access control (RBAC)",
                            "Audit trails for actions and changes",
                            "Consent-aware data movement",
                            "Secure API-based integration patterns"
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                                <CheckCircle size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

const HC_Proof = () => {
    const studies = [
        { title: "Women & Child Care Hospital Network", result: "Acquisition growth" },
        { title: "Multi-specialty Hospital Network", result: "Scale with continuity" },
        { title: "Oncology Network", result: "Efficiency lift" }
    ];

    return (
        <section className="py-32 bg-[#F0F5FA] border-t border-slate-200">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-black text-slate-900 mb-4">Impact isn’t more tools. It’s measurable lift.</h2>
                    <p className="text-slate-500">See how healthcare teams stabilized journeys under real load.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {studies.map((study, i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform cursor-pointer group">
                            <h3 className="font-bold text-lg text-slate-900 mb-2">{study.title}</h3>
                            <div className="text-indigo-600 text-sm font-bold uppercase tracking-wider mb-6">{study.result}</div>
                            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 group-hover:text-indigo-600 transition-colors uppercase tracking-widest">
                                View Case Study <ArrowRight size={12} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const HC_Closing = () => {
    const { openAssessment } = useAssessment();
    return (
        <section className="py-32 bg-indigo-600 text-white text-center">
            <div className="max-w-3xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Ready to see what’s missing in your patient journey?</h2>
                <p className="text-indigo-100 text-lg mb-10 max-w-xl mx-auto">
                    Take the Assessment for a clear gap map—or book a walkthrough to see WeaddoOS in action.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                     <button 
                        onClick={openAssessment}
                        className="px-8 py-4 bg-white text-indigo-900 font-bold uppercase tracking-widest text-xs hover:bg-indigo-50 transition-colors shadow-xl"
                    >
                        Take the Assessment
                    </button>
                    <a 
                        href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 border border-indigo-400 bg-indigo-700/50 text-white font-bold uppercase tracking-widest text-xs hover:bg-indigo-700 transition-colors backdrop-blur-sm"
                    >
                        Book a Walkthrough
                    </a>
                </div>
            </div>
        </section>
    );
};

export const HealthcarePage = () => {
    return (
        <div className="bg-[#020617] min-h-screen font-sans selection:bg-indigo-500 selection:text-white">
            <HC_Hero />
            <HC_TheGap />
            <HC_UnifyingLayer />
            <HC_Bottlenecks />
            <HC_Modules />
            <HC_Adoption />
            <HC_Stack />
            <HC_Proof />
            <HC_Closing />
            <Footer />
        </div>
    );
};
