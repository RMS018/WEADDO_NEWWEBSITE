
import React, { useState, useMemo, useEffect, useRef, type ErrorInfo } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Search, ArrowRight, Calendar, User, Filter, ArrowLeft, 
  Zap, BookOpen, BrainCircuit, Activity, Layers, Globe, BarChart2, 
  Terminal, Sparkles, SortDesc, SortAsc, X, RefreshCw, 
  AlertTriangle, Quote, CheckCircle2, ChevronRight, ChevronLeft, Image as ImageIcon
} from 'lucide-react';
import { useRouter } from '../Router/SimpleRouter';
import { cn } from '../../utils/cn';
import { INSIGHT_POSTS, InsightPost, ContentBlock } from '../../content/insights';

// --- HELPERS ---

const getPostVisuals = (category: string) => {
  const map: Record<string, { Icon: any, color: string, gradient: string }> = {
    'Strategy': { Icon: BrainCircuit, color: 'text-purple-400', gradient: 'from-purple-500/20 to-indigo-500/5' },
    'AI': { Icon: Sparkles, color: 'text-emerald-400', gradient: 'from-emerald-500/20 to-teal-500/5' },
    'CX': { Icon: Activity, color: 'text-rose-400', gradient: 'from-rose-500/20 to-orange-500/5' },
    'Omnichannel': { Icon: Globe, color: 'text-cyan-400', gradient: 'from-cyan-500/20 to-blue-500/5' },
    'Operations': { Icon: Layers, color: 'text-amber-400', gradient: 'from-amber-500/20 to-yellow-500/5' },
    'Commerce': { Icon: Zap, color: 'text-pink-400', gradient: 'from-pink-500/20 to-rose-500/5' },
    'Finance': { Icon: BarChart2, color: 'text-lime-400', gradient: 'from-lime-500/20 to-green-500/5' },
    'Philosophy': { Icon: BookOpen, color: 'text-slate-400', gradient: 'from-slate-500/20 to-gray-500/5' },
  };
  return map[category] || { Icon: Terminal, color: 'text-indigo-400', gradient: 'from-indigo-500/20 to-violet-500/5' };
};

// --- COMPONENTS ---

const InsightImage = ({ src, alt, className }: { src: string, alt: string, className?: string }) => {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    setStatus('loading');
  }, [src]);

  const handleLoad = () => setStatus('loaded');
  const handleError = () => setStatus('error');

  return (
    <div className={cn("relative overflow-hidden bg-slate-800", className)}>
        {/* Placeholder / Fallback */}
        <div className={cn(
            "absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 transition-opacity duration-500",
            status === 'loaded' ? 'opacity-0' : 'opacity-100'
        )}>
            {status === 'error' ? (
                <div className="flex flex-col items-center text-slate-600">
                    <ImageIcon size={32} className="mb-2 opacity-50" />
                    <span className="text-[10px] uppercase tracking-widest font-mono">Visual Unavailable</span>
                </div>
            ) : (
                <div className="w-full h-full bg-slate-800 animate-pulse" />
            )}
        </div>

        {/* Image */}
        <img
            src={src}
            alt={alt}
            className={cn(
                "w-full h-full object-cover transition-opacity duration-500",
                status === 'loaded' ? 'opacity-100' : 'opacity-0'
            )}
            onLoad={handleLoad}
            onError={handleError}
            loading="lazy"
        />
        
        {/* Overlay for text readability if needed, though usually handled by parent container */}
    </div>
  );
};

// --- ERROR BOUNDARY ---

interface InsightErrorBoundaryProps {
  children?: React.ReactNode;
  onClose: () => void;
}

interface InsightErrorBoundaryState {
  hasError: boolean;
}

class InsightErrorBoundary extends React.Component<InsightErrorBoundaryProps, InsightErrorBoundaryState> {
  constructor(props: InsightErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(_error: Error): InsightErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Insight Modal Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 backdrop-blur-md p-6">
          <div className="bg-[#020617] border border-white/10 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl relative">
             <button 
                onClick={this.props.onClose}
                className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white transition-colors"
             >
                <X size={20} />
             </button>
             <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 border border-white/10">
                <AlertTriangle className="text-amber-500" size={32} />
             </div>
             <h3 className="text-xl font-bold text-white mb-2">Display Error</h3>
             <p className="text-slate-400 text-sm mb-6 leading-relaxed">
               We encountered an issue rendering this article.
             </p>
             <button 
                onClick={() => this.setState({ hasError: false })}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 mx-auto"
             >
                <RefreshCw size={14} /> Reload
             </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// --- MODAL COMPONENT ---

const BlogReaderModal = ({ post, onClose, onNext }: { post: InsightPost, onClose: () => void, onNext?: () => void }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const { Icon, color, gradient } = getPostVisuals(post.category);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  // Handle ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-xl p-0 md:p-6"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <motion.div 
        initial={{ y: 50, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 50, scale: 0.95 }}
        transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        className="w-full max-w-4xl h-full md:h-[90vh] bg-[#020617] border border-white/10 shadow-2xl md:rounded-2xl overflow-hidden flex flex-col relative"
      >
        {/* Progress Bar */}
        <motion.div className="absolute top-0 left-0 right-0 h-[3px] bg-indigo-500 origin-left z-50" style={{ scaleX }} />

        {/* Sticky Header */}
        <div className="h-16 border-b border-white/10 bg-[#020617]/80 backdrop-blur-md flex items-center justify-between px-6 shrink-0 relative z-40">
          <div className="flex items-center gap-3 overflow-hidden">
             <div className={cn("p-1.5 rounded-md bg-white/5 hidden md:block", color)}>
                <Icon size={16} />
             </div>
             <div className="flex flex-col min-w-0">
                <span className="text-white font-bold text-sm truncate max-w-[200px] md:max-w-md">{post.title}</span>
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest hidden md:block">
                   Reading Mode • {post.readingTimeMins} Min
                </span>
             </div>
          </div>
          <div className="flex items-center gap-2">
             <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-colors" title="Close">
                <X size={20} />
             </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-[#020617] relative custom-scrollbar" ref={scrollRef} style={{ position: 'relative' }}>
           
           {/* Hero Image Area */}
           <div className="relative h-64 md:h-80 w-full overflow-hidden">
              <InsightImage src={post.coverImageSrc} alt={post.coverImageAlt} className="w-full h-full object-cover" />
              <div className={cn("absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent opacity-90", gradient)} />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
                 <div className="flex flex-wrap gap-2 mb-4">
                    <span className={cn("px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest bg-black/40 border border-white/10 backdrop-blur-sm", color)}>
                       {post.category}
                    </span>
                    {post.tags.slice(0, 2).map(tag => (
                       <span key={tag} className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-black/40 border border-white/5 backdrop-blur-sm">
                          #{tag}
                       </span>
                    ))}
                 </div>
                 <h1 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight drop-shadow-xl mb-4">
                    {post.title}
                 </h1>
                 <div className="flex items-center gap-4 text-xs font-mono text-slate-300 uppercase tracking-widest">
                    <span>{new Date(post.dateISO).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-500" />
                    <span>{post.author}</span>
                 </div>
              </div>
           </div>

           {/* Content Blocks */}
           <div className="max-w-3xl mx-auto px-6 py-12 md:py-16">
              <div className="space-y-8 text-slate-300 leading-relaxed text-lg">
                 {post.contentBlocks.map((block, i) => {
                    switch (block.type) {
                       case 'h2':
                          return <h2 key={i} className="text-2xl md:text-3xl font-bold text-white mt-12 mb-4">{block.text}</h2>;
                       case 'p':
                          return <p key={i} className="mb-4">{block.text}</p>;
                       case 'ul':
                          return (
                             <ul key={i} className="space-y-3 my-6 bg-white/5 p-6 rounded-2xl border border-white/5">
                                {block.items?.map((item, idx) => (
                                   <li key={idx} className="flex gap-3 text-base">
                                      <CheckCircle2 className={cn("shrink-0 mt-1", color)} size={18} />
                                      <span>{item}</span>
                                   </li>
                                ))}
                             </ul>
                          );
                       case 'quote':
                          return (
                             <blockquote key={i} className="border-l-4 border-indigo-500 pl-6 py-2 my-8 italic text-xl text-white font-serif">
                                "{block.text}"
                                {block.cite && <footer className="text-sm text-slate-500 mt-2 font-sans not-italic uppercase tracking-widest font-bold">— {block.cite}</footer>}
                             </blockquote>
                          );
                       default:
                          return null;
                    }
                 })}
              </div>

              {/* Next Navigation */}
              {onNext && (
                 <div className="mt-20 pt-10 border-t border-white/10">
                    <button 
                       onClick={onNext}
                       className="w-full group flex items-center justify-between p-6 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-indigo-500/30 transition-all"
                    >
                       <div className="text-left">
                          <span className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-1 block">Read Next</span>
                          <span className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">Continue Reading</span>
                       </div>
                       <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                          <ArrowRight size={20} />
                       </div>
                    </button>
                 </div>
              )}
           </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// --- MAIN PAGE ---

export const InsightsPage = () => {
  const { navigate } = useRouter();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedPost, setSelectedPost] = useState<InsightPost | null>(null);

  // Scroll to top on mount
  useEffect(() => { window.scrollTo(0, 0); }, []);

  // Filter Logic
  const filteredPosts = useMemo(() => {
    return INSIGHT_POSTS.filter(post => {
      const matchesSearch = search.trim() === '' || 
         post.title.toLowerCase().includes(search.toLowerCase()) || 
         post.excerpt.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  const categories = ['All', ...Array.from(new Set(INSIGHT_POSTS.map(p => p.category)))];
  const featuredPost = filteredPosts[0];
  const gridPosts = filteredPosts.slice(1);

  const openNextPost = () => {
     if (!selectedPost) return;
     const currentIndex = filteredPosts.findIndex(p => p.id === selectedPost.id);
     const nextPost = filteredPosts[(currentIndex + 1) % filteredPosts.length];
     setSelectedPost(nextPost);
  };

  return (
    <div className="bg-[#020617] min-h-screen text-white font-sans selection:bg-indigo-500 selection:text-white pb-20">
       
       {/* Nav Back */}
       <div className="fixed top-6 left-6 z-50 pointer-events-none">
          <button 
            onClick={() => navigate('/')} 
            className="pointer-events-auto flex items-center gap-2 text-xs font-mono text-indigo-400 hover:text-white transition-colors uppercase tracking-widest group bg-slate-900/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg"
          >
            <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
          </button>
       </div>

       {/* Background Noise */}
       <div className="fixed inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay z-0" 
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
       />

       {/* Header */}
       <section className="relative z-10 pt-32 pb-12 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
             <div className="max-w-2xl">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block px-3 py-1 bg-indigo-900/30 border border-indigo-500/30 rounded text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-400 mb-6">
                   Thinking & Signals
                </motion.div>
                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tight mb-4">
                   Insights
                </motion.h1>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-lg text-slate-400 max-w-xl leading-relaxed">
                   Global MarTech insights & opinions. Building the operating system for modern growth.
                </motion.p>
             </div>

             <div className="w-full md:w-auto flex flex-col gap-4">
                <div className="relative group w-full md:w-72">
                   <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
                   <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-3 border border-white/10 rounded-xl bg-white/5 text-slate-300 placeholder-slate-500 focus:outline-none focus:bg-white/10 focus:border-indigo-500/50 transition-all text-sm"
                      placeholder="Search insights..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                   />
                </div>
             </div>
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2 mb-8">
             {categories.map((cat, i) => (
                <button
                   key={cat}
                   onClick={() => setActiveCategory(cat)}
                   className={cn(
                      "px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border transition-all",
                      activeCategory === cat 
                         ? "bg-indigo-500 text-white border-indigo-500" 
                         : "bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
                   )}
                >
                   {cat}
                </button>
             ))}
          </div>
       </section>

       {/* Content Area */}
       <section className="relative z-10 px-6 max-w-7xl mx-auto pb-20">
          <AnimatePresence mode="wait">
             {filteredPosts.length > 0 ? (
                <motion.div 
                  key={activeCategory}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                   {/* Featured Post */}
                   {featuredPost && (
                      <div className="mb-12">
                         <div 
                            className="group relative w-full rounded-3xl overflow-hidden border border-white/10 bg-slate-900/50 hover:border-indigo-500/50 transition-all cursor-pointer shadow-2xl"
                            onClick={() => setSelectedPost(featuredPost)}
                            role="button"
                            tabIndex={0}
                         >
                            <div className="grid md:grid-cols-2">
                               <div className="h-64 md:h-auto overflow-hidden relative">
                                  <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-transparent transition-colors z-10" />
                                  <InsightImage src={featuredPost.coverImageSrc} alt={featuredPost.coverImageAlt} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                               </div>
                               <div className="p-8 md:p-12 flex flex-col justify-center">
                                  <div className="flex items-center gap-3 mb-4">
                                     <span className="px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded text-[10px] font-bold uppercase tracking-widest border border-indigo-500/30">
                                        Featured
                                     </span>
                                     <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                                        {featuredPost.readTime} min read
                                     </span>
                                  </div>
                                  <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight group-hover:text-indigo-200 transition-colors">
                                     {featuredPost.title}
                                  </h2>
                                  <p className="text-slate-400 mb-8 line-clamp-3 text-sm leading-relaxed">
                                     {featuredPost.excerpt}
                                  </p>
                                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white group-hover:translate-x-2 transition-transform">
                                     Read Article <ArrowRight size={14} className="text-indigo-400" />
                                  </div>
                               </div>
                            </div>
                         </div>
                      </div>
                   )}

                   {/* Grid Posts */}
                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {gridPosts.map((post, i) => {
                         const { Icon, color } = getPostVisuals(post.category);
                         return (
                            <motion.div
                               key={post.id}
                               initial={{ opacity: 0, y: 20 }}
                               animate={{ opacity: 1, y: 0 }}
                               transition={{ delay: i * 0.05 }}
                               className="group flex flex-col bg-slate-900/40 border border-white/10 rounded-2xl overflow-hidden hover:bg-slate-900/60 hover:border-white/20 transition-all hover:-translate-y-1 hover:shadow-2xl h-full cursor-pointer"
                               onClick={() => setSelectedPost(post)}
                               role="button"
                               tabIndex={0}
                            >
                               <div className="h-48 overflow-hidden relative">
                                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors z-10" />
                                  <InsightImage src={post.coverImageSrc} alt={post.coverImageAlt} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                                  <div className="absolute top-4 left-4 z-20">
                                     <div className={cn("p-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10", color)}>
                                        <Icon size={16} />
                                     </div>
                                  </div>
                               </div>
                               
                               <div className="p-6 flex flex-col flex-1">
                                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 mb-3 uppercase tracking-wider">
                                     <span>{post.category}</span>
                                     <span>{new Date(post.dateISO).toLocaleDateString()}</span>
                                  </div>
                                  
                                  <h3 className="text-lg font-bold text-white leading-tight mb-3 group-hover:text-indigo-300 transition-colors line-clamp-2">
                                     {post.title}
                                  </h3>
                                  
                                  <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-3">
                                     {post.excerpt}
                                  </p>

                                  <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                                     <span className="text-xs font-bold uppercase tracking-widest text-slate-300 group-hover:text-white transition-colors flex items-center gap-2">
                                        Read <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                                     </span>
                                  </div>
                               </div>
                            </motion.div>
                         );
                      })}
                   </div>
                </motion.div>
             ) : (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="py-20 text-center"
                >
                   <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-white/5 mb-4">
                      <Search className="text-slate-500" size={24} />
                   </div>
                   <h3 className="text-white font-bold text-lg mb-2">No insights found</h3>
                   <p className="text-slate-400 text-sm">Adjust your filters to see more results.</p>
                   <button 
                      onClick={() => { setSearch(''); setActiveCategory('All'); }}
                      className="mt-6 text-xs font-bold uppercase tracking-widest text-indigo-400 hover:text-white"
                   >
                      Clear Filters
                   </button>
                </motion.div>
             )}
          </AnimatePresence>
       </section>

       {/* Modal */}
       <AnimatePresence>
          {selectedPost && (
             <InsightErrorBoundary onClose={() => setSelectedPost(null)}>
                <BlogReaderModal 
                   post={selectedPost} 
                   onClose={() => setSelectedPost(null)}
                   onNext={openNextPost}
                />
             </InsightErrorBoundary>
          )}
       </AnimatePresence>

    </div>
  );
};
