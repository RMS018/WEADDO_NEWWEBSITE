
import React from 'react';
import { motion } from 'framer-motion';
import { Linkedin, ArrowUpRight, ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useAssessment } from '../Assessment/AssessmentContext';
import { useRouter } from '../Router/SimpleRouter';

interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent) => void;
}

const FooterLink: React.FC<FooterLinkProps> = ({ href, children, onClick }) => (
  <a 
    href={href} 
    onClick={onClick}
    className="block text-slate-500 hover:text-indigo-600 transition-colors duration-300 text-sm py-1 group flex items-center gap-1 w-fit cursor-pointer"
  >
    {children}
    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
  </a>
);

export const Footer = () => {
  const { openAssessment } = useAssessment();
  const { navigate } = useRouter();

  const handleLinkClick = (e: React.MouseEvent, item: string) => {
    if (item === 'Insights') {
      e.preventDefault();
      navigate('/insights');
    }
  };

  return (
    <footer className="bg-[#F0F5FA] relative pt-20 pb-10 overflow-hidden border-t border-indigo-100">
       {/* Cinematic Landing Strip Visual */}
       <div className="absolute top-0 left-0 right-0 h-px bg-indigo-100" />
       
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
          {/* Vertical Flow Line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "100px" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-indigo-500 to-transparent"
          />
          {/* Horizon Line */}
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            whileInView={{ width: "100%", opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 2, ease: "easeOut" }}
            className="absolute top-[100px] left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-indigo-300 to-transparent"
          />
       </div>

       {/* Micro-elements Overlay */}
       <div className="absolute bottom-4 right-4 text-[9px] font-mono text-indigo-300/40 pointer-events-none select-none">
         REEL_END // CUT
       </div>
       <div className="absolute bottom-4 left-4 text-[9px] font-mono text-indigo-300/40 pointer-events-none select-none">
         SEQ: FINALE
       </div>

       <div className="max-w-7xl mx-auto px-6 relative z-10 pt-32">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
             {/* Col 1: Company + CTAs (4 cols wide) */}
             <div className="md:col-span-4 space-y-8">
                <div>
                   <h2 className="text-3xl font-black uppercase tracking-tighter text-slate-900 mb-2">Weaddo</h2>
                   <p className="text-indigo-600 font-bold tracking-wide uppercase text-xs">Built for What's Next</p>
                </div>
                
                <div className="flex flex-col gap-4">
                   <button 
                     onClick={openAssessment}
                     className="w-fit px-6 py-3 bg-indigo-600 text-white font-bold uppercase text-xs tracking-wide hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2"
                   >
                     Take Assessment <ArrowRight className="w-4 h-4" />
                   </button>
                   <a 
                     href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="w-fit px-6 py-3 border border-slate-300 text-slate-700 font-bold uppercase text-xs tracking-wide hover:border-indigo-600 hover:text-indigo-600 transition-colors bg-white/50 backdrop-blur-sm inline-block text-center"
                   >
                     Schedule Meeting
                   </a>
                </div>

                <a href="https://www.linkedin.com/company/weaddo/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-400 hover:text-[#0077b5] transition-colors">
                   <div className="w-8 h-8 rounded-full border border-slate-200 flex items-center justify-center bg-white">
                      <Linkedin className="w-4 h-4" />
                   </div>
                   <span className="text-xs font-bold uppercase tracking-widest">Follow Us</span>
                </a>
             </div>
             
             {/* Spacer Column */}
             <div className="hidden md:block md:col-span-2" />

             {/* Col 2: Industries (2 cols) */}
             <div className="md:col-span-2">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6">Industries</h4>
                <div className="space-y-2">
                   {['Healthcare', 'D2C', 'B2B', 'Omnichannel', 'Education'].map(item => (
                      <FooterLink key={item} href="#">{item}</FooterLink>
                   ))}
                </div>
             </div>

             {/* Col 3: Resources (2 cols) */}
             <div className="md:col-span-2">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6">Resources</h4>
                <div className="space-y-2">
                   {['The Method', 'Case Studies', 'Insights', 'Assessment', 'Login'].map(item => (
                      <FooterLink 
                        key={item} 
                        href="#" 
                        onClick={(e) => handleLinkClick(e, item)}
                      >
                        {item}
                      </FooterLink>
                   ))}
                </div>
             </div>

             {/* Col 4: Legal (2 cols) */}
             <div className="md:col-span-2">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-900 mb-6">Legal</h4>
                <div className="space-y-2">
                   {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'].map(item => (
                      <FooterLink key={item} href="#">{item}</FooterLink>
                   ))}
                </div>
             </div>
          </div>

          {/* Credits Bar */}
          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-slate-400">
             <div>© {new Date().getFullYear()} Weaddo Inc.</div>
             <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                All Systems Operational
             </div>
             <div>
                Designed for Impact
             </div>
          </div>
       </div>
    </footer>
  );
};
