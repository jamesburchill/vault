const subjects = [
  { id: "programmable-business", title: "The Programmable Business", description: "Which decisions can a business make without its owner? Follow the experiments, costs and limits of putting business rules into software.", topics: ["synthetic-enterprise", "business-as-code", "programmable-business"] },
  { id: "drift-and-governance", title: "Drift & Governance", description: "How to notice a missed promise or a silent sensor, decide who can act and check what happened.", topics: ["because-drift-happens", "drift-detection", "ai-governance", "delegated-authority", "monitoring"] },
  { id: "building-with-ai", title: "AI & Automation", description: "Essays and field notes on building with AI, connecting useful information and designing systems with clear boundaries and human control.", topics: ["ai", "ai-governance", "autonomous-agents", "local-ai", "local-first-ai", "mcp", "safeagent", "token-accounting", "automation", "agentic-ai", "ai-agents", "ai-sovereignty"] },
  { id: "architecture-and-operations", title: "Systems & Architecture", description: "Practical writing on software architecture, operational resilience, security and the decisions that make systems easier to maintain, recover and trust.", topics: ["architecture", "operational-resilience", "containerization", "docker", "security", "software-engineering", "software-supply-chain", "interoperability", "data-portability", "tech-stack", "systems-architecture", "infrastructure"] },
  { id: "business-and-product", title: "Business & Entrepreneurship", description: "Essays and field notes on building useful products, sustainable businesses and strategies grounded in customer needs and practical judgement.", topics: ["business", "product", "marketing", "solopreneur", "strategy", "business-economics", "entrepreneurship", "product-development"] },
  { id: "writing-and-judgement", title: "Writing, Life & Judgement", description: "Personal stories, writing, teaching and the assumptions that shape everyday decisions.", pathAnchor: "writing-and-judgment", topics: ["publishing", "markdown", "decisions", "mindset", "ai-search", "bikerlife", "quotes"] }
];
const selections = {
  "by-inches": [{ slug: "ai-can-generate-software-reality-still-gets-a-vote", reason: "Take the question of assumptions into building software with AI." }],
  "send-your-ai-assistant-to-my-mcp-service": [{ slug: "give-your-mcp-service-a-predictable-address", reason: "Make the connection easier to find and explain." }, { slug: "your-next-customer-might-send-an-ai-agent", reason: "Explore what this means for a business and its customers." }],
  "give-your-mcp-service-a-predictable-address": [] // Already ends with editorial reading links.
};
// Keep historical Markdown and its provenance intact. New articles can set these fields directly.
const formats = [
  { id: "field-notes", name: "Field Note", title: "Field Notes", intro: "Things I’ve noticed while building software, running businesses and occasionally getting away from the keyboard." },
  { id: "essays", name: "Essay", title: "Essays", intro: "Arguments and questions I’m working through." },
  { id: "experiments", name: "Experiment", title: "Experiments", intro: "What I’m testing, how to repeat the test and what the evidence can tell us." },
  { id: "practical-guides", name: "Practical Guide", title: "Practical Guides", intro: "Steps and decisions you can use in your own work." },
  { id: "case-studies", name: "Case Study", title: "Case Studies", intro: "A closer look at a specific problem, the choices made and the results so far." }
];
const projects = [
  { id: "programmable-business", name: "The Programmable Business", url: "https://theprogrammablebusiness.com/#essays", text: "Read all ten essays in order and try the interactive examples." },
  { id: "drift", name: "Because Drift Happens", url: "https://becausedrifthappens.com/", text: "Explore the gap between what you expected and what actually happened." },
  { id: "jmg", name: "James Media Group", url: "https://jamesmediagroup.ca/services/#contact", text: "Tell me about your business, what you want to change and what’s getting in the way. I review each project enquiry personally and invite a conversation when there’s a good fit." },
  { id: "bookkeeper-bound", name: "Bookkeeper Bound", url: "/projects/#bookkeeper-bound", website: "https://bookkeeperbound.com/", repository: "https://github.com/jamesburchill/bookkeeper-bound-public", text: "Open-source software that reads receipts and invoices so you can check each expense against the original and export approved entries to Excel." },
  { id: "rememberthis", name: "RememberThis.Email", url: "/projects/#rememberthis", website: "https://rememberthis.email/", repository: "https://github.com/jamesburchill/rememberthis-email-public", text: "An open-source reminder service. Send it an email with what you want to remember and when. It asks for clarification if the date is unclear." },
  { id: "driftinel", name: "Driftinel", url: "/projects/#driftinel", website: "https://driftinel.com/", repository: "https://github.com/jamesburchill/driftinel-public", text: "Open-source software that tracks commitments in correspondence and flags promises that need attention. You can trace each one back to the original message." },
  { id: "telemetry", name: "Telemetry Sentinel", historical: true, url: "/projects/#telemetry", text: "Project context for the difference between a normal reading and a missing one." },
];
const extraSubjects = {
  "the-25-50-100-rule": ["writing-and-judgement"],
  "dont-copy-the-form-understand-the-principle": ["programmable-business"],
  "safer-experimentation-with-coding-agents-why-i-built-safeagent-ca": ["building-with-ai"],
  "when-institutions-drift-systems-emerge": ["drift-and-governance"],
  "the-reputation-economy-is-broken-and-how-to-fix-it": ["business-and-product"],
  "how-a-bad-blood-draw-nearly-got-me-medicated": ["writing-and-judgement"],
  "easter-a-celebration-of-resurrection-rebirth-and-remixed-traditions": ["writing-and-judgement"],
  "what-happens-to-your-dna-if-23andme-goes-bankrupt": ["writing-and-judgement"],
  "how-to-ruin-someones-childhood-memories-about-the-wizard-of-oz": ["writing-and-judgement"],
  "welcome-to-tech-with-a-twist-smarter-business-with-a-dash-of-fun": ["writing-and-judgement"],
};
const types = {
  "building-my-first-programmable-business": "Experiment",
  "dot-mail-and-the-case-for-multiple-verified-senders": "Field Note",
  "i-built-the-vault-for-this-web": "Case Study",
  "send-your-ai-assistant-to-my-mcp-service": "Field Note",
  "give-your-mcp-service-a-predictable-address": "Practical Guide",
  "your-next-customer-might-send-an-ai-agent": "Practical Guide",
  "pseudocode-is-the-most-important-programming-language-i-know": "Field Note",
  "the-potatoes-were-never-the-product": "Field Note",
  "verified-provenance-for-the-vault": "Field Note",
  "making-the-vault-easier-for-machines-to-read": "Field Note",
  "why-i-moved-this-site-from-wordpress-to-markdown": "Case Study",
  "true-cost-of-local-ai": "Practical Guide",
  "safer-experimentation-with-coding-agents-why-i-built-safeagent-ca": "Field Note",
  "when-institutions-drift-systems-emerge": "Field Note",
  "the-posting-gate": "Practical Guide",
  "the-moment-you-realize-youve-been-thinking-in-systems-all-along": "Field Note",
  "its-10-oclock-do-you-know-where-your-source-code-is": "Practical Guide",
  "the-pause-after-you-inhale": "Field Note",
  "how-solopreneurs-can-use-n8n-to-automate-the-grind-and-take-back-their-time": "Practical Guide",
  "apples-new-containerization-feature-what-it-is-how-it-differs-from-docker-and-when-to-choose-it": "Practical Guide",
  "50-years-and-still-learning": "Field Note",
  "strangling-the-monolith-modernizing-legacy-code-without-losing-your-mind": "Practical Guide",
  "its-9-oclock-do-you-know-where-your-data-is": "Practical Guide",
  "i-have-just-over-1000-saturdays-left": "Field Note",
  "painkillers-arent-enough-why-your-software-product-needs-to-solve-a-repeated-addictive-problem": "Practical Guide",
  "the-evolution-of-search-from-keywords-to-context-and-the-rise-of-aiso": "Practical Guide",
  "docker-the-lightweight-secret-weapon-for-faster-smarter-development": "Practical Guide",
  "how-a-bad-blood-draw-nearly-got-me-medicated": "Field Note",
  "running-software-without-installing-it-how-to-use-docker-the-smart-way": "Practical Guide",
  "repatriating-your-tech-stack-what-happens-when-your-tech-partners-become-political-liabilities": "Practical Guide",
  "the-power-of-small-daily-wins-how-microlearning-compounds-over-time": "Practical Guide",
  "they-call-me-goose-and-not-for-the-reason-you-think": "Field Note",
  "the-solopreneurs-success-mindset": "Practical Guide",
  "ai-for-content-creation-tools-and-strategies-to-save-time-and-boost-creativity": "Practical Guide",
  "building-a-tech-stack-that-scales-with-your-small-business": "Practical Guide",
  "the-truth-about-qr-codes-and-scaremongering-what-you-need-to-know": "Practical Guide",
  "why-the-90-minute-focus-cycle-beats-the-pomodoro-technique-for-deep-work": "Experiment",
  "meet-auala-my-new-2024-honda-goldwing-first-ride-impressions": "Field Note",
  "maximizing-social-media-for-business-growth-a-strategic-approach": "Practical Guide",
  "the-power-of-marketing-automation-never-lose-a-lead-again": "Practical Guide",
};
const relatedProjects = {
  "why-i-open-sourced-all-three-jmg-products": ["bookkeeper-bound", "rememberthis", "driftinel"],
  "building-my-first-programmable-business": ["rememberthis"],
  "who-gives-an-autonomous-business-permission": ["bookkeeper-bound"],
  "business-as-code": ["bookkeeper-bound"],
  "drift-as-a-trigger-for-action": ["bookkeeper-bound", "drift"],
  "dot-mail-and-the-case-for-multiple-verified-senders": ["rememberthis"],
  "where-agentic-ai-fits-in-a-business-process": ["jmg"],
  "your-next-customer-might-send-an-ai-agent": ["jmg"],
  "drift-is-the-default-free-download": ["drift"],
  "by-inches": ["drift"],
  "how-solopreneurs-can-use-n8n-to-automate-the-grind-and-take-back-their-time": ["jmg"],
};
function subjectsFor(topics = [], slug) {
  return subjects.filter(s => s.topics.some(t => topics.includes(t)) || extraSubjects[slug]?.includes(s.id));
}
function formatFor({slug, content_type}) {
  if (slug === "test-for-2025") return null;
  const name = content_type || types[slug] || "Essay";
  const format = formats.find(f => f.name === name);
  if (!format) throw new Error("Unknown content_type for " + slug);
  return format;
}
function projectsFor({slug, projects: declared = []}) {
  const ids = [...new Set([...declared, ...(relatedProjects[slug] || [])])];
  return ids.map(id => {
    const project = projects.find(p => p.id === id);
    if (!project) throw new Error("Unknown project for " + slug);
    return project;
  });
}
function hasReadingNavigation(item) {
  return item.data.series || item.templateContent?.includes("theprogrammablebusiness.com/#essays") || (item.data.topics || []).includes("inside-the-architecture") || /(?:<strong>(?:Next|Previous|Start the series):|<h[2-6][^>]*>(?:Related (?:reading|articles)|Read next|Next reads))/i.test(item.templateContent || "");
}
function nextReads(items, url) {
  const current = items.find(i => i.url === url);
  if (!current || hasReadingNavigation(current) || current.data.related_reading === false) return [];
  const explicit = current.data.related_reading || selections[current.data.slug];
  if (explicit) return explicit.map(entry => ({ item: items.find(i => i.data.slug === entry.slug && i.url !== url), reason: entry.reason || "" })).filter(x => x.item).slice(0, 2);
  const broad = new Set(["general", "notes", "ai", "business", "tech-with-a-twist", "because-drift-happens", "systems", "tooljar"]);
  const topics = (current.data.topics || []).filter(t => !broad.has(t));
  return items.filter(i => i.url !== url && !hasReadingNavigation(i)).map(item => ({ item, score: (item.data.topics || []).filter(t => topics.includes(t)).length })).filter(x => x.score >= 2).sort((a,b) => b.score - a.score || new Date(b.item.data.date) - new Date(a.item.data.date)).slice(0, 2);
}
module.exports = { subjects, subjectsFor, nextReads, formats, projects, formatFor, projectsFor };
