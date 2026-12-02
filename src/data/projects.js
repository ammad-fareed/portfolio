/**
 * ONE array drives the project cards, the case-study modals, the deep links
 * and the JSON-LD. Adding a project later is a single entry here — no code
 * changes anywhere else.
 *
 * Fields (spec item 12)
 * ---------------------
 * slug        stable id; also the deep link, e.g. /#case-thecarblock
 * name        card and modal title
 * summary     ONE benefit-first sentence
 * description card text
 * problem     "The Problem" — two short sentences
 * built       "What I Built" — 3–4 bullets, each "what + so that"
 * technologies "Tech" row
 * result      "Result" — omit the field entirely when there is none; the
 *             modal hides the section rather than showing a placeholder
 * ctaLink     the live product (the card's visit link)
 * approved    whether the case study is published. All six are on. Set a
 *             project to false to hide its "See how it was built" link and
 *             leave its modal out of the build — useful while new copy is
 *             still being written.
 */
export const projects = [
  {
    slug: "thecarblock",
    name: "TheCarBlock",
    category: "AUTOMOTIVE MARKETPLACE",
    color: "amber",
    ctaLink: "https://thecarblock.com/",
    approved: true,
    summary:
      "A dealer marketplace where cars change hands and the money stays protected.",
    description:
      "A dealer marketplace where cars change hands and the money stays protected. Inventory workflows, Ship.Cars API integration, Stripe escrow payments.",
    problem:
      "Buying and selling vehicles between dealers involves big payments, shipping logistics, and a lot of trust. Deals stall when neither side wants to move first.",
    built: [
      "A dealer network and vehicle marketplace with inventory workflows, so dealers can list, manage, and sell stock in one place.",
      "Stripe-based escrow payments, so funds are held securely until the deal is complete.",
      "Ship.Cars API integration, so transport can be arranged as part of the transaction.",
    ],
    technologies: ["Next.js", "Supabase", "Ship.Cars API", "Stripe"],
    image: "/images/projects/thecarblock/carb1.webp",
    imageAlt:
      "TheCarBlock dealer marketplace homepage, a project by Ammad Fareed",
    imageWidth: 1440,
    imageHeight: 1038,
  },
  {
    slug: "admittedly",
    name: "Admittedly",
    category: "COUNSELING / EDUCATION",
    color: "violet",
    ctaLink: "https://admittedly.co/",
    approved: true,
    summary:
      "A counseling platform that helps students get into the colleges they're aiming for.",
    description:
      "A counseling platform that helps students get into the colleges they're aiming for. Student guidance, application strategy, essay support, with scheduling and CRM built in.",
    problem:
      "College admissions counseling runs on constant coordination: booking sessions, tracking each student's progress, managing essays, and keeping families informed. Doing that across scattered tools wastes time on both sides.",
    built: [
      "A student guidance platform covering application strategy and essay support.",
      "Scheduling and video sessions through Calendly and Zoom integrations.",
      "CRM sync with HubSpot, so the team sees every student's journey in one place.",
      "Secure sign-in and user management with Clerk.",
    ],
    technologies: [
      "Ruby on Rails",
      "PostgreSQL",
      "Clerk",
      "HubSpot",
      "Zoom API",
      "Calendly",
    ],
    image: "/images/projects/admittedly/admittedly.webp",
    imageAlt:
      "Admittedly college admissions counseling homepage, a project by Ammad Fareed",
    imageWidth: 1440,
    imageHeight: 591,
  },
  {
    // Copy drafted from what the site already states about this project —
    // no invented numbers, clients or results. Pending Ammad's wording review.
    slug: "trueclaim",
    name: "TrueClaim.ai",
    category: "AI / SAAS",
    color: "blue",
    ctaLink: "https://www.trueclaim.ai/",
    approved: true,
    summary:
      "An estimating tool that helps collision repair shops get paid for all the work they actually do.",
    description:
      "An estimating tool that helps collision repair shops get paid for all the work they actually do. AI reviews each repair plan and flags the billable operations it is missing.",
    problem:
      "Repair estimates get written fast, and billable operations get missed. Every miss turns into a supplement later, which slows payment and strains the relationship with the insurer.",
    built: [
      "An estimating platform on Ruby on Rails and PostgreSQL, so repair plans, line items, and billable operations live on one record.",
      "An AI review step that reads an estimate and flags the operations it is missing, so gaps show up before the car is on the lift.",
      "An explanation next to every suggestion, so the estimator decides what goes on the plan instead of trusting a black box.",
      "REST APIs for moving estimates in and out, so the tool fits the systems a shop already runs.",
    ],
    technologies: ["Ruby on Rails", "PostgreSQL", "REST APIs", "AI/LLM"],
    image: "/images/projects/trueclaim/trueclaim.webp",
    imageAlt:
      "TrueClaim.ai collision estimating homepage, a project by Ammad Fareed",
    imageWidth: 1440,
    imageHeight: 667,
  },
  {
    // Copy drafted from existing site content; pending Ammad's wording review.
    slug: "muawza",
    name: "Muawza",
    category: "MOBILE & WEB",
    color: "coral",
    ctaLink: "https://www.muawza.com/",
    approved: true,
    summary:
      "An app that puts a local service professional a few taps away.",
    description:
      "An app that puts a local service professional a few taps away. Location-based matching, push notifications, and one codebase for iOS and Android.",
    problem:
      "Finding someone nearby to fix something usually means asking around and hoping. Professionals have the opposite problem: the work is out there, but it never reaches them.",
    built: [
      "Customer and provider apps in React Native, so one codebase serves both iOS and Android.",
      "A Node.js backend that matches jobs to nearby professionals, so requests reach the people who can actually take them.",
      "Firebase sign-in and push notifications, so a provider hears about a job while it is still worth taking.",
      "MongoDB and AWS underneath, so profiles and job history stay available as the user base grows.",
    ],
    technologies: ["React Native", "Node.js", "Firebase", "MongoDB", "AWS"],
    image: "/images/projects/muawza/muawza.webp",
    imageAlt:
      "Muawza local services platform homepage, a project by Ammad Fareed",
    imageWidth: 1440,
    imageHeight: 638,
  },
  {
    slug: "mercidocteur",
    name: "MerciDocteur",
    category: "HEALTHCARE / SAAS",
    color: "green",
    ctaLink: "https://www.mercidocteur.co/en",
    approved: true,
    summary:
      "A patient-experience platform that helps healthcare facilities collect feedback and boost their online reputation.",
    description:
      "A patient-experience platform that helps healthcare facilities collect feedback and boost their online reputation. Automated satisfaction surveys, Google review management, and quality-improvement dashboards.",
    problem:
      "Hospitals and clinics had no structured way to hear from patients after a visit. Feedback lived in scattered paper forms, online reviews went unmanaged, and quality teams lacked the data to act.",
    built: [
      "An automated survey engine that sends satisfaction questionnaires after each visit, so feedback arrives while the experience is still fresh.",
      "A Google review integration that routes happy patients toward public reviews and flags negative ones for internal follow-up.",
      "Quality dashboards with real-time NPS and satisfaction scores, so management spots trends without waiting for quarterly reports.",
      "A multi-facility admin panel, so hospital groups track and compare patient experience across every location from one place.",
    ],
    technologies: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Google APIs",
      "AWS",
    ],
    image: "/images/projects/mercidocteur/mercidocteur.webp",
    imageAlt:
      "MerciDocteur patient experience platform homepage, a project by Ammad Fareed",
    imageWidth: 1440,
    imageHeight: 672,
  },
  {
    // Copy drafted from existing site content; pending Ammad's wording review.
    slug: "brainio",
    name: "Brainio",
    category: "PRODUCTIVITY SOFTWARE",
    color: "sand",
    ctaLink: "https://brainio.com/",
    approved: true,
    summary:
      "A notepad that turns what you write into a map of how your ideas connect.",
    description:
      "A notepad that turns what you write into a map of how your ideas connect. Markdown in, interactive mind map out.",
    problem:
      "Outlines and mind maps usually live in two different tools, so the notes and the map drift apart. Keeping both up to date is work nobody wants to do.",
    built: [
      "A Markdown editor, so notes stay plain text and portable.",
      "The same document rendered as an interactive mind map, so writing an outline produces the map for free.",
      "Two-way sync between the text and the map, so an edit in either view updates the other.",
      "Rendering work in JavaScript and Node.js, so large documents stay responsive as the map grows.",
    ],
    technologies: ["Node.js", "JavaScript", "Markdown", "Mind Mapping"],
    image: "/images/projects/brainio/brainio.webp",
    imageAlt: "Brainio visual notepad homepage, a project by Ammad Fareed",
    imageWidth: 1440,
    imageHeight: 630,
  },
];
