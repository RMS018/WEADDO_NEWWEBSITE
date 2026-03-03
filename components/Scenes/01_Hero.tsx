
import React from 'react';
import { motion } from 'framer-motion';
import { SceneWrapper } from '../SceneWrapper';
import { ArrowRight, LayoutGrid, Zap } from 'lucide-react';
import { useAssessment } from '../Assessment/AssessmentContext';
import { useRouter } from '../Router/SimpleRouter';
import { useAIMode } from '../AIMode/AIModeContext';

// 0A: Signal Ignition Loop Simulation
const IgnitionLoop = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
       {/* Dark Stage Background */}
       <div className="absolute inset-0 bg-[#020617]" /> 
       
       {/* Pulse Core */}
       <motion.div 
         animate={{ 
           scale: [1, 1.5, 1], 
           opacity: [0.3, 0.6, 0.3] 
         }}
         transition={{ 
           duration: 4, 
           repeat: Infinity, 
           ease: "easeInOut" 
         }}
         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[32vw] h-[32vw] bg-indigo-600/20 rounded-full blur-[80px]"
       />
       
       {/* Expanding Ring */}
       <motion.div 
         animate={{ 
           scale: [0.8, 1.2], 
           opacity: [0, 0.5, 0],
           borderWidth: ["1px", "0px"]
         }}
         transition={{ 
           duration: 3, 
           repeat: Infinity, 
           ease: "easeOut" 
         }}
         className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[48vh] h-[48vh] rounded-full border border-indigo-400/30 shadow-[0_0_30px_rgba(99,102,241,0.2)]"
       />

       {/* Stabilizing Line (Horizon) */}
       <motion.div 
         initial={{ scaleX: 0, opacity: 0 }}
         animate={{ scaleX: 1, opacity: 1 }}
         transition={{ delay: 0.5, duration: 1.5, ease: "circOut" }}
         className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50"
       />
    </div>
  );
};

// 0B: Bridge Maker Silhouette Simulation
const BridgeMakerSilhouette = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 w-[320px] h-[480px] pointer-events-none opacity-50 mix-blend-screen"
    >
      {/* Torso/Body Shape */}
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/0 via-slate-800/20 to-slate-800/0 blur-2xl transform scale-x-50" />
      
      {/* Glowing Seams */}
      <motion.div 
         animate={{ opacity: [0.3, 0.7, 0.3] }}
         transition={{ duration: 4, repeat: Infinity }}
         className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[2px] h-[80px] bg-indigo-400 blur-[2px]" 
      />
      <motion.div 
         animate={{ opacity: [0.2, 0.5, 0.2] }}
         transition={{ duration: 3, repeat: Infinity, delay: 1 }}
         className="absolute top-[40%] left-[45%] w-[2px] h-[120px] bg-violet-500 blur-[3px] rotate-3" 
      />
       <motion.div 
         animate={{ opacity: [0.2, 0.5, 0.2] }}
         transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
         className="absolute top-[40%] right-[45%] w-[2px] h-[120px] bg-violet-500 blur-[3px] -rotate-3" 
      />

      {/* Visor Glint */}
      <motion.div 
        animate={{ x: [-20, 20], opacity: [0, 0.8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[15%] left-1/2 w-10 h-1 bg-white blur-md"
      />
    </motion.div>
  );
};

// 0C: Light Sweep Transition
const LightSweep = () => {
  return (
    <motion.div
      initial={{ x: "-100%" }}
      animate={{ x: "100%" }}
      transition={{ delay: 0.2, duration: 1.5, ease: "circOut" }}
      className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
    />
  );
};

export const Hero = () => {
  const { openAssessment } = useAssessment();
  const { navigate } = useRouter();
  const { toggleAIMode } = useAIMode();

  return (
    <SceneWrapper className="justify-center bg-[#020617] text-white relative h-[60vh] min-h-[500px]">
      <IgnitionLoop />
      <BridgeMakerSilhouette />
      <LightSweep />

      <motion.div 
        className="relative z-10 flex flex-col items-center text-center max-w-7xl px-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
          animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.2, ease: "circOut" }}
          className="relative"
        >
           {/* Kinetic Type - Ignition Style */}
          <h1 className="text-[8vw] leading-[0.85] font-black tracking-tighter text-white mix-blend-overlay opacity-90 uppercase">
            Built For<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-white to-indigo-400 animate-pulse">What's Next</span>
          </h1>
        </motion.div>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-4 text-base md:text-lg font-medium text-indigo-200/60 max-w-2xl tracking-wide"
        >
          Made for What’s Missing.
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-6 flex flex-col sm:flex-row gap-4 items-center"
        >
          <button 
            onClick={openAssessment}
            className="group relative px-6 py-3 bg-white text-slate-900 font-bold tracking-wide uppercase overflow-hidden hover:bg-indigo-50 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)] text-xs md:text-sm"
          >
             <span className="relative z-10 flex items-center gap-2">
               Take the Assessment <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
             </span>
             <div className="absolute inset-0 bg-indigo-400/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
          
          <button 
            onClick={() => navigate('/ai-hub')}
            className="px-6 py-3 border border-white/20 text-white font-bold tracking-wide uppercase hover:bg-white/10 transition-colors flex items-center gap-2 backdrop-blur-sm text-xs md:text-sm"
          >
            <LayoutGrid className="w-3 h-3" /> AI-Hub
          </button>

          <button 
            onClick={toggleAIMode}
            className="px-6 py-3 border border-indigo-500/50 bg-indigo-950/30 text-indigo-300 font-bold tracking-wide uppercase hover:bg-indigo-900/50 hover:text-white transition-all flex items-center gap-2 backdrop-blur-sm text-xs md:text-sm shadow-[0_0_15px_rgba(99,102,241,0.15)] hover:shadow-[0_0_20px_rgba(99,102,241,0.3)]"
          >
            <Zap className="w-3 h-3" /> Switch to AI-Mode
          </button>
        </motion.div>
      </motion.div>
      
      {/* Bottom fade to Mist Blue for smooth transition to Scene 1 */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#F0F5FA] to-transparent z-10" />
    </SceneWrapper>
  );
};
