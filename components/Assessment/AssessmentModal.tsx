import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle, RefreshCcw, ChevronRight, Activity, AlertCircle, Lock, Zap } from 'lucide-react';
import { useAssessment } from './AssessmentContext';
import { cn } from '../../utils/cn';

// --- DATA & CONTENT ---

type LayerKey = 'integration' | 'data' | 'orchestration' | 'automation' | 'experience' | 'intelligence';

interface Question {
  id: number;
  layer: LayerKey;
  text: string;
  why: string;
}

const QUESTIONS: Question[] = [
  { id: 1, layer: 'integration', text: "Does customer/user context carry across channels without re-entry?", why: "Repeated questions are lost context." },
  { id: 2, layer: 'data', text: "Do you have a reliable unified record of journey events?", why: "No event trail = no improvement loop." },
  { id: 3, layer: 'orchestration', text: "When work moves between teams, is ownership automatically assigned?", why: "Handoffs fail in the gaps." },
  { id: 4, layer: 'automation', text: "Do key events automatically trigger the next step without manual follow-up?", why: "Manual follow-ups cause drop-offs." },
  { id: 5, layer: 'experience', text: "Is the journey consistent across entry points (ads, web, app, sales)?", why: "Inconsistent journeys create friction." },
  { id: 6, layer: 'intelligence', text: "Can you detect drop-off risk early enough to intervene?", why: "Late signals = lost outcomes." },
  { id: 7, layer: 'orchestration', text: "Do you have timing rules (SLAs) that prevent stalls at critical steps?", why: "Silence kills momentum." },
  { id: 8, layer: 'automation', text: "When exceptions happen, does the system route them correctly without chaos?", why: "Exceptions reveal system weakness." },
  { id: 9, layer: 'integration', text: "Can you connect your core tools today without replacing them?", why: "Rip/replace delays transformation." },
  { id: 10, layer: 'data', text: "Do you measure completion outcomes end-to-end (not just leads)?", why: "You can’t optimize what you don’t measure." },
  { id: 11, layer: 'experience', text: "Can users move between self-serve and assisted help without losing continuity?", why: "Switching channels shouldn’t reset progress." },
  { id: 12, layer: 'intelligence', text: "Do insights from outcomes feed back to improve journeys continuously?", why: "Learning loops create compounding gains." },
];

const LAYER_CONFIG: Record<LayerKey, { label: string, gap: string, bridge: string, action: string }> = {
  integration: {
    label: "Integration",
    gap: "Context doesn’t move cleanly between tools.",
    bridge: "WeaddoOS connects systems so every step inherits context.",
    action: "Map your tools and define the context that must travel."
  },
  data: {
    label: "Data Foundation",
    gap: "You don’t have a trustworthy end-to-end event trail.",
    bridge: "WeaddoOS builds a governed data foundation for journeys and outcomes.",
    action: "Instrument the journey: events, states, and outcomes."
  },
  orchestration: {
    label: "Orchestration",
    gap: "Handoffs depend on humans noticing and chasing.",
    bridge: "WeaddoOS orchestrates ownership, timing, and routing in real time.",
    action: "Set handoff rules: ownership, SLAs, escalation paths."
  },
  automation: {
    label: "Automation",
    gap: "Key steps rely on manual follow-up to move forward.",
    bridge: "WeaddoOS automates triggers and actions that prevent drop-offs.",
    action: "Automate the critical nudges and routing triggers."
  },
  experience: {
    label: "Experience",
    gap: "Journeys feel inconsistent across channels and teams.",
    bridge: "WeaddoOS unifies experience so every entry point feels familiar.",
    action: "Standardize the journey across channels (self-serve + assisted)."
  },
  intelligence: {
    label: "Intelligence",
    gap: "Signals don’t turn into timely decisions.",
    bridge: "WeaddoOS turns journey signals into interventions and continuous tuning.",
    action: "Add signal monitoring for early risk + learning loops."
  }
};

const STORAGE_KEY = 'weaddo_flow_assessment_v1';

// --- COMPONENTS ---

export const AssessmentModal = () => {
  const { isOpen, closeAssessment } = useAssessment();
  const [step, setStep] = useState<'intro' | 'questions' | 'results'>('intro');
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});

  // Load persistence
  useEffect(() => {
    if (isOpen) {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed.answers) setAnswers(parsed.answers);
          if (parsed.step) setStep(parsed.step);
          if (parsed.currentQIndex) setCurrentQIndex(parsed.currentQIndex);
        } catch (e) {
          console.error("Failed to load assessment progress", e);
        }
      }
    }
  }, [isOpen]);

  // Save persistence
  useEffect(() => {
    if (isOpen) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ step, currentQIndex, answers }));
    }
  }, [step, currentQIndex, answers, isOpen]);

  const handleStart = () => {
    setStep('questions');
    // Don't reset answers if they exist, user might be resuming
    if (Object.keys(answers).length === 0) setCurrentQIndex(0);
  };

  const handleAnswer = (val: boolean) => {
    const newAnswers = { ...answers, [QUESTIONS[currentQIndex].id]: val };
    setAnswers(newAnswers);

    if (currentQIndex < QUESTIONS.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      setStep('results');
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentQIndex(0);
    setStep('intro');
    localStorage.removeItem(STORAGE_KEY);
  };

  // Close handlers
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAssessment();
    };
    if (isOpen) window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, closeAssessment]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-slate-900/90 backdrop-blur-xl" 
          onClick={closeAssessment}
        />
        
        {/* Grain Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Modal Content */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 10 }}
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
          className="relative z-10 w-full max-w-2xl bg-[#0B1120] border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] rounded-2xl overflow-hidden flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-white/5">
            <div className="flex items-center gap-2">
               <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
               <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400">WeaddoOS Assessment</span>
            </div>
            <button onClick={closeAssessment} className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
               <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto">
             {step === 'intro' && <IntroView onStart={handleStart} hasHistory={Object.keys(answers).length > 0} />}
             {step === 'questions' && (
                <QuestionView 
                  question={QUESTIONS[currentQIndex]} 
                  index={currentQIndex} 
                  total={QUESTIONS.length}
                  onAnswer={handleAnswer}
                  onBack={() => setCurrentQIndex(p => Math.max(0, p - 1))}
                />
             )}
             {step === 'results' && <ResultsView answers={answers} onRetake={handleRetake} />}
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// --- VIEWS ---

const IntroView = ({ onStart, hasHistory }: { onStart: () => void, hasHistory: boolean }) => (
  <div className="p-8 md:p-12 flex flex-col items-center text-center">
     <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(99,102,241,0.1)]">
        <Activity className="w-8 h-8 text-indigo-400" />
     </div>
     <h2 className="text-3xl md:text-4xl font-black text-white mb-4 tracking-tight">WeaddoOS Flow Assessment</h2>
     <p className="text-slate-400 text-lg mb-8 max-w-md">
       12 yes/no questions. 3 minutes.<br/>
       Get a clear map of what’s missing in your operational journey.
     </p>
     
     <button 
       onClick={onStart}
       className="group relative px-8 py-4 bg-white text-slate-900 font-bold uppercase tracking-widest rounded hover:bg-indigo-50 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] w-full md:w-auto"
     >
       <span className="flex items-center justify-center gap-2">
         {hasHistory ? "Resume Assessment" : "Start Assessment"} 
         <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
       </span>
     </button>
     
     <p className="mt-6 text-[10px] uppercase tracking-widest text-slate-600">
        Works across Healthcare, B2B, Retail, and Manufacturing
     </p>
  </div>
);

const QuestionView = ({ question, index, total, onAnswer, onBack }: { question: Question, index: number, total: number, onAnswer: (val: boolean) => void, onBack: () => void }) => {
  // Simple ring progress
  const progress = ((index) / total) * 100;

  return (
    <div className="p-6 md:p-10 h-full flex flex-col">
       <div className="flex justify-between items-center mb-8">
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest">Question {index + 1} of {total}</div>
          <div className="flex items-center gap-2">
             <div className="w-16 h-1 bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-indigo-500" 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
             </div>
          </div>
       </div>

       <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto w-full">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
             <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
               {question.text}
             </h3>
             <p className="text-indigo-400/80 font-medium text-sm mb-10 flex items-center gap-2">
               <AlertCircle size={14} /> {question.why}
             </p>

             <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => onAnswer(false)}
                  className="h-24 rounded-xl border border-white/10 hover:border-white/30 bg-white/5 hover:bg-white/10 transition-all flex flex-col items-center justify-center gap-2 group"
                >
                   <span className="text-xl font-black text-slate-400 group-hover:text-white transition-colors">NO</span>
                </button>
                <button 
                  onClick={() => onAnswer(true)}
                  className="h-24 rounded-xl border border-white/10 hover:border-indigo-500/50 bg-white/5 hover:bg-indigo-500/10 transition-all flex flex-col items-center justify-center gap-2 group"
                >
                   <span className="text-xl font-black text-white group-hover:text-indigo-400 transition-colors">YES</span>
                </button>
             </div>
          </motion.div>
       </div>

       <div className="mt-8 flex justify-start">
          <button 
            onClick={onBack}
            disabled={index === 0}
            className="text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed px-4 py-2"
          >
             Back
          </button>
       </div>
    </div>
  );
};

const ResultsView = ({ answers, onRetake }: { answers: Record<number, boolean>, onRetake: () => void }) => {
  // Logic
  const calculateResults = useMemo(() => {
    const scores: Record<LayerKey, number> = {
      integration: 0, data: 0, orchestration: 0, automation: 0, experience: 0, intelligence: 0
    };

    // Calculate raw layer scores (0, 50, 100 based on 2 questions each)
    QUESTIONS.forEach(q => {
      if (answers[q.id]) {
         scores[q.layer] += 50;
      }
    });

    // Calculate Weighted Total
    // Integration 20%, Data 20%, others 15%
    const weightedScore = (
      (scores.integration * 0.2) +
      (scores.data * 0.2) +
      (scores.orchestration * 0.15) +
      (scores.automation * 0.15) +
      (scores.experience * 0.15) +
      (scores.intelligence * 0.15)
    );

    const totalScore = Math.round(weightedScore);
    
    // Status
    let status = "Fragmented";
    let color = "text-rose-500";
    if (totalScore >= 40) { status = "Stabilizing"; color = "text-amber-500"; }
    if (totalScore >= 70) { status = "Flowing"; color = "text-emerald-500"; }

    // Gaps (Sort layers ascending)
    const sortedLayers = (Object.keys(scores) as LayerKey[]).sort((a, b) => {
       // Primary sort: score
       if (scores[a] !== scores[b]) return scores[a] - scores[b];
       // Secondary sort: priority (Foundations first)
       const priority = ['integration', 'data', 'orchestration', 'automation', 'experience', 'intelligence'];
       return priority.indexOf(a) - priority.indexOf(b);
    });

    const topGaps = sortedLayers.slice(0, 3).map(key => ({
       key,
       ...LAYER_CONFIG[key]
    }));

    return { totalScore, status, color, scores, topGaps };
  }, [answers]);

  const { totalScore, status, color, topGaps } = calculateResults;

  return (
    <div className="p-6 md:p-8 h-full overflow-y-auto">
       <div className="flex flex-col md:flex-row gap-8 mb-8">
          {/* Score Card */}
          <div className="flex-1 bg-slate-900/50 rounded-2xl p-6 border border-white/5 flex flex-col items-center justify-center text-center relative overflow-hidden">
             <div className={cn("absolute inset-0 opacity-10 blur-xl", color.replace('text-', 'bg-'))} />
             <div className="relative z-10">
                <div className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-2">Flow Score</div>
                <div className="relative inline-block">
                   <svg className="w-32 h-32 rotate-[-90deg]">
                      <circle cx="64" cy="64" r="60" stroke="#1e293b" strokeWidth="8" fill="none" />
                      <circle 
                        cx="64" cy="64" r="60" 
                        stroke="currentColor" strokeWidth="8" fill="none" 
                        strokeDasharray={377} 
                        strokeDashoffset={377 - (377 * totalScore) / 100}
                        className={cn("transition-all duration-1000 ease-out", color)}
                      />
                   </svg>
                   <div className="absolute inset-0 flex items-center justify-center text-4xl font-black text-white">
                      {totalScore}
                   </div>
                </div>
                <div className={cn("text-xl font-bold uppercase mt-2 tracking-wide", color)}>{status}</div>
                <div className="text-[10px] text-slate-500 mt-2 font-mono uppercase">Built for what's next.</div>
             </div>
          </div>

          {/* Intro Text */}
          <div className="flex-[1.5] flex flex-col justify-center">
             <h3 className="text-2xl font-bold text-white mb-4">Assessment Complete.</h3>
             <p className="text-slate-400 text-sm leading-relaxed mb-6">
               Your score reflects operational continuity, handoff efficiency, and data readiness. 
               Below are the specific friction points detected in your answers.
             </p>
             <a 
               href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
               target="_blank"
               rel="noopener noreferrer"
               className="w-full md:w-fit px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase tracking-widest rounded transition-colors flex items-center justify-center gap-2"
             >
                Book a Meeting <ArrowRight size={16} />
             </a>
          </div>
       </div>

       {/* Gaps Grid */}
       <div className="space-y-4 mb-8">
          <div className="text-xs font-mono text-slate-500 uppercase tracking-widest border-b border-white/10 pb-2">Critical Gaps Detected</div>
          
          {topGaps.map((gap, i) => (
             <div key={i} className="bg-white/5 border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors">
                <div className="flex items-start gap-4">
                   <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-400 shrink-0">
                      0{i+1}
                   </div>
                   <div>
                      <h4 className="text-indigo-400 font-bold text-xs uppercase tracking-wider mb-1">{gap.label} Gap</h4>
                      <p className="text-white font-medium mb-2">"{gap.gap}"</p>
                      
                      <div className="grid md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/5">
                         <div>
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">Recommended Action</span>
                            <p className="text-sm text-slate-300">{gap.action}</p>
                         </div>
                         <div>
                            <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-1">The Weaddo Bridge</span>
                            <p className="text-sm text-slate-300">{gap.bridge}</p>
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          ))}
       </div>

       <div className="flex justify-center border-t border-white/10 pt-6">
          <button onClick={onRetake} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-600 hover:text-white transition-colors">
             <RefreshCcw size={14} /> Retake Assessment
          </button>
       </div>
    </div>
  );
};