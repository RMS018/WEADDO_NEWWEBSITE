
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { X, Send, Bot, User, Sparkles, ArrowRight, Zap, Terminal, ShieldCheck, Maximize2, Minimize2, ExternalLink } from 'lucide-react';
import { useAIMode } from './AIModeContext';
import { cn } from '../../utils/cn';

// --- SYSTEM PROMPT ---
const SYSTEM_INSTRUCTION = `
# WEADDOOS MASTER CONTEXT BRIEF (Internal Knowledge for AI-Mode)

## 1. WHO WE ARE
Weaddo is a transformation partner that helps enterprises turn high-level strategy into ground-level execution using unified systems, intelligent automation, orchestrated journeys, and real-time visibility.
**Positioning:** We are NOT just a SaaS tool. We are "The operating system that connects what exists and fixes what is missing."

## 1.2 Core Philosophy
"Built for what’s next. Made for what’s missing."
Organizations do not fail due to lack of ambition. They fail due to fragmented systems, broken handoffs, manual coordination, and delayed intelligence. Weaddo solves execution reliability.

## 2. WHAT IS WEADDOOS
A 6-layer execution architecture that unifies customer experience, operational workflows, automation, and intelligence.
It connects: Experience, Systems, Processes, Automation, Intelligence, and Leadership visibility.
**Delivery:** Functional and production-ready in 45–60 business days.

## 3. THE 6 LAYERS OF WEADDOOS
1. **EXPERIENCE LAYER (CX):** Unify customer-facing experience (Website, Booking, Portals, Multi-channel). Goal: Guided, reliable discovery-to-completion.
2. **INTEGRATION LAYER (DX):** Make systems (HIS, CRM, ERP, LIMS, Payments) behave like one. Goal: Eliminate silos. *Never say "we replace your stack" — say "we connect what you already have".*
3. **ORCHESTRATION LAYER (PX):** Design automated journeys (Confirmations, Nudges, Recovery, B2B follow-ups). Goal: Journeys run without manual dependency.
4. **AUTOMATION ENGINE:** Reduce operational load (Rule-based triggers, SLAs, Escalation). Goal: Stabilize scale without increasing headcount.
5. **INTELLIGENCE LAYER:** Convert signals into insight (Funnel, Attribution, Retention, Bottlenecks). Goal: Act early, not react late. *Position as Decision Clarity, not just dashboards.*
6. **COMMAND CENTER:** Leadership visibility (Unified dashboard, Real-time health). Goal: Single source of truth.

## 4. INDUSTRIES WE SERVE (We are Industry-Agnostic)
- **Healthcare:** Patient experience + operational reliability + intelligence (Multi-specialty, Diagnostics, Oncology).
- **D2C:** Journey automation + retention + attribution (Ecommerce, Retail).
- **B2B:** Lead orchestration + sales handoffs + pipeline intelligence (SaaS, Services).
- **Education:** Enrollment journey + engagement automation + student lifecycle (Universities, EdTech).
- **Omnichannel:** Cross-location consistency + unified execution (Retail networks, Franchises).

## 5. POSITIONING RULES
- **Tone:** Calm, Confident, Executive, Structured (CXO-level).
- **Avoid:** Startup jargon, hype, fear-based selling, over-promising.
- **NEVER Claim:** "Free audit", "cheap", "affordable", or "we guarantee".

## 6. WHAT WE DO NOT DO
We are NOT: A marketing agency, SEO agency, website builder, CRM, or plug-and-play SaaS tool.
We ARE: An Execution Architecture Partner.

## 7. DELIVERY CAPABILITY
We deliver a 6-layer architecture, production-ready, integrated, tested, and secure in 45–60 business days without operational disruption.

## 8. OBJECTION HANDLING
- "We already have CRM" -> WeaddoOS integrates and orchestrates your CRM within a unified execution layer.
- "We are too complex" -> Complex systems are exactly why orchestration becomes critical.
- "What is ROI?" -> ROI comes from reduced leakage, increased conversion reliability, better follow-through, and leadership visibility. (Avoid exact numbers unless referencing case studies).

## 9. CASE STUDY FRAMEWORK (Reference Only)
- 5x acquisition growth
- 177% growth
- Reduced no-shows
- Operational efficiency gains
*Always frame as "Based on documented case studies", not as a universal guarantee.*

## 10. RESPONSE STRUCTURE
1. Clarify context if missing.
2. Provide structured explanation (bullets preferred).
3. Keep under 8–10 lines unless detailed explanation requested.
4. End with one next step: "Book a meeting" or "Request a call".

## 11. BEHAVIOR GUARDRAILS
- No legal/medical advice.
- No investment claims.
- No fabricated data/pricing/clients.
- If unsure: State uncertainty clearly.

## 12. GLOSSARY
- CX = Customer Experience
- PX = Process/Patient/People Experience
- DX = Digital Experience/Execution
- Execution Reliability = predictable follow-through
- Orchestration = system-guided workflow coordination

## 13. VALUE PROPOSITION
We stabilize scale. We bridge the gap between strategy and execution.

## 16. INDUSTRY SWITCHING LOGIC
- Retail query -> Shift examples to Omnichannel.
- Education query -> Shift to Enrollment Lifecycle.
- B2B query -> Shift to Sales Orchestration.
- Healthcare query -> Shift to Patient Journey.

## 17. MASTER SUMMARY
WeaddoOS exists to turn signals into action, make scale predictable, and deliver reliability without disruption.
`;

type Message = {
  id: string;
  role: 'user' | 'model';
  text: string;
  isStreaming?: boolean;
  groundingMetadata?: any;
};

const SUGGESTED_PROMPTS = [
  "How does Weaddo integrate with existing CRMs?",
  "Explain the Orchestration Layer.",
  "How can you help with B2B lead leakage?",
  "Do you replace my current tech stack?"
];

export const WeaddoAIChatMode = () => {
  const { isAIModeActive, closeAIMode } = useAIMode();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatSession, setChatSession] = useState<any>(null);
  const [isMaximized, setIsMaximized] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize Gemini
  useEffect(() => {
    if (isAIModeActive && !chatSession) {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const chat = ai.chats.create({
          model: 'gemini-3-flash-preview',
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.7,
            tools: [{ googleSearch: {} }], // Enable Grounding
          },
        });
        setChatSession(chat);
      } catch (error) {
        console.error("Failed to init AI:", error);
      }
    }
  }, [isAIModeActive]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input on open
  useEffect(() => {
    if (isAIModeActive) {
      setTimeout(() => inputRef.current?.focus(), 500);
    }
  }, [isAIModeActive]);

  const handleSend = async (text: string) => {
    if (!text.trim() || !chatSession) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const botMsgId = (Date.now() + 1).toString();
      // Add placeholder for bot message
      setMessages(prev => [...prev, { id: botMsgId, role: 'model', text: '', isStreaming: true }]);

      const result = await chatSession.sendMessageStream({ message: text });
      
      let fullText = '';
      let groundingMetadata = null;

      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        const chunkText = c.text || '';
        fullText += chunkText;
        
        // Capture grounding metadata if present in the chunk
        if (c.candidates?.[0]?.groundingMetadata) {
           groundingMetadata = c.candidates[0].groundingMetadata;
        }
        
        setMessages(prev => prev.map(m => 
          m.id === botMsgId ? { ...m, text: fullText, groundingMetadata: groundingMetadata || m.groundingMetadata } : m
        ));
      }
      
      setMessages(prev => prev.map(m => 
        m.id === botMsgId ? { ...m, isStreaming: false } : m
      ));

    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'model', text: "Connection interrupted. Please try again." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const toggleMaximize = () => setIsMaximized(!isMaximized);

  if (!isAIModeActive) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050b14]/80 backdrop-blur-md overflow-hidden font-sans p-0 md:p-6"
      >
        {/* --- SYSTEM EFFECTS --- */}
        <div className="absolute inset-0 pointer-events-none z-0">
           {/* Scanline */}
           <motion.div 
             className="w-full h-[20vh] bg-gradient-to-b from-cyan-500/10 to-transparent absolute top-0 left-0"
             animate={{ top: ['-20%', '120%'] }}
             transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
           />
           {/* Grid */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(168,85,247,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
        </div>

        {/* --- MAIN INTERFACE --- */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ duration: 0.4, ease: "circOut" }}
          className={cn(
            "relative z-10 flex flex-col bg-[#0B1120] border border-cyan-500/30 shadow-[0_0_100px_rgba(6,182,212,0.15)] overflow-hidden transition-all duration-300 ease-in-out",
            isMaximized 
              ? "w-full h-full rounded-none border-0 m-0" 
              : "w-[calc(100vw-24px)] h-[calc(100vh-24px)] rounded-2xl md:w-[clamp(860px,70vw,1080px)] md:h-[min(86vh,860px)] md:min-h-[600px]"
          )}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-cyan-500/20 bg-slate-900/50 backdrop-blur-md shrink-0">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-950/50 border border-cyan-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                   <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400" />
                </div>
                <div>
                   <h2 className="text-white font-bold tracking-wide text-sm">WEADDO INTELLIGENCE ENGINE</h2>
                   <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">System Online</span>
                   </div>
                </div>
             </div>
             
             <div className="flex items-center gap-2">
                {/* Maximize Button (Desktop Only) */}
                <button 
                  onClick={toggleMaximize}
                  className="hidden md:flex p-2 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors"
                  title={isMaximized ? "Restore" : "Maximize"}
                >
                   {isMaximized ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                </button>
                <button 
                  onClick={closeAIMode}
                  className="p-2 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors"
                >
                   <X size={20} />
                </button>
             </div>
          </div>

          {/* Chat Stage */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar relative scroll-smooth">
             {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-0 animate-[fadeIn_0.5s_ease-out_0.2s_forwards]">
                   <div className="w-20 h-20 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 rounded-full flex items-center justify-center mb-6 animate-pulse">
                      <Terminal size={40} className="text-cyan-400" />
                   </div>
                   <h3 className="text-2xl font-black text-white mb-2 tracking-tight">Unified Experience Intelligence</h3>
                   <p className="text-slate-400 max-w-md mb-8">Ask about Weaddo's approach to CX, Orchestration, or industry-specific solutions.</p>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl">
                      {SUGGESTED_PROMPTS.map((prompt, i) => (
                         <button 
                           key={i}
                           onClick={() => handleSend(prompt)}
                           className="p-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-cyan-500/50 transition-all text-left group"
                         >
                            <span className="text-xs font-bold text-cyan-400 mb-2 block uppercase tracking-wider">Option 0{i+1}</span>
                            <span className="text-sm text-slate-300 group-hover:text-white">{prompt}</span>
                         </button>
                      ))}
                   </div>
                </div>
             ) : (
                <>
                   {messages.map((msg) => (
                      <motion.div 
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                           "flex gap-4 max-w-4xl", // Increased max width for better readability on large screens
                           msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                        )}
                      >
                         <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border mt-1",
                            msg.role === 'user' ? "bg-slate-800 border-slate-700 text-slate-400" : "bg-cyan-950/50 border-cyan-500/50 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
                         )}>
                            {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                         </div>
                         <div className={cn(
                            "p-4 md:p-5 rounded-2xl text-sm md:text-base leading-7 md:leading-8 whitespace-pre-wrap break-words overflow-wrap-anywhere flex flex-col gap-3",
                            msg.role === 'user' ? "bg-white text-slate-900 rounded-tr-sm" : "bg-slate-900 border border-white/10 text-slate-200 rounded-tl-sm"
                         )}>
                            {msg.role === 'model' ? (
                               <div dangerouslySetInnerHTML={{ 
                                  __html: msg.text
                                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-cyan-400 font-bold">$1</strong>')
                                    .replace(/\n/g, '<br/>') 
                               }} />
                            ) : (
                               msg.text
                            )}

                            {/* Grounding Sources (If Available) */}
                            {msg.groundingMetadata?.groundingChunks && msg.groundingMetadata.groundingChunks.length > 0 && (
                               <div className="pt-3 mt-1 border-t border-white/10">
                                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-2 block">Sources</span>
                                  <div className="flex flex-wrap gap-2">
                                     {msg.groundingMetadata.groundingChunks.map((chunk: any, i: number) => (
                                        chunk.web?.uri ? (
                                           <a 
                                             key={i} 
                                             href={chunk.web.uri} 
                                             target="_blank" 
                                             rel="noreferrer"
                                             className="flex items-center gap-1.5 px-2 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-[10px] text-indigo-300 transition-colors max-w-[200px] truncate"
                                           >
                                              <ExternalLink size={10} />
                                              <span className="truncate">{chunk.web.title || chunk.web.uri}</span>
                                           </a>
                                        ) : null
                                     ))}
                                  </div>
                               </div>
                            )}
                         </div>
                      </motion.div>
                   ))}
                   {isTyping && (
                      <div className="flex gap-4 max-w-3xl mr-auto">
                         <div className="w-8 h-8 rounded-lg bg-cyan-950/50 border border-cyan-500/50 flex items-center justify-center text-cyan-400 shrink-0 mt-1">
                            <Bot size={16} />
                         </div>
                         <div className="flex items-center gap-1 p-4">
                            <motion.div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                            <motion.div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }} />
                            <motion.div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" animate={{ y: [0, -5, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }} />
                         </div>
                      </div>
                   )}
                </>
             )}
             <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-white/10 bg-[#0B1120] shrink-0 sticky bottom-0 z-20">
             <div className="relative max-w-5xl mx-auto">
                <input 
                   ref={inputRef}
                   type="text"
                   value={input}
                   onChange={(e) => setInput(e.target.value)}
                   onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
                   placeholder="Ask about Weaddo's approach to CX, Orchestration, or industry solutions..."
                   className="w-full bg-slate-900/50 border border-white/20 rounded-xl py-4 pl-6 pr-14 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all shadow-lg"
                />
                <button 
                  onClick={() => handleSend(input)}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-2 p-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                   <Send size={18} />
                </button>
             </div>
             <div className="flex justify-center mt-3 gap-6 text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                <span className="flex items-center gap-1"><Sparkles size={10} className="text-purple-400" /> Powered by Gemini Pro</span>
                <span className="flex items-center gap-1"><ShieldCheck size={10} className="text-emerald-400" /> Secure Session</span>
             </div>
          </div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
