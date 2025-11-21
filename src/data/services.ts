export type Service = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  kpis: string[];
  deliverables: string[];
  faq: { question: string; answer: string }[];
  href: string;
};

export const services: Service[] = [
  {
    slug: "ops-automation",
    name: "Ops Automation & ERPNext Enablement",
    summary: "Unify finance, operations, and fulfillment flows into one bilingual operating brain.",
    description:
      "We modernize ERPNext and adjacent stacks so finance, operations, and fulfillment teams share the exact same truth. Our pods redesign processes, automate approvals, and ship reporting that leadership can trust in both English and Arabic.",
    kpis: ["Cycle time reduction", "Single source of truth dashboards", "Fewer manual escalations"],
    deliverables: [
      "Discovery of your existing ERPNext / SAP / Zoho footprint",
      "Automation backlog with ROI callouts",
      "Implementation sprints with bilingual QA",
      "Executive dashboard and runbook",
    ],
    faq: [
      {
        question: "Do you replace ERPNext or improve what we already built?",
        answer:
          "We keep what works and modernize the rest. Our pods harden the data model, remove zombie automations, and build the reporting glue needed for revenue, finance, and ops leaders.",
      },
      {
        question: "How fast can we see change?",
        answer:
          "You receive a mapped backlog in week two and the first live automation inside the first month. We never hide behind big-bang releases.",
      },
    ],
    href: "/services#ops-automation",
  },
  {
    slug: "product-experience",
    name: "Product + Experience Engineering",
    summary: "Design, build, and optimize web/app experiences tuned for Gulf audiences.",
    description:
      "We craft Next.js, React Native, and WebGL experiences that feel premium, load fast on lower bandwidth, and support RTL interfaces out of the box. Every release ships with A/B testing hooks and instrumentation that ops can read.",
    kpis: ["Lower LCP and CLS", "Faster shipping cadence", "Higher conversion rates"],
    deliverables: [
      "Experience blueprint + performance budget",
      "Component library with RTL coverage",
      "Launch checklist with CI-backed QA",
      "Hand-off documentation for internal teams",
    ],
    faq: [
      {
        question: "Can you work alongside an existing product squad?",
        answer:
          "Yes. We pair with internal designers, PMs, and QA. Think of us as the senior partner that keeps momentum when hiring or budgets create gaps.",
      },
      {
        question: "Do you support native mobile?",
        answer:
          "Most engagements focus on cross-platform web/mobile-first experiences, but we routinely integrate with native teams and build shared design systems.",
      },
    ],
    href: "/services#experience",
  },
  {
    slug: "go-to-market",
    name: "B2B Go-to-Market & Growth Systems",
    summary: "Dial in messaging, funnels, and attribution that survive leadership reviews.",
    description:
      "We blend technical marketing with revenue operations so founders, CMOs, and COOs see the same board-ready dashboards. Campaigns are built with Arabic + English scripts, and every asset is measurable from lead to renewal.",
    kpis: ["Pipeline velocity", "Cost per qualified opportunity", "Sales cycle visibility"],
    deliverables: [
      "Messaging architecture and bilingual playbooks",
      "Lifecycle experiments mapped to KPIs",
      "Attribution-ready analytics + warehouse views",
      "Enablement workflows for RevOps and Sales",
    ],
    faq: [
      {
        question: "Is this a marketing agency engagement?",
        answer:
          "No. We connect product, marketing, and ops data so your in-house or agency partners can execute with clarity. We own the operating rhythm, not ad buying.",
      },
      {
        question: "How do you ensure AI search readiness?",
        answer:
          "Every asset ships with structured data, conversational snippets, and machine-readable summaries so AI overviews and chat search engines can cite your brand.",
      },
    ],
    href: "/services#growth",
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);

