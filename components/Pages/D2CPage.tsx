import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, ArrowLeft, Zap, Calendar, Activity, 
  ShieldCheck, Database, Layout, MessageCircle, Workflow, Radio,
  AlertTriangle, Clock, Link2Off, RefreshCw, Eye, Layers, Lock, Server,
  FileText, Users, CheckCircle, Search, AlertCircle, ShoppingBag, Package, Truck, CreditCard, Heart
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useAssessment } from '../Assessment/AssessmentContext';
import { useRouter } from '../Router/SimpleRouter';
import { Footer } from '../Layout/Footer';

// --- ASSETS ---
// Cinematic, moody D2C imagery
const IMG_HERO = "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=2000&auto=format&fit=crop"; // Warehouse/Logistics Scale
const IMG_GAP = "https://images.unsplash.com/photo-1556740758-90de27424782?q=80&w=2000&auto=format&fit=crop"; // Checkout/Payment Context

// --- ARTIFACTS ---

const JourneyReceipt = () => {
    const [isCaptured, setIsCaptured] = useState(false);

    return (
        <motion.div 
            className="w-72 bg-white rounded-xl shadow-2xl overflow-hidden font-mono text-[10px] transform -rotate-2 border border-slate-200"
            onViewportEnter={() => setIsCaptured(true)}
            viewport={{ margin: "-100px" }}
        >
            <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
                <span className="uppercase tracking-widest font-bold">Journey Receipt</span>
                <div className={cn("w-2 h-2 rounded-full transition-colors duration-500", isCaptured ? "bg-emerald-400 shadow-[0_0_8px_#34d399]" : "bg-rose-500 animate-pulse")} />
            </div>
            <div className="p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-dashed border-slate-200 pb-2">
                    <span className="text-slate-400 uppercase tracking-wider">Intent Captured</span>
                    <div className={cn(
                        "px-2 py-1 rounded font-bold uppercase transition-colors duration-700", 
                        isCaptured ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                    )}>
                        {isCaptured ? "YES" : "NO"}
                    </div>
                </div>
                <div className="flex justify-between border-b border-dashed border-slate-200 pb-2">
                    <span className="text-slate-400 uppercase tracking-wider">Next Step</span>
                    <span className="font-bold text-slate-800">Checkout Recovery</span>
                </div>
                <div className="flex justify-between pt-1">
                    <span className="text-slate-400 uppercase tracking-wider">Owner</span>
                    <span className="font-bold text-slate-800">Auto-Agent</span>
                </div>
            </div>
            <div className="bg-slate-50 p-3 text-center text-slate-400 text-[9px] tracking-[0.2em] uppercase border-t border-slate-100">
                Session ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}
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
                    d="M 50 150 C 150 150 200 50 350 50 C 450 50 500 150 600 150"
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
            {[0.25, 0.5, 0.75].map((pos, i) => (
                <motion.div
                    key={i}
                    className="absolute w-4 h-4 bg-slate-900 border-2 border-rose-500 rounded-full flex items-center justify-center z-10"
                    style={{ 
                        left: `${pos * 100}%`,
                        top: i === 1 ? '30%' : '70%' 
                    }}
                    initial={{ scale: 0 }}
                    whileInView={{ 
                        scale: 1,
                        borderColor: '#10b981', // turns green
                        backgroundColor: '#064e3b'
                    }}
                    transition={{ delay: i * 0.5, duration: 0.5 }}
                >
                    <motion.div 
                        className="w-full h-full rounded-full"
                        initial={{ backgroundColor: '#f43f5e' }}
                        whileInView={{ backgroundColor: '#10b981' }}
                        transition={{ delay: i * 0.5, duration: 0.5 }}
                    />
                </motion.div>
            ))}
            
            <div className="absolute bottom-4 left-4 text-[9px] font-mono text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                <Activity size={10} /> Leakage Sealed
            </div>
        </div>
    );
};

// --- SECTIONS ---

const D2C_Hero = () => {
    const { openAssessment } = useAssessment();
    const { navigate } = useRouter();

    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#020617] text-white">
            {/* Background Image with Cinematic Overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/90 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10" />
                <img src={IMG_HERO} alt="D2C Context" className="w-full h-full object-cover opacity-40 mix-blend-overlay" />
                
                {/* Blueprint Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
                
                {/* Soft Accent Bloom (Pink/Purple for D2C) */}
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[800px] h-[800px] bg-pink-500/10 blur-[120px] rounded-full pointer-events-none" />
            </div>

            {/* HUD Element */}
            <div className="absolute top-24 right-6 md:right-12 z-20 flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse" />
                <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-pink-400">Now Playing • Conversion Continuity</span>
            </div>

            {/* Main Content */}
            <div className="relative z-20 max-w-7xl w-full px-6 pt-20">
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <button onClick={() => navigate('/')} className="flex items-center gap-2 text-xs font-mono text-pink-400 hover:text-white transition-colors uppercase tracking-widest mb-6 group">
                        <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Portals
                    </button>
                    <div className="inline-block px-3 py-1 bg-pink-950/50 border border-pink-500/30 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-pink-300 mb-4">
                        Industry Portal — D2C
                    </div>
                </motion.div>

                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.8 }}
                    className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-8 max-w-5xl"
                >
                    Built for what’s next <br className="hidden md:block"/> in <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-indigo-400">D2C.</span><br/>
                    <span className="text-slate-500">Made for what’s missing in conversion and retention.</span>
                </motion.h1>

                <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    transition={{ delay: 0.3 }}
                    className="max-w-2xl border-l-2 border-pink-500/30 pl-6 mb-10"
                >
                    <h2 className="text-xl md:text-2xl font-light text-slate-200 mb-2">
                        Growth breaks when context doesn’t carry from click to checkout to repeat.
                    </h2>
                    <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                        WeaddoOS connects store, support, and fulfillment into one execution layer.
                        Every journey step inherits intent—so you stop losing customers between tools and teams.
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
                        className="px-8 py-4 bg-white text-slate-900 font-bold uppercase tracking-widest text-xs hover:bg-pink-50 transition-all shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                    >
                        Take the Assessment
                    </button>
                    <a 
                        href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 border border-slate-700 text-white font-bold uppercase tracking-widest text-xs hover:border-pink-500 hover:text-pink-400 transition-colors backdrop-blur-sm flex items-center gap-2"
                    >
                        <Calendar size={14} /> Book a Walkthrough
                    </a>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="mt-12 flex items-center gap-3 text-[10px] font-mono uppercase tracking-widest text-pink-500/60"
                >
                    <Zap size={12} /> WeaddoOS Aligns → Automates → Intelligently Adapts
                </motion.div>
            </div>
        </section>
    );
};

const D2C_TheGap = () => {
    const cards = [
        {
            title: "Intent evaporates",
            text: "Campaign intent doesn’t follow the customer into the store experience.",
            cause: "High traffic. Low conversion.",
            icon: Search
        },
        {
            title: "Operating in Silos",
            text: "Marketing, support, and fulfillment optimize locally—customers feel the seams.",
            cause: "Inconsistent experience. Low trust.",
            icon: Users
        },
        {
            title: "Support Tax",
            text: "Issues are handled without full context, and churn becomes the default.",
            cause: "Refunds ↑. Repeat ↓.",
            icon: MessageCircle
        },
        {
            title: "Fulfillment Anxiety",
            text: "Status messages go out, but momentum isn’t managed.",
            cause: "WISMO load ↑. Anxiety ↑.",
            icon: Truck
        },
        {
            title: "Retention Guesswork",
            text: "Broad campaigns replace state-based journeys.",
            cause: "CAC pressure. LTV stalls.",
            icon: RefreshCw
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
                            The customer journey doesn’t break at checkout. <br/>
                            <span className="text-pink-600">It breaks at handoffs.</span>
                        </motion.h2>
                        <p className="text-xl text-slate-600 max-w-xl leading-relaxed">
                            Ads create intent. Operations decide outcomes. Most stacks don’t connect the two.
                        </p>
                    </div>
                    {/* Visual: Journey Receipt Artifact */}
                    <div className="flex-1 flex items-center justify-center relative min-h-[300px]">
                        <div className="absolute inset-0 bg-slate-200/50 rounded-3xl overflow-hidden">
                             <img src={IMG_GAP} alt="Fragmentation" className="w-full h-full object-cover opacity-40 grayscale mix-blend-multiply" />
                        </div>
                        <div className="relative z-10">
                            <JourneyReceipt />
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
                            className="bg-white p-6 rounded-xl border border-slate-200 shadow-lg shadow-slate-200/50 flex flex-col justify-between hover:border-pink-200 hover:shadow-pink-100 transition-all group"
                        >
                            <div>
                                <div className="w-10 h-10 rounded-lg bg-pink-50 flex items-center justify-center text-pink-500 mb-4 group-hover:scale-110 transition-transform">
                                    <card.icon size={20} />
                                </div>
                                <h3 className="font-bold text-slate-900 leading-tight mb-3">{card.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed mb-4">{card.text}</p>
                            </div>
                            <div className="pt-4 border-t border-slate-100">
                                <span className="text-[9px] font-bold uppercase tracking-widest text-pink-500 block mb-1">Impact</span>
                                <span className="text-xs font-medium text-slate-700">{card.cause}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const D2C_UnifyingLayer = () => {
    const pillars = [
        { title: "Experience", desc: "Consistent journeys across store, chat, email, WhatsApp, and support.", icon: Layout },
        { title: "Automation", desc: "Cart recovery, order updates, nudges, routing—triggered on time.", icon: Zap },
        { title: "Intelligence", desc: "Detect churn risk early. Tune next best actions.", icon: Eye },
        { title: "Integrations", desc: "Connect existing tools—no rip-and-replace.", icon: Link2Off },
        { title: "Content & Knowledge", desc: "Unified answers, policies, and message logic.", icon: FileText },
        { title: "Data Foundation", desc: "Events + outcomes trail from click to repeat.", icon: Database }
    ];

    return (
        <section className="py-32 bg-[#0B1120] text-white overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#3730a3_0%,#0B1120_60%)]" />
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <span className="text-pink-400 font-mono text-xs font-bold uppercase tracking-widest mb-4 block">What WeaddoOS Is</span>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">
                        The continuity layer above your D2C stack.
                    </h2>
                    <p className="text-slate-400 text-lg leading-relaxed">
                        WeaddoOS unifies identity, timing, and handoffs across store, support, and fulfillment.
                        So customers move forward instead of starting over.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pillars.map((pillar, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-slate-900/50 border border-white/10 p-8 rounded-2xl hover:bg-slate-800/80 hover:border-pink-500/50 transition-all group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center text-pink-400 mb-6 group-hover:bg-pink-900/20 group-hover:text-white transition-colors shadow-lg">
                                <pillar.icon strokeWidth={1.5} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 group-hover:text-pink-300 transition-colors">{pillar.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed">{pillar.desc}</p>
                        </motion.div>
                    ))}
                </div>
                
                <div className="mt-16 text-center text-xs font-mono text-slate-600 uppercase tracking-widest">
                    Unify the journey first. Then scale the intelligence.
                </div>
            </div>
        </section>
    );
};

const D2C_Bottlenecks = () => {
    const tiles = [
        { title: "Cart Abandonment", icon: ShoppingBag },
        { title: "COD/Payment Drop-offs", icon: CreditCard },
        { title: "WISMO Overload", icon: Package },
        { title: "Refund Loops", icon: RefreshCw },
        { title: "Support Without Context", icon: MessageCircle },
        { title: "Broken Momentum", icon: Activity },
        { title: "Fragmented Identity", icon: Users },
        { title: "Lifecycle Spam", icon: AlertTriangle }
    ];

    return (
        <section className="py-32 bg-[#F0F5FA] relative">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
                <div className="lg:col-span-4">
                    <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-6">
                        Start where leakage is highest. <br/>
                        <span className="text-pink-600">Scale where impact compounds.</span>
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
                        <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 hover:border-pink-300 transition-colors flex gap-4 group items-center">
                            <div className="w-10 h-10 rounded-lg bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-pink-600 group-hover:bg-pink-50 transition-colors shrink-0">
                                <tile.icon size={18} />
                            </div>
                            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide">{tile.title}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const D2C_Modules = () => {
    const modules = [
        { title: "Intent Capture Spine", does: "Tracks intent across channels.", prevents: "Lost context." },
        { title: "Cart-to-Commit Engine", does: "Recovers abandoned journeys.", prevents: "Revenue leakage." },
        { title: "Fulfillment Visibility Loop", does: "Proactive delivery updates.", prevents: "WISMO anxiety." },
        { title: "Support-to-Retention Bridge", does: "Connects support to LTV.", prevents: "Churn after issues." },
        { title: "Unified Customer Profile", does: "One view of the customer.", prevents: "Fragmented identity." },
        { title: "Decision Intelligence", does: "Next best action logic.", prevents: "Generic spam." }
    ];

    return (
        <section className="py-32 bg-slate-900 text-white border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 text-center mb-20">
                <h2 className="text-3xl md:text-4xl font-black mb-4">What’s inside WeaddoOS for D2C</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 text-left">
                    {modules.map((mod, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                        >
                            <div className="w-8 h-8 rounded bg-pink-600 flex items-center justify-center text-white font-bold text-xs shrink-0 mb-4">
                                0{i+1}
                            </div>
                            <h3 className="font-bold text-lg mb-2">{mod.title}</h3>
                            <div className="space-y-1">
                                <p className="text-slate-400 text-xs"><span className="text-pink-400 font-bold uppercase tracking-wider">Do:</span> {mod.does}</p>
                                <p className="text-slate-400 text-xs"><span className="text-slate-500 font-bold uppercase tracking-wider">Fix:</span> {mod.prevents}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const D2C_SignaturePlays = () => {
    const plays = [
        { title: "Cart-to-Commit Rail", focus: "Stop losing intent", kpi: "Conversion ↑" },
        { title: "Post-Purchase Momentum", focus: "Delivery → Usage → Reorder", kpi: "Retention ↑" },
        { title: "Support-to-Retention", focus: "Issues become trust", kpi: "Churn ↓" },
        { title: "Lifecycle Precision", focus: "State-based journeys", kpi: "LTV ↑" }
    ];

    return (
        <section className="py-32 bg-white text-slate-900">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-4xl font-black tracking-tight mb-4">Signature Plays</h2>
                    <p className="text-slate-500 text-xl">Pre-built orchestration flows to solve critical breaks.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {plays.map((play, i) => (
                        <div key={i} className="group relative border border-slate-200 rounded-2xl p-6 hover:shadow-xl transition-all hover:border-pink-200 bg-slate-50 hover:bg-white">
                            <div className="aspect-video bg-slate-200 rounded-lg mb-4 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300" />
                                <div className="absolute bottom-2 right-2 w-8 h-8 rounded bg-white flex items-center justify-center">
                                    <div className="w-4 h-4 rounded-full border-2 border-pink-500 border-t-transparent animate-spin" />
                                </div>
                            </div>
                            <h3 className="font-bold text-lg mb-1">{play.title}</h3>
                            <p className="text-sm text-slate-500 mb-4">{play.focus}</p>
                            <span className="inline-block px-2 py-1 bg-pink-50 text-pink-600 text-[10px] font-bold uppercase tracking-wider rounded border border-pink-100">
                                {play.kpi}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const D2C_JourneyMap = () => {
    const steps = ["Discovery", "Browse", "Commit", "Fulfill", "Support", "Repeat"];
    
    return (
        <section className="py-20 bg-[#0B1120] border-y border-white/5 overflow-hidden">
             <div className="max-w-7xl mx-auto px-6">
                 <div className="relative flex justify-between items-center py-10">
                    {/* Track */}
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-800 rounded-full">
                        <motion.div 
                            className="h-full bg-pink-500"
                            animate={{ width: ["0%", "100%"] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        />
                    </div>
                    
                    {/* Pulse */}
                    <motion.div 
                        className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_15px_white] z-10"
                        animate={{ left: ["0%", "100%"] }}
                        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    />

                    {/* Nodes */}
                    {steps.map((step, i) => (
                        <div key={i} className="relative z-10 flex flex-col items-center gap-4">
                            <div className="w-3 h-3 bg-slate-900 border-2 border-slate-600 rounded-full" />
                            <span className="text-xs font-mono uppercase tracking-widest text-slate-500">{step}</span>
                        </div>
                    ))}
                 </div>
             </div>
        </section>
    );
};

const D2C_Adoption = () => {
    const steps = [
        { title: "Readiness Review", text: "Map stack, identity, and gaps." },
        { title: "First Journey Live", text: "Unified Cart Recovery or Support bridge." },
        { title: "Expand", text: "Add fulfillment loops and lifecycle logic." },
        { title: "Optimize", text: "Tune with decision intelligence." }
    ];

    return (
        <section className="py-32 bg-white text-slate-900 relative">
            <div className="max-w-7xl mx-auto px-6">
                 <div className="mb-20">
                    <h2 className="text-4xl font-black tracking-tight mb-4">How adoption works</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {steps.map((step, i) => (
                        <div key={i} className="relative z-10 group">
                            <div className="w-16 h-16 bg-white border-4 border-slate-50 rounded-full flex items-center justify-center text-xl font-black text-slate-300 mb-6 group-hover:border-pink-100 group-hover:text-pink-600 transition-colors shadow-sm">
                                {i+1}
                            </div>
                            <h3 className="text-lg font-bold uppercase tracking-tight mb-3 group-hover:text-pink-700 transition-colors">{step.title}</h3>
                            <p className="text-sm text-slate-500 leading-relaxed">{step.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const D2C_Proof = () => {
    return (
        <section className="py-32 bg-[#F0F5FA]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {["Conversion ↑", "Refunds ↓", "Retention ↑", "Support Load ↓"].map((metric, i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center">
                            <h3 className="text-2xl font-black text-pink-600 uppercase tracking-tight">{metric}</h3>
                        </div>
                    ))}
                </div>
                <div className="mt-12 flex justify-center">
                     <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-200/50 rounded-full text-xs font-bold uppercase tracking-widest text-slate-500">
                        <Activity size={14} /> Same Load. Different Outcome.
                     </div>
                </div>
            </div>
        </section>
    );
};

const D2C_Closing = () => {
    const { openAssessment } = useAssessment();
    return (
        <section className="py-32 bg-pink-600 text-white text-center">
            <div className="max-w-3xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Ready to see what’s missing in your customer journey?</h2>
                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
                     <button 
                        onClick={openAssessment}
                        className="px-8 py-4 bg-white text-pink-900 font-bold uppercase tracking-widest text-xs hover:bg-pink-50 transition-colors shadow-xl"
                    >
                        Take the Assessment
                    </button>
                    <a 
                        href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-4 border border-pink-400 bg-pink-700/50 text-white font-bold uppercase tracking-widest text-xs hover:bg-pink-700 transition-colors backdrop-blur-sm"
                    >
                        Book a Walkthrough
                    </a>
                </div>
            </div>
        </section>
    );
};

export const D2CPage = () => {
    return (
        <div className="bg-[#020617] min-h-screen font-sans selection:bg-pink-500 selection:text-white">
            <D2C_Hero />
            <D2C_TheGap />
            <D2C_UnifyingLayer />
            <D2C_Bottlenecks />
            <D2C_Modules />
            <D2C_SignaturePlays />
            <D2C_JourneyMap />
            <D2C_Adoption />
            <D2C_Proof />
            <D2C_Closing />
            <Footer />
        </div>
    );
};
