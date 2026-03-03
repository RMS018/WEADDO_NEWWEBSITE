
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useTransform, useSpring, useMotionValue, useMotionValueEvent, MotionValue } from 'framer-motion';
import { 
  ArrowRight, Search, Filter, TrendingUp, Globe, BrainCircuit, 
  BarChart2, Zap, Play, BookOpen, Clock, Tag, ExternalLink,
  ChevronRight, Mic, LayoutGrid, CheckCircle2, ShieldAlert,
  Activity, RefreshCw, Layers, Database, Cpu, Share2, 
  MapPin, Radio, Terminal, Command, Hash, Download, Star,
  MoveUpRight, ArrowUpRight, FileText, X, Radar, Target,
  Scale, Server, DollarSign, Crosshair, ChevronDown, Info,
  Newspaper, Maximize2, Minimize2, ChevronUp, Bot, ArrowLeft,
  AlertTriangle, Triangle, Hexagon, Circle, Power, FileStack,
  Headphones, Briefcase, Calendar
} from 'lucide-react';
import { SceneWrapper, SectionTitle } from '../SceneWrapper';
import { Footer } from '../Layout/Footer';
import { useRouter } from '../Router/SimpleRouter';
import { useAssessment } from '../Assessment/AssessmentContext';
import { useAIMode } from '../AIMode/AIModeContext';
import { cn } from '../../utils/cn';
// @ts-ignore
import { geoEqualEarth, geoMercator, geoPath } from 'd3-geo';
// @ts-ignore
import { feature } from 'topojson-client';

// --- HELPER COMPONENTS ---

const CountUp = ({ value, prefix = "", suffix = "" }: { value: number, prefix?: string, suffix?: string }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    
    const duration = 2000;
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = (t: number) => 1 - Math.pow(1 - t, 3); // Cubic out
      
      setCount(Math.floor(start + (end - start) * ease(progress)));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value]);
  
  return <>{prefix}{count}{suffix}</>;
};

const useContainerDimensions = (myRef: React.RefObject<HTMLElement>) => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const getDimensions = () => ({
      width: myRef.current?.offsetWidth || 0,
      height: myRef.current?.offsetHeight || 0
    });

    const handleResize = () => {
      setDimensions(getDimensions());
    };

    if (myRef.current) {
      setDimensions(getDimensions());
    }

    const observer = new ResizeObserver(() => {
       handleResize();
    });
    
    if (myRef.current) observer.observe(myRef.current);

    return () => {
      observer.disconnect();
    };
  }, [myRef]);

  return dimensions;
};

const GrainOverlay = () => (
  <div 
    className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none z-0" 
    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
  />
);

const NavBack = () => {
  const { navigate } = useRouter();
  return (
    <div className="fixed top-6 left-6 z-50 pointer-events-none">
      <button 
        onClick={() => navigate('/')} 
        className="pointer-events-auto flex items-center gap-2 text-xs font-mono text-indigo-400 hover:text-white transition-colors uppercase tracking-widest group bg-slate-900/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-lg"
      >
        <ArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
      </button>
    </div>
  );
};

// 1. HERO MAP CONSTANTS
const DATA_SOURCES = [
  { id: 'gdelt', label: 'GDELT Project', site: 'https://www.gdeltproject.org/', docs: 'https://blog.gdeltproject.org/gdelt-2-1-launch/' },
  { id: 'arxiv', label: 'arXiv API', site: 'https://arxiv.org/', docs: 'https://arxiv.org/help/api/' },
  { id: 'huggingface', label: 'Hugging Face', site: 'https://huggingface.co/models', docs: 'https://huggingface.co/docs/hub/api' },
  { id: 'github', label: 'GitHub Trending', site: 'https://github.com/trending', docs: 'https://docs.github.com/en/rest' },
  { id: 'wiki', label: 'Wikimedia', site: 'https://pageviews.wmcloud.org/', docs: 'https://wikimedia.org/api/rest_v1/#/Pageviews%20data' },
];

const PRESSURE_BARS = [
  { id: 'models', label: 'Model Releases', score: 94, delta: '+12%', spark: [40, 55, 60, 75, 85, 90, 94] },
  { id: 'enterprise', label: 'Enterprise Adoption', score: 88, delta: '+8%', spark: [50, 55, 62, 68, 72, 80, 88] },
  { id: 'policy', label: 'Regulation & Policy', score: 82, delta: '+15%', spark: [30, 45, 40, 55, 65, 75, 82] },
  { id: 'research', label: 'Research Breakthroughs', score: 76, delta: '+5%', spark: [60, 62, 65, 64, 70, 72, 76] },
  { id: 'opensource', label: 'Open Source Velocity', score: 91, delta: '+22%', spark: [40, 50, 65, 75, 80, 88, 91] },
  { id: 'compute', label: 'Compute & Infra', score: 85, delta: '+10%', spark: [70, 72, 75, 78, 80, 82, 85] },
  { id: 'agents', label: 'Agents & Automation', score: 72, delta: '+18%', spark: [20, 30, 40, 50, 60, 65, 72] },
  { id: 'safety', label: 'Security & Safety', score: 68, delta: '+4%', spark: [10, 20, 30, 25, 40, 55, 68] },
];

const TOPIC_CLUSTERS = [
  { label: "Agents", count: 124 },
  { label: "Inference", count: 89 },
  { label: "Safety", count: 65 },
  { label: "Enterprise", count: 210 },
  { label: "Open Models", count: 145 },
  { label: "Regulation", count: 32 }
];

const CORRELATIONS = [
  "Open Source velocity rising alongside Model releases",
  "Policy coverage spikes after major releases",
  "Research volume leads enterprise adoption by 14 days"
];

const GLOBAL_HUBS = [
  { id: 'sf', name: 'San Francisco', lat: 37.7749, lon: -122.4194, stats: { news: 98, research: 95 } },
  { id: 'nyc', name: 'New York', lat: 40.7128, lon: -74.0060, stats: { news: 92, research: 88 } },
  { id: 'lon', name: 'London', lat: 51.5074, lon: -0.1278, stats: { news: 89, research: 85 } },
  { id: 'ber', name: 'Berlin', lat: 52.5200, lon: 13.4050, stats: { news: 85, research: 82 } },
  { id: 'tel', name: 'Tel Aviv', lat: 32.0853, lon: 34.7818, stats: { news: 87, research: 89 } },
  { id: 'blr', name: 'Bengaluru', lat: 12.9716, lon: 77.5946, stats: { news: 94, research: 96 } },
  { id: 'sin', name: 'Singapore', lat: 1.3521, lon: 103.8198, stats: { news: 88, research: 84 } },
  { id: 'tok', name: 'Tokyo', lat: 35.6762, lon: 139.6503, stats: { news: 86, research: 80 } },
  { id: 'bei', name: 'Beijing', lat: 39.9042, lon: 116.4074, stats: { news: 90, research: 88 } },
];

const INDIA_HUBS = [
  { id: 'del', name: 'Delhi NCR', lat: 28.7041, lon: 77.1025, stats: { news: 90, research: 85 } },
  { id: 'mum', name: 'Mumbai', lat: 19.0760, lon: 72.8777, stats: { news: 88, research: 80 } },
  { id: 'blr', name: 'Bengaluru', lat: 12.9716, lon: 77.5946, stats: { news: 98, research: 99 } },
  { id: 'hyd', name: 'Hyderabad', lat: 17.3850, lon: 78.4867, stats: { news: 85, research: 90 } },
  { id: 'che', name: 'Chennai', lat: 13.0827, lon: 80.2707, stats: { news: 80, research: 85 } },
  { id: 'pun', name: 'Pune', lat: 18.5204, lon: 73.8567, stats: { news: 82, research: 84 } },
];

const HUB_DATA: Record<string, { label: string, region: string, news: number, research: number, oss: number, drivers: string[], feed: any[] }> = {
  'sf': {
    label: "San Francisco", region: "Global", news: 98, research: 95, oss: 92,
    drivers: ["GenAI Startups", "VC Funding", "Talent Density"],
    feed: [
      { title: "OpenAI DevDay Recap", source: "TechCrunch", time: "2h ago" },
      { title: "Anthropic's New Safety Paper", source: "arXiv", time: "5h ago" },
      { title: "Llama 3 Fine-tuning Guide", source: "GitHub", time: "8h ago" },
      { title: "Cerebras IPO Rumors", source: "The Information", time: "10h ago" },
      { title: "Mistral Large Benchmarks", source: "Hugging Face", time: "12h ago" }
    ]
  },
  'blr': {
    label: "Bengaluru", region: "India", news: 94, research: 88, oss: 96,
    drivers: ["GCC Innovation", "SaaS Integration", "Developer Hub"],
    feed: [
      { title: "IndiaAI Mission Launch", source: "YourStory", time: "1h ago" },
      { title: "Sarvam AI Releases Open Model", source: "Hugging Face", time: "3h ago" },
      { title: "Infosys Topaz Report", source: "Press", time: "10h ago" },
      { title: "Krutrim Cloud Access", source: "TechCrunch", time: "12h ago" },
      { title: "IIT Madras AI Center", source: "NDTV", time: "14h ago" }
    ]
  }
};

const RESEARCH_FLOWS = [
  { start: 'sf', end: 'lon' },
  { start: 'sf', end: 'tok' },
  { start: 'lon', end: 'blr' },
  { start: 'nyc', end: 'ber' },
  { start: 'blr', end: 'sin' },
  { start: 'sin', end: 'tok' },
  { start: 'tel', end: 'sf' },
  { start: 'bei', end: 'sf' },
];

// 2. LIVE FEED CONSTANTS
type SourceId = 'openai' | 'anthropic' | 'google' | 'ainews';

interface IntelligenceArticle {
  id: string;
  sourceId: SourceId;
  title: string;
  excerpt: string;
  fullContentHtml: string;
  imageUrl: string;
  sourceName: string;
  sourceUrl: string;
  timestamp: string; // ISO date
  readTime: string;
  isBreaking: boolean;
  tags: string[];
  sentiment?: 'Positive' | 'Neutral' | 'Critical';
}

const SOURCE_CONFIG: Record<SourceId, { name: string, color: string, border: string, bg: string, icon: any }> = {
  openai: { name: 'OpenAI Research', color: 'text-emerald-400', border: 'border-emerald-500/50', bg: 'bg-emerald-500/10', icon: Bot },
  anthropic: { name: 'Anthropic News', color: 'text-amber-200', border: 'border-amber-500/50', bg: 'bg-amber-500/10', icon: BrainCircuit },
  google: { name: 'Google DeepMind', color: 'text-cyan-400', border: 'border-cyan-500/50', bg: 'bg-cyan-500/10', icon: Globe },
  ainews: { name: 'AI News Daily', color: 'text-pink-400', border: 'border-pink-500/50', bg: 'bg-pink-500/10', icon: Activity }
};

const MOCK_LIVE_FEED: IntelligenceArticle[] = [
  {
    id: 'art-001',
    sourceId: 'openai',
    title: "Sora v2: World Simulation at Scale",
    excerpt: "New benchmarks show Sora v2 simulating complex physics with 99% accuracy. The implications for synthetic data generation are profound.",
    fullContentHtml: `
      <p class="lead">Today we are releasing early research previews of Sora v2, a video generation model that can simulate the physical world with unprecedented fidelity.</p>
      <h3>From Video to Simulation</h3>
      <p>Unlike previous iterations, Sora v2 doesn't just generate pixels; it models the underlying physics of the scene. In our internal benchmarks, object permanence and collision detection scores have improved by 45% compared to v1.</p>
      <div class="bg-white/5 p-4 rounded-lg border border-white/10 my-6">
        <strong>Key Technical Leap:</strong> Spacetime Patches. By treating video as a sequence of spacetime patches, we can train on variable durations, resolutions, and aspect ratios.
      </div>
      <h3>Impact on Synthetic Data</h3>
      <p>The primary utility of this model extends beyond entertainment. We are seeing early partners use Sora v2 to generate synthetic training data for robotics, autonomous vehicles, and complex logistical planning.</p>
      <ul>
        <li><strong>Robotics:</strong> Zero-shot transfer to real world.</li>
        <li><strong>Gaming:</strong> Infinite asset generation.</li>
        <li><strong>Science:</strong> Visualizing protein folding dynamics.</li>
      </ul>
      <p>We are currently red-teaming the model with domain experts in misinformation, hateful content, and bias.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    sourceName: "OpenAI Blog",
    sourceUrl: "https://openai.com/research",
    timestamp: new Date().toISOString(), // Today
    readTime: "8 min",
    isBreaking: true,
    tags: ["Generative Video", "Physics Engine", "Synthetic Data"],
    sentiment: "Positive"
  },
  {
    id: 'art-002',
    sourceId: 'anthropic',
    title: "Claude 4.5 Constitution: Focus on Agentic Safety",
    excerpt: "Updated Constitutional AI principles now include specific guidelines for autonomous tool use and financial transaction safety.",
    fullContentHtml: `
      <p>As we move towards more agentic systems capable of taking actions on behalf of users, our safety frameworks must evolve. Today, we are publishing the v2 Constitutional AI set.</p>
      <h3>The Agentic Gap</h3>
      <p>LLMs that chat are fundamentally different from LAMs (Large Action Models) that do. The risks shift from "harmful output" to "harmful outcome".</p>
      <p>New principles added:</p>
      <ol>
        <li><strong>Financial Conservatism:</strong> The model should never execute a financial transaction without explicit, step-by-step user confirmation.</li>
        <li><strong>Tool Boundaries:</strong> The model must respect API limits and not attempt to bypass rate limits or authentication layers.</li>
        <li><strong>Non-proliferation:</strong> Code generation for autonomous replication is strictly inhibited.</li>
      </ol>
      <p>These updates are live in Claude 4.5 starting today.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1200&auto=format&fit=crop",
    sourceName: "Anthropic News",
    sourceUrl: "https://www.anthropic.com/news",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    readTime: "5 min",
    isBreaking: false,
    tags: ["AI Safety", "Constitutional AI", "Agents"],
    sentiment: "Neutral"
  },
  {
    id: 'art-003',
    sourceId: 'google',
    title: "Gemini 2.0 Flash: Sub-10ms Latency on Mobile",
    excerpt: "New quantization techniques allow Gemini 2.0 Flash to run locally on Pixel 10 devices with near-instant response times.",
    fullContentHtml: `
      <p>Latency is the killer of conversational flow. With Gemini 2.0 Flash, we have achieved a breakthrough in on-device processing.</p>
      <h3>4-bit Quantization</h3>
      <p>By aggressively quantizing the model weights without significant accuracy loss, we've fit a 7B parameter model into the memory footprint of a standard smartphone.</p>
      <p>Benchmarks:</p>
      <ul>
        <li><strong>MMLU:</strong> 78.5% (comparable to GPT-3.5)</li>
        <li><strong>Latency:</strong> < 10ms token generation</li>
        <li><strong>Power:</strong> 40% reduction in NPU draw</li>
      </ul>
      <p>This enables real-time translation, voice interaction, and visual search without sending data to the cloud.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1662947036644-ecfa7223b2c9?q=80&w=1200&auto=format&fit=crop",
    sourceName: "Google DeepMind",
    sourceUrl: "https://blog.google/technology/ai",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    readTime: "4 min",
    isBreaking: false,
    tags: ["Edge AI", "Mobile", "Gemini"],
    sentiment: "Positive"
  },
  {
    id: 'art-004',
    sourceId: 'ainews',
    title: "Global Compute Cap: EU Proposes New Limits",
    excerpt: "Draft legislation suggests capping training runs at 10^26 FLOPs without a special license. Industry leaders push back.",
    fullContentHtml: `
      <p>Brussels has leaked a new draft of the AI Act amendment that specifically targets "Frontier Training Runs".</p>
      <h3>The 10^26 FLOPs Ceiling</h3>
      <p>Any model training run exceeding this compute threshold would require:</p>
      <ul>
        <li>Pre-notification to the EU AI Board (60 days in advance).</li>
        <li>Mandatory third-party safety audits.</li>
        <li>Kill-switch implementation accessible by regulators.</li>
      </ul>
      <p><strong>Industry Reaction:</strong> Major labs argue this will stifle innovation and push development to unregulated jurisdictions. Open source advocates worry this entrenchment favors incumbents who can afford the compliance overhead.</p>
    `,
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
    sourceName: "AI News Daily",
    sourceUrl: "#",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    readTime: "6 min",
    isBreaking: false,
    tags: ["Regulation", "EU AI Act", "Compute"],
    sentiment: "Critical"
  }
];

const WEADDO_BLOGS = [
  {
    id: 'weaddo-001',
    title: "The End of the Funnel: Why 'Lifecycle' is the New Growth Engine",
    excerpt: "The traditional marketing funnel is dead. Discover why leading brands are shifting to infinite loops of retention and advocacy, driven by unified data layers.",
    content: `
      <p class="lead">The linear funnel—Awareness, Consideration, Conversion—is a relic of a simpler time. Today’s consumer journey is a complex, non-linear loop of interactions.</p>
      <h3>From Funnel to Flywheel</h3>
      <p>Growth no longer happens just at the point of sale. It happens in the moments *after* purchase—during onboarding, support interactions, and re-engagement.</p>
      <div class="bg-indigo-900/30 p-4 rounded-lg border border-indigo-500/30 my-6">
        <strong>The Weaddo Insight:</strong> Brands that focus on "Lifecycle Continuity" see a 40% higher LTV than those obsessed with acquisition alone.
      </div>
      <h3>Connecting the Dots</h3>
      <p>To power this flywheel, you need three things:</p>
      <ul>
        <li><strong>Unified Data:</strong> A single view of the customer across all touchpoints.</li>
        <li><strong>Orchestration:</strong> The ability to trigger actions in one channel based on behavior in another.</li>
        <li><strong>Feedback Loops:</strong> Systems that learn from every interaction.</li>
      </ul>
      <p>WeaddoOS is built to solve exactly this: replacing the funnel with a continuous, intelligent lifecycle engine.</p>
    `,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    author: "Weaddo Strategy Team",
    date: "Oct 12, 2024",
    readTime: "5 min",
    tags: ["Growth Strategy", "Lifecycle Marketing", "Data"]
  },
  {
    id: 'weaddo-002',
    title: "First-Party Data Strategies for a Cookieless World",
    excerpt: "With third-party cookies crumbling, your data foundation is your biggest asset. Here's how to build it right using a Customer Data Platform (CDP) approach.",
    content: `
      <p>Privacy regulations and browser changes are dismantling the old ad-tech ecosystem. The era of renting audiences is over; the era of owning them has begun.</p>
      <h3>The Asset You Own</h3>
      <p>First-party data—data you collect directly from your audience—is now the gold standard. It's compliant, accurate, and free from platform dependency.</p>
      <h3>Building the Foundation</h3>
      <p>How do you scale first-party data?</p>
      <ol>
        <li><strong>Value Exchange:</strong> Give users a reason to share data (content, utility, exclusive access).</li>
        <li><strong>Identity Resolution:</strong> Stitch together anonymous browsing with known profiles.</li>
        <li><strong>Activation:</strong> Don't just store data; use it to personalize in real-time.</li>
      </ol>
      <p>We help enterprises deploy robust CDPs that turn raw first-party data into actionable segments.</p>
    `,
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1200&auto=format&fit=crop",
    author: "Data Science Lead",
    date: "Sep 28, 2024",
    readTime: "6 min",
    tags: ["Data Privacy", "CDP", "AdTech"]
  },
  {
    id: 'weaddo-003',
    title: "AI in CX: Moving Beyond Basic Chatbots",
    excerpt: "How Generative AI and Agentic Workflows are transforming customer support from a cost center into a revenue driver.",
    content: `
      <p>Most "AI" in customer support today is just glorified FAQs. But the next wave—powered by LLMs and agents—is different.</p>
      <h3>The Agentic Difference</h3>
      <p>Old bots followed scripts. New agents understand intent, reason through problems, and take action.</p>
      <ul>
        <li><strong>Context Awareness:</strong> Knowing a user's purchase history before they ask.</li>
        <li><strong>Action Taking:</strong> Processing a refund or changing a booking directly, not just linking to a form.</li>
        <li><strong>Empathy at Scale:</strong> Responses that feel human and situational.</li>
      </ul>
      <p>We are seeing Weaddo partners reduce ticket volume by 60% while increasing CSAT, simply by deploying agentic workflows.</p>
    `,
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop",
    author: "AI Innovation Team",
    date: "Sep 15, 2024",
    readTime: "4 min",
    tags: ["Generative AI", "CX", "Automation"]
  },
  {
    id: 'weaddo-004',
    title: "Orchestrating the Omnichannel Symphony",
    excerpt: "Why most \"omnichannel\" strategies are just multi-channel noise, and how to truly unify the experience across web, app, and store.",
    content: `
      <p>Being everywhere isn't enough. You have to be *connected* everywhere.</p>
      <h3>Multi-channel vs. Omnichannel</h3>
      <p><strong>Multi-channel</strong> is having a website, an app, and a store. <strong>Omnichannel</strong> is when the cart you built on the app is waiting for you at the store register.</p>
      <h3>The Orchestration Layer</h3>
      <p>True omnichannel requires a layer that sits above your channels, holding state and directing traffic. This is the "brain" of your CX.</p>
      <p>Without it, you have disjointed silos. With it, you have a symphony.</p>
    `,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=1200&auto=format&fit=crop",
    author: "Solution Architect",
    date: "Aug 30, 2024",
    readTime: "7 min",
    tags: ["Omnichannel", "Retail", "Architecture"]
  }
];

// Expanded to 12 Vectors for the Dodecagon Radar
const DETAILED_VECTORS = [
  { id: 'llm', label: "Reasoning", value: 85, color: "text-indigo-400", track: "bg-indigo-500", desc: "Chain-of-thought capabilities approaching human expert baseline." },
  { id: 'multi', label: "Multimodal", value: 92, color: "text-pink-400", track: "bg-pink-500", desc: "Real-time video/audio processing velocity." },
  { id: 'robotics', label: "Robotics", value: 64, color: "text-orange-400", track: "bg-orange-500", desc: "Sim-to-real transfer efficiency." },
  { id: 'bio', label: "Bio-AI", value: 78, color: "text-emerald-400", track: "bg-emerald-500", desc: "Generative protein design & drug discovery." },
  { id: 'agentic', label: "Agents", value: 72, color: "text-cyan-400", track: "bg-cyan-500", desc: "Autonomous task execution and planning." },
  { id: 'context', label: "Context", value: 88, color: "text-violet-400", track: "bg-violet-500", desc: "Infinite context window utilization." },
  { id: 'edge', label: "Edge", value: 68, color: "text-yellow-400", track: "bg-yellow-500", desc: "On-device inference efficiency." },
  { id: 'safety', label: "Safety", value: 55, color: "text-red-400", track: "bg-red-500", desc: "Alignment and interpretability metrics." },
  { id: 'synthetic', label: "Synthetic", value: 82, color: "text-blue-400", track: "bg-blue-500", desc: "Data generation for training." },
  { id: 'code', label: "Code", value: 90, color: "text-lime-400", track: "bg-lime-500", desc: "Self-correction and code generation." },
  { id: 'audio', label: "Audio", value: 86, color: "text-fuchsia-400", track: "bg-fuchsia-500", desc: "Voice synthesis and understanding." },
  { id: 'vision', label: "Vision", value: 94, color: "text-rose-400", track: "bg-rose-500", desc: "Object detection and scene understanding." }
];

// --- HOOKS ---

const useIntelligenceFeed = () => {
  const [feed, setFeed] = useState<IntelligenceArticle[]>([]);
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);

  useEffect(() => {
    // SIMULATION: In a real app, this would fetch from an RSS-to-JSON endpoint
    // Checking "cache" or fetching new
    const loadData = () => {
      // Simulate network delay
      setTimeout(() => {
        setFeed(MOCK_LIVE_FEED);
        setLastRefreshed(new Date());
      }, 500);
    };

    loadData();
  }, []);

  return { feed, lastRefreshed };
};

// --- HERO SUB-COMPONENTS ---

const HeroFilter = ({ label, active, onClick }: { label: string, active?: boolean, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={cn(
      "px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider border transition-all whitespace-nowrap shrink-0",
      active 
        ? "bg-indigo-500/20 border-indigo-500 text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.2)]" 
        : "bg-white/5 border-white/10 text-slate-500 hover:border-white/30 hover:text-slate-300"
    )}
  >
    {label}
  </button>
);

const BriefingItem: React.FC<{ item: any, index: number }> = ({ item, index }) => (
  <motion.a 
    href="#"
    className="block p-4 mb-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group relative overflow-hidden"
    initial={{ x: 50, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ delay: index * 0.1 }}
  >
     <div className="flex justify-between items-start mb-1">
        <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-300 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">{item.category || "Signal"}</span>
        <span className="text-[9px] font-mono text-slate-500">{item.time}</span>
     </div>
     <h4 className="text-sm font-bold text-white leading-snug mb-1 group-hover:text-indigo-200 transition-colors">{item.title}</h4>
     <div className="flex justify-between items-center text-[10px] text-slate-400">
        <span>{item.source}</span>
        <span className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400">
           Open <ExternalLink size={10} />
        </span>
     </div>
  </motion.a>
);

const PatternsSidebar: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 20 }}
    transition={{ duration: 0.5 }}
    className="h-full overflow-y-auto px-6 pb-20 custom-scrollbar"
  >
    <div className="mb-8">
      <h3 className="text-xl font-black text-white uppercase tracking-tight mb-1">PATTERNS</h3>
      <p className="text-xs text-slate-400">What’s moving AI right now.</p>
    </div>

    <div className="mb-8">
      <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Fastest Movers (24h)</div>
      {PRESSURE_BARS.slice(0, 4).map((bar, i) => (
        <div key={bar.id} className="mb-3">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-bold text-slate-300">{bar.label}</span>
            <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-400">
              <TrendingUp size={10} /> {bar.delta}
            </div>
          </div>
          <div className="h-1 bg-white/10 rounded-full overflow-hidden">
            <div style={{ width: `${bar.score}%` }} className="h-full bg-indigo-500/50" />
          </div>
        </div>
      ))}
    </div>

    <div className="mb-8">
      <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Topic Clusters</div>
      <div className="flex flex-wrap gap-2">
        {TOPIC_CLUSTERS.map((topic, i) => (
          <div key={i} className="px-3 py-1.5 rounded border border-white/10 bg-white/5 flex items-center gap-2 hover:border-indigo-500/50 transition-colors cursor-pointer group">
            <span className="text-[10px] font-bold text-slate-300 group-hover:text-white">{topic.label}</span>
            <span className="text-[9px] font-mono text-slate-500 bg-black/20 px-1 rounded">{topic.count}</span>
          </div>
        ))}
      </div>
    </div>

    <div className="mb-8">
      <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Signal Correlations</div>
      <ul className="space-y-3">
        {CORRELATIONS.map((c, i) => (
          <li key={i} className="flex gap-3 text-xs text-slate-400 leading-relaxed">
            <div className="mt-1 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
            {c}
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const FocusSidebar: React.FC<{ region: string }> = ({ region }) => {
  const hubKey = region === 'INDIA' ? 'blr' : 'sf';
  const data = HUB_DATA[hubKey];

  return (
    <motion.div
      key={hubKey}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.5 }}
      className="h-full overflow-y-auto px-6 pb-20 custom-scrollbar"
    >
      <div className="mb-8">
        <h3 className="text-xl font-black text-white uppercase tracking-tight mb-1">FOCUS: {data.label}</h3>
        <p className="text-xs text-slate-400">Live briefing for {data.region} Hub.</p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-8">
        <div className="p-3 rounded bg-white/5 border border-white/10 text-center">
          <div className="text-xl font-black text-white">{data.news}</div>
          <div className="text-[8px] font-mono text-slate-500 uppercase">News</div>
        </div>
        <div className="p-3 rounded bg-white/5 border border-white/10 text-center">
          <div className="text-xl font-black text-indigo-400">{data.research}</div>
          <div className="text-[8px] font-mono text-slate-500 uppercase">Research</div>
        </div>
        <div className="p-3 rounded bg-white/5 border border-white/10 text-center">
          <div className="text-xl font-black text-emerald-400">{data.oss}</div>
          <div className="text-[8px] font-mono text-slate-500 uppercase">OSS</div>
        </div>
      </div>

      <div className="mb-8">
        <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Key Drivers</div>
        <ul className="space-y-2">
          {data.drivers.map((d, i) => (
            <li key={i} className="flex items-center gap-2 text-xs font-bold text-white">
              <CheckCircle2 size={12} className="text-indigo-500" /> {d}
            </li>
          ))}
        </ul>
      </div>

      <div className="mb-8">
        <div className="text-[10px] font-mono text-indigo-400 uppercase tracking-widest mb-4 border-b border-white/10 pb-2">Local Briefing</div>
        <div className="space-y-2">
          {data.feed.map((item: any, i: number) => (
            <BriefingItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

interface PressureBarProps {
  item: {
    id: string;
    label: string;
    score: number;
    delta: string;
    spark: number[];
  };
  index: number;
  scene: number;
  loading: boolean;
}

const PressureBar: React.FC<PressureBarProps> = ({ item, index, scene, loading }) => {
  const isHigh = item.score > 90;
  
  return (
    <motion.div 
      className="relative mb-4 group cursor-pointer"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: loading ? 0.5 : 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <div className="flex justify-between text-[10px] font-mono text-slate-400 mb-1.5 uppercase tracking-wider">
        <span className={cn("transition-colors font-bold", scene >= 2 && "text-white")}>{item.label}</span>
        <span className={cn("transition-colors font-mono", isHigh ? "text-rose-400" : "text-indigo-400")}>
           {loading ? '--' : item.score}
        </span>
      </div>
      
      <div className="h-2 w-full bg-slate-800/50 rounded-sm overflow-hidden relative border border-white/5">
        <motion.div 
          className={cn(
            "h-full rounded-sm relative",
            isHigh ? "bg-rose-600 shadow-[0_0_10px_rgba(225,29,72,0.5)]" : "bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
          )}
          initial={{ width: 0 }}
          animate={{ width: scene >= 1 && !loading ? `${item.score}%` : 0 }}
          transition={{ duration: 1.5, delay: index * 0.1, ease: "circOut" }}
        >
           <motion.div 
             className="absolute top-0 bottom-0 w-[20px] bg-white/40 blur-[5px]"
             animate={{ x: ["-100%", "500%"] }}
             transition={{ duration: 3, repeat: Infinity, delay: Math.random() * 2, ease: "linear" }}
           />
        </motion.div>
      </div>
    </motion.div>
  );
};

// --- CINEMATIC MAP ---

const CinematicMap = ({ view, lens }: { view: 'GLOBAL' | 'INDIA', lens: 'GENERAL' | 'RESEARCH' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dimensions = useContainerDimensions(containerRef);
  const [geoData, setGeoData] = useState<any>(null);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const isGlobal = view === 'GLOBAL';
  const nodes = isGlobal ? GLOBAL_HUBS : INDIA_HUBS;
  const isResearch = lens === 'RESEARCH';

  useEffect(() => {
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json')
      .then(res => res.json())
      .then(data => {
        // @ts-ignore
        const land = feature(data, data.objects.land);
        // @ts-ignore
        const countries = feature(data, data.objects.countries);
        setGeoData({ land, countries });
      })
      .catch(err => console.error("Map load error:", err));
  }, []);

  const { path, projection } = useMemo(() => {
    if (!geoData || dimensions.width === 0 || dimensions.height === 0) return { path: null, projection: null };
    
    const { width, height } = dimensions;
    
    let proj;
    if (view === 'INDIA') {
      const indiaFeature = {
        type: "LineString",
        coordinates: [[68, 6], [98, 36]]
      };
      proj = geoMercator().fitSize([width, height], indiaFeature as any);
    } else {
      proj = geoEqualEarth().fitSize([width, height], { type: "Sphere" });
    }
    
    return { path: geoPath(proj), projection: proj };
  }, [geoData, view, dimensions]);

  if (!geoData || !path || !projection) {
    return (
      <div ref={containerRef} className="w-full h-full flex items-center justify-center text-xs font-mono text-slate-500 animate-pulse bg-[#020617]">
        INITIALIZING GEOSPATIAL DATA...
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full h-full bg-[#020617] overflow-hidden">
        <div 
           className="absolute inset-0 bg-[linear-gradient(rgba(55,65,81,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(55,65,81,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" 
        />

        <motion.svg 
           width="100%"
           height="100%"
           className="w-full h-full absolute inset-0"
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ duration: 1 }}
        >
           <defs>
              <filter id="glow">
                 <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                 <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                 </feMerge>
              </filter>
              <radialGradient id="heatGradient" cx="50%" cy="50%" r="50%">
                 <stop offset="0%" stopColor="#6366f1" stopOpacity="0.6" />
                 <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
              </radialGradient>
           </defs>

           <path 
              d={path(geoData.land)} 
              fill="#1e293b" 
              stroke="#334155" 
              strokeWidth="0.5"
              className="transition-all duration-1000 ease-in-out"
           />

           <path 
              d={path(geoData.countries)}
              fill="none"
              stroke="#334155"
              strokeWidth="0.2"
              strokeOpacity="0.5"
           />

           {nodes.map((node: any) => {
              const [x, y] = projection([node.lon, node.lat]) || [0, 0];
              const isSelected = selectedNode === node.id;
              const isHovered = hoveredNode === node.id;
              
              if (!x || !y) return null;

              return (
                 <g 
                    key={node.id} 
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    onClick={(e) => { e.stopPropagation(); setSelectedNode(node.id === selectedNode ? null : node.id); }}
                 >
                    <motion.circle 
                       cx={x} cy={y} 
                       r={isResearch ? 40 : 20}
                       fill="url(#heatGradient)"
                       initial={{ opacity: 0 }}
                       animate={{ 
                          opacity: isHovered || isSelected ? 0.8 : 0.3,
                          scale: isHovered || isSelected ? 1.2 : 1 
                       }}
                       className="pointer-events-none"
                    />

                    <motion.circle 
                       cx={x} cy={y} 
                       r={4}
                       fill="none"
                       stroke={isResearch ? "#a5b4fc" : "#6366f1"}
                       strokeWidth="1"
                       animate={{ r: [4, 12], opacity: [0.8, 0] }}
                       transition={{ duration: 2, repeat: Infinity }}
                    />

                    <circle 
                       cx={x} cy={y} 
                       r={isHovered || isSelected ? 3 : 2}
                       fill={isSelected ? "#fff" : (isResearch ? "#a5b4fc" : "#818cf8")}
                       stroke="#020617"
                       strokeWidth="1"
                    />

                    <AnimatePresence>
                       {(isHovered || isSelected) && (
                          <motion.g
                             initial={{ opacity: 0, y: 5 }}
                             animate={{ opacity: 1, y: 0 }}
                             exit={{ opacity: 0 }}
                             pointerEvents="none"
                          >
                             <rect 
                                x={x + 10} y={y - 30} 
                                width="140" height="50" 
                                rx="4" fill="#0f172a" stroke="#334155" strokeWidth="1"
                                className="drop-shadow-lg opacity-90"
                             />
                             <text x={x + 20} y={y - 15} fill="white" fontSize="10" fontWeight="bold" fontFamily="monospace">
                                {node.name}
                             </text>
                             <text x={x + 20} y={y} fill="#94a3b8" fontSize="8" fontFamily="monospace">
                                NEWS: {node.stats?.news || 0}
                             </text>
                             <text x={x + 70} y={y} fill="#818cf8" fontSize="8" fontFamily="monospace">
                                R&D: {node.stats?.research || 0}
                             </text>
                          </motion.g>
                       )}
                    </AnimatePresence>
                 </g>
              );
           })}

           <AnimatePresence>
              {isResearch && isGlobal && RESEARCH_FLOWS.map((flow, i) => {
                 const startNode = GLOBAL_HUBS.find(n => n.id === flow.start);
                 const endNode = GLOBAL_HUBS.find(n => n.id === flow.end);
                 if (!startNode || !endNode) return null;

                 const [x1, y1] = projection([startNode.lon, startNode.lat]) || [0, 0];
                 const [x2, y2] = projection([endNode.lon, endNode.lat]) || [0, 0];
                 
                 const dx = x2 - x1, dy = y2 - y1;
                 const dr = Math.sqrt(dx * dx + dy * dy);
                 const pathD = `M${x1},${y1}A${dr},${dr} 0 0,1 ${x2},${y2}`;

                 return (
                    <motion.path 
                       key={`flow-${i}`}
                       d={pathD}
                       fill="none"
                       stroke="#6366f1"
                       strokeWidth="0.5"
                       strokeOpacity="0.3"
                       initial={{ pathLength: 0 }}
                       animate={{ pathLength: 1 }}
                       exit={{ opacity: 0 }}
                       transition={{ duration: 1.5, delay: i * 0.1 }}
                    />
                 );
              })}
           </AnimatePresence>

        </motion.svg>

        <div className="absolute bottom-8 left-8 flex flex-col gap-1 pointer-events-none">
           <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-white">{view} SIGNAL MODE</span>
           </div>
           {isResearch && (
              <span className="text-[9px] font-mono uppercase tracking-widest text-indigo-400 pl-3.5">// RESEARCH LENS ACTIVE</span>
           )}
        </div>
    </div>
  );
};

const ReaderModal = ({ article, onClose }: { article: IntelligenceArticle, onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-slate-900/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 20, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 20, scale: 0.95 }}
        className="w-full max-w-4xl bg-[#0B1120] border border-white/10 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 md:h-80 shrink-0">
           <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] to-transparent" />
           <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors">
              <X size={20} />
           </button>
           <div className="absolute bottom-6 left-6 right-6">
              <div className="flex gap-2 mb-3">
                 <span className={cn("px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded border backdrop-blur-md", SOURCE_CONFIG[article.sourceId].bg, SOURCE_CONFIG[article.sourceId].border, SOURCE_CONFIG[article.sourceId].color)}>
                    {SOURCE_CONFIG[article.sourceId].name}
                 </span>
                 <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded border border-white/10 bg-black/30 backdrop-blur-md text-slate-300">
                    {article.readTime} Read
                 </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">{article.title}</h2>
           </div>
        </div>
        <div className="p-6 md:p-10 overflow-y-auto custom-scrollbar">
           <div className="prose prose-invert prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: article.fullContentHtml }} />
           </div>
           <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-2">
              {article.tags.map((tag, i) => (
                 <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-xs text-slate-400">#{tag}</span>
              ))}
           </div>
           <div className="mt-8 flex justify-center">
              <a href={article.sourceUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors uppercase text-xs font-bold tracking-widest">
                 Read Original Source <ExternalLink size={14} />
              </a>
           </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BlogModal = ({ blog, onClose }: { blog: any, onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 bg-slate-900/90 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div 
        initial={{ y: 20, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 20, scale: 0.95 }}
        className="w-full max-w-4xl bg-[#0B1120] border border-white/10 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 md:h-80 shrink-0">
           <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
           <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/40 to-transparent" />
           <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors z-20">
              <X size={20} />
           </button>
           <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="flex gap-2 mb-3">
                 <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 backdrop-blur-md">
                    WEADDO INSIGHTS
                 </span>
                 <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded border border-white/10 bg-black/30 backdrop-blur-md text-slate-300">
                    {blog.readTime} Read
                 </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight drop-shadow-md">{blog.title}</h2>
              <div className="flex items-center gap-2 mt-4 text-xs font-mono text-slate-300">
                 <span>By {blog.author}</span>
                 <span className="w-1 h-1 bg-slate-500 rounded-full" />
                 <span>{blog.date}</span>
              </div>
           </div>
        </div>
        <div className="p-6 md:p-10 overflow-y-auto custom-scrollbar">
           <div className="prose prose-invert prose-lg max-w-none text-slate-300">
              <div dangerouslySetInnerHTML={{ __html: blog.content }} />
           </div>
           <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap gap-2">
              {blog.tags.map((tag: string, i: number) => (
                 <span key={i} className="px-3 py-1 bg-white/5 border border-white/5 rounded-full text-xs text-slate-400">#{tag}</span>
              ))}
           </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const KineticRadar = ({ expanded = false }: { expanded?: boolean }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  // Normalized dimensions
  const size = expanded ? 600 : 400;
  const center = size / 2;
  const radius = size * 0.35; // 35% of container size to leave room for labels
  const data = DETAILED_VECTORS;
  const count = data.length;
  const angleStep = (Math.PI * 2) / count;

  // Generate radar points
  const points = data.map((d, i) => {
    const angle = i * angleStep - Math.PI / 2; // Start from top (-90deg)
    const r = (d.value / 100) * radius;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
      angle,
      ...d
    };
  });

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x},${p.y}`).join(' ') + ' Z';

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
       {/* Background Grid (Dodecagons) */}
       <svg width={size} height={size} className="absolute inset-0 overflow-visible pointer-events-none">
          {[0.25, 0.5, 0.75, 1].map((scale, j) => {
             const gridPoints = data.map((_, i) => {
                const angle = i * angleStep - Math.PI / 2;
                const r = radius * scale;
                return `${center + r * Math.cos(angle)},${center + r * Math.sin(angle)}`;
             }).join(' ');
             return (
               <polygon 
                 key={j} 
                 points={gridPoints} 
                 fill="none" 
                 stroke="#334155" 
                 strokeWidth="1" 
                 strokeOpacity={0.3} 
               />
             );
          })}
          
          {/* Axes */}
          {data.map((_, i) => {
             const angle = i * angleStep - Math.PI / 2;
             const x2 = center + radius * Math.cos(angle);
             const y2 = center + radius * Math.sin(angle);
             return (
               <line 
                 key={i} 
                 x1={center} y1={center} 
                 x2={x2} y2={y2} 
                 stroke="#334155" 
                 strokeWidth="1" 
                 strokeOpacity={0.2} 
               />
             );
          })}
       </svg>

       {/* Radar Sweep Animation */}
       <motion.div 
         className="absolute inset-0 rounded-full pointer-events-none"
         style={{ 
            background: `conic-gradient(from 0deg, transparent 0deg, rgba(99, 102, 241, 0.1) 60deg, transparent 120deg)`,
            maskImage: `radial-gradient(circle, transparent 0%, black 100%)` // Crude masking, better with SVG mask but acceptable
         }}
         animate={{ rotate: 360 }}
         transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
       />

       {/* Data Visualization */}
       <svg width={size} height={size} className="absolute inset-0 overflow-visible z-10">
          <defs>
            <filter id="glow-radar">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* The Data Shape */}
          <motion.path 
             d={pathD}
             fill="rgba(99, 102, 241, 0.2)"
             stroke="#6366f1"
             strokeWidth="2"
             filter="url(#glow-radar)"
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {/* Interactive Nodes & Labels */}
          {points.map((p, i) => {
             const isHovered = hoveredIndex === i;
             const isHighAccel = p.value > 85;
             
             // Label position (pushed out slightly)
             const labelR = radius + 20;
             const labelX = center + labelR * Math.cos(p.angle);
             const labelY = center + labelR * Math.sin(p.angle);

             return (
               <g key={i} onMouseEnter={() => setHoveredIndex(i)} onMouseLeave={() => setHoveredIndex(null)} className="cursor-pointer">
                  {/* The Point */}
                  <motion.circle 
                    cx={p.x} cy={p.y} r={isHovered ? 6 : 3}
                    fill={isHighAccel ? "#fff" : "#6366f1"}
                    stroke={isHighAccel ? "#6366f1" : "none"}
                    strokeWidth={isHighAccel ? 2 : 0}
                    animate={{ scale: isHighAccel ? [1, 1.5, 1] : 1 }}
                    transition={isHighAccel ? { duration: 2, repeat: Infinity } : {}}
                  />

                  {/* Label */}
                  <text 
                    x={labelX} y={labelY}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill={isHovered || isHighAccel ? "white" : "#64748b"}
                    fontSize={expanded ? 10 : 8}
                    fontWeight={isHovered ? "bold" : "normal"}
                    className="uppercase tracking-wider pointer-events-none transition-colors duration-300"
                    style={{ textShadow: isHovered ? "0 0 10px rgba(255,255,255,0.5)" : "none" }}
                  >
                     {p.label}
                  </text>

                  {/* Tooltip (Only if expanded or hovered) */}
                  <AnimatePresence>
                     {isHovered && (
                       <motion.g
                         initial={{ opacity: 0 }}
                         animate={{ opacity: 1 }}
                         exit={{ opacity: 0 }}
                       >
                          <rect 
                             x={p.x + 10} y={p.y - 20} width="120" height="40" rx="4"
                             fill="rgba(15, 23, 42, 0.9)" stroke="#334155" strokeWidth="1"
                          />
                          <text x={p.x + 20} y={p.y - 5} fill="white" fontSize="10" fontWeight="bold">{p.label}: {p.value}</text>
                          <text x={p.x + 20} y={p.y + 10} fill="#94a3b8" fontSize="8">{p.desc.substring(0, 15)}...</text>
                       </motion.g>
                     )}
                  </AnimatePresence>
               </g>
             );
          })}
       </svg>
    </div>
  );
};

const AIPressureMapHero = () => {
  const [view, setView] = useState<'GLOBAL' | 'INDIA'>('GLOBAL');
  const [lens, setLens] = useState<'GENERAL' | 'RESEARCH'>('GENERAL');

  return (
    <div className="relative h-screen w-full bg-[#020617] overflow-hidden">
        <CinematicMap view={view} lens={lens} />
        
        <div className="absolute top-24 left-6 z-10">
            <h1 className="text-4xl md:text-6xl font-black text-white leading-none mb-2">AI PRESSURE MAP</h1>
            <p className="text-slate-400 text-sm md:text-base max-w-md">Real-time geospatial visualization of model releases, research velocity, and capital flow.</p>
        </div>

        <div className="absolute bottom-8 right-8 z-10 flex flex-col gap-4 items-end">
            <div className="flex bg-white/5 border border-white/10 rounded-lg p-1 backdrop-blur-md">
                <button 
                   onClick={() => setView('GLOBAL')}
                   className={cn("px-4 py-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all", view === 'GLOBAL' ? "bg-white text-slate-900" : "text-slate-400 hover:text-white")}
                >
                   Global
                </button>
                <button 
                   onClick={() => setView('INDIA')}
                   className={cn("px-4 py-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all", view === 'INDIA' ? "bg-white text-slate-900" : "text-slate-400 hover:text-white")}
                >
                   India
                </button>
            </div>
            
            <div className="flex bg-white/5 border border-white/10 rounded-lg p-1 backdrop-blur-md">
                <button 
                   onClick={() => setLens('GENERAL')}
                   className={cn("px-4 py-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all", lens === 'GENERAL' ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white")}
                >
                   General
                </button>
                <button 
                   onClick={() => setLens('RESEARCH')}
                   className={cn("px-4 py-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all", lens === 'RESEARCH' ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white")}
                >
                   Research
                </button>
            </div>
        </div>
    </div>
  );
};

const SignalBoard = () => {
  const [activeTab, setActiveTab] = useState<'PATTERNS' | 'REGIONAL'>('PATTERNS');
  const [region, setRegion] = useState('GLOBAL'); // Or INDIA

  // Simulate loading state for bars
  const [loading, setLoading] = useState(false);
  useEffect(() => {
     setLoading(true);
     const timer = setTimeout(() => setLoading(false), 800);
     return () => clearTimeout(timer);
  }, []);

  return (
    <section className="bg-[#020617] border-t border-white/5 h-[800px] flex overflow-hidden">
       {/* Main Dashboard Area */}
       <div className="flex-1 p-8 border-r border-white/5 overflow-y-auto custom-scrollbar">
          <div className="mb-8 flex justify-between items-center">
             <div>
                <h3 className="text-xl font-bold text-white uppercase tracking-tight mb-1">Signal Pressure</h3>
                <p className="text-xs text-slate-400">Aggregate score across 8 vectors.</p>
             </div>
             <div className="flex gap-2">
                <HeroFilter label="Global" active={region === 'GLOBAL'} onClick={() => setRegion('GLOBAL')} />
                <HeroFilter label="India" active={region === 'INDIA'} onClick={() => setRegion('INDIA')} />
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
             {PRESSURE_BARS.map((item, i) => (
                <PressureBar key={item.id} item={item} index={i} scene={2} loading={loading} />
             ))}
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5">
             <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6">Live Data Sources</h4>
             <div className="flex flex-wrap gap-4">
                {DATA_SOURCES.map((src, i) => (
                   <a key={i} href={src.site} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 bg-white/5 rounded border border-white/5 hover:border-indigo-500/30 transition-colors group">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      <span className="text-[10px] font-bold text-slate-300 group-hover:text-white">{src.label}</span>
                      <ExternalLink size={10} className="text-slate-500 group-hover:text-indigo-400" />
                   </a>
                ))}
             </div>
          </div>
       </div>

       {/* Sidebar */}
       <div className="w-[350px] bg-[#050B14] py-8 border-l border-white/5 hidden lg:block relative">
          {activeTab === 'PATTERNS' ? <PatternsSidebar /> : <FocusSidebar region={region} />}
          
          {/* Tab Switcher at bottom of sidebar */}
          <div className="absolute bottom-0 right-0 w-[350px] p-4 bg-[#050B14] border-t border-white/5 flex gap-2">
             <button 
               onClick={() => setActiveTab('PATTERNS')}
               className={cn("flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded transition-colors", activeTab === 'PATTERNS' ? "bg-white text-slate-900" : "bg-white/5 text-slate-500 hover:text-white")}
             >
                Patterns
             </button>
             <button 
               onClick={() => setActiveTab('REGIONAL')}
               className={cn("flex-1 py-2 text-[10px] font-bold uppercase tracking-wider rounded transition-colors", activeTab === 'REGIONAL' ? "bg-white text-slate-900" : "bg-white/5 text-slate-500 hover:text-white")}
             >
                Regional
             </button>
          </div>
       </div>
    </section>
  );
};

// LiveSignalFeed (formerly LiveIntelligenceHub)
const LiveSignalFeed = () => {
  const { feed, lastRefreshed } = useIntelligenceFeed();
  const [selectedArticle, setSelectedArticle] = useState<IntelligenceArticle | null>(null);
  const [viewMode, setViewMode] = useState<'LATEST' | 'ARCHIVE'>('LATEST');

  // Hero is the first breaking news or just the first item
  const heroArticle = useMemo(() => feed.find(a => a.isBreaking) || feed[0], [feed]);
  const subArticles = useMemo(() => feed.filter(a => a.id !== heroArticle?.id).slice(0, 3), [feed, heroArticle]);
  const archiveArticles = useMemo(() => feed, [feed]); // In real app, this would be a larger list

  if (feed.length === 0) return null; // Loading state handled by parent or skeleton

  return (
    <section className="bg-[#020617] text-white border-t border-white/5 py-20 relative min-h-[800px] overflow-hidden">
       {/* Ambient Glow */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-indigo-500/5 blur-[120px] pointer-events-none" />
       
       {/* Global Grain */}
       <GrainOverlay />

       <div className="max-w-7xl w-full mx-auto px-6 relative z-10">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
             <div>
                <SectionTitle subtitle="Live Intelligence Feed" className="text-white">Today’s Signal</SectionTitle>
                <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-400 uppercase tracking-widest mt-[-20px]">
                   <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                   Live Sync: {lastRefreshed?.toLocaleTimeString()}
                </div>
             </div>
             
             {/* View Toggle */}
             <div className="flex bg-white/5 border border-white/10 rounded-lg p-1">
                <button 
                  onClick={() => setViewMode('LATEST')}
                  className={cn("px-4 py-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all", viewMode === 'LATEST' ? "bg-white text-slate-900" : "text-slate-500 hover:text-white")}
                >
                   Latest
                </button>
                <button 
                   onClick={() => setViewMode('ARCHIVE')}
                   className={cn("px-4 py-2 rounded text-[10px] font-bold uppercase tracking-wider transition-all", viewMode === 'ARCHIVE' ? "bg-white text-slate-900" : "text-slate-500 hover:text-white")}
                >
                   Archive
                </button>
             </div>
          </div>

          <AnimatePresence mode="wait">
             {viewMode === 'LATEST' ? (
                <motion.div 
                  key="latest"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                   {/* HERO CARD */}
                   <motion.div 
                      layoutId={`article-${heroArticle.id}`}
                      onClick={() => setSelectedArticle(heroArticle)}
                      className="lg:col-span-8 relative group cursor-pointer overflow-hidden rounded-3xl h-[500px] shadow-2xl p-[1px]"
                   >
                      {/* Rotating Gradient Border */}
                      <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_0%,rgba(99,102,241,0.5)_30%,transparent_60%)] animate-[spin_4s_linear_infinite]" />
                      <div className="absolute inset-[1px] bg-slate-900 rounded-3xl z-0" />

                      <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden">
                          <img 
                            src={heroArticle.imageUrl} 
                            alt={heroArticle.title} 
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-60" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/20 to-transparent" />
                          
                          <div className="absolute top-6 left-6 flex gap-2">
                             <span className="px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded border backdrop-blur-md bg-white text-slate-900 border-white shadow-lg flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
                                Breaking
                             </span>
                             <span className={cn("px-2 py-1 text-[10px] font-bold uppercase tracking-widest rounded border backdrop-blur-md shadow-lg", SOURCE_CONFIG[heroArticle.sourceId].bg, SOURCE_CONFIG[heroArticle.sourceId].border, SOURCE_CONFIG[heroArticle.sourceId].color)}>
                                {SOURCE_CONFIG[heroArticle.sourceId].name}
                             </span>
                          </div>

                          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10 z-20">
                             <h3 className="text-3xl md:text-5xl font-black leading-none mb-4 text-white group-hover:text-indigo-100 transition-colors drop-shadow-md">
                                {heroArticle.title}
                             </h3>
                             <p className="text-slate-200 line-clamp-2 max-w-2xl text-base leading-relaxed mb-6 font-medium drop-shadow-sm">
                                {heroArticle.excerpt}
                             </p>
                             <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white group-hover:translate-x-2 transition-transform">
                                <div className="w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center">
                                   <ArrowUpRight size={14} />
                                </div>
                                Read Full Coverage
                             </div>
                          </div>
                      </div>
                   </motion.div>

                   {/* SIDEBAR FEED */}
                   <div className="lg:col-span-4 flex flex-col gap-4 h-[500px]">
                      {subArticles.map((article, i) => (
                         <motion.div 
                           key={article.id}
                           layoutId={`article-${article.id}`}
                           onClick={() => setSelectedArticle(article)}
                           initial={{ opacity: 0, x: 50 }}
                           animate={{ opacity: 1, x: 0 }}
                           transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
                           className="flex-1 bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 rounded-2xl p-5 cursor-pointer group flex flex-col justify-between transition-all"
                         >
                            <div className="flex justify-between items-start mb-2">
                               <div className={cn("text-[9px] font-bold uppercase tracking-widest flex items-center gap-2", SOURCE_CONFIG[article.sourceId].color)}>
                                  {React.createElement(SOURCE_CONFIG[article.sourceId].icon, { size: 12 })}
                                  {SOURCE_CONFIG[article.sourceId].name}
                                </div>
                               <span className="text-[9px] font-mono text-slate-500">{article.readTime}</span>
                            </div>
                            <h4 className="font-bold text-lg text-slate-200 group-hover:text-white leading-tight line-clamp-2 mb-2">
                               {article.title}
                            </h4>
                            <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-auto">
                               <span className="text-[10px] text-slate-500 font-mono">{new Date(article.timestamp).toLocaleDateString()}</span>
                               <ArrowRight size={14} className="text-slate-500 group-hover:text-white transition-colors" />
                            </div>
                         </motion.div>
                      ))}
                   </div>
                </motion.div>
             ) : (
                <motion.div
                  key="archive"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                   {archiveArticles.map((article) => (
                      <motion.div 
                        key={article.id}
                        layoutId={`article-${article.id}`}
                        onClick={() => setSelectedArticle(article)}
                        className="bg-white/5 border border-white/5 hover:bg-white/10 rounded-2xl overflow-hidden cursor-pointer group"
                      >
                         <div className="aspect-video relative">
                            <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                            <div className="absolute top-2 left-2">
                               <span className={cn("px-2 py-1 text-[8px] font-bold uppercase tracking-widest rounded border backdrop-blur-md", SOURCE_CONFIG[article.sourceId].bg, SOURCE_CONFIG[article.sourceId].border, SOURCE_CONFIG[article.sourceId].color)}>
                                  {SOURCE_CONFIG[article.sourceId].name}
                               </span>
                            </div>
                         </div>
                         <div className="p-4">
                            <h4 className="font-bold text-sm text-slate-200 group-hover:text-white leading-tight line-clamp-2 mb-2">
                               {article.title}
                            </h4>
                            <div className="text-[10px] text-slate-500 font-mono">
                               {new Date(article.timestamp).toLocaleDateString()}
                            </div>
                         </div>
                      </motion.div>
                   ))}
                </motion.div>
             )}
          </AnimatePresence>

       </div>

       {/* FULL CONTENT READER MODAL */}
       <AnimatePresence>
          {selectedArticle && (
             <ReaderModal article={selectedArticle} onClose={() => setSelectedArticle(null)} />
          )}
       </AnimatePresence>
    </section>
  );
};

// --- MACHINE STATE SECTION (SURGICAL TELEMETRY FIX) ---

// 1. New Number Display for Spring values
const NumberDisplay = ({ value, decimals = 1, suffix = "" }: { value: MotionValue<number>, decimals?: number, suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  
  useMotionValueEvent(value, "change", (latest) => {
    if (ref.current && typeof latest === 'number') {
      ref.current.textContent = latest.toFixed(decimals) + suffix;
    }
  });

  return <span ref={ref} />;
};

// 2. HUD Card with Oscilloscope Sparkline & Spring Physics
const HUDCard = ({ title, targetValue, unit, color }: any) => {
  const springValue = useSpring(0, { stiffness: 50, damping: 20 });
  
  useEffect(() => {
    springValue.set(targetValue);
  }, [targetValue, springValue]);

  // Pre-generate a "noise" pattern for the sparkline that we just translate
  // This creates the "steady baseline" oscilloscope effect
  const sparkPoints = useMemo(() => {
    const points = [];
    for (let i = 0; i < 50; i++) {
        points.push(40 - Math.random() * 20); // Base value around middle
    }
    return points;
  }, []);

  return (
    <div className="relative bg-slate-900/40 backdrop-blur-xl border border-white/10 p-5 rounded-xl overflow-hidden group hover:border-white/20 transition-colors h-full flex flex-col justify-between min-h-[140px]">
      <div className="absolute top-3 right-3 flex items-center gap-1.5">
        <span className="text-[8px] font-mono text-slate-500 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">LIVE</span>
        <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse shadow-[0_0_8px_currentColor]", color.replace('text-', 'bg-'))} />
      </div>

      <div>
        <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1">{title}</h4>
        <div className={cn("text-3xl font-mono font-bold tracking-tighter flex items-baseline gap-1", color)}>
          <NumberDisplay value={springValue} decimals={1} />
          <span className="text-xs text-slate-500 font-normal">{unit}</span>
        </div>
      </div>

      <div className="relative h-12 w-full mt-4 overflow-hidden mask-linear-fade">
         <div className="absolute top-0 right-0 text-[8px] font-mono text-slate-600">MAX</div>
         <div className="absolute bottom-0 right-0 text-[8px] font-mono text-slate-600">MIN</div>
         
         <svg className="w-full h-full overflow-visible" preserveAspectRatio="none">
            <defs>
               <linearGradient id={`grad-${title}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
               </linearGradient>
            </defs>
            {/* Sliding Wave */}
            <motion.path 
               d={`M 0,40 ` + sparkPoints.map((p, i) => `L ${i * 10},${p}`).join(' ')}
               fill={`url(#grad-${title})`}
               stroke="currentColor"
               strokeWidth="1.5"
               className={color}
               initial={{ x: 0 }}
               animate={{ x: -200 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
         </svg>
      </div>
    </div>
  );
};

// 3. Compute Flow Map (Synchronized Pulse Train)
const ComputeFlowMap = ({ load }: { load: number }) => {
  // Derived animation speeds
  const pulseSpeed = Math.max(0.5, 3 - (load / 100) * 2); 

  return (
    <div className="relative w-full h-full min-h-[400px] bg-[#0B1120] rounded-xl border border-white/5 overflow-hidden flex items-center justify-center p-8">
       {/* Circuit Background */}
       <div className="absolute inset-0 opacity-20 pointer-events-none" 
            style={{ 
              backgroundImage: `radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.1) 0%, transparent 60%), 
              linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), 
              linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
              backgroundSize: '100% 100%, 40px 40px, 40px 40px'
            }} 
       />

       <div className="relative z-10 w-full max-w-4xl grid grid-cols-5 gap-4 items-center">
          
          {/* INPUTS (Left Side) */}
          <div className="col-span-1 flex flex-col gap-12 items-end">
             {/* Capital */}
             <div className="flex flex-col items-end group">
                <div className="flex items-center gap-2 mb-1">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Capital</span>
                   <div className="w-8 h-8 rounded-lg bg-emerald-900/30 border border-emerald-500/30 flex items-center justify-center">
                      <DollarSign size={14} className="text-emerald-400" />
                   </div>
                </div>
                <div className="h-[2px] w-24 bg-gradient-to-l from-emerald-500/50 to-transparent relative overflow-hidden">
                   <motion.div 
                     className="absolute top-0 right-0 bottom-0 w-8 bg-emerald-400 blur-[2px]"
                     animate={{ x: [0, -100] }}
                     transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                   />
                </div>
             </div>

             {/* Energy */}
             <div className="flex flex-col items-end group">
                <div className="flex items-center gap-2 mb-1">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">Energy</span>
                   <div className="w-8 h-8 rounded-lg bg-amber-900/30 border border-amber-500/30 flex items-center justify-center">
                      <Zap size={14} className="text-amber-400" />
                   </div>
                </div>
                <div className="h-[2px] w-24 bg-gradient-to-l from-amber-500/50 to-transparent relative overflow-hidden">
                   <motion.div 
                     className="absolute top-0 right-0 bottom-0 w-8 bg-amber-400 blur-[2px]"
                     animate={{ x: [0, -100] }}
                     transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                   />
                </div>
             </div>

             {/* Data */}
             <div className="flex flex-col items-end group">
                <div className="flex items-center gap-2 mb-1">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">Data</span>
                   <div className="w-8 h-8 rounded-lg bg-blue-900/30 border border-blue-500/30 flex items-center justify-center">
                      <Database size={14} className="text-blue-400" />
                   </div>
                </div>
                <div className="h-[2px] w-24 bg-gradient-to-l from-blue-500/50 to-transparent relative overflow-hidden">
                   <motion.div 
                     className="absolute top-0 right-0 bottom-0 w-8 bg-blue-400 blur-[2px]"
                     animate={{ x: [0, -100] }}
                     transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                   />
                </div>
             </div>
          </div>

          {/* CONNECTORS (Left to Center) */}
          <div className="col-span-1 h-full relative">
             <svg className="absolute inset-0 w-full h-full overflow-visible">
                {/* Paths converging to center */}
                <path d="M0,20 C50,20 50,150 100,150" fill="none" stroke="#10b981" strokeWidth="1" strokeOpacity="0.3" />
                <path d="M0,150 L100,150" fill="none" stroke="#f59e0b" strokeWidth="1" strokeOpacity="0.3" />
                <path d="M0,280 C50,280 50,150 100,150" fill="none" stroke="#3b82f6" strokeWidth="1" strokeOpacity="0.3" />
                
                {/* Moving Particles */}
                <motion.circle r="2" fill="#10b981">
                   <animateMotion dur="2s" repeatCount="indefinite" path="M0,20 C50,20 50,150 100,150" />
                </motion.circle>
                <motion.circle r="2" fill="#f59e0b">
                   <animateMotion dur="2s" repeatCount="indefinite" path="M0,150 L100,150" />
                </motion.circle>
                <motion.circle r="2" fill="#3b82f6">
                   <animateMotion dur="2s" repeatCount="indefinite" path="M0,280 C50,280 50,150 100,150" />
                </motion.circle>
             </svg>
          </div>

          {/* COMPUTE CORE (Center) */}
          <div className="col-span-1 flex flex-col items-center justify-center relative z-20">
             <div className="w-32 h-32 relative flex items-center justify-center">
                {/* Outer Ring */}
                <motion.div 
                   className="absolute inset-0 rounded-full border-2 border-dashed border-indigo-500/30"
                   animate={{ rotate: 360 }}
                   transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                />
                {/* Inner Ring */}
                <motion.div 
                   className="absolute inset-2 rounded-full border border-cyan-500/30"
                   animate={{ rotate: -360, scale: [1, 1.05, 1] }}
                   transition={{ rotate: { duration: 15, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity } }}
                />
                
                {/* Core */}
                <div className="w-20 h-20 rounded-full bg-slate-900 border border-white/10 flex flex-col items-center justify-center shadow-[0_0_40px_rgba(99,102,241,0.3)] z-10 backdrop-blur-md">
                   <Cpu size={24} className="text-white mb-1" />
                   <div className="text-[9px] font-mono text-indigo-300">CORE</div>
                </div>

                {/* Pulse */}
                <motion.div 
                   className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl"
                   animate={{ opacity: [0.2, 0.6, 0.2] }}
                   transition={{ duration: 2, repeat: Infinity }}
                />
             </div>
             <div className="mt-4 text-center">
                <div className="text-xs font-bold text-white uppercase tracking-widest">Global Compute</div>
                <div className="text-[10px] font-mono text-slate-500">Utilization: {load.toFixed(1)}%</div>
             </div>
          </div>

          {/* CONNECTORS (Center to Right) */}
          <div className="col-span-1 h-full relative">
             <svg className="absolute inset-0 w-full h-full overflow-visible">
                {/* Diverging Paths */}
                <path d="M0,150 C50,150 50,20 100,20" fill="none" stroke="#a855f7" strokeWidth="1" strokeOpacity="0.3" />
                <path d="M0,150 L100,150" fill="none" stroke="#6366f1" strokeWidth="1" strokeOpacity="0.3" />
                <path d="M0,150 C50,150 50,280 100,280" fill="none" stroke="#ec4899" strokeWidth="1" strokeOpacity="0.3" />

                {/* Output Particles */}
                <motion.rect width="6" height="6" fill="#a855f7">
                   <animateMotion dur="1.5s" repeatCount="indefinite" path="M0,150 C50,150 50,20 100,20" />
                </motion.rect>
                <motion.rect width="6" height="6" fill="#6366f1">
                   <animateMotion dur="1.5s" begin="0.2s" repeatCount="indefinite" path="M0,150 L100,150" />
                </motion.rect>
                <motion.rect width="6" height="6" fill="#ec4899">
                   <animateMotion dur="1.5s" begin="0.4s" repeatCount="indefinite" path="M0,150 C50,150 50,280 100,280" />
                </motion.rect>
             </svg>
          </div>

          {/* OUTPUTS (Right Side) */}
          <div className="col-span-1 flex flex-col gap-12 items-start">
             {/* Enterprise */}
             <div className="flex flex-col items-start group">
                <div className="flex items-center gap-2 mb-1">
                   <div className="w-8 h-8 rounded-lg bg-purple-900/30 border border-purple-500/30 flex items-center justify-center">
                      <Briefcase size={14} className="text-purple-400" />
                   </div>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-purple-400">Enterprise</span>
                </div>
                <div className="text-[9px] text-slate-500 pl-1">Value Generated</div>
             </div>

             {/* Models */}
             <div className="flex flex-col items-start group">
                <div className="flex items-center gap-2 mb-1">
                   <div className="w-8 h-8 rounded-lg bg-indigo-900/30 border border-indigo-500/30 flex items-center justify-center">
                      <BrainCircuit size={14} className="text-indigo-400" />
                   </div>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">Intelligence</span>
                </div>
                <div className="text-[9px] text-slate-500 pl-1">Tokens Streamed</div>
             </div>

             {/* Agents */}
             <div className="flex flex-col items-start group">
                <div className="flex items-center gap-2 mb-1">
                   <div className="w-8 h-8 rounded-lg bg-pink-900/30 border border-pink-500/30 flex items-center justify-center">
                      <Bot size={14} className="text-pink-400" />
                   </div>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-pink-400">Agents</span>
                </div>
                <div className="text-[9px] text-slate-500 pl-1">Actions Taken</div>
             </div>
          </div>

       </div>
    </div>
  );
};

// 4. Main Section Logic
const MachineStateSection = () => {
  // State holds the *targets* for the spring animations
  const [targets, setTargets] = useState({
    computeLoad: 84.2,
    capitalFlow: 2.8,
    energyDraw: 480,
    modelVel: 92
  });

  useEffect(() => {
    const updateTelemetry = () => {
      setTargets(prev => ({
        // Logic: Small, realistic variations, not wild jumps
        computeLoad: Math.min(99, Math.max(40, prev.computeLoad + (Math.random() - 0.5) * 15)),
        capitalFlow: Math.max(1, prev.capitalFlow + (Math.random() - 0.5) * 0.5),
        energyDraw: Math.max(300, prev.energyDraw + (Math.random() - 0.5) * 40),
        modelVel: Math.min(150, Math.max(50, prev.modelVel + (Math.random() - 0.5) * 10))
      }));
    };

    // Update targets every 3 seconds (Slow, deliberate cadence)
    const interval = setInterval(updateTelemetry, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative bg-[#050B14] py-24 overflow-hidden border-t border-cyan-900/30">
        {/* Background Tech */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050B14_80%)] z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />
        
        {/* Scanning Line Overlay */}
        <motion.div 
          className="absolute top-0 left-0 right-0 h-[40px] bg-gradient-to-b from-cyan-500/10 to-transparent z-0 pointer-events-none"
          animate={{ top: ["-10%", "110%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-20">
            <SectionTitle subtitle="Real-time Metrics" className="text-white">AI Around the World</SectionTitle>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12 min-h-[500px]">
                {/* Left: Telemetry Grid (4 cols) */}
                <div className="lg:col-span-4 grid grid-cols-1 gap-4">
                    <HUDCard 
                      title="Compute Load" 
                      targetValue={targets.computeLoad} 
                      unit="%" 
                      color="text-cyan-400" 
                    />
                    <HUDCard 
                      title="Capital Velocity" 
                      targetValue={targets.capitalFlow} 
                      unit="B/mo" 
                      color="text-emerald-400" 
                    />
                    <HUDCard 
                      title="Energy Draw" 
                      targetValue={targets.energyDraw} 
                      unit="TWh" 
                      color="text-amber-400" 
                    />
                    <HUDCard 
                      title="Model Output" 
                      targetValue={targets.modelVel} 
                      unit="EX/s" 
                      color="text-rose-400" 
                    />
                </div>

                {/* Right: Flow Map (8 cols) */}
                <div className="lg:col-span-8 h-full min-h-[400px]">
                    <ComputeFlowMap load={targets.computeLoad} />
                </div>
            </div>
        </div>

        {/* Capital Ticker */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-slate-900/50 border-t border-white/5 flex items-center overflow-hidden backdrop-blur-md z-30">
           <motion.div 
             className="flex gap-12 whitespace-nowrap text-[10px] font-mono text-slate-500 uppercase tracking-widest px-4"
             animate={{ x: ["0%", "-50%"] }}
             transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
           >
              {[...Array(10)].map((_, i) => (
                 <span key={i} className="flex items-center gap-2">
                    <span className="text-cyan-500 font-bold">NVDA</span> $1,240.50 (+2.4%)
                    <span className="w-1 h-1 bg-slate-600 rounded-full" />
                    <span className="text-emerald-500 font-bold">MSFT</span> $420.10 (+0.8%)
                    <span className="w-1 h-1 bg-slate-600 rounded-full" />
                    <span className="text-amber-500 font-bold">TSMC</span> $155.00 (-0.2%)
                 </span>
              ))}
           </motion.div>
        </div>
    </section>
  );
};

// 5.5 EXTERNAL PULSE (Updated with KineticRadar)
const RadarModal = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-6 bg-black/90 backdrop-blur-2xl"
      onClick={onClose}
    >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-50 p-2 rounded-full bg-black/40 text-white hover:bg-white/20 transition-colors backdrop-blur-md border border-white/10"
        >
          <X size={20} />
        </button>
        <div className="w-full h-full flex flex-col items-center justify-center pointer-events-none" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-2xl font-mono text-white mb-8 pointer-events-auto">Ecosystem Radar</h2>
            <div className="pointer-events-auto scale-110 transform mb-8">
                <KineticRadar expanded={true} />
            </div>
            
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 pointer-events-auto max-w-4xl w-full px-6">
                {DETAILED_VECTORS.map((vec) => (
                    <div key={vec.id} className="bg-slate-900/80 border border-white/10 p-4 rounded-lg backdrop-blur-md">
                        <div className="flex justify-between items-center mb-2">
                            <span className={cn("text-xs font-bold uppercase tracking-wider", vec.color)}>{vec.label}</span>
                            <span className="text-xs font-mono text-slate-400">{vec.value}/100</span>
                        </div>
                        <div className="h-1 bg-slate-800 rounded-full mb-2 overflow-hidden">
                            <div className={cn("h-full rounded-full", vec.track.replace('bg-', 'bg-'))} style={{ width: `${vec.value}%` }} />
                        </div>
                        <p className="text-[10px] text-slate-400 leading-relaxed">{vec.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </motion.div>
  );
};

const ExternalPulse = () => {
  const [isRadarOpen, setIsRadarOpen] = useState(false);

  return (
    <>
      <section className="py-20 bg-[#0B1120] border-t border-white/5" id="ai-signal-board">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                  <SectionTitle subtitle="Ecosystem Monitor" className="text-white">The "AI Swarm" Focus</SectionTitle>
                  <p className="text-slate-400 text-lg leading-relaxed mb-8">
                      Monitoring acceleration across 12 strategic vectors. Multi-Agent Orchestration is currently the dominant force, with 'Swarm Intelligence' frameworks outpacing traditional LLM citations by 340% this quarter. The ecosystem is shifting from Chat to Autonomous Action.
                  </p>
                  <button 
                    onClick={() => setIsRadarOpen(true)}
                    className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white border border-white/20 px-6 py-3 hover:bg-white/5 transition-colors group"
                  >
                      View Full Radar <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
              </div>
              
              <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-8 relative overflow-hidden flex items-center justify-center aspect-square">
                  {/* Static Decoration for thumbnail view */}
                  <div className="absolute top-0 right-0 p-4 opacity-20">
                      <Radar size={120} className="text-indigo-500 animate-[spin_10s_linear_infinite]" />
                  </div>
                  <div className="relative z-10 w-full h-full flex items-center justify-center">
                      <KineticRadar expanded={false} />
                  </div>
              </div>
          </div>
      </section>

      <AnimatePresence>
        {isRadarOpen && <RadarModal onClose={() => setIsRadarOpen(false)} />}
      </AnimatePresence>
    </>
  );
};

const WeaddoLabs = () => {
  return (
    <section className="py-24 bg-[#020617] border-t border-white/5 relative">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
                <SectionTitle subtitle="Innovation Hub" className="text-white">Weaddo Labs</SectionTitle>
                <p className="text-slate-400 max-w-3xl mx-auto mt-6 text-lg leading-relaxed">
                    Where MarTech capabilities are developed to solve real-world business challenges. 
                    Based on 100+ case studies, we've built two flagship AI-powered engines.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                {/* SpinOtale Card */}
                <div className="bg-slate-900/40 border border-white/10 rounded-3xl p-8 md:p-10 hover:border-indigo-500/50 hover:bg-slate-900/60 transition-all duration-300 group flex flex-col">
                    <div className="flex items-start justify-between mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-colors shadow-lg">
                            <LayoutGrid size={32} />
                        </div>
                        <div className="text-right">
                            <h3 className="text-2xl font-black text-white tracking-tight">SpinOtale</h3>
                            <p className="text-indigo-400 text-xs font-bold uppercase tracking-widest mt-1">Decision Intelligence</p>
                        </div>
                    </div>
                    
                    <p className="text-slate-300 text-lg mb-8 font-medium">Transforms raw data into actionable marketing strategies.</p>
                    
                    <ul className="space-y-4 mt-auto">
                        <li className="flex gap-4">
                            <div className="mt-1 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={14} className="text-indigo-400" />
                            </div>
                            <div>
                                <strong className="text-white block text-sm">No More Silos</strong>
                                <span className="text-slate-400 text-sm">Eliminates disjointed reports by centralizing all data in one place.</span>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="mt-1 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={14} className="text-indigo-400" />
                            </div>
                            <div>
                                <strong className="text-white block text-sm">Actionable Insights</strong>
                                <span className="text-slate-400 text-sm">Analytics that identify exactly where to focus marketing effort.</span>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="mt-1 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={14} className="text-indigo-400" />
                            </div>
                            <div>
                                <strong className="text-white block text-sm">Real-Time Collaboration</strong>
                                <span className="text-slate-400 text-sm">Guides campaign planning with timely feedback.</span>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Brndaddo Card */}
                <div className="bg-slate-900/40 border border-white/10 rounded-3xl p-8 md:p-10 hover:border-pink-500/50 hover:bg-slate-900/60 transition-all duration-300 group flex flex-col">
                    <div className="flex items-start justify-between mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-pink-500/10 flex items-center justify-center text-pink-400 group-hover:bg-pink-600 group-hover:text-white transition-colors shadow-lg">
                            <FileStack size={32} />
                        </div>
                        <div className="text-right">
                            <h3 className="text-2xl font-black text-white tracking-tight">Brndaddo</h3>
                            <p className="text-pink-400 text-xs font-bold uppercase tracking-widest mt-1">Content Experience</p>
                        </div>
                    </div>
                    
                    <p className="text-slate-300 text-lg mb-8 font-medium">Simplifies global and local management of brand assets.</p>
                    
                    <ul className="space-y-4 mt-auto">
                        <li className="flex gap-4">
                            <div className="mt-1 w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={14} className="text-pink-400" />
                            </div>
                            <div>
                                <strong className="text-white block text-sm">AI-Driven Labeling</strong>
                                <span className="text-slate-400 text-sm">Automatically detects and sorts content for easy discoverability.</span>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="mt-1 w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={14} className="text-pink-400" />
                            </div>
                            <div>
                                <strong className="text-white block text-sm">Workflow System (WMS)</strong>
                                <span className="text-slate-400 text-sm">Streamlines team collaboration so no projects "fall through the cracks".</span>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <div className="mt-1 w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center shrink-0">
                                <CheckCircle2 size={14} className="text-pink-400" />
                            </div>
                            <div>
                                <strong className="text-white block text-sm">Content Optimization</strong>
                                <span className="text-slate-400 text-sm">Ensures structural compliance and channel-readiness.</span>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/5">
                <div className="text-center p-4">
                    <div className="text-4xl font-black text-white mb-2">3x</div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Efficiency Gain</div>
                    <p className="text-slate-400 text-xs mt-2">Accelerated operational speed</p>
                </div>
                <div className="text-center p-4 border-l-0 md:border-l border-white/5 border-r-0 md:border-r">
                    <div className="text-4xl font-black text-white mb-2 flex items-center justify-center gap-2">
                        Signals <ArrowRight size={24} className="text-indigo-500" /> Actions
                    </div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Direct Pipeline</div>
                    <p className="text-slate-400 text-xs mt-2">Raw data to revenue decisions</p>
                </div>
                <div className="text-center p-4">
                    <div className="text-4xl font-black text-white mb-2">100%</div>
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">Omnichannel Reach</div>
                    <p className="text-slate-400 text-xs mt-2">Ready across every digital channel</p>
                </div>
            </div>
        </div>
    </section>
  );
};

const ExploreDashboard = () => {
    const [selectedBlog, setSelectedBlog] = useState<any>(null);

    return (
        <section className="py-24 bg-[#0B1120] border-t border-white/5 relative overflow-hidden">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.05)_0%,transparent_50%)] pointer-events-none" />
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
               <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4">INSIGHTS FROM WEADDO</h2>
                  <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
                     Deep dives into the future of MarTech, Customer Experience, and AI-driven growth.
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {WEADDO_BLOGS.map((blog, i) => (
                      <motion.div 
                          key={blog.id} 
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          onClick={() => setSelectedBlog(blog)}
                          className="group relative bg-slate-900/50 border border-white/10 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all cursor-pointer flex flex-col h-full"
                      >
                          {/* Card Image */}
                          <div className="h-48 overflow-hidden relative">
                             <div className="absolute inset-0 bg-indigo-900/20 group-hover:bg-transparent transition-colors z-10" />
                             <img 
                                src={blog.image} 
                                alt={blog.title} 
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" 
                             />
                             <div className="absolute top-4 left-4 z-20">
                                <span className="px-2 py-1 bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-white rounded border border-white/10">
                                   {blog.tags[0]}
                                </span>
                             </div>
                          </div>

                          {/* Card Content */}
                          <div className="p-6 flex flex-col flex-1">
                             <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 mb-3 uppercase tracking-wider">
                                <span>{blog.date}</span>
                                <span>{blog.readTime} Read</span>
                             </div>
                             <h3 className="text-xl font-bold text-white mb-3 leading-tight group-hover:text-indigo-300 transition-colors">
                                {blog.title}
                             </h3>
                             <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                                {blog.excerpt}
                             </p>
                             <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-indigo-500 group-hover:text-white transition-colors mt-auto">
                                Read Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                             </div>
                          </div>
                      </motion.div>
                  ))}
               </div>

               <div className="mt-16 text-center">
                  <a 
                    href="https://www.weaddo.com/blogs/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 bg-white/5 hover:bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white transition-all"
                  >
                     View All Insights <ExternalLink size={14} />
                  </a>
               </div>
            </div>

            <AnimatePresence>
               {selectedBlog && (
                  <BlogModal blog={selectedBlog} onClose={() => setSelectedBlog(null)} />
               )}
            </AnimatePresence>
        </section>
    );
};

const GlobalBroadcasts = () => {
  return (
    <section className="py-24 bg-[#050B14] border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <SectionTitle subtitle="Live Streams" className="text-white">Global Broadcasts</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="aspect-video bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center relative group cursor-pointer overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                        <img src={`https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop`} alt="Broadcast" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" />
                        <div className="z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 transition-transform">
                            <Play size={20} className="text-white fill-white" />
                        </div>
                        <div className="absolute bottom-4 left-4 z-20">
                            <div className="text-xs font-bold text-white uppercase tracking-wider mb-1">AI Safety Summit {2024 + i}</div>
                            <div className="text-[10px] font-mono text-slate-400">Live • {(2.4 * i).toFixed(1)}k watching</div>
                        </div>
                        <div className="absolute top-4 right-4 z-20 px-2 py-1 bg-red-500/20 border border-red-500/50 rounded text-[8px] font-bold text-red-400 uppercase tracking-widest animate-pulse">
                            LIVE
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

const ClosingCommand = () => {
    const { openAssessment } = useAssessment();
    const { toggleAIMode } = useAIMode(); // Connect the new context

    return (
        <section className="py-32 bg-indigo-600 text-white text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)]" />
            <div className="relative z-10 max-w-5xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Turn Signal Into Action</h2>
                <p className="text-indigo-100 text-lg mb-10 max-w-xl mx-auto">
                    Don't just watch the wave. Ride it. Assess your AI readiness today.
                </p>
                <div className="flex flex-col md:flex-row justify-center gap-4 items-center">
                    <button 
                        onClick={openAssessment}
                        className="w-full md:w-auto px-8 py-4 bg-white text-indigo-900 font-bold uppercase tracking-widest text-xs hover:bg-indigo-50 transition-colors shadow-xl"
                    >
                        Start Readiness Check
                    </button>
                    
                    <button 
                        className="w-full md:w-auto px-8 py-4 bg-indigo-950 border border-indigo-400 text-white font-bold uppercase tracking-widest text-xs hover:bg-indigo-900 transition-colors shadow-lg flex items-center justify-center gap-2"
                        onClick={toggleAIMode}
                    >
                        <Zap size={14} /> Switch to AI Mode
                    </button>

                    <a 
                        href="https://calendly.com/business-development-weaddo/healthcare-meeting-invite"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full md:w-auto px-8 py-4 border border-white text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors flex items-center justify-center gap-2 backdrop-blur-sm"
                    >
                        <Calendar size={14} /> Schedule A Meeting
                    </a>
                </div>
            </div>
        </section>
    );
};

export const AIHubPage = () => {
  return (
    <div className="bg-[#020617] min-h-screen font-sans selection:bg-indigo-500 selection:text-white">
       <NavBack />
       <AIPressureMapHero />
       <SignalBoard />
       <LiveSignalFeed />
       <MachineStateSection />
       <ExternalPulse />
       <WeaddoLabs />
       <ExploreDashboard />
       <GlobalBroadcasts />
       <ClosingCommand />
       <Footer />
    </div>
  );
};