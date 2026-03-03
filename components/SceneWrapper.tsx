
import React, { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

interface SceneWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const SceneWrapper = forwardRef<HTMLElement, SceneWrapperProps>(({ children, className, id }, ref) => {
  return (
    <section 
      ref={ref}
      id={id} 
      className={cn("relative min-h-screen w-full overflow-hidden flex flex-col items-center justify-center py-20", className)}
    >
      {children}
    </section>
  );
});

export const SectionTitle = ({ children, subtitle, className }: { children?: React.ReactNode, subtitle?: string, className?: string }) => (
  <div className="mb-12 text-center z-10 relative">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={cn("text-4xl md:text-5xl font-black uppercase tracking-tighter text-slate-900 kinetic-text", className)}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="mt-4 text-sm md:text-base font-bold tracking-widest text-indigo-600 uppercase"
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);
