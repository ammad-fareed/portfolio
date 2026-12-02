/**
 * Single source of truth for every piece of landing-page copy, CTA label and
 * stat. Nothing in `src/components` hard-codes marketing text, so approved
 * wording is changed here without touching layout or logic.
 *
 * Wording follows the client brief verbatim. Anything that had to be adapted
 * to fit the layout is flagged with a NOTE comment.
 */
import { site } from "../config/site";

export const cta = {
  pitch: "Pitch Me Your Idea",
  shipped: "See What I've Shipped",
  // NOTE: the brief asks for "Meet Me in 60 Seconds" unless the clip is not
  // roughly 60s. The intro runs 37s, so the brief's own fallback is used.
  intro: "Watch My Intro",
  talk: "Let's Talk",
  booking: "Book a Free 30-Min Call",
  caseStudy: "See how it was built",
};

export const hero = {
  eyebrow: "FOR FOUNDERS, STARTUPS & TEAMS WHO'D RATHER SHIP THAN WAIT",
  // The one and only H1 on the page.
  heading: "Ammad Fareed, Full-Stack Software Developer for Web, Mobile & AI",
  headingName: "Ammad Fareed,",
  headingRole: "Full-Stack Software Developer for Web, Mobile & AI",
  tagline: ["Less “let’s circle back.”", "More “it’s live.”"],
  subhead:
    "Top Rated Plus developer with 8+ years turning rough ideas into SaaS, web, mobile and AI products that real users pay for.",
  trustLine: [
    "Top Rated Plus on Upwork",
    "8+ years",
    "100+ projects",
    "Replies within one business day",
  ],
  soundOn: "Enable sound",
  soundOff: "Mute sound",
};

export const introVideo = {
  eyebrow: "QUICK INTRO",
  title: "Meet Ammad Fareed",
};

export const stats = {
  eyebrow: "TRACK RECORD",
  title: "Receipts, not promises.",
  items: [
    {
      key: "projects",
      value: 100,
      suffix: "+",
      label: "Projects shipped",
      detail: "Web, mobile, SaaS, and AI. 52 of them on Upwork.",
    },
    {
      key: "hours",
      value: 15000,
      suffix: "+",
      label: "Hours building software",
      detail: "5,000+ logged on Upwork alone.",
    },
    {
      key: "years",
      value: 8,
      suffix: "+",
      label: "Years in the trenches",
      detail: "Still excited about the work.",
    },
  ],
  badge: {
    title: "Top Rated Plus",
    detail: "Upwork's badge for consistently high-value work.",
    href: site.upworkUrl,
    linkLabel: "View Upwork profile",
  },
};

export const services = {
  eyebrow: "WHAT I DO",
  title: "Web, Mobile, SaaS & AI Development Services",
  intro:
    "From the first product decision to the last deployment, one developer owns the outcome.",
};

export const portfolio = {
  eyebrow: "SELECTED WORK",
  title: "Selected Projects: Shipped, Live, Used by Real People",
  intro:
    "Real products I've built, from marketplaces and AI tools to mobile apps and fintech.",
};

export const about = {
  eyebrow: "THE PERSON BEHIND THE CODE",
  title: "About Ammad Fareed",
  biography: [
    "I've spent 8+ years turning messy ideas into software people actually use: SaaS platforms, marketplaces, mobile apps, and AI tools.",
    "I'm a Top Rated Plus developer on Upwork, which in plain terms means clients keep coming back. I care less about trendy tech and more about whether your product works, scales, and moves your business forward. I work mainly with Ruby on Rails, Next.js, React, React Native, Node.js, and Python/FastAPI.",
    "You'll always know where your project stands. No jargon walls. No disappearing acts. Just steady progress and honest answers.",
  ],
  chips: [
    "Plain-English updates",
    "Honest estimates",
    "Built to be maintained",
  ],
  toolkitTitle: "My toolbox",
  toolkitIntro: "I pick tools to fit your problem, not the other way around.",
};

export const contact = {
  eyebrow: "START A CONVERSATION",
  title: "Got an idea? Let's find out if it's a good one.",
  intro:
    "Tell me what you're building. I'll reply within one business day with honest thoughts, not a sales pitch.",
  formHeading: "PROJECT INQUIRY",
  labels: {
    name: "What should I call you?",
    email: "Where can I reach you?",
    details: "What are you building?",
  },
  placeholder:
    "A rough idea is fine. Who's it for, what should it do, and when do you need it?",
  formCta: "Start the Conversation",
  formCtaBusy: "Sending…",
  note: "No spam, no sales funnel. Just a real reply from me.",
  success: "Got it. I'll reply personally within one business day.",
  error: `Something went sideways. Please email me directly at ${site.email}.`,
  unconfigured: `Something went sideways. Please email me directly at ${site.email}.`,
};

export const footer = {
  tagline: "Ideas in. Reliable software out.",
  email: site.email,
};
