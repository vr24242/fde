/** Page copy that is not tied to one component. Edit words here. Honest claims only: no invented numbers or logos. */

export type Faq = { q: string; a: string };

export const fdeWork = [
  {
    fig: "01",
    title: "Scope with the customer",
    body: "Sits in the customer's calls, maps their systems and turns a vague ask into a deployment plan both sides sign off.",
  },
  {
    fig: "02",
    title: "Integrate into their stack",
    body: "Wires your product into what the customer already runs: APIs, data pipelines, auth and SSO, internal tools.",
  },
  {
    fig: "03",
    title: "Ship to production",
    body: "Gets it live inside the customer's environment, handles the edge cases and stays until it is actually used.",
  },
  {
    fig: "04",
    title: "Bring it back to product",
    body: "Turns what they learned in the field into fixes and features, so the next deployment takes less work.",
  },
] as const;

export const companySteps = [
  { title: "Tell us the deployment", body: "A five-minute form: what needs deploying, for which customers, on what stack." },
  { title: "We agree the role with you", body: "A short call or email thread to pin down the work, the overlap and how you want to engage." },
  { title: "Get a shortlist with reasons", body: "Engineers whose shipped work matches, each with a fit label and a written reason." },
  { title: "Meet and start", body: "We make the intros. Start full-time, on contract or with a paid trial project." },
] as const;

export const engineerSteps = [
  { title: "Apply once, with proof", body: "Up to three things you've shipped, with links where you can share them. A resume is optional." },
  { title: "A short call", body: "We talk through one of your deployments: what broke, how you handled the customer, what you'd do again." },
  { title: "Matched to roles that fit", body: "You hear about a role only when your work fits it, with the fit label and the reason." },
  { title: "You decide", body: "No intro goes out without your OK. Companies are checked before they hear about you." },
] as const;

export const faqs: Faq[] = [
  {
    q: "What is a forward-deployed engineer?",
    a: "An engineer who works inside your customers' world: scoping with them, integrating your product with their systems, getting it live and bringing what they learn back to your team. Part engineer, part trusted adviser to the customer.",
  },
  {
    q: "Who is this for?",
    a: "Funded startups whose product needs hands-on deployment inside customers: AI agents and copilots, data and integration platforms, developer tools and enterprise SaaS.",
  },
  {
    q: "How do you vet engineers?",
    a: "On proof of work: things they have shipped for real users, with links where they can share them, and a call about how they handled the customer side. A resume is optional; shipped work is not.",
  },
  {
    q: "What do the fit labels mean?",
    a: "Strong fit: has shipped the same kind of deployment on the same stack, with the overlap you need. Good fit: has shipped something close. Fair fit: strong engineer with one clear gap, which we spell out. A person sets every label and writes the reason.",
  },
  {
    q: "How quickly do I hear back?",
    a: "We reply to every request by email, usually with a few questions first. Once we've agreed what the role needs, the shortlist follows.",
  },
  {
    q: "How do engagements and pricing work?",
    a: "Full-time hire, contract, or a paid trial project first. Terms depend on the engagement, so we agree them with you before any introduction. Nothing is charged before you've met someone you want to work with.",
  },
  {
    q: "Where are the engineers based?",
    a: "Remote-first. Every profile states the engineer's location and how many hours they overlap with US working hours, so you can filter on what you need.",
  },
  {
    q: "Is it free for engineers?",
    a: "Yes. Engineers never pay to join or to be introduced.",
  },
  {
    q: "Who sees my profile as an engineer?",
    a: "Only us, unless you tick \"share my profile\". Even then, only companies we have checked, and only for roles that fit your work. No introduction goes out without your OK.",
  },
  {
    q: "Do you check the companies too?",
    a: "Yes. Before anyone is introduced, we confirm the company, the role and how it will be paid.",
  },
];

/** "Ask an AI about this" links in the closing section. Each opens the assistant with the question filled in. */
const question = "What does a forward-deployed engineer do, and when should a startup hire one?";
export const askAi = [
  { name: "ChatGPT", href: `https://chatgpt.com/?q=${encodeURIComponent(question)}` },
  { name: "Claude", href: `https://claude.ai/new?q=${encodeURIComponent(question)}` },
  { name: "Perplexity", href: `https://www.perplexity.ai/search?q=${encodeURIComponent(question)}` },
] as const;
