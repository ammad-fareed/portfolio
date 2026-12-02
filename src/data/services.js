import {
  Bot,
  Cloud,
  Code2,
  DatabaseZap,
  PanelsTopLeft,
  Smartphone,
} from "lucide-react";

/** H3 keyword name, the playful line under it, then the blurb. */
export const services = [
  {
    title: "Web Development",
    hook: "Websites that sell",
    description:
      "Fast, sharp sites and web apps that turn visitors into customers.",
    icon: Code2,
  },
  {
    title: "Backend & API Integrations",
    hook: "The invisible stuff",
    description:
      "Payments, webhooks, and APIs that quietly do their job so you never think about them.",
    icon: DatabaseZap,
  },
  {
    title: "SaaS & Custom Software",
    hook: "Your product, built right",
    description:
      "Platforms, dashboards, and internal tools your team will actually enjoy using.",
    icon: PanelsTopLeft,
  },
  {
    title: "AI Integration",
    hook: "AI that earns its keep",
    description:
      "Chatbots, LLM workflows, and automations that kill busywork, not add to it.",
    icon: Bot,
  },
  {
    title: "Mobile App Development (React Native)",
    hook: "An app in every pocket",
    description:
      "One codebase, iOS and Android, built with React Native and Expo.",
    icon: Smartphone,
  },
  {
    title: "Cloud & DevOps (AWS, Docker)",
    hook: "Infrastructure that sleeps well",
    description:
      "Reliable production setups on AWS and Docker, so launch day isn't a nail-biter.",
    icon: Cloud,
  },
];
