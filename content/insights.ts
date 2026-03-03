
export type ContentBlock = 
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string; cite?: string };

export interface InsightPost {
  id: string;
  slug: string;
  title: string;
  dateISO: string; // ISO format YYYY-MM-DD
  author: string;
  tags: string[];
  category: string; // Primary tag for UI filtering
  excerpt: string;
  readingTimeMins: number;
  coverImageSrc: string; // Remote URL for reliability
  coverImageAlt: string;
  contentBlocks: ContentBlock[];
  sourceUrl?: string; // Internal reference only
}

export const INSIGHT_POSTS: InsightPost[] = [
  {
    id: "1",
    slug: "steam-engines-to-smart-journeys",
    title: "From Steam Engines to Smart Journeys",
    dateISO: "2025-07-09",
    author: "Vikas Weaddo",
    category: "Strategy",
    tags: ["Strategy", "Transformation"],
    readingTimeMins: 5,
    coverImageSrc: "https://images.unsplash.com/photo-1596825205489-9ddc90f849bc?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Industrial steam engine mechanism",
    excerpt: "Just as steam engines revolutionized physical power, AI is revolutionizing execution power. The shift isn't just about speed—it's about the architecture of work.",
    contentBlocks: [
      { type: "h2", text: "The Industrial Revolution of Work" },
      { type: "p", text: "When the steam engine was introduced, it didn't just make horses faster; it fundamentally changed how we thought about production, distance, and capacity. We are currently living through a similar inflection point with Artificial Intelligence." },
      { type: "p", text: "However, the mistake many organizations make is treating AI like a faster horse. They apply it to isolated tasks—writing an email faster, coding a snippet faster—without reimagining the workflow itself." },
      { type: "h2", text: "The Architecture of Intelligence" },
      { type: "p", text: "True transformation happens when we move from 'Smart Tasks' to 'Smart Journeys'. A smart journey is one where context flows uninterrupted from start to finish." },
      { type: "ul", items: [
        "Context Preservation: Information captured at the start should dictate the end without manual handover.",
        "Automated Decisioning: Routine forks in the road should be handled by rules and models.",
        "Feedback Loops: The outcome of the journey should immediately train the start of the next one."
      ]},
      { type: "quote", text: "The steam engine required new factories to be useful. AI requires new architectures. Stop optimizing silos and start engineering the whole journey." }
    ],
    sourceUrl: "https://www.weaddo.com/from-steam-engines-to-smart-journeys/"
  },
  {
    id: "2",
    slug: "evolution-of-intelligence",
    title: "The Evolution of Intelligence: Why Understanding AI’s Past Is Key to Engineering Our Future",
    dateISO: "2025-07-07",
    author: "Vikas Weaddo",
    category: "AI",
    tags: ["AI", "History", "Engineering"],
    readingTimeMins: 7,
    coverImageSrc: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Neural network visualization",
    excerpt: "AI isn't new, but its accessibility is. Tracing the path from symbolic AI to neural networks reveals where the real value lies for enterprise: Reliability.",
    contentBlocks: [
      { type: "h2", text: "From Rules to Patterns" },
      { type: "p", text: "Early AI was symbolic—hardcoded rules defined by humans. If X, then Y. It was predictable but brittle. It couldn't handle the messiness of the real world." },
      { type: "p", text: "The shift to Neural Networks and Deep Learning flipped this. Instead of us teaching the computer rules, we gave it data and asked it to find the rules. This unlocked incredible flexibility (vision, language, creativity) but introduced a new problem: unpredictability." },
      { type: "h2", text: "The Enterprise Challenge" },
      { type: "p", text: "Enterprises need the flexibility of neural networks with the reliability of symbolic AI. You can't have a customer service bot hallucinating policies." },
      { type: "quote", text: "By wrapping probabilistic LLMs in deterministic workflows, we get the best of both worlds." },
      { type: "ul", items: [
        "LLM: Understands the customer's messy intent.",
        "Orchestrator: Validates the intent against business rules.",
        "System: Executes the reliable action."
      ]}
    ],
    sourceUrl: "https://www.weaddo.com/the-evolution-of-intelligence-why-understanding-ais-past-is-key-to-engineering-our-future/"
  },
  {
    id: "3",
    slug: "customer-friction",
    title: "Your Customer Doesn’t See Channels. They See Friction.",
    dateISO: "2025-06-23",
    author: "Vikas Weaddo",
    category: "CX",
    tags: ["CX", "Omnichannel"],
    readingTimeMins: 4,
    coverImageSrc: "https://images.unsplash.com/photo-1586769852044-692d6e3703f0?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Abstract friction sparks",
    excerpt: "Omnichannel is an internal term. To a customer, there is only one channel: 'My Problem'. Why channel-switching is the biggest leak in your funnel.",
    contentBlocks: [
      { type: "h2", text: "The Channel Illusion" },
      { type: "p", text: "Marketing teams are organized by channel: The Email Team, The Social Team, The Web Team. But customers don't live in channels. They live in flows." },
      { type: "p", text: "A customer might see an ad (Social), click a link (Web), have a question (Chat), and finally buy (App). To the business, this is four touchpoints. To the customer, it's one intention." },
      { type: "h2", text: "The Continuity Layer" },
      { type: "p", text: "Fixing this doesn't require firing your teams. It requires a Continuity Layer—a shared data and orchestration spine that sits above the channels." },
      { type: "p", text: "When you solve for continuity, you don't just improve CX metrics; you fundamentally change the unit economics of your business." }
    ],
    sourceUrl: "https://www.weaddo.com/your-customer-doesnt-see-channels-they-see-friction/"
  },
  {
    id: "4",
    slug: "ai-powered-cx",
    title: "AI-Powered CX: Transforming Customer Interactions",
    dateISO: "2025-06-20",
    author: "Vikas Weaddo",
    category: "AI",
    tags: ["AI", "CX", "Automation"],
    readingTimeMins: 5,
    coverImageSrc: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Digital brain interface",
    excerpt: "Moving beyond basic chatbots. How agentic workflows are turning support from a cost center into a retention engine.",
    contentBlocks: [
      { type: "h2", text: "The Death of the Decision Tree" },
      { type: "p", text: "Traditional chatbots were frustrating because they were glorified phone trees. 'Press 1 for Billing.' If your problem didn't fit the tree, you hit a wall." },
      { type: "p", text: "Generative AI changes this. It can understand 'My bill looks wrong because I paused service last week' and route it correctly, even if there's no button for that." },
      { type: "h2", text: "Agentic Workflows" },
      { type: "p", text: "The real power isn't just chatting; it's doing. We are moving from Chatbots to Agents." },
      { type: "ul", items: [
        "Chatbot: Tells you how to change your address.",
        "Agent: Asks for the new address, validates it, updates the CRM, and emails you a confirmation."
      ]}
    ],
    sourceUrl: "https://www.weaddo.com/ai-powered-cx-transforming-customer-interactions/"
  },
  {
    id: "5",
    slug: "phygital-cx",
    title: "Phygital CX: Bridging Physical and Digital Touchpoints",
    dateISO: "2025-06-16",
    author: "Vikas Weaddo",
    category: "Omnichannel",
    tags: ["Omnichannel", "Retail"],
    readingTimeMins: 6,
    coverImageSrc: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Physical and digital merging",
    excerpt: "The store is no longer just a place to buy; it's a media channel. Connecting the digital graph to the physical footfall.",
    contentBlocks: [
      { type: "h2", text: "The Gap Between URL and IRL" },
      { type: "p", text: "For years, digital and physical retail treated each other as competitors. Digital wanted to 'steal' share; Physical wanted to 'protect' footfall. Today, the winners are the ones who erase the line." },
      { type: "h2", text: "Identity Resolution" },
      { type: "p", text: "The core challenge is identity. How do you know that the person browsing sneakers on the app is the same person walking into the store downtown?" },
      { type: "p", text: "WeaddoOS helps brands build this unified profile, ensuring that a VIP online is treated like a VIP offline." }
    ],
    sourceUrl: "https://www.weaddo.com/phygital-cx-bridging-physical-and-digital-touchpoints-for-seamless-brand-experiences/"
  },
  {
    id: "6",
    slug: "bridging-the-future",
    title: "Bridging the Future: Digital Transformation & MarTech",
    dateISO: "2024-10-24",
    author: "Nishant Weaddo",
    category: "Strategy",
    tags: ["Strategy", "MarTech"],
    readingTimeMins: 8,
    coverImageSrc: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Bridge architecture",
    excerpt: "Digital transformation isn't a project with an end date. It's a permanent state of agility. How to engineer for constant change.",
    contentBlocks: [
      { type: "h2", text: "The 'Project' Fallacy" },
      { type: "p", text: "Many organizations treat Digital Transformation as a project. 'We will migrate to the cloud by Q4, and then we are done.' This is dangerous thinking." },
      { type: "p", text: "Technology evolves faster than projects complete. By the time you finish your 18-month migration, the landscape has shifted." },
      { type: "h2", text: "Composable Architecture" },
      { type: "p", text: "The answer is composability. Instead of buying one giant monolith that does everything (poorly), you build a flexible spine that connects best-of-breed tools." },
      { type: "quote", text: "Weaddo's role is to be that spine—the integration layer that allows you to plug in new capabilities without disrupting the core business logic." }
    ],
    sourceUrl: "https://www.weaddo.com/bridging-the-future-the-intersection-of-digital-transformation-customer-experience-and-martech-engineering/"
  },
  {
    id: "7",
    slug: "ai-deployment-struggle",
    title: "Companies Struggle To Deploy AI Due To High Activity",
    dateISO: "2024-07-26",
    author: "Weaddo Admin",
    category: "Operations",
    tags: ["Operations", "AI Adoption"],
    readingTimeMins: 4,
    coverImageSrc: "https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Busy city timelapse",
    excerpt: "The paradox of busyness: Why high operational tempo actually prevents innovation, and how to break the cycle.",
    contentBlocks: [
      { type: "h2", text: "The Activity Trap" },
      { type: "p", text: "We see it constantly: Teams are so busy 'doing' marketing that they have no time to 'engineer' marketing. They are manually pulling lists, checking formats, sending emails, and pasting data." },
      { type: "p", text: "When we suggest AI automation, they say, 'We don't have time to implement that.'" },
      { type: "h2", text: "Breaking the Cycle" },
      { type: "ul", items: [
        "Audit the mundane: Identify tasks that consume time but require low judgment.",
        "Pilot small: Don't try to automate everything. Automate one report.",
        "Reinvest the time: Use the saved hours to build the next automation."
      ]}
    ],
    sourceUrl: "https://www.weaddo.com/companies-struggle-to-deploy-ai-due-to-high-activity/"
  },
  {
    id: "8",
    slug: "plan-vs-strategy",
    title: "Why a plan is not a strategy",
    dateISO: "2024-07-04",
    author: "Weaddo Admin",
    category: "Strategy",
    tags: ["Strategy", "Leadership"],
    readingTimeMins: 5,
    coverImageSrc: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Chess board game",
    excerpt: "A calendar of activities is not a strategy. Strategy requires a diagnosis, a guiding policy, and coherent action.",
    contentBlocks: [
      { type: "h2", text: "The Comfort of Plans" },
      { type: "p", text: "Plans are comforting. They have dates, deliverables, and owners. 'Post 3 times a week on LinkedIn' is a plan. But why? And what happens if it doesn't work?" },
      { type: "h2", text: "The Anatomy of Strategy" },
      { type: "p", text: "A strategy, as defined by Richard Rumelt, has three parts:" },
      { type: "ul", items: [
        "Diagnosis: What is the actual challenge?",
        "Guiding Policy: How will we tackle it?",
        "Coherent Action: What specific steps support this?"
      ]},
      { type: "p", text: "At Weaddo, we don't just execute plans. We ensure the execution is anchored in a clear diagnosis of the business bottleneck." }
    ],
    sourceUrl: "https://www.weaddo.com/why-a-plan-is-not-a-strategy/"
  },
  {
    id: "9",
    slug: "rule-of-7",
    title: "The Rule of 7",
    dateISO: "2024-06-03",
    author: "Weaddo Admin",
    category: "Marketing",
    tags: ["Marketing", "Psychology"],
    readingTimeMins: 3,
    coverImageSrc: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Repetition visual pattern",
    excerpt: "The classic marketing rule still applies, but the timeline has compressed. How to get your 7 touches in the age of scrolling.",
    contentBlocks: [
      { type: "h2", text: "Old Rule, New Speed" },
      { type: "p", text: "The Rule of 7 states that a prospect needs to see your message seven times before they take action. In the digital age, you can get 7 touches in a single day—but you can also be ignored 700 times." },
      { type: "h2", text: "Frequency vs. Relevance" },
      { type: "p", text: "The goal isn't just frequency; it's relevance. Showing the same banner ad 7 times is annoying. Showing a sequence of 7 connected messages—Problem, Agitation, Solution, Proof, Offer—is a narrative." }
    ],
    sourceUrl: "https://www.weaddo.com/the-rule-of-7/"
  },
  {
    id: "10",
    slug: "ecommerce-revolution",
    title: "Revolutionizing E-commerce with AI and Creative Intelligence",
    dateISO: "2024-05-23",
    author: "Weaddo Admin",
    category: "Commerce",
    tags: ["D2C", "Ecommerce", "AI"],
    readingTimeMins: 6,
    coverImageSrc: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Futuristic shopping interface",
    excerpt: "Dynamic creative optimization (DCO) meets generative AI. Personalized storefronts are no longer a luxury; they are the baseline.",
    contentBlocks: [
      { type: "h2", text: "The Static Storefront is Dead" },
      { type: "p", text: "For decades, e-commerce meant showing the same homepage to everyone. Amazon broke this, and now AI is democratizing it for everyone else." },
      { type: "h2", text: "Generative Commerce" },
      { type: "p", text: "Imagine a store that rearranges itself based on who walks in. Visuals, copy, and bundles that adapt on the fly." },
      { type: "quote", text: "This is the promise of combining MarTech engineering with Creative Intelligence. It turns every visit into a unique negotiation between brand and buyer." }
    ],
    sourceUrl: "https://www.weaddo.com/revolutionizing-e-commerce-with-ai-and-creative-intelligence-in-martech/"
  },
  {
    id: "11",
    slug: "reach-vs-frequency",
    title: "Master Reach vs. Frequency",
    dateISO: "2024-05-10",
    author: "Weaddo Admin",
    category: "Finance",
    tags: ["Finance", "Marketing", "ROI"],
    readingTimeMins: 5,
    coverImageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Data chart comparing metrics",
    excerpt: "The CMO wants Reach. The CFO wants Efficiency. How to align these opposing forces using data.",
    contentBlocks: [
      { type: "h2", text: "The Eternal Tension" },
      { type: "p", text: "Marketing is often seen as a cost center by Finance, and Finance is seen as a constraint by Marketing. The disconnect is usually linguistic." },
      { type: "h2", text: "The Common Language: Unit Economics" },
      { type: "p", text: "To bridge the gap, stop talking about 'Brand Awareness' and start talking about 'CAC' (Customer Acquisition Cost) and 'LTV' (Lifetime Value)." },
      { type: "p", text: "Weaddo builds the dashboards that translate marketing signals into financial metrics, allowing CMOs and CFOs to look at the same reality and make decisions together." }
    ],
    sourceUrl: "https://www.weaddo.com/master-reach-vs-frequency-unlocking-success-with-cmo-and-cfo-collaboration/"
  },
  {
    id: "12",
    slug: "breaking-silos",
    title: "Breaking Silos: Integration Reveals the Whole Elephant",
    dateISO: "2024-04-24",
    author: "Weaddo Admin",
    category: "Operations",
    tags: ["Operations", "Integration"],
    readingTimeMins: 4,
    coverImageSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Abstract connecting shapes",
    excerpt: "Like the parable of the blind men and the elephant, disconnected teams only see parts of the customer. Integration reveals the whole truth.",
    contentBlocks: [
      { type: "h2", text: "The Data Fragmentation" },
      { type: "p", text: "Sales sees a closed deal. Support sees a frustrated ticket. Marketing sees an email open. None of them see the customer." },
      { type: "h2", text: "The Single View" },
      { type: "p", text: "A 'Single Customer View' isn't just a tech buzzword; it's an operational necessity. WeaddoOS acts as the connective tissue. We don't replace your CRM or your Helpdesk; we connect them." }
    ],
    sourceUrl: "https://www.weaddo.com/breaking-silos-how-martech-integration-reveals-the-whole-elephant/"
  },
  {
    id: "13",
    slug: "harnessing-ai",
    title: "Harnessing AI: Progress and Responsibility",
    dateISO: "2024-04-18",
    author: "Weaddo Admin",
    category: "Ethics",
    tags: ["AI", "Ethics"],
    readingTimeMins: 6,
    coverImageSrc: "https://images.unsplash.com/photo-1614726365723-498aa67c5f7b?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "AI chip with shield",
    excerpt: "With great power comes great responsibility. Navigating the ethical landscape of automated decision making.",
    contentBlocks: [
      { type: "h2", text: "The Black Box Problem" },
      { type: "p", text: "As we hand over more decisions to algorithms, we risk losing the 'why'. Why was this loan denied? Why was this candidate screened out?" },
      { type: "h2", text: "Responsible AI" },
      { type: "p", text: "Weaddo advocates for 'Glass Box' AI. We prioritize explainability and human-in-the-loop systems for critical decisions. Automation should never be an excuse for abdication of responsibility." }
    ],
    sourceUrl: "https://www.weaddo.com/harnessing-ai-a-new-era-of-progress-and-responsibility/"
  },
  {
    id: "14",
    slug: "business-insights",
    title: "Unlocking Business Insights with Owl-Like Precision",
    dateISO: "2024-04-04",
    author: "Weaddo Admin",
    category: "Analytics",
    tags: ["Analytics", "Data"],
    readingTimeMins: 4,
    coverImageSrc: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Sharp owl eye graphic",
    excerpt: "Data is noise. Insight is signal. How to filter the flood of metrics to find the ones that actually move the needle.",
    contentBlocks: [
      { type: "h2", text: "Drowning in Data" },
      { type: "p", text: "Most dashboards are graveyards of information. They track everything, so they reveal nothing." },
      { type: "h2", text: "The North Star Metric" },
      { type: "p", text: "Precision comes from subtraction. Identify the *one* metric that correlates most strongly with value and subordinate everything else to it." }
    ],
    sourceUrl: "https://www.weaddo.com/unlocking-business-insights-with-owl-like-precision/"
  },
  {
    id: "15",
    slug: "laundry-masterpiece",
    title: "Why Fold Laundry When You Could Be Creating a Masterpiece?",
    dateISO: "2020-09-23",
    author: "Weaddo Admin",
    category: "Philosophy",
    tags: ["Philosophy", "Automation"],
    readingTimeMins: 3,
    coverImageSrc: "https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&q=80&w=1200",
    coverImageAlt: "Artistic canvas vs laundry pile",
    excerpt: "A metaphor for automation. Why humans should focus on the art of business, and machines should handle the chores.",
    contentBlocks: [
      { type: "h2", text: "The Drudgery of Scale" },
      { type: "p", text: "Folding laundry is necessary, but it's not memorable. In business, 'folding laundry' is data entry, reporting, scheduling, and formatting." },
      { type: "h2", text: "Elevating the Human" },
      { type: "p", text: "Automation isn't about replacing humans; it's about promoting them. When we automate the 'laundry' of business operations, we free up minds to work on the 'masterpiece'—strategy, creativity, and connection." }
    ],
    sourceUrl: "https://www.weaddo.com/why-fold-laundry-when-you-could-be-creating-a-masterpiece/"
  }
];
