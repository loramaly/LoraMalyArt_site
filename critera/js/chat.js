
/* Scripted chat - answers pre-written, keyword+variation matching, warm fallback */
const AVATAR='assets/images/avatar.webp';
const KB = [
  {
    chip:"What's your AI work?",
    chipShort:"Your AI work?",
    hidden:true,
    keys:["ai", "artificial", "ml", "machine", "decision support"],
    text:"My AI work focuses on decision support and Human-in-the-Loop architectures in complex enterprise environments. At Partner, I designed AI Call Summary - an agent that condenses customer calls into summaries reps and managers use daily, always linked back to the source. I also redesigned technician field dispatch from tables to a live map with prioritization - assignment went from ~8 to ~4 minutes, and it's in daily use. On top of it I designed an agentic layer as a concept, where multi-agent workflows evaluate real-time variables - traffic patterns, weather constraints, technician schedules, admin priorities - to generate route recommendations. My focus was the UX logic: managing latency, building user trust, handling edge cases, and keeping the dispatcher in control. Beyond product features, I use AI daily in my design process - Claude and ChatGPT for research and synthetic user testing, Midjourney and Runway for quick conceptual assets, and rapid prototyping tools. I'm always transparent about what is live in production versus conceptual exploration.",
    tags:["Assignment ~8 to ~4 min", "Agentic layer - concept"]
  },
  {
    chip:"How do you design AI agents?",
    keys:["agent", "agents", "ai agents", "agentic", "autonomous", "trust", "confidence", "loop", "hitl", "control"],
    text:"I want AI to make complex tasks easier while keeping the user in control.\n\nWhen I design AI agents, I focus on clear boundaries, explainable recommendations, confidence levels, and an easy way to adjust or override decisions.",
    more:"Take technician dispatch, for example. An AI agent can recommend an assignment based on traffic, weather, technician availability, and user preferences.\n\nThe interface should explain why a particular technician was recommended, provide clear feedback while the AI is processing information, and indicate when a recommendation needs verification.\n\nThe dispatcher should always be able to change the decision without disrupting the workflow.",
    tags:["Human-in-the-loop by default", "Concept work - clearly labeled"]
  },
  {
    chip:"What do people say about you?",
    chipShort:"What do people say?",
    keys:["people say", "colleagues", "managers", "references", "recommend", "testimonial", "feedback about", "\u05d4\u05de\u05dc\u05e6\u05d5\u05ea", "\u05de\u05de\u05dc\u05d9\u05e6\u05d9\u05dd", "\u05e7\u05d5\u05dc\u05d2\u05d5\u05ea"],
    text:"Here is what colleagues and clients wrote about working with me on LinkedIn.",
    people:[{"name": "Ronen Chen", "role": "CEO \u00b7 DoubleRo (ElephantStock)", "img": "assets/images/ronen.jpeg", "quote": "I had the pleasure of working with Larisa and she\u2019s easily one of the best designers I\u2019ve worked with. Larisa is the full package, she nails everything from UX and branding to high level creative direction. What always impressed me most was her pace: she is super fast and somehow always delivers top notch work even on crazy deadlines. Any team would be super lucky to have her. I\u2019d jump at the chance to work with her again!"}, {"name": "Stas Birman", "role": "IT SOA/EAI Development Team Leader at Partner Israel", "img": "assets/images/stanislav.jpeg", "quote": "She has a rare talent for bridging design and complex architecture. She asks the right questions, understands system constraints, and builds systems that are intuitive for users and streamlined for developers."}, {"name": "Michael Chachashvili", "role": "Founder @ Shopping Ads Solutions & Customer acquisition specialist", "img": "assets/images/Michael.jpeg", "quote": "An exceptional Product Design Lead. She brings deep systemic thinking, solves heavy B2B data challenges, and leads product strategy with incredible professionalism and dedication."}],
    outro:"Full references and contacts are available on request - write me and I\u2019ll connect you.",
    tags:["References on request"]
  },
  {
    chip:"What is your methodology?",
    chipShort:"Your method?",
    hidden:true,
    keys:["methodology", "process", "method", "approach", "production-ready", "production ready", "dev-ready", "how do you work", "workflow", "design process", "research", "ux", "user experience", "ux design", "\u05de\u05ea\u05d5\u05d3\u05d5\u05dc\u05d5\u05d2\u05d9\u05d4", "\u05ea\u05d4\u05dc\u05d9\u05da", "\u05e2\u05d9\u05e6\u05d5\u05d1"],
    text:"I like to understand how things work before I start designing. I look at the business logic, the users, the data, and the technology behind the product.\n\nFor complex systems, I use Object-Oriented UX (OOUX) to map objects and their relationships. Once the structure makes sense, I focus on workflows, interactions, and visual design.",
    more:"I agree on the goals, scope, and timeline with Product. Depending on the project, I interview users, observe real workflows, analyze data, and run workshops with up to 30 stakeholders from different departments.\n\nI work with a design system from the start, moving from early sketches to high-fidelity designs and detailed specifications.\n\nI stay involved throughout development, UX/UI QA, pilot testing, and rollout. I care about the final product, not just the design in Figma.",
    tags:["Research \u2192 OOUX \u2192 HITL patterns"]
  },
  {
    chip:"What shipped at Partner?",
    chipShort:"Your work at Partner?",
    keys:["partner", "ship", "telecom", "crm", "erp", "electric", "launch", "built at", "\u05e4\u05e8\u05d8\u05e0\u05e8"],
    text:"From 2022 to 2026, I was the sole design lead on new projects across Partner's IT organization, working with CRM, ERP, DevOps, Engineering, Communications, and Fintech teams.\n\nI built a unified design system, designed Partner Electric, which went live in 2 months, and designed AI Call Summary, now used daily by service reps and managers.\n\n2 results I'm particularly proud of: reducing cellular order handling time from 9 minutes to 1.5 and cutting technician assignment time by an estimated half.",
    more:"**Fiber Dispatch & AI Decision Support**\n\nI redesigned technician dispatch, replacing tables with a live map and task prioritization. Based on estimates with the operations team, assignment time dropped from approximately 8 to 4 minutes. The system is in daily use.\n\nI also designed and demonstrated an AI decision-support concept that uses real-time data to recommend technicians while keeping the dispatcher in control.\n\n**Core CRM & Sales**\n\nPartner's core CRM supports a subscriber base covering roughly a third of Israel. I designed workflows for different roles and departments, including a bundled cellular order flow that reduced handling time from 9 minutes to 1.5.\n\n**B2B Provisioning & Billing**\n\nI simplified complex telecom orders, engineering requirements, and automated processes into clear, easy-to-use workflows for creating quotes.\n\nEstimated throughput increased by around 30%, and billing leakage dropped from approximately 10% to zero.\n\n**Partner Electric**\n\nEnd-to-end product design for Partner's entry into the electricity market, including regulatory and billing requirements. Live in 2 months.\n\n**Unified Design System**\n\nA shared library of tokens and components adopted across multiple products, improving consistency and collaboration between design and development.\n\n**Operational Portals**\n\nI redesigned legacy administrative tools around the everyday needs of call center and operations teams.",
    tags:["Launched in 2 months", "Order time: 9 min to 1.5", "Design system adopted across products"]
  },
  {
    chip:"Have you led a team?",
    chipShort:"Led a team?",
    keys:["lead", "team", "manage", "management", "mentor", "head", "hire", "grew", "leadership", "\u05e6\u05d5\u05d5\u05ea", "\u05e0\u05d9\u05d4\u05d5\u05dc"],
    text:"Yes. I was Head of UX/UI & Creative at ElephantStock, where I built and led the design team as the company grew from 30 to over 200 employees.\n\nOur work contributed to 3x revenue growth and the company's Top 10 selection for Google's E-commerce Growth Lab.\n\nI enjoy helping designers grow, sharing knowledge, and creating an environment where good ideas can come from anyone.",
    more:"I recruited and mentored designers and a video creator, managed external freelancers, and established design processes that could grow with the company.\n\nI worked directly with executive leadership, product managers, and engineering leads, balancing business goals, user needs, and visual quality.\n\nFor me, design leadership also means setting clear standards and leading by example.",
    tags:["3x revenue growth", "Team built from zero"]
  },
  {
    chip:"Have you built a design system?",
    chipShort:"Design systems?",
    keys:["design system", "design systems", "tokens", "variables", "dark mode", "light mode", "color modes", "theming", "themes", "component library", "ui language", "atomic", "\u05d3\u05d9\u05d6\u05d9\u05d9\u05df \u05e1\u05d9\u05e1\u05d8\u05dd", "\u05de\u05e2\u05e8\u05db\u05ea \u05e2\u05d9\u05e6\u05d5\u05d1"],
    text:"Yes. I've built design systems for both enterprise products and my own portfolio.\n\nAt Partner, I created a unified design system adopted across CRM, ERP, and fintech products.\n\nI work with Atomic Design principles, Figma variables, primitive and semantic tokens, and reusable components.\n\nI also keep the development side in mind, so the system is practical for both designers and developers.",
    tags:["Adopted across products", "Shorter design-to-dev cycles"]
  },
  {
    chip:"How do you measure success?",
    chipShort:"Measuring success?",
    hidden:true,
    keys:["measure", "success", "metrics", "kpi", "impact", "results", "data", "analytics", "numbers"],
    text:"It depends on what we're trying to improve.\n\nIn e-commerce, I look at conversion, revenue, and where users drop off. In enterprise systems, I focus on how quickly and accurately people can complete their daily tasks.\n\nA good design should make a measurable difference in how people use the product.",
    more:"At Partner, we reduced cellular order handling time from 9 minutes to 1.5. Technician assignment time also dropped from approximately 8 to 4 minutes, based on operational estimates.\n\nAt ElephantStock, we used A/B testing and funnel analytics to improve the shopping experience across a catalog of over 200,000 products.\n\nFor AI features, I also consider how often users accept, question, or override recommendations. These can help us understand how much users trust the system.",
    tags:["A/B tested conversion lifts", "Order time: 9 min to 1.5"]
  },
  {
    chip:null,
    keys:["use ai", "daily", "tools", "tool", "figma", "stack", "software", "photoshop", "illustrator", "chatgpt", "claude", "midjourney", "workflow ai", "prototype", "prototypes", "high-fidelity prototypes", "high fidelity prototypes", "framer", "copilot", "claude design", "lovable", "\u05e4\u05d9\u05d2\u05de\u05d4", "\u05db\u05dc\u05d9\u05dd"],
    text:"I use AI throughout my design process. It helps me research unfamiliar topics, understand complex requirements, explore different solutions, identify edge cases, and build interactive prototypes.\n\nWhat I really enjoy is being able to test an idea much earlier, sometimes before I've even finished the design.\n\nAI gives me more room to explore, but the design decisions are still mine.",
    more:"I use Claude, ChatGPT, and Copilot for research, analysis, and product logic.\n\nFor interactive prototypes, I work with Claude Code, Claude Design, and Figma Make.\n\nFor visual exploration and motion, I use Midjourney, Runway, and Kling. I also work with Lottie for lightweight UI animations.",
    tags:["This site is the demo"]
  },
  {
    chip:null,
    keys:["looking for", "next role", "company", "what role", "job", "position", "seeking", "\u05de\u05d7\u05e4\u05e9\u05ea", "\u05de\u05e9\u05e8\u05d4"],
    text:"I'm looking for my next role as a Senior or Lead Product Designer.\n\nI'm particularly interested in complex systems, AI-driven products, and challenging UX problems that also give me room to do great visual design.\n\nI'd love to work with a collaborative team that cares about product quality, values good design, and maintains a healthy work-life balance.\n\nI'm open to both Israeli companies and international teams.\n\nWhat kind of product are you hiring for?",
    tags:["Senior / Lead \u00b7 AI focus"]
  },
  {
    chip:null,
    keys:["contact", "email", "hire", "available", "start", "remote", "salary", "location", "reach", "\u05e7\u05e9\u05e8", "\u05d8\u05dc\u05e4\u05d5\u05df", "\u05de\u05d9\u05d9\u05dc", "\u05e9\u05db\u05e8"],
    text:"Email is usually the easiest way to reach me: larisamalyd@gmail.com. You can also contact me by phone or WhatsApp at +972-50-6763066.\n\nI'm based in Israel and usually respond quickly.",
    tags:["larisamalyd@gmail.com"]
  },
  {
    chip:null,
    keys:["failure", "fail", "failed", "tell me about a failure", "what didn't work", "a project that failed", "have you ever failed", "biggest challenge", "something you couldn't ship", "a project that never launched", "hardest constraint you faced", "how do you handle regulation", "a project you gave up on"],
    text:"At Partner, fixed-line services, internet, and TV already come together in a single order. Cellular, however, lives in a separate world - plans, devices, accessories, and equipment, each with its own flow. That's how the industry has always worked, and no carrier in Israel has successfully unified both worlds into a single order.\n\nWe saw an opportunity hidden in this friction. Customers ready to buy everything still had to complete two separate journeys - exactly the kind of moment where sales are lost. Our vision was simple: one order, both worlds.\n\nUnfortunately, the project never launched. The blocker wasn't the user experience - it was the combination of architectural limitations, legacy systems, and regulatory constraints. The vision was sound, but the technology ecosystem wasn't ready to support it.\n\nWe're still hopeful that as technology evolves, the opportunity will return - and when it does, this vision will finally become possible.",
    tags:[]
  },
  {
    chip:null,
    keys:["real", "really", "fake", "prove", "actually", "buzzword", "believe", "honest"],
    text:"Fair question. There's a lot of hype around AI right now.\n\nI make a clear distinction between shipped products and design concepts in my portfolio. I also identify estimated results as estimates.\n\nIf you're curious about a particular project, metric, or prototype, feel free to ask. I'm happy to explain the work behind it.",
    tags:["Shipped marked shipped \u00b7 concepts marked concept"]
  },
  {
    chip:null,
    keys:["why hire", "why you", "better than", "special", "stand out", "why should", "hire you", "should i hire"],
    text:"My strength is the combination of complex UX, strong UI craft, and technical understanding.\n\nI enjoy figuring out how a system works, simplifying difficult workflows, and creating interfaces that feel natural to use and look great.\n\nMy frontend knowledge also helps me collaborate closely with developers and stay involved beyond the design stage.",
    more:"Over the years, I've built and led a design team, created design systems, worked on branding and conversion optimization, and designed AI-powered experiences.\n\nHaving worked across enterprise SaaS, e-commerce, telecom, and fintech gives me a broader perspective when making product decisions.\n\nI bring that experience into every new project.",
    tags:["larisamalyd@gmail.com"]
  },
  {
    chip:null,
    keys:["generic", "boring", "not impressed", "seen this", "nothing special", "unimpressive"],
    text:"Fair enough. I'd be interested to hear what you think is missing.\n\nIf you're curious about the work behind the screens, pick a project and ask me a challenging question about it.\n\nThere's usually much more to the story than what you see in the final design.\n\nOr write to me directly: larisamalyd@gmail.com.",
    tags:["Ask me the hardest question"]
  },
  {
    chip:null,
    keys:["replace", "obsolete", "ai will", "no need designers", "replace designers", "end of design"],
    text:"I see AI as a tool, and a very good one.\n\nIt saves me time on exploration, prototyping, and repetitive tasks. It also opens up possibilities I wouldn't have had time to explore before. That gives me much more creative freedom.\n\nUnderstanding users, complex systems, and business needs is still the designer's job.\n\nI don't think AI replaces designers. It gives us more room to think, explore, and solve meaningful problems.",
    tags:["Designing the judgment layer"]
  },
  {
    chip:null,
    keys:["hi", "hello", "hey", "good morning", "good evening", "shalom"],
    text:"Hi! Glad you're here :)\n\nAsk me anything about my experience, my projects, or how I work. You can also start with one of the questions below.",
    tags:[]
  },
  {
    chip:null,
    keys:["thanks", "thank you", "thx", "thank"],
    text:"You're welcome! Anything else you're curious about?",
    tags:[]
  },
  {
    chip:null,
    keys:["nice site", "cool site", "great site", "love this", "awesome", "beautiful", "impressive"],
    text:"Thank you! \ud83d\udc9c I really enjoyed designing and building it.\n\nFeel free to explore or ask me how I put it all together.",
    tags:[]
  },
  {
    chip:null,
    keys:["who are you", "what is this", "this chat", "how was this site", "built this site", "are you a bot", "are you ai", "chatbot", "who made"],
    text:"I'm the scripted version of Lora. :)\n\nI designed this site in Figma, built a complete design system, and used AI tools to bring it to life.\n\nThe answers in this chat were written in advance. There's no live AI behind it.\n\nIt's also a little example of how I work, from information architecture and interaction design to visual craft and implementation.",
    tags:["Written in advance \u00b7 no live AI"]
  },
  {
    chip:null,
    keys:["how are you", "how r u", "whats up", "what's up", "how is it going"],
    text:"Doing great! My portfolio is live, and someone's actually talking to it. :)\n\nHow are you?",
    tags:[]
  },
  {
    chip:null,
    keys:["cv", "resume", "download resume", "your cv", "see your resume", "\u05e7\u05d5\u05e8\u05d5\u05ea \u05d7\u05d9\u05d9\u05dd", "\u05e8\u05d6\u05d5\u05de\u05d4"],
    text:"Of course! You'll find my full resume in the Resume tab above, where you can also download it as a PDF.\n\nThe short version? 13+ years in product design, with a focus on complex systems, UI craft, and AI-powered experiences.",
    tags:[]
  },
  {
    chip:null,
    keys:["position", "role", "opportunity", "job offer", "recruiter", "we are looking", "open role", "vacancy", "hiring for"],
    text:"That's exactly why I'm here!\n\nI'd love to hear more about the role and the product you're working on.\n\nFeel free to reach out directly at larisamalyd@gmail.com or 050-6763066. I usually respond quickly.",
    tags:["larisamalyd@gmail.com \u00b7 050-6763066"]
  },
  {
    chip:null,
    keys:["larisa or lora", "lora or larisa", "why lora", "real name", "your name"],
    text:"Good eye. Larisa is the official version, Lora is what friends call me - and if you\u2019re here asking questions, you\u2019re leaning Lora already.",
    tags:[]
  },
  {
    chip:null,
    keys:["ui", "visual design", "interface design", "visual", "craft", "pixel", "ui craft", "visual craft", "ui craftsmanship", "craftsmanship", "attention to detail", "small details", "design details", "detail oriented", "typography", "fonts", "composition", "hierarchy", "visual hierarchy", "layout", "spacing", "color", "colors", "visual rhythm", "iconography", "icons", "grid", "polished", "polish", "high-fidelity", "high fidelity", "perceived quality", "pixel perfect", "look and feel", "aesthetics", "ui designer", "senior ui designer", "ui focus", "premium", "look premium", "interface", "good interface", "grids", "font", "with fonts", "typefaces", "mockups", "visual skills", "visual designer"],
    text:"UI craft is what I do best. I design interfaces with intention. Every spacing, weight and color is a decision.\n\nThe small details are where a product starts to feel premium - and that's where I invest my time.",
    tags:[]
  },
  {
    chip:null,
    keys:["design qa", "ui qa", "ux qa", "qa", "implementation", "check the implementation", "developers", "with developers", "build it right", "after handoff", "quality assurance", "design review", "implementation review", "after release", "build review"],
    text:"I stay involved throughout development.\n\nI review the actual build in the browser, checking everything from spacing and typography to interactions and component states.\n\nI work directly with developers to close the gaps between the design and the implementation.\n\nAfter release, I continue improving the product in iterations, based on feedback and what we learn from real use.\n\nFor me, design doesn't end with the handoff.",
    tags:[]
  },
  {
    chip:null,
    keys:["detailed states", "states", "error message", "error messages", "loading", "empty and error", "ui states", "component states", "interaction states", "hover", "focus state", "pressed", "loading state", "loading states", "error state", "error states", "success state", "disabled", "disabled state"],
    text:"I design every component state so users understand what's happening and what they can do next.\n\nHover and focus show what's interactive. A pressed state confirms that an interaction has registered.\n\nLoading states show progress and keep the layout stable. Error states explain what went wrong and how to fix it. Success states confirm that an action is complete.\n\nDisabled states should remain readable and explain why an action is unavailable. Empty states should guide users toward the next step.",
    tags:[]
  },
  {
    chip:null,
    keys:["visual direction", "direction", "design style", "your style", "style", "taste", "own look", "look and identity", "art direction", "creative direction", "branding", "brand", "brand identity", "visual identity", "visual language", "imagery"],
    text:"I define the visual direction of a product: color, typography, imagery, and the creative idea that ties everything together.\n\nAs Head of UX/UI & Creative at ElephantStock, I led branding and creative strategy, guiding the visual and UX direction across product, frontend, and art teams.\n\nMy goal was to create a consistent brand experience across every touchpoint.\n\nMy background in graphic design and advertising gives me a strong foundation for this work.",
    tags:[]
  },
  {
    chip:"Are you more UI or UX?",
    chipShort:"More UI or UX?",
    keys:["ui or ux", "ux or ui", "ui or", "or ux", "ui better", "ux better", "than your ux", "than your ui", "better at ui", "better at ux", "kind of designer", "type of designer", "what designer", "ux designer", "ux balance", "ui balance", "visual or", "ui or a ux", "ux or a ui", "ux vs ui", "ui vs ux", "ui/ux balance", "ui ux balance", "ux/ui balance", "more ui", "more ux", "ux and ui", "ui and ux", "both ux and ui", "both ui and ux", "main strength", "strongest skill", "strength", "stronger", "generalist", "specialist", "end-to-end", "end to end", "visual or product", "ux or visual"],
    text:"UI or UX? Both. 50/50, and that's my strength.\n\nUX is how I think. UI is what I love.\n\nI bring them together to create products that work well and look great.",
    more:"UX is where I start: the user, the workflow, and the logic behind the system.\n\nI bring structure to complex products with multiple roles, rules, and large amounts of data, so people can reach their goals quickly and confidently.\n\nUI is where I bring the craft. Every detail, from spacing and font weight to color, is a deliberate decision. Each product gets its own visual concept.\n\nIt's those small details that make a product feel refined and premium.\n\nIf I had to choose one, UI craft is where I stand out. And my UI is strong because the UX behind it is solid.",
    tags:[]
  },
  {
    chip:null,
    keys:["choose one", "had to choose", "have to choose", "pick one", "if you had to", "only one"],
    text:"UI craft is where I stand out.\n\nAnd my UI is strong because the UX behind it is solid.",
    tags:[]
  },
  {
    chip:null,
    keys:["good ux", "ux mean", "ux means", "what is ux", "great ux", "ux to you"],
    text:"Good UX means users can reach their goals quickly and confidently, even in a highly complex system.",
    tags:[]
  },
  {
    chip:null,
    keys:["ui", "ui craft", "craft", "craft mean", "craft means", "ui craft mean", "ui craft means", "what is ui craft", "craft to you"],
    text:"Every detail is a decision, from spacing and font weight to color.\n\nIt's the small details that make a product feel refined and premium.",
    tags:[]
  },
  {
    chip:null,
    keys:["start with", "do you start", "which one do you start", "where do you start", "start first", "ux first", "ui first", "which first", "begin with"],
    text:"Always UX: the problem, the workflow, and the structure.\n\nThen UI brings clarity and character to the experience.",
    tags:[]
  },
  {
    chip:null,
    keys:["strengths", "your strengths", "best at", "you best at", "superpower", "super power", "what makes you different", "makes you different", "biggest strength"],
    text:"I make complex products clear and beautiful.\n\nI think in UX and bring that thinking to life through UI craft. I can take a product from its underlying logic all the way to the last pixel.\n\nI work fast, stay calm under pressure, and follow my designs through to implementation.",
    tags:[],
    link:{"href": "#works", "label": "See my work"}
  },
  {
    chip:null,
    keys:["weaknesses", "weakness", "your weakness", "areas to improve", "area to improve", "improve in yourself", "what is hard for you", "hard for you", "biggest weakness"],
    text:"I tend to take a lot of responsibility for the final result.\n\nIn every role I've held, a lot depended on me. I got used to carrying everything myself and making sure it all went well.\n\nToday, I work differently. I bring people in early, agree on clear checkpoints, and trust the team between them.\n\nWe get better results, and we get there faster.",
    tags:[]
  },
  {
    chip:"A conflict you solved?",
    keys:["conflict", "conflicts", "disagreed", "disagreement", "disagreements", "stakeholder disagreement", "push back", "pushback", "pushed back", "say no", "said no", "convince", "convinced", "changed someone", "change someone", "changed their mind", "without authority", "difficult stakeholder", "difficult stakeholders", "conflicting needs", "in trouble", "refused", "accept your design", "don't accept", "not accept", "tough constraints", "simplified", "complex process"],
    text:"At Partner, the B2B sales managers refused to use our shared CRM. It was built around consumer sales, and they wanted a separate system. They had rejected every proposed solution before I joined the project.\n\nI disagreed because orders, the product catalog, and pricing needed to stay in one place.\n\nSo I sat down with each team, listened to what they needed, and designed a dedicated B2B workflow within the existing CRM.\n\nOnce they tried the interactive prototype, we were able to move forward. The solution went live and is still in use today.",
    more:"B2B sales are complex. A single deal is essentially a project involving multiple orders, products, engineering teams, and addresses across different branches.\n\nThe existing consumer sales flow required reps to complete every form and compliance step before they could even send out a quote.\n\nI redesigned the workflow so reps could create quotes quickly while keeping orders flexible. I moved forms and compliance requirements to the stages where they were actually needed and gave engineering a clear role in the process.\n\nThroughput increased by an estimated 30%, and billing leakage dropped from around 10% to zero once the manual steps were automated.\n\nThe sales managers were right about the problem, but a separate system wasn't the answer.\n\nI've found that listening first and giving people a prototype they can actually try often gets you further than any debate.",
    tags:["Throughput up an estimated ~30%", "Billing leakage ~10% to zero"]
  },
  {
    chip:null,
    keys:["earlier solutions", "previous solutions", "part of the earlier", "were you part", "before you joined"],
    text:"No. I joined the project after those solutions had already been rejected.",
    tags:[]
  },
  {
    chip:null,
    keys:["separate system", "own system", "their own system", "why couldn't they", "why not a separate"],
    text:"Orders, the product catalog, and pricing needed to stay connected within the same system. A separate CRM would have broken that connection.",
    tags:[]
  },
  {
    chip:null,
    keys:["how was the 30", "the 30", "30 percent", "thirty percent", "measure the 30", "throughput"],
    text:"The 30% increase in throughput is an estimate, and I always present it that way.\n\nThe reduction in billing leakage, from around 10% to zero, came from automating the manual steps.",
    tags:[]
  },
  {
    chip:null,
    keys:["compliance steps", "compliance removed", "remove compliance", "removed compliance", "skip compliance", "compliance"],
    text:"No. I simply moved the compliance steps to the stages where they were actually needed. Nothing was removed.",
    tags:[]
  },
  {
    chip:null,
    keys:["partner electric", "partner", "electric", "electricity", "under pressure", "pressure", "tight deadline", "tight deadlines", "deadline", "deadlines", "in 2 months", "2 months", "two months", "outsource", "outsourced"],
    text:"Partner Electric was Partner's entry into the electricity market.\n\nThe original plan was to outsource the project. The assumption was that it was too complex for our existing CRM and would take 6 months and a substantial budget.\n\nWe took it on ourselves instead.\n\nOur research showed that we could adapt the existing CRM, even though selling electricity involves very different processes from selling telecom services.\n\nWe went live in just 2 months, meeting all regulatory and billing requirements.",
    tags:["Live in 2 months"]
  },
  {
    chip:null,
    keys:["international teams", "international", "us teams", "american teams", "global teams", "worked remotely", "remotely", "time zones", "time zone", "abroad", "overseas"],
    text:"Yes. At ElephantStock, I worked from Israel with US teams, serving the American market.\n\nWorking across time zones taught me to communicate clearly in writing, make quick decisions during our overlapping hours, and resolve open questions before the day ended.",
    tags:[]
  },
  {
    chip:null,
    keys:["video", "videos", "ai video", "video creation", "capcut", "kling", "runway", "google flow", "social media", "ads", "advertising", "reels", "commercials"],
    text:"Yes! I create videos for marketing, social media, and advertising, from concept to final cut.\n\nI work with AI video tools like Kling, Runway, and Google Flow, and I edit in CapCut.\n\nAt ElephantStock, I led creative work across campaigns, email, and video. I know that a video needs to work for the brand, not just look good.",
    tags:[]
  },
  {
    chip:null,
    keys:["adapt", "adaptable", "adaptability", "adapt to change", "handle change", "new domain", "new domains", "learn fast", "learn quickly"],
    text:"Very! I've worked across enterprise HR SaaS, US e-commerce, telecom, fintech, and AI. I've also gone from being a team of one to leading a design team.\n\nWhenever I enter a new field, my approach stays the same: learn the domain quickly, talk to the people who know it best, and start delivering results early.",
    tags:[]
  },
  {
    chip:null,
    keys:["gap", "gaps", "career gap", "gap in your resume", "gap in your cv", "why the gap", "2018", "2019", "between 2018", "maternity", "maternity leave", "career break", "time off", "year off"],
    text:"I was on maternity leave from mid-2018 to mid-2019.\n\nWhen I returned, I went straight into building a design team from scratch at ElephantStock.",
    tags:[]
  },
  {
    chip:null,
    keys:["elephantstock", "elephant stock", "elephant", "head of ux", "head of creative", "home decor", "home d\u00e9cor", "wall art"],
    text:"I was Head of UX/UI & Creative at ElephantStock from 2019 to 2022. It's a US direct-to-consumer brand specializing in art and home d\u00e9cor.\n\nI built the design team from scratch, hired and mentored designers, and led UX, product design, branding, and creative strategy.\n\nI contributed to 3x revenue growth as the company grew from 30 to over 200 employees.",
    more:"We worked with a catalog of over 200,000 SKUs. I simplified the mobile-first checkout from 5 steps to 3, using A/B testing, user polls, and funnel analytics to improve conversion.\n\nI also led creative work across marketing campaigns, email, and video.\n\nI worked from Israel with US teams, and ElephantStock was selected as one of the Top 10 companies in Google's E-commerce Growth Lab.",
    tags:["2019-2022 \u00b7 Head of UX/UI & Creative"]
  },
  {
    chip:null,
    keys:["call summary", "ai call summary", "summary", "summaries", "summarization", "summarize", "call recording", "shipped ai", "ai in production", "in production", "production ai", "ai feature", "shipped", "is any of your ai", "ai work live", "work live", "ai live"],
    text:"AI Call Summary is a feature I designed at Partner. Customer service reps and managers use it daily.\n\nAn AI agent turns recorded customer calls into summaries.\n\nUsers can choose how much detail they need: read a quick overview, explore the full summary, or listen to the original call.\n\nEvery summary links back to the source, so users can verify the information rather than having to take the AI's word for it.",
    tags:["Live - used daily"]
  },
  {
    chip:null,
    keys:["b2b", "enterprise", "business to business", "internal tools", "operational"],
    text:"Most of my career has been focused on complex B2B and enterprise SaaS products, from the Hunter enterprise HR platform at Niloosoft to operational, dispatch, CRM, and ERP systems at Partner.\n\nPeople rely on these systems for hours every day. Making them easier to learn and use improves adoption, reduces training and support costs, and helps retain customers.\n\nThat's what I find interesting about B2B design: solving complex UX problems can have a direct impact on business performance and revenue.",
    tags:["CRM \u00b7 ERP \u00b7 Fintech at Partner"]
  },
  {
    chip:null,
    keys:["b2c", "consumer", "customers", "shoppers"],
    text:"Most of my B2C experience comes from ElephantStock, a US e-commerce platform with over 200,000 products.\n\nDesigning for consumers requires a very different mindset. You have seconds to capture someone's attention. Emotions influence buying decisions, and conversion tells you how well your design is performing.\n\nWe used continuous A/B testing and performance analytics to support the company's growth.\n\nB2C taught me to understand consumer behavior and respect the data, just as B2B taught me to understand the complexity of business workflows.",
    tags:["200K+ SKU \u00b7 A/B-driven"]
  },
  {
    chip:null,
    keys:["mobile", "tablet", "responsive", "phone", "app", "ios", "android"],
    text:"Mobile has always been part of my design process, but my approach depends on the product and how people use it.\n\nAt ElephantStock, we worked mobile-first, with a strong focus on conversion, speed, and touch interactions.\n\nAt Niloosoft, I designed a dedicated mobile video-interviewing app that allowed candidates to complete live or recorded interviews from their phones.\n\nAt Partner, I adapted the core CRM for tablets and mobile devices and designed a standalone tablet-based rapid sales system. This allowed field and store reps to work on the go without losing essential functionality.",
    tags:["Mobile-first e-commerce \u00b7 responsive systems"]
  },
  {
    chip:null,
    keys:["dashboard", "dashboards", "charts", "charts & dashboards", "monitoring", "kpi screen", "incident", "incidents", "incident management"],
    text:"I really enjoy designing dashboards, especially for complex operational systems.\n\nFor me, a dashboard is a decision-making tool. Its job is to turn complex data into clear, actionable information.\n\nA good operational dashboard should answer 3 questions at a glance:\n\n- Is everything okay?\n- What needs my attention right now?\n- What should I do next?",
    more:"At Partner, I redesigned fiber technician dispatch, replacing traditional tables with a live map and task prioritization.\n\nInstead of searching through rows of data, dispatchers could see what needed attention and make decisions more quickly.\n\nBased on estimates with the operations team, technician assignment time dropped from approximately 8 minutes to 4. The system is in daily use.",
    tags:["Assignment ~8 to ~4 min"],
    link:{"href": "case-aft/aft-timeline.html", "label": "See the AFT Timeline case"}
  },
  {
    chip:null,
    keys:["data visualization", "data viz", "viz", "complex data", "dataviz", "visualization", "visualisation", "visualize", "infographic", "infographics", "animated infographics", "animated infographic", "animated charts"],
    text:"I turn complex data into visuals people can understand at a glance.\n\nI design custom infographics, both static and animated, each with its own visual concept.\n\nI use motion to guide the eye and reveal how the numbers relate to one another.\n\nEvery label, scale, and color is a design decision.",
    tags:[]
  },
  {
    chip:null,
    keys:["fiber", "dispatch", "dispatcher", "dispatchers", "dispatching", "technician", "technicians", "syncops", "field dispatch", "field service", "live map"],
    text:"Fiber Dispatch was one of my projects at Partner.\n\nDispatchers were assigning technicians using tables. I redesigned the workflow around a live map with task prioritization.\n\nBased on estimates with the operations team, assignment time dropped from around 8 minutes to 4. The system is in daily use.",
    more:"I also designed and demonstrated an AI agent layer as a concept.\n\nThe agent recommends an assignment, and the dispatcher makes the final decision.\n\nThe goal is to cut assignment time in half again. That's a design target, not a measured result yet.",
    tags:["Assignment ~8 to ~4 min", "Agentic layer - concept"],
    link:{"href": "case-syncops/syncops.html", "label": "See the SyncOps case"}
  },
  {
    chip:null,
    keys:["ecommerce", "e-commerce", "conversion", "shop", "store", "checkout", "funnel", "online store", "retail", "growth lab", "google lab", "cro", "conversion rate"],
    text:"I spent 3 years at ElephantStock, working on a large e-commerce platform with over 200,000 products and a strong mobile-first approach.\n\nConversion was something we measured every day. A/B testing and funnel analytics guided our design decisions.\n\nOne of our key improvements was simplifying the checkout flow from 5 complex steps to 3, significantly reducing cart abandonment and improving conversion.\n\nWhat I learned from e-commerce is that a good design idea becomes much more valuable once it's been validated with real users.",
    tags:["3x revenue growth \u00b7 A/B tested"]
  },
  {
    chip:null,
    keys:["fintech", "finance", "banking", "payments", "financial", "billing", "invoice", "invoices", "invoicing", "pricing", "regulation", "regulatory", "regulated"],
    text:"My fintech experience covers enterprise billing, regulatory workflows, lending, and AI-assisted financial decision-making.\n\nAt Partner, I worked on B2B provisioning and billing, simplifying complex enterprise orders into clear, easy-to-use quotes. Estimated throughput increased by around 30%, and billing leakage dropped from approximately 10% to zero.\n\nI also designed Partner Electric, which went live in 2 months and met regulatory and billing requirements.",
    more:"My more recent fintech work is a credit marketplace: AI-assisted credit files, risk signals, and financing offers from multiple lenders and investors.\n\nI design complex application flows, map approval processes involving multiple stakeholders, and explore how AI can turn incoming financial data into useful information and decision scores.\n\nIn finance, a small mistake can have serious financial consequences. That's why I pay particular attention to clear verification steps, intuitive workflows, and transparent AI recommendations.\n\nTrust is essential, especially when people are making high-stakes financial decisions.",
    tags:[]
  },
  {
    chip:null,
    keys:["accessibility", "a11y", "elephantstock", "wcag", "contrast", "inclusive", "accessible", "accessible design", "inclusive design", "keyboard navigation", "accessibility standards"],
    text:"Accessibility is part of my design process, even when it's not explicitly requested.\n\nAt ElephantStock, we trained with a US accessibility expert to bring the product up to accessibility standards for the American market.\n\nSince then, I've made accessibility a priority in every project, paying attention to readable text, sufficient contrast, clear focus states, comfortable touch targets, and keyboard navigation.\n\nI also make sure that important information is communicated through more than just color.\n\nMy goal is to make every design as accessible as possible.",
    tags:[]
  },
  {
    chip:null,
    keys:["empty state", "empty states", "empty", "onboarding", "first use", "blank"],
    text:"Empty states are easy to overlook, but I see them as a critical part of onboarding, especially in complex SaaS and AI products.\n\nWhen users see a blank screen, they often hesitate because they don't know where to start.\n\nI use empty states to guide them through clear next steps, useful starting points, or suggested AI prompts.\n\nThat first interaction can build confidence and set the tone for the entire product experience.",
    tags:[]
  },
  {
    chip:null,
    keys:["education", "study", "studies", "studied", "degree", "diploma", "college", "university", "courses", "learned design"],
    text:"My educational background combines design, technology, and sales psychology.\n\nI have a Diploma in Graphic Design & Visual Communication from Western Galilee College.\n\nI've continued my education throughout my career, studying UX/UI, UX strategy, frontend development with Angular, video creation, web production, motion animation, and AI security.",
    more:"I also participated in Google's E-commerce Growth Lab, where our team was selected among the Top 10.\n\nI'm a certified Expert Marketing & Sales Coach, with training in sales psychology and marketing strategy.\n\nUnderstanding how people think, make decisions, and respond to products is a valuable part of my work as a product designer.\n\nI enjoy learning across different disciplines and bringing that knowledge into my design process.",
    tags:["Google E-commerce Growth Lab \u00b7 Top 10"]
  },
  {
    chip:null,
    keys:["a/b", "ab test", "ab tests", "ab testing", "a/b testing", "a/b tests", "split test", "split tests", "experiment", "experiments"],
    text:"Absolutely. At ElephantStock, A/B testing was part of our everyday work.\n\nWe tested layouts, user flows, and content with real traffic and let the results guide our decisions.\n\nIt taught me an important lesson: the version I personally loved didn't always win.",
    tags:["200K+ SKU platform"]
  },
  {
    chip:null,
    keys:["usability", "usability test", "war room", "war rooms", "pilot", "pilots", "usability testing", "user testing", "test with users"],
    text:"I test designs as early and as often as possible.\n\nAlongside formal usability testing, I run live pilots and set up war rooms to observe how people actually use the system, especially under pressure.\n\nI'd rather put a rough prototype in front of 5 real users than spend a month debating it internally.\n\nReal users often uncover edge cases and friction points that the entire project team has missed.",
    tags:[]
  },
  {
    chip:null,
    keys:["user interview", "user interviews", "field studies", "field study", "field research", "in the field", "field", "interview users", "talk to users", "user research"],
    text:"Some of my most valuable insights come from talking to users in their actual work environment.\n\nI want to see how they handle everyday tasks, what happens under pressure, and where they struggle.\n\nRequirements documents tell you what the system is supposed to do. Real users reveal hidden friction, needs they haven't expressed, and the shortcuts they've developed to get their work done.\n\nThose insights often shape the entire UX strategy.",
    tags:[]
  },
  {
    chip:null,
    keys:["ux strategy", "strategy", "strategic", "design strategy"],
    text:"For me, UX strategy is about connecting user needs and design decisions directly to business goals and measurable results.\n\nIn e-commerce, that means improving conversion through data and A/B testing. In enterprise products, it means simplifying complex information, reducing cognitive load, improving operational efficiency, and preventing costly mistakes.",
    more:"My approach is consistent across different products.\n\nResearch helps me understand the real problem. Object-Oriented UX (OOUX) helps me structure the product architecture. A strong design system allows the product to grow while maintaining consistency.\n\nAnd business metrics tell us whether the solution is actually working.",
    tags:["Strategy = a number that moves"]
  },
  {
    chip:null,
    keys:["stay current", "trends", "keep up", "up to date", "how do you learn"],
    text:"I learn best by combining research with hands-on experimentation.\n\nAI tools are evolving so quickly that I prefer to test them on real projects. This portfolio is a good example.\n\nI follow research and technical documentation from companies like Anthropic, stay connected with the design systems community, and explore how enterprise products handle AI interactions, explainability, and user trust.\n\nThere's always something new to learn, and that's something I really enjoy about this field.",
    tags:[]
  },
  {
    chip:null,
    keys:["code", "coding", "programming", "develop", "html", "css", "angular", "typescript", "technical", "handoff", "specs", "hand off", "gitlab"],
    text:"Yes, I write frontend code. I work with HTML and CSS and have experience with Angular.\n\nI understand how frontend components, data structures, and application state work. I also use Claude Code to build components and interactive prototypes, and I've worked with GitLab.",
    more:"My main focus is product design, product strategy, and UX architecture.\n\nUnderstanding frontend development helps me design within realistic technical constraints from day one, communicate effectively with engineers, and make the handoff smoother.\n\nI can also get involved in frontend refinements when needed.\n\nIt's a skill that makes me a better product designer.",
    tags:[]
  },
  {
    chip:null,
    keys:["proud", "proudest", "favorite project", "best project", "highlight", "best work"],
    text:"One project I'm particularly proud of is the decision-support timeline for Partner's operations.\n\nWe took fragmented operational data and organized it into clear, actionable information that helped users make decisions.\n\nI also designed an AI decision-support concept with confidence scores and human-in-the-loop controls.\n\nWhat I'm most proud of is the way I approached user trust. I treated it as a design requirement from the beginning, rather than something we hoped users would develop over time.",
    tags:["Agentic layer - concept, clearly labeled"]
  },
  {
    chip:null,
    keys:["intuition", "gut", "instinct", "data or", "intuition or data", "or data", "decision", "decisions", "decide"],
    text:"I use intuition to form a hypothesis and data to validate it.\n\nAfter 13+ years in product design, I've learned to recognize patterns and identify potential solutions quite quickly.\n\nBut even experienced designers need to challenge their assumptions. Working with large-scale A/B testing taught me that.\n\nWhen reliable data isn't available, I run quick usability tests or pilots, learn from real users, and adjust my approach.",
    tags:[]
  },
  {
    chip:null,
    keys:["executives", "stakeholders", "presentation", "buy-in", "get buy-in", "buy-in for", "sell design", "present design"],
    text:"When I present a design, I start with the business problem we're solving.\n\nI explain the options I've considered, the trade-offs, and the reasoning behind the chosen solution.\n\nBy connecting design decisions to business goals, technical constraints, and measurable outcomes, I help stakeholders understand why a particular solution makes sense.\n\nI want stakeholders to be partners in the design process, not just people who approve screens.",
    tags:[]
  },
  {
    chip:null,
    keys:["ethics", "ethical", "red lines", "dark pattern", "dark patterns", "responsible ai"],
    text:"For me, ethical design means building long-term trust rather than chasing short-term results.\n\nWhen there's pressure to increase conversion, I see it as part of my role to find solutions that protect both the user and the brand.\n\nIn AI-powered products, I follow 3 principles: make the system's actions transparent, give users an easy way to override recommendations, and clearly communicate confidence levels and uncertainty.\n\nPeople need to understand what the system is doing and feel confident that they're still in control.",
    tags:["The human can always override"]
  },
  {
    chip:null,
    keys:["90 days", "first days", "first month", "onboarding you", "your first"],
    text:"Ideally, I'd start by getting to know the product, the team, the users, and the system architecture.\n\nBut in reality, companies often hire a senior designer because there are problems that need attention right away.\n\nHaving worked in fast-paced environments like Partner, I'm comfortable with that. If something is urgent, I'll talk to the people involved, identify the main pain points, and start exploring practical solutions.",
    more:"While delivering those early improvements, I'd also build a deeper understanding of the product architecture, business goals, and how the different teams work together.\n\nThat would help me establish a long-term design direction that supports the product as it grows and improves business performance.\n\nI believe a senior designer should be able to deliver value early while keeping the bigger picture in mind.",
    tags:[]
  },
  {
    chip:null,
    keys:["why ai", "chose ai", "specialty", "specialize", "why this field"],
    text:"What excites me about AI is how fundamentally it's changing product architecture.\n\nWe're moving from designing interfaces that display information and wait for user input to designing intelligent systems that actively help people make decisions.\n\nFor me, the most interesting part is augmented intelligence: helping people turn complex data into meaningful insights and make better-informed decisions.\n\nDesigning how people interact with AI, understand it, trust it, and stay in control brings together everything I enjoy about complex product architecture and UX.",
    tags:[]
  },
  {
    chip:null,
    keys:["languages", "english", "hebrew", "russian", "speak"],
    text:"English - fluent.\n\nHebrew and Russian - native.\n\nThis chat is currently in English, but you're welcome to write to me in any of the 3 languages: larisamalyd@gmail.com",
    tags:[]
  },
  {
    chip:null,
    keys:["experience", "years", "how long", "since when", "background", "career", "\u05e0\u05d9\u05e1\u05d9\u05d5\u05df", "\u05e9\u05e0\u05d5\u05ea", "\u05e8\u05e7\u05e2"],
    text:"I have 13+ years of experience in product design, design systems, and complex product architecture, working across fast-growing companies and enterprise environments.\n\nMy strength is understanding complex business and technical requirements and turning them into intuitive, visually refined products.\n\nI'm as strong in UI as I am in UX, and I genuinely enjoy both.",
    more:"I've designed systems involving dense data, multiple user roles and permissions, and complex operational workflows.\n\nMy work has helped teams complete tasks faster, reduce errors, and accelerate product development through scalable design systems.\n\nToday, I apply that experience to AI-driven interfaces and decision-support tools that simplify workflows and improve business performance.\n\nI care about the overall product architecture just as much as the smallest visual details. Both play an important role in building user trust.",
    tags:["Designing since 2013"]
  },
  {
    chip:null,
    keys:["pm", "product manager", "product managers", "work with product", "disagree", "pushback", "two options"],
    text:"When I disagree with a product manager, I start by listening to their concerns and understanding their reasoning.\n\nThen I show my proposal and the evidence behind it.\n\nIf we still disagree, I sketch their idea too, so we can look at both options side by side.\n\nUsually, one of us sees the value in the other approach, or we find a better solution together.\n\nIf we're still unsure, we show both options to users or stakeholders and use their feedback to make a decision.\n\nFor me, it's a collaborative process.",
    tags:[]
  },
  {
    chip:null,
    keys:["measured", "measure the", "how did you get", "that number", "fifty percent", "50%", "50 percent", "the 50", "how do you measure numbers", "8 to 4", "4 minutes", "8 minutes"],
    text:"The operations team estimated the improvement, and I joined some of the sessions.\n\nFor Fiber Dispatch, they compared assignment times before and after the redesign. With the original tables, assigning a technician took around 8 minutes. With the live map, around 4.\n\nThat's approximately a 50% reduction in assignment time. It's an estimate, and I present it that way.\n\nFor the AI decision-support concept, the success metrics are defined in advance, so its impact can be measured once it's built.",
    tags:["Estimated with ops - labeled that way on purpose"]
  },
  {
    chip:null,
    keys:["why", "tell me more", "more detail", "more details", "elaborate", "go deeper", "example"],
    text:"Sure! I can walk you through the design and architecture decisions, how we handled edge cases, or what almost went wrong and how we changed direction.\n\nWhich part are you most curious about?",
    tags:[]
  },
  {
    chip:null,
    keys:["love about", "enjoy", "favorite part", "what do you love", "passion"],
    text:"I love that moment when something incredibly complex finally makes sense.\n\nTaking dense data, complicated workflows, and complex AI logic and turning them into a system where users immediately feel in control - that's the most rewarding part of my work.\n\nAfter 13+ years, solving that puzzle never gets old.",
    tags:[]
  },
  {
    chip:null,
    keys:["hardest", "hard about", "difficult", "challenge", "struggle"],
    text:"The hardest part, and also the most rewarding, is making complex technology feel simple to use, especially in AI-driven products.\n\nYou're dealing with unpredictable AI outputs and high-stakes workflows where people need to work quickly and trust the system.\n\nBalancing what technology can do, what the business needs, and what users can trust takes a lot of precision.\n\nThat's what makes the work so meaningful to me.",
    tags:[]
  },
  {
    chip:null,
    keys:["stuck", "blocked", "no ideas", "creative block", "out of ideas"],
    text:"I step away from the screen and look at the problem from a different angle.\n\nSometimes I go back to the object map, sketch ideas on paper, or look for inspiration in completely unrelated fields.\n\nWhen I'm stuck, it usually means I'm trying to solve the problem at the wrong level.\n\nIf the interface isn't coming together, the problem might be in the logic behind it.",
    tags:[]
  },
  {
    chip:null,
    keys:["wow", "amazing", "great", "brilliant", "perfect", "excellent", "love it", "gorgeous", "stunning", "well done", "good job", "fantastic"],
    text:"Thank you! :) If anything here made you curious, ask away!",
    tags:[]
  },
  {
    chip:null,
    keys:["ooux", "object oriented", "object-oriented", "information architecture", "objects"],
    text:"Object-Oriented UX (OOUX) is my go-to approach for making sense of complex systems.\n\nBefore designing any screens, I map the core objects: what they are, what data they contain, and how they relate to one another.\n\nThis helps me structure the system around how users actually think, rather than how the database happens to be organized.\n\nThat's where every complex product I design begins.",
    tags:["Structure before screens"]
  },
  {
    chip:null,
    keys:["niloosoft", "hunter", "hrms", "recruitment", "saas", "first job"],
    text:"Niloosoft is where my product design career began. I was the company's first and only designer, and I built the product's design and brand from scratch.\n\nHunter HRMS was a multilingual enterprise HR platform, covering sourcing, recruitment, onboarding, and employee management.\n\nI designed a complex filtering engine, a results matrix, and role-based permissions. It was one product serving recruiters, hiring managers, employees, and candidates.\n\nI also designed white-label career websites for client companies and a mobile video interviewing app.",
    tags:["2013-2018 \u00b7 Enterprise SaaS"]
  },
  {
    chip:null,
    keys:["motion", "animation", "micro-interactions", "microinteractions", "transitions", "animate", "motion design", "interaction design", "interactions", "motion in ui", "ui motion", "interaction details", "visual feedback", "interaction feedback", "do you animate"],
    text:"I love designing those little moments that make an interface feel alive: a button that responds to a click, a smooth transition, or a clear confirmation.\n\nEach interaction has a purpose. It gives feedback, guides the eye, and helps users understand what's happening.\n\nWith my background in animation, I see motion as feedback, never just decoration.\n\nThis portfolio is a live example, from the opening animations and floating project cards to the typing rhythm in this chat.",
    tags:["This site is the sample"]
  },
  {
    chip:null,
    keys:["freelance", "part time", "part-time", "consulting", "contract", "fractional", "engagement model", "full time", "full-time"],
    text:"What matters most to me is the product, the challenge, and the impact I can make.\n\nI'm open to different ways of working, whether that's a full-time Senior or Lead Product Designer role, fractional design leadership, or specialized consulting.\n\nIf the product and the vision are a good fit, I'm flexible about how we work together.",
    tags:[]
  },
  {
    chip:null,
    keys:["leave", "leaving", "left", "quit", "resign", "resigned", "departure", "leave partner", "leaving partner", "left partner", "why did you leave", "why are you leaving", "\u05e2\u05d6\u05d1\u05ea", "\u05e2\u05d5\u05d6\u05d1\u05ea"],
    text:"My role at Partner changed significantly, and it felt like the right time to move on.\n\nThe design system was adopted, Partner Electric was live, and the AI features were in use. It felt like a good point to close that chapter.\n\nNow I'd like to work on a product built around AI itself. That's where I can bring the most value with the experience I've gained, and where I want to keep growing.",
    tags:[]
  },
  {
    chip:null,
    keys:["critera", "\u05e7\u05e8\u05d9\u05d9\u05d8\u05e8\u05d4", "real estate", "real-estate", "estate", "lending", "loan", "loans", "underwriting", "mortgage", "proptech", "due diligence", "property", "marketplace", "credit", "project finance", "finance", "borrower", "lender", "lenders", "\u05e0\u05d3\u05dc\u05df", "\u05d4\u05dc\u05d5\u05d5\u05d0\u05d4"],
    text:"My latest client project is Critera, an AI-assisted marketplace for corporate credit and project finance.\n\nBorrowers submit their deals in one place, and institutional lenders compete to finance them. Everyone works from the same standardized underwriting package, prepared by an AI engine.\n\nI designed all 3 sides of the marketplace: borrowers, lenders and investors, and the brokers and advisors who work with them. Borrowers submit all their deal information through a single process. Lenders get a structured decision-making interface with risk signals, automated due diligence, and a timeline showing how the deal progresses.\n\nThe system suggests, the human decides.",
    tags:["Real client work", "Human-in-the-loop"]
  },
  {
    chip:null,
    keys:["marketing", "email", "emails", "email marketing", "campaigns", "newsletters", "crm marketing"],
    text:"Yes, plenty of hands-on experience.\n\nAt ElephantStock, email was a key channel for customer engagement and conversion. I built and designed the email system, including campaign templates, creative assets, and the visual language.\n\nAt Niloosoft, I designed and shipped the product's system emails.\n\nI also worked on marketing campaigns, one-pagers, presentation decks, and video creatives at ElephantStock.\n\nMy experience goes well beyond the product interface. I've worked across the full commercial and creative side of a brand.",
    tags:[]
  },
  {
    chip:null,
    keys:["illustration", "illustrations", "icons", "icon set", "draw", "drawing"],
    text:"Yes, both!\n\nI have a diploma in Graphic Design and Visual Communication, and I've continued using both skills throughout my product design career.\n\nI designed the icon sets for Partner's design system, and I sketch and create custom illustrations whenever a product needs them.\n\nNeither has a dedicated page in this portfolio yet, but feel free to reach out. I'd be happy to share some examples.",
    tags:[]
  },
  {
    chip:null,
    keys:["first designer", "only designer", "sole designer", "from scratch", "blank page", "founding designer"],
    text:"I'm very comfortable starting from a blank page. I've done it several times throughout my career.\n\nAt Niloosoft, I was the first and only designer, responsible for both the product design and the brand.\n\nAt ElephantStock, I joined a company of 30 employees and built the design team from scratch as the company grew to over 200.\n\nAt Partner, I was the sole design lead across the entire IT organization.\n\nBlank pages don't scare me. They're usually where the most interesting problems are.",
    tags:[]
  },
  {
    chip:null,
    keys:["product company", "at a product company", "product companies", "vendor", "vendor side", "saas product", "client side", "buyer side", "in-house"],
    text:"Both sides, actually.\n\nAt Niloosoft, I designed Hunter, an enterprise HR platform that client organizations used to manage their recruitment processes. It was a single SaaS platform serving multiple client brands through white-label solutions.\n\nAt Partner, I worked on the buyer's side, designing products within a large enterprise adopting new technology.\n\nHaving both perspectives is a real advantage.\n\nI know what IT teams might push back on, what operations managers need, and why users ignore features they don't understand.",
    tags:[]
  },
  {
    chip:null,
    keys:["available", "availability", "notice period", "start date", "when can you start"],
    text:"I finished my role at Partner in June 2026 and used that time to build this portfolio, from the website and its design system to the interactive case studies.\n\nI'm available immediately.",
    tags:[]
  },
  {
    chip:null,
    keys:["prioritize", "prioritise", "prioritization", "priorities", "design tasks", "what comes first"],
    text:"I look at the bigger picture: business goals, user impact, and how different teams and workflows depend on each other.\n\nI work with product managers to understand what's urgent, what will have the biggest impact, and what might slow down development.\n\nSometimes a small design decision can unblock several teams at once.",
    tags:[]
  },
  {
    chip:null,
    keys:["technical constraints", "constraints", "technical limitations", "technical limitation", "limitations", "not feasible", "cannot be built", "tech constraints"],
    text:"I like to understand how things work behind the interface. The better I understand the technology, the more creative I can be with the solution.\n\nI involve developers early in the design process. My understanding of front-end development helps me speak their language, work within technical constraints, and sometimes make UI fixes myself.\n\nTo me, understanding technology is part of being a good product designer.",
    tags:[]
  },
  {
    chip:null,
    keys:["professional users", "power users", "expert users", "heavy users", "daily users", "8 hours a day"],
    text:"Understanding how people actually work is essential. What decisions do they make? What slows them down? Where are they most likely to make mistakes?\n\nWhen someone uses a system 8 hours a day, even a small improvement to a frequently repeated action can make a big difference.\n\nI focus on reducing cognitive load, making information easy to access, speeding up decision-making, and eliminating unnecessary steps.\n\nThe system should support the way people work, not get in their way.",
    tags:[]
  },
  {
    chip:null,
    keys:["simplicity", "simple vs", "functionality", "balance simplicity", "too complex", "feature-rich"],
    text:"Before I simplify an interface, I need to understand the complexity behind it.\n\nI start by mapping the core objects, their relationships, business rules, and workflows. When the underlying logic is well organized, the interface naturally becomes easier to use.\n\nSimplicity isn't always about showing less information. It's about helping users understand more at a glance and get things done with less effort.",
    tags:[]
  },
  {
    chip:null,
    keys:["user roles", "multiple roles", "multi-role", "different roles", "permissions", "role-based"],
    text:"I look at the system through the eyes of each user. What do they need to know? What decisions do they make? What are they responsible for?\n\nI map shared objects, workflows, permissions, and how information moves between roles.\n\nAt Niloosoft, for example, I designed a platform for recruiters, hiring managers, employees, and candidates. Each had different needs and permissions, but they were all part of the same business process.\n\nThe challenge is to create the right experience for each role while keeping the system connected and consistent.",
    tags:[]
  },
  {
    chip:null,
    keys:["white label", "white-label", "white-label solutions", "white label solutions", "customization", "client implementations", "customize per client"],
    text:"I have extensive hands-on experience with white-label solutions, product customization, and client implementations.\n\nAt Niloosoft, I worked on Hunter, an enterprise HR platform used by multiple organizations. I adapted interfaces, visual branding, and client-specific career websites connected to the core platform.\n\nThe challenge was to give each organization an experience that felt like its own while keeping the core product consistent and easy to maintain.",
    tags:[]
  },
  {
    chip:null,
    keys:["zero to one", "new product", "new products", "0 to 1", "0-1", "launch a product", "built from zero"],
    text:"Absolutely. I've worked on new products across different industries.\n\nAt Niloosoft, I was the first and only designer, creating the product's design and brand from scratch.\n\nAt Partner, I helped launch Partner Electric, a new product built on top of an existing CRM. We went live in just 2 months.\n\nMy latest client project is Critera, an AI-powered marketplace for corporate credit and project finance that I designed from scratch.",
    tags:[]
  },
  {
    chip:null,
    keys:["ai changed", "changed your workflow", "ai workflow", "design workflow", "before ai", "since ai"],
    text:"AI has expanded what I can do as a designer.\n\nI can explore more ideas, experiment with different creative directions, build functional prototypes, and demonstrate complex workflows much faster.\n\nI can now test ideas on my own that used to require support from other teams.\n\nThe biggest advantage for me isn't just saving time. It's having more creative freedom and being able to explore ideas more thoroughly.",
    tags:[]
  },
  {
    chip:null,
    keys:["functional prototype", "functional prototypes", "prototype", "prototypes", "prototyping", "beyond figma", "live demo", "live demos"],
    text:"Yes! I use AI tools alongside my design and front-end skills to build functional prototypes.\n\nI can demonstrate how a product actually behaves, including interactions, system states, complex workflows, and business logic.\n\nThat helps me test ideas, identify problems, and refine solutions before development begins.\n\nYou'll find several live demos in my portfolio that you can try yourself.",
    tags:[]
  },
  {
    chip:null,
    keys:["consistency", "consistent", "design consistency", "multiple products", "across products"],
    text:"I see a design system as a shared foundation for design and development.\n\nIt's more than a component library. It defines visual standards, component behavior, system states, and interaction patterns.\n\nAt Partner, I built a design system that supported multiple products in a complex technical environment.\n\nA good design system should be easy to maintain, adapt, and extend as the product evolves. And that consistency has to show up in the actual product, not just in Figma.",
    tags:[]
  },
  {
    chip:null,
    keys:["uncertainty", "ai uncertainty", "hallucination", "hallucinations", "ai mistakes", "ai is wrong", "trust ai"],
    text:"Trust in AI comes from transparency and control.\n\nUsers need to understand what a recommendation is based on, be able to verify it, and make their own decisions.\n\nFor example, in the AI Call Summary feature I designed at Partner, users can read a generated summary, explore the details, or listen to the original call to verify the information.\n\nMy principle is simple: the system suggests, the human decides.",
    tags:[]
  },
  {
    chip:null,
    keys:["cybersecurity", "cybersecurity product", "cybersecurity products", "cyber security", "cyber", "security product", "security products", "soc", "infosec"],
    text:"I haven't designed a cybersecurity product yet, but I've already worked on many of the core UX challenges in this field.\n\nI have extensive experience with data-heavy interfaces, operational systems, complex permissions, task prioritization, and real-time decision support.\n\nMaking complex information actionable is one of my strengths. That's also what draws me to cybersecurity.\n\nI've also studied AI security, so the domain isn't new to me.",
    tags:[]
  },
  {
    chip:null,
    keys:["discovery", "product discovery", "discovery phase", "problem discovery"],
    text:"First, I need to understand the business goals, user needs, and the technology behind the product.\n\nI talk to users and stakeholders, observe how people actually work, and identify bottlenecks, pain points, and gaps in existing workflows.\n\nThen I map the core objects, their relationships, and business rules.\n\nThis helps me explore solutions at the system level before I start designing screens.",
    tags:[]
  },
  {
    chip:null,
    keys:["premium", "feel premium", "high-end", "quality feel", "feels expensive", "luxury"],
    text:"I think quality is something users can feel, even when they can't explain why.\n\nIt's in the typography, composition, spacing, color choices, motion, and the way the interface responds to every action.\n\nGreat UI craft is about making all those details work together.\n\nWhen it's done well, the product feels polished, intuitive, and effortless to use.",
    tags:[]
  },
  {
    chip:null,
    keys:["design culture", "culture", "team culture", "work environment", "kind of team"],
    text:"I enjoy working on complex products that challenge me both technically and creatively.\n\nI like being involved from the early stages, working closely with product and engineering teams, and seeing my designs through to implementation.\n\nI'm looking for a team that values design as part of product development and cares about building well-designed products.",
    tags:[]
  }
];
const FALLBACKS = [
  "You've reached the edge of my script. Curious what I'd say in person? Email me at larisamalyd@gmail.com.",
  "I like where this conversation is going! I haven't prepared an answer for that one, but I'd be happy to answer personally: larisamalyd@gmail.com.",
  "Well, I didn't see that question coming! Let's take it beyond the script: larisamalyd@gmail.com.",
  "Good question. I'd rather give you a thoughtful answer than a generic one. Feel free to email me: larisamalyd@gmail.com.",
  "Some things are better explored in a real conversation. This might be one of them. Let's talk: larisamalyd@gmail.com.",
  "Even a well-designed system has its limits. You've just found one of mine :) Email me at larisamalyd@gmail.com.",
  "Looks like there's a missing user flow in my own portfolio. I'd be happy to answer your question personally: larisamalyd@gmail.com.",
  "I designed this chat to answer a lot of questions, but apparently not all of them. You can always reach me at larisamalyd@gmail.com.",
  "That's outside my prepared answers. I'd be happy to explore it with you in a real conversation: larisamalyd@gmail.com.",
  "This is where the scripted version ends and the real conversation begins. Feel free to reach out: larisamalyd@gmail.com."
];
const FALLBACK = { get text(){ return FALLBACKS[Math.floor(Math.random()*FALLBACKS.length)]; }, tags:[] };
const thread=document.getElementById('thread'),chipsEl=document.getElementById('chips'),
      input=document.getElementById('q'),sendBtn=document.getElementById('send');
let busy=false;
function renderChip(k){
  const b=document.createElement('button');
  b.className='chip';
  /* desktop reads the full, human question; phones get the short label so
     more of them fit the row (css swaps the two spans at 900px) */
  if(k.chipShort){
    const l=document.createElement('span');l.className='lbl-long';l.textContent=k.chip;
    const s=document.createElement('span');s.className='lbl-short';s.textContent=k.chipShort;
    b.append(l,s);
  } else b.textContent=k.chip;
  b.onclick=()=>ask(k.chip,k);
  return b;
}
let chipIdx=0;
/* the visible row, in this order - short labels so they fit; anything not
   listed (the auto-opened agents question) keeps its place at the end */
const CHIP_ORDER=['Are you more UI or UX?','A conflict you solved?','What shipped at Partner?','What do people say about you?','Have you built a design system?','Have you led a team?'];
const chipRank=k=>{const i=CHIP_ORDER.indexOf(k.chip);return i<0?99:i;};
KB.filter(k=>!k.hidden && k.chip).sort((a,b)=>chipRank(a)-chipRank(b)).forEach((k,i)=>{
  const b=renderChip(k);
  if(i>=4) b.classList.add('vis-5plus');   // mobile shows only the first four
  b.classList.add('chip-in');
  b.style.animationDelay=(0.45+chipIdx*0.09)+'s';
  chipIdx++;
  chipsEl.appendChild(b);
});
const moreBtn=document.createElement('button');
moreBtn.className='chip more';
const extraVisible=KB.filter(k=>!k.hidden && k.chip).length-4;
function moreCount(){
  const mobile=window.matchMedia('(max-width:900px)').matches;
  return KB.filter(k=>k.hidden).length + (mobile?Math.max(0,extraVisible):0);
}
const hiddenCount=KB.filter(k=>k.hidden).length;
moreBtn.textContent=moreCount()+' more';
moreBtn.classList.add('chip-in');
moreBtn.style.animationDelay=(0.45+chipIdx*0.09)+'s';
window.addEventListener('resize',()=>{
  if(moreBtn.getAttribute('aria-expanded')!=='true') moreBtn.textContent=moreCount()+' more';
});
moreBtn.setAttribute('aria-expanded','false');
let extraChips=[];
moreBtn.onclick=()=>{
  const expanded = moreBtn.getAttribute('aria-expanded')==='true';
  if (!expanded) {
    extraChips = KB.filter(k=>k.hidden && k.chip).map(k=>{
      const b=renderChip(k);
      chipsEl.insertBefore(b, moreBtn);
      return b;
    });
    chipsEl.classList.add('expanded');
    moreBtn.textContent='less';
    moreBtn.setAttribute('aria-expanded','true');
  } else {
    extraChips.forEach(b=>b.remove());
    extraChips=[];
    chipsEl.classList.remove('expanded');
    moreBtn.textContent=moreCount()+' more';
    moreBtn.setAttribute('aria-expanded','false');
  }
};
chipsEl.appendChild(moreBtn);
function scrollDown(){thread.scrollTop=thread.scrollHeight}
const PROFANITY=['fuck','fucking','fucked','shit','shitty','bitch','asshole','bastard','dick','cunt','whore','slut','stupid','idiot','moron','dumb','sucks','crap','wtf','stfu','loser','ugly','trash','garbage'];
function hasProfanity(q){
  q=q.toLowerCase();
  return PROFANITY.some(w=>new RegExp('\\b'+w+'\\b').test(q));
}
const RUDE={
  text:"I'll take that as a stress test. Those happen in real interviews, too.\n\nIf you'd like to know more about my work, I'm all ears. Otherwise, enjoy the site.",
  tags:[]
};
function isGibberish(q){
  const words=q.trim().split(/\s+/);
  const real=words.filter(w=>{
    if(/[\u0590-\u05FF]/.test(w)) return true;               // Hebrew - a real attempt
    if(/[a-z]/i.test(w) && /\d/.test(w)) return false;        // letter+digit mash (asdf123)
    const letters=w.replace(/[^a-z]/gi,'');
    return letters.length>=2 && /[aeiouy]/i.test(letters);     // has vowels - looks like a word
  });
  return real.length===0;
}
const GIBBERISH_TEXTS=[
  "Sorry, I didn't quite catch that. Could you rephrase it or pick one of the questions below?",
  "I'm not sure I understood that one. Could you try asking in a different way?",
  "Something got lost in translation. Try rephrasing your question, or explore one of the suggested topics below."
];
const GIBBERISH={ get text(){ return GIBBERISH_TEXTS[Math.floor(Math.random()*GIBBERISH_TEXTS.length)]; }, tags:[] };
function match(q){
  q=q.toLowerCase();let best=null,score=0;
  KB.forEach(k=>{
    const sc=k.keys.reduce((n,w)=>{
      if(/[\u0590-\u05FF]/.test(w)) return n+(q.includes(w)?1:0);
      const re=new RegExp('\\b'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'\\b');
      return n+(re.test(q)?1:0);
    },0);
    if(sc>score){score=sc;best=k}
  });
  return score>0?best:null;
}
function ask(label,entry){
  if(busy)return;busy=true;
  const u=document.createElement('div');u.className='msg user';u.textContent=label;
  thread.appendChild(u);scrollDown();
  const row=document.createElement('div');row.className='bot-row';
  const av=document.createElement('img');av.className='avatar';av.src=AVATAR;av.alt='Lora';
  const col=document.createElement('div');col.className='bot-col';
  row.appendChild(av);row.appendChild(col);
  const h=document.createElement('div');h.className='msg bot';
  h.innerHTML='<span class="typing"><i></i><i></i><i></i></span>';
  col.appendChild(h);
  thread.appendChild(row);scrollToBubbleTop(row);
  let data=entry;
  if(!data && hasProfanity(label)){ data=RUDE; }
  if(!data){
    if(/[\u0590-\u05FF]/.test(label)){
      const hm=match(label);
      if(hm){
        data={text:'\u05e2\u05d1\u05e8\u05d9\u05ea\u003f\u0020\u05db\u05de\u05d5\u05d1\u05df\u0020\u003a\u0029\u0020\u05d0\u05e0\u05d9\u0020\u05e2\u05d5\u05e0\u05d4\u0020\u05d1\u05d0\u05e0\u05d2\u05dc\u05d9\u05ea\u0020\u002d\u0020'+hm.text, tags:hm.tags, link:hm.link};
      } else {
        data={text:"\u05d0\u05e4\u05e9\u05e8 \u05d1\u05d4\u05d7\u05dc\u05d8 \u05dc\u05d3\u05d1\u05e8 \u05d0\u05d9\u05ea\u05d9 \u05d1\u05e2\u05d1\u05e8\u05d9\u05ea :) \u05d4\u05e6'\u05d0\u05d8 \u05db\u05e8\u05d2\u05e2 \u05d1\u05d0\u05e0\u05d2\u05dc\u05d9\u05ea, \u05d0\u05d1\u05dc \u05d0\u05e9\u05de\u05d7 \u05dc\u05e2\u05e0\u05d5\u05ea \u05dc\u05da \u05d1\u05d0\u05d5\u05e4\u05df \u05d0\u05d9\u05e9\u05d9 \u05d1\u05de\u05d9\u05d9\u05dc: larisamalyd@gmail.com.", tags:[]};
      }
    } else if(/[\u0400-\u04FF]/.test(label)){
      data={text:'\u0414\u0430, \u044f \u0433\u043e\u0432\u043e\u0440\u044e \u043f\u043e-\u0440\u0443\u0441\u0441\u043a\u0438 :) This chat is in English for now, but feel free to email me in Russian: larisamalyd@gmail.com.', tags:[]};
    } else if(/[\u0600-\u06FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF\u0E00-\u0E7F\u0900-\u097F]/.test(label)){
      data={text:"I wish I spoke your language! This chat is in English for now, but feel free to email me in your preferred language: larisamalyd@gmail.com.", tags:[]};
    } else {
      const mm=match(label);
      data = mm || (isGibberish(label)?GIBBERISH:FALLBACK);
    }
  }
  // split long answers into two bubbles at the first sentence break
  function splitAnswer(t){
    if(t.indexOf('\n')>=0) return [t];   // structured answers stay whole (headings render inside)
    if(t.length<150) return [t];
    const m=t.slice(40,190).match(/[.!?](\s)/);
    if(!m) return [t];
    const cut=40+m.index+1;
    return [t.slice(0,cut).trim(), t.slice(cut).trim()];
  }
  const parts=splitAnswer(data.text);
  const think=Math.min(1000, 450+data.text.length*1.5);
  setTimeout(()=>{
    h.innerHTML='';
    const p=document.createElement('div');h.appendChild(p);
    typeText(p,parts[0],()=>{
      function finish(lastBubble){
        if(data.more){
          // sits right under the answer text, above tags/feedback - clicking it inserts the
          // extra content right above itself, so it (and the tags/feedback below it) get
          // pushed down instead of the button disappearing
          const mb=document.createElement('button');
          mb.className='more-chip';
          mb.setAttribute('aria-expanded','false');
          mb.innerHTML='Tell me more<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
          let hm=null,opened=false,transitioning=false;
          mb.onclick=()=>{
            if(transitioning) return;
            transitioning=true;
            mb.disabled=true;
            if(!opened){
              opened=true;
              mb.classList.add('open');
              mb.setAttribute('aria-expanded','true');
              setTimeout(()=>{
                mb.firstChild.textContent='Tell me less';
                mb.disabled=false;
                if(hm){ slideMore(hm,true,()=>{ followTyping(mb); transitioning=false; }); return; }
                hm=document.createElement('div');hm.className='more-content';
                hm.innerHTML='<span class="typing"><i></i><i></i><i></i></span>';
                lastBubble.insertBefore(hm,mb);followTyping(hm);
                setTimeout(()=>{
                  hm.innerHTML='';
                  const pm=document.createElement('div');hm.appendChild(pm);
                  typeText(pm,data.more,()=>{followTyping(mb);transitioning=false});
                },500);
              },220);
            } else {
              opened=false;
              mb.classList.remove('open');
              mb.setAttribute('aria-expanded','false');
              mb.firstChild.textContent='Tell me more';
              mb.disabled=false;
              if(hm) slideMore(hm,false,()=>{ transitioning=false; });
              else transitioning=false;
            }
          };
          lastBubble.appendChild(mb);
        }
        if(data.people&&data.people.length){
          // one block per person: face + name + title on a line, quote beneath
          data.people.forEach(pr=>{
            const b=document.createElement('div');b.className='msg-person-block';
            const head=document.createElement('div');head.className='msg-person';
            const im=document.createElement('img');
            im.src=pr.img;im.alt=pr.name;im.loading='lazy';
            const cap=document.createElement('div');cap.className='msg-person-id';
            cap.innerHTML='<b>'+pr.name+'</b><span>'+pr.role+'</span>';
            head.appendChild(im);head.appendChild(cap);
            b.appendChild(head);
            if(pr.quote){
              const qp=document.createElement('p');qp.className='msg-person-quote';
              qp.textContent='\u201C'+pr.quote+'\u201D';
              b.appendChild(qp);
            }
            lastBubble.appendChild(b);
          });
        }
        if(data.outro){
          const op=document.createElement('p');op.className='msg-p msg-outro';
          op.textContent=data.outro;
          lastBubble.appendChild(op);
        }
        if(data.tags&&data.tags.length){
          const ev=document.createElement('div');ev.className='evidence';
          const tagIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.59 13.41 11 3.83A2 2 0 0 0 9.59 3.24L4 3a1 1 0 0 0-1 1l.24 5.59a2 2 0 0 0 .59 1.41l9.58 9.58a2 2 0 0 0 2.83 0l4.35-4.35a2 2 0 0 0 0-2.82z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor" stroke="none"/></svg>';
          data.tags.forEach(t=>{const sp=document.createElement('span');sp.className='tag';sp.innerHTML=tagIcon;sp.appendChild(document.createTextNode(t));ev.appendChild(sp)});
          lastBubble.appendChild(ev);
        }
        if(data.link){
          const a=document.createElement('a');a.className='msg-link';
          a.href=data.link.href;a.textContent=data.link.label+' \u2192';
          lastBubble.appendChild(a);
        }
        addFeedback(lastBubble, label);
        // nudge into view rather than jump - tags/link/feedback just grew the bubble a bit more
        followTyping(lastBubble);
        busy=false;
      }
      if(parts.length===1){finish(h);return}
      const h2=document.createElement('div');h2.className='msg bot';
      h2.innerHTML='<span class="typing"><i></i><i></i><i></i></span>';
      col.appendChild(h2);followTyping(h2);
      setTimeout(()=>{
        h2.innerHTML='';
        const p2=document.createElement('div');h2.appendChild(p2);
        typeText(p2,parts[1],()=>finish(h2));
      },500);
    });
  },think);
}
/* "Tell me more" after its first typed reveal: the extra text folds open and
   shut instead of jumping - height, a soft fade and a small drift, so the tags
   and thumbs below glide with it */
function slideMore(el, open, done){
  const quick=matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.hidden=false;
  const h=el.scrollHeight, mt=getComputedStyle(el).marginTop;
  const shut={height:'0px',marginTop:'0px',opacity:0,transform:'translateY(-6px)'};
  const full={height:h+'px',marginTop:mt,opacity:1,transform:'none'};
  el.style.overflow='hidden';
  const anim=el.animate(open?[shut,full]:[full,shut],{
    duration:quick?120:(open?420:320),
    easing:open?'cubic-bezier(.23,1,.32,1)':'cubic-bezier(.4,0,.6,1)'
  });
  anim.onfinish=()=>{ el.style.overflow=''; if(!open) el.hidden=true; if(done) done(); };
}
const LIKE_NOTES=["Thanks for the feedback!","Glad that was helpful!","Good to know. Thanks!","Glad we're on the same page.","Thanks! Feedback makes things better."];
const DISLIKE_NOTES=[
  "Fair enough. I'm better unscripted. Feel free to reach out: larisamalyd@gmail.com.",
  "Looks like I missed the mark. Feel free to email me: larisamalyd@gmail.com.",
  "Not quite what you were looking for? Fair enough. You can reach me at larisamalyd@gmail.com.",
  "There's always room for improvement. Feel free to share your thoughts: larisamalyd@gmail.com.",
  "I'd be happy to give you a better answer in person. Email me at larisamalyd@gmail.com."
];
function addFeedback(holder, questionLabel){
  const row=document.createElement('div');row.className='feedback';
  const upSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>';
  const downSvg='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg>';
  const up=document.createElement('button');up.className='fb';up.innerHTML=upSvg;up.setAttribute('aria-label','Helpful');
  const down=document.createElement('button');down.className='fb';down.innerHTML=downSvg;down.setAttribute('aria-label','Not helpful');
  row.appendChild(up);row.appendChild(down);
  holder.appendChild(row);
  /* a vote can change: tap the other thumb to switch, tap the same one again
     to take the vote back. Only one note shows at a time. */
  let note=null, noteTimer=0;
  function clearNote(){ clearTimeout(noteTimer); if(note){ note.remove(); note=null; } }
  function react(chosen, other, positive){
    clearNote();
    if (chosen.classList.contains('active')) {   // same thumb again: undo
      chosen.classList.remove('active'); other.classList.remove('dimmed');
      chosen.setAttribute('aria-pressed','false');
      return;
    }
    chosen.classList.add('active'); chosen.classList.remove('dimmed');
    other.classList.remove('active'); other.classList.add('dimmed');
    chosen.setAttribute('aria-pressed','true'); other.setAttribute('aria-pressed','false');
    note=document.createElement('span');note.className='fb-note';
    const pick=a=>a[Math.floor(Math.random()*a.length)];
    note.innerHTML = positive
      ? pick(LIKE_NOTES)
      : pick(DISLIKE_NOTES).replace('larisamalyd@gmail.com','<a href="mailto:larisamalyd@gmail.com">larisamalyd@gmail.com</a>');
    row.appendChild(note);scrollDown();
    if (positive) {
      const n=note;
      noteTimer=setTimeout(()=>{ n.classList.add('fade'); setTimeout(()=>{ n.remove(); if(note===n) note=null; }, 700); }, 30000);
    }
    /* Feedback hook: currently stays in the visitor's browser only.
       To receive it, POST to a form endpoint (e.g. Formspree) here: */
    // fetch('[FEEDBACK-ENDPOINT]',{method:'POST',body:JSON.stringify({q:questionLabel,helpful:positive})});
  }
  up.setAttribute('aria-pressed','false'); down.setAttribute('aria-pressed','false');
  up.onclick=()=>react(up,down,true);
  down.onclick=()=>react(down,up,false);
}
function fmt(t){
  // escape, then apply **bold**; \n\n starts a new paragraph (own margin), single \n is a soft break
  let h=t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  h=h.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
  return h.split(/\n\n+/).map(p=>'<p class="msg-p">'+p.replace(/\n/g,'<br>')+'</p>').join('');
}

function scrollToBubbleTop(node){
  try{
    const row=node.closest('.bot-row')||node;
    const prev=row.previousElementSibling;
    // anchor on the user question above the row (if present) so the whole Q&A pair
    // clears the top fade mask (38px) instead of landing inside it, half-hidden
    const anchor=(prev&&prev.classList.contains('msg')&&prev.classList.contains('user'))?prev:row;
    const top=anchor.offsetTop-44;
    thread.scrollTo({top:top,behavior:'smooth'});
  }catch(e){}
}
// nudges the thread down just enough to keep a growing bubble's bottom edge in view -
// called on every typing tick so the reveal rises line by line instead of typing
// off-screen and jump-scrolling once at the end
function followTyping(el){
  try{
    const overflow=el.getBoundingClientRect().bottom-(thread.getBoundingClientRect().bottom-44);
    if(overflow>0){
      // force instant - CSS scroll-behavior:smooth queues/animates each of these frequent
      // ticks, and once retargeted faster than the animation can keep up, some browsers
      // stall and then snap to the latest value in one visible jump instead of a steady rise
      const prevBehavior=thread.style.scrollBehavior;
      thread.style.scrollBehavior='auto';
      thread.scrollTop+=overflow;
      thread.style.scrollBehavior=prevBehavior;
    }
  }catch(e){}
}
function typeText(el,text,done){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){el.innerHTML=fmt(text);done();followTyping(el);return}
  let i=0;
  (function step(){
    el.innerHTML=fmt(text.slice(0,i)).replace(/<\/p>$/,'<span class="caret"></span></p>');
    i+=3;
    followTyping(el);
    if(i<=text.length+2){setTimeout(step,12)}else{el.innerHTML=fmt(text);done()}
  })();
}
sendBtn.onclick=()=>{
  const v=input.value.trim();
  if(busy)return;
  if(!v){
    const rowEl=input.closest('.inputrow');
    /* on a phone focus() throws the keyboard up - together with Android's
       clipboard strip of past copied links - right over the hint this click is
       meant to show. Touch devices get the glow + placeholder line only; the
       keyboard opens when she actually taps the field. */
    if(!window.matchMedia('(pointer:coarse)').matches)input.focus();
    rowEl.classList.remove('nudge');void rowEl.offsetWidth;
    rowEl.classList.add('nudge');
    input.placeholder='Waiting for your question - I\u2019m all ears :)';
    clearTimeout(input._ph);
    input._ph=setTimeout(()=>{input.placeholder='Write a question...';rowEl.classList.remove('nudge')},3000);
    return;
  }
  input.value='';ask(v,null);
};
input.addEventListener('keydown',e=>{if(e.key==='Enter')sendBtn.onclick()});



// hamburger / side menu
const burger=document.getElementById('hamburger');
const mainNav=document.getElementById('mainNav');
const navOverlay=document.getElementById('navOverlay');
function setMenu(open){
  burger.classList.toggle('open',open);
  mainNav.classList.toggle('open',open);
  navOverlay.classList.toggle('show',open);
  burger.setAttribute('aria-expanded',open);
  document.body.classList.toggle('menu-open',open);
  document.body.style.overflow=open?'hidden':'';
}
burger.addEventListener('click',()=>setMenu(!mainNav.classList.contains('open')));
navOverlay.addEventListener('click',()=>setMenu(false));
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
window.addEventListener('resize',()=>{if(window.innerWidth>900)setMenu(false)});


// surprise pool - the dice draws from here, no repeats until exhausted
const SURPRISES=[
  "Partner Electric went live in just 2 months - the fastest product launch of my career.",
  "Our team made it into the Top 10 of Google's E-commerce Growth Lab.",
  "Every answer in this chat was prepared in advance. You're getting my perspective, not a live AI-generated response.",
  "This site runs on a real design system: Figma variables, semantic tokens, and 2 color modes. Ask me why that matters!",
  "The platform I designed at ElephantStock offered over 200,000 wall art products. I still notice empty walls wherever I go.",
  "I built a design team from scratch as the company grew from 30 to over 200 employees.",
  "During my time at ElephantStock, the company grew 3x in revenue. That's what I love about e-commerce - it keeps score.",
  "I think in 3 languages: English, Hebrew, and Russian. Design bugs annoy me in all 3.",
  "My design rule for AI: the system suggests, the human decides. Non-negotiable.",
  "Before I draw a single screen, I identify the objects in the system. It's called OOUX. Ask me about it!",
  "Since 2013, I've designed for HR, art, telecom, and finance. Complexity is the common language.",
  "I redesigned Partner's bundled cellular order flow. Average handling time dropped from 9 minutes to just 1.5.",
  "I led the design of a CRM that serves a subscriber base covering roughly a third of Israel.",
  "I'm the one who notices when something is off by 2 pixels. And then I fix it.",
  "My latest client project is a credit marketplace where borrowers submit their deals once, AI prepares the underwriting package, and institutional lenders compete to finance them.",
  "I served as the sole Lead Designer for Partner's IT division - supporting 300+ developers and cross-functional teams.",
  "Yes, I write frontend code - Angular included. Knowing how it's built under the hood makes design handoffs painless.",
  "Outside of design, I perform in a competitive Latin dance troupe - 20+ years dancing, first-place national titles. Systems and stage routines both run on timing, balance and structure."
];
let surpriseBag=[];
function nextSurprise(){
  if(!surpriseBag.length) surpriseBag=[...SURPRISES].sort(()=>Math.random()-.5);
  return surpriseBag.pop();
}

// dice: drop a surprise into the conversation
const diceBtn=document.getElementById('dice');
if(diceBtn){
  // white and pale lavender are invisible on the light theme, so the palette
  // follows the theme rather than being fixed
  const SPARK_COLORS = document.documentElement.getAttribute('data-theme') === 'light'
    ? ['#6C3FE8','#8C55FF','#B277FF','#5A31CF']
    : ['#FFFFFF','#C3A7FF','#8C55FF','#B277FF'];
  function sparkBurst(){
    for(let i=0;i<14;i++){
      const p=document.createElement('span');
      p.className='dice-spark';
      p.textContent=Math.random()<.5?'\u2726':'\u2727';
      p.style.color=SPARK_COLORS[Math.floor(Math.random()*SPARK_COLORS.length)];
      const ang=Math.random()*Math.PI*2;
      const dist=38+Math.random()*42;
      p.style.setProperty('--dx',Math.cos(ang)*dist+'px');
      p.style.setProperty('--dy',Math.sin(ang)*dist+'px');
      p.style.setProperty('--dur',(550+Math.random()*350)+'ms');
      diceBtn.appendChild(p);
      p.addEventListener('animationend',()=>p.remove());
    }
  }
  diceBtn.addEventListener('click',()=>{
    sparkBurst();
    ask('Surprise me', {text:nextSurprise(), tags:[]});
  });
  // entrance: roll in after the chips, then one sparkle burst
  const rollDelay=0.45+(chipIdx+1)*0.09+0.1;
  diceBtn.classList.add('dice-in');
  diceBtn.style.animationDelay=rollDelay+'s';
  setTimeout(sparkBurst,(rollDelay+0.68)*1000);
}

// scroll reveal for the case cards (progressive - without JS everything stays visible)
const revealEls=[...document.querySelectorAll('.case-card'), ...document.querySelectorAll('.works h2'), ...document.querySelectorAll('.rec-card')].filter(Boolean);
revealEls.forEach(el=>el.classList.add('js-reveal'));
const revealIO=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('in');revealIO.unobserve(e.target)}
  });
},{threshold:.15});
revealEls.forEach(el=>revealIO.observe(el));

/* The reveal runs with animation-fill-mode:both, so once it finishes the browser
   keeps applying its last keyframe - transform:none - from the animation origin,
   which outranks every normal declaration including :hover. That silently killed
   the hover lift on the cards. Hand the element back to the plain cascade as soon
   as the entrance is over. (If animations are off for reduced motion the event
   never fires, and .js-reveal.in already sets opacity:1 on its own.) */
const REVEAL_ANIMS=new Set(['cardReveal','recInLeft','recInRight']);
revealEls.forEach(el=>{
  el.addEventListener('animationend',ev=>{
    if(ev.target!==el||!REVEAL_ANIMS.has(ev.animationName))return;   // ignore the floating screenshot
    el.classList.remove('js-reveal','in');
    el.classList.add('revealed');
  });
});

// --- chat controls: chips collapse (-/+), conversation clear, drag-resize ---
const chipsToggle=document.getElementById('chipsToggle');
const chatReset=document.getElementById('chatReset');
const shareBtn=document.getElementById('shareBtn');
const shareMenu=document.getElementById('shareMenu');
const downloadBtn=document.getElementById('downloadBtn');
let closeShareMenu=()=>{}; // real implementation wired up further below, once the menu exists
const dragHandle=document.getElementById('dragHandle');
const sideHandle=document.getElementById('sideHandle');
const chatEl=document.querySelector('.chat');
chipsToggle.innerHTML='<svg viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/><line class="vbar" x1="12" y1="5" x2="12" y2="19"/></svg>';
chipsToggle.setAttribute('aria-expanded','true');
chipsToggle.addEventListener('click',()=>{
  const collapsed=chipsEl.classList.toggle('chips-collapsed');
  chipsToggle.setAttribute('aria-expanded',String(!collapsed));
  chipsToggle.title=collapsed?'Show questions':'Hide questions';
});
function updateChatButtons(){
  const has=thread.children.length>0;
  chatReset.hidden=!has;
  shareBtn.hidden=!has;
  downloadBtn.hidden=!has;
  dragHandle.style.display=has?'flex':'none';
  sideHandle.hidden=!has;
  if(!has) closeShareMenu();
}
new MutationObserver(updateChatButtons).observe(thread,{childList:true});
updateChatButtons();
chatReset.addEventListener('click',()=>{
  if(!thread.children.length) return;
  thread.classList.add('clearing');
  setTimeout(()=>{
    thread.innerHTML='';
    thread.classList.remove('clearing');
    thread.style.height='';thread.style.maxHeight='';
    chatEl.classList.remove('is-sized');
    setChatExtend(0);
    busy=false;
    surpriseBag=[];
    chipsEl.classList.remove('chips-collapsed');
    chipsToggle.setAttribute('aria-expanded','true');
    chipsToggle.title='Hide questions';
    updateChatButtons();
    document.querySelector('.chat').scrollIntoView({behavior:'smooth',block:'start'});
  },220);
});

// --- transcript: read the live thread into plain Q/A pairs, skipping anything hidden (collapsed "more") ---
function isRowVisible(el,stopAt){
  let n=el;
  while(n&&n!==stopAt){ if(n.hidden) return false; n=n.parentElement; }
  return true;
}
function buildTranscript(){
  const pairs=[];
  [...thread.children].forEach(row=>{
    if(row.classList.contains('user')){
      pairs.push({q:row.textContent.trim(),a:''});
    } else if(row.classList.contains('bot-row')&&pairs.length){
      const paras=row.querySelectorAll('.bot-col .msg-p');
      const text=[...paras].filter(p=>isRowVisible(p,row)).map(p=>p.textContent.trim()).join('\n');
      pairs[pairs.length-1].a=text;
    }
  });
  return pairs;
}
function transcriptText(){
  const pairs=buildTranscript();
  const body=pairs.map(p=>`Q: ${p.q}\nA: ${p.a}`).join('\n\n');
  return `Conversation with Lora Maly\n\n${body}\n\n${location.href}`;
}

// --- share popover - reusable for both the chat's share button and the portfolio's ---
const openShareMenus=[];
function setupShareMenu(btn,menu,getText,subject){
  function close(){
    menu.classList.remove('open');
    btn.setAttribute('aria-expanded','false');
  }
  openShareMenus.push(close);
  btn.addEventListener('click',(e)=>{
    e.stopPropagation();
    openShareMenus.forEach(c=>{if(c!==close)c()}); // only one open at a time
    const open=menu.classList.toggle('open');
    btn.setAttribute('aria-expanded',String(open));
  });
  menu.querySelectorAll('.share-opt').forEach(opt=>{
    opt.addEventListener('click',()=>{
      const text=getText();
      const network=opt.dataset.network;
      if(network==='whatsapp'){
        window.open('https://wa.me/?text='+encodeURIComponent(text),'_blank');
      } else if(network==='telegram'){
        window.open('https://t.me/share/url?url='+encodeURIComponent(location.href)+'&text='+encodeURIComponent(text),'_blank');
      } else if(network==='email'){
        location.href='mailto:?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text);
      }
      close();
    });
  });
  return close;
}
document.addEventListener('click',(e)=>{
  if(!e.target.closest('.share-wrap')) openShareMenus.forEach(c=>c());
});
document.addEventListener('keydown',(e)=>{
  if(e.key==='Escape') openShareMenus.forEach(c=>c());
});
closeShareMenu=setupShareMenu(shareBtn,shareMenu,transcriptText,'My conversation with Lora Maly');
const portfolioShareBtn=document.getElementById('portfolioShareBtn');
const portfolioShareMenu=document.getElementById('portfolioShareMenu');
if(portfolioShareBtn&&portfolioShareMenu){
  setupShareMenu(portfolioShareBtn,portfolioShareMenu,
    ()=>`Lora Maly - Senior AI Product Designer, AI & Agentic UX\n${location.href}`,
    "Lora Maly's portfolio");
}
const recsShareBtn=document.getElementById('recsShareBtn');
const recsShareMenu=document.getElementById('recsShareMenu');
if(recsShareBtn&&recsShareMenu){
  setupShareMenu(recsShareBtn,recsShareMenu,
    ()=>`Recommendations for Lora Maly - Senior AI Product Designer\n${location.href}#recommendations`,
    "Recommendations for Lora Maly");
}

// --- download as PDF - fills the print-only container, then opens the browser's print dialog ---
downloadBtn.addEventListener('click',()=>{
  const pairs=buildTranscript();
  const pt=document.getElementById('printTranscript');
  const date=new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
  pt.innerHTML='<div class="pt-brand">Hello</div><h1>Conversation with Lora Maly</h1><div class="pt-date">'+date+'</div><hr class="pt-rule">'+
    pairs.map(p=>'<div class="pt-q">'+fmt(p.q)+'</div><div class="pt-a">'+fmt(p.a)+'</div>').join('');
  window.print();
});

// --- resize: the divider grip sets the conversation's height, the side grip
// moves the panel's LEFT edge (title included): out over the photo column up
// to the hero's padding - the same 50px air it keeps on its right - or in,
// down to a 400px panel ---
const chatCol=chatEl.closest('.v1-right');
const CHAT_MIN_W=400;
let drag=null;      // {axis:'y'|'x', start, size} while a grip is held
let chatExtend=0;   // px the column has moved left (negative = narrower)
function setChatExtend(px){
  const hero=chatCol.closest('.hero');
  const edge=hero.getBoundingClientRect().left+parseFloat(getComputedStyle(hero).paddingLeft);
  const r=chatCol.getBoundingClientRect();
  const naturalLeft=r.left+chatExtend, naturalW=r.width-chatExtend;
  const max=Math.max(0, naturalLeft-edge), min=Math.min(0, CHAT_MIN_W-naturalW);
  chatExtend=Math.round(Math.max(min, Math.min(max, px)));
  chatCol.style.setProperty('--chat-extend', chatExtend+'px');
  chatCol.classList.toggle('is-wide', chatExtend>0);
}
function dragStart(axis,pos){
  drag={axis, start:pos, size:axis==='y'?thread.getBoundingClientRect().height:chatExtend};
  chatCol.classList.add('is-dragging');
  document.body.style.userSelect='none';
  document.body.style.cursor=axis==='y'?'ns-resize':'ew-resize';
}
function dragMove(x,y){
  if(!drag)return;
  if(drag.axis==='y'){
    const h=Math.max(140, Math.min(window.innerHeight*0.75, drag.size+(y-drag.start)));
    chatEl.classList.add('is-sized');
    thread.style.maxHeight=h+'px';thread.style.height=h+'px';
    updateThreadFades();
  } else {
    setChatExtend(drag.size+(drag.start-x));   // left widens, right narrows
  }
}
function dragEnd(){
  if(!drag)return;
  drag=null;
  chatCol.classList.remove('is-dragging');
  document.body.style.userSelect='';document.body.style.cursor='';
}
dragHandle.addEventListener('mousedown',e=>{e.preventDefault();dragStart('y',e.clientY)});
sideHandle.addEventListener('mousedown',e=>{e.preventDefault();dragStart('x',e.clientX)});
window.addEventListener('mousemove',e=>dragMove(e.clientX,e.clientY));
window.addEventListener('mouseup',dragEnd);
dragHandle.addEventListener('touchstart',e=>{dragStart('y',e.touches[0].clientY)},{passive:true});
sideHandle.addEventListener('touchstart',e=>{dragStart('x',e.touches[0].clientX)},{passive:true});
window.addEventListener('touchmove',e=>{if(drag)dragMove(e.touches[0].clientX,e.touches[0].clientY)},{passive:true});
window.addEventListener('touchend',dragEnd);
sideHandle.addEventListener('dblclick',()=>setChatExtend(0));
// a narrower window changes both limits - re-clamp (0 in the one-column layout)
window.addEventListener('resize',()=>{if(chatExtend)setChatExtend(window.innerWidth>960?chatExtend:0)});

// fade the clipped edges of the conversation (top/bottom) based on scroll position
function updateThreadFades(){
  const canUp=thread.scrollTop>6;
  const canDown=thread.scrollTop+thread.clientHeight<thread.scrollHeight-6;
  thread.classList.toggle('fade-top',canUp);
  thread.classList.toggle('fade-bottom',canDown);
}
thread.addEventListener('scroll',updateThreadFades);
new MutationObserver(()=>requestAnimationFrame(updateThreadFades)).observe(thread,{childList:true,subtree:true});
window.addEventListener('resize',updateThreadFades);
